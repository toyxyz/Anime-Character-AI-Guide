"""Local CLI image reader. The browser uses ImageData and needs no Python."""
import json
import sys
from PIL import Image, ImageOps

# Optional top-down SimCC inference for a single figure. The caller supplies
# their own compatible model. Nothing is downloaded or executed from the image.
def keypoints(image, model):
    import cv2
    import numpy as np

    cv2.setNumThreads(2)
    rgb = np.array(image.convert("RGB"), dtype=np.float32)
    alpha = np.asarray(image.getchannel("A"), dtype=np.float32)[:, :, None] / 255
    rgb = rgb * alpha + 249 * (1 - alpha)
    h, w = rgb.shape[:2]
    edges = np.concatenate((rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]))
    bg = np.median(edges, axis=0)
    yy, xx = np.where(np.max(np.abs(rgb - bg), axis=2) > 28)
    if len(xx) < 32:
        return {}
    # Suppress single-pixel noise while retaining narrow head and foot tips.
    x, x1 = np.quantile(xx, [.002, .998])
    y, y1 = np.quantile(yy, [.002, .998])
    width = max(x1-x, (y1-y)*.75, 2)
    cx, cy = (x+x1)/2, (y+y1)/2
    net = cv2.dnn.readNetFromONNX(model)
    predictions = []
    for pad, flip in [(1.19, False), (1.19, True), (1.06, False)]:
        scale = 192 / (pad * width)
        mat = np.array([[scale, 0, 96-cx*scale], [0, scale, 128-cy*scale]])
        sample = cv2.warpAffine(rgb, mat, (192, 256), borderValue=(249, 249, 249))
        if flip:
            sample = sample[:, ::-1]
        sample = (sample - [123.675, 116.28, 103.53]) / [58.395, 57.12, 57.375]
        net.setInput(np.ascontiguousarray(sample.transpose(2, 0, 1)[None], dtype=np.float32))
        u, v = net.forward(net.getUnconnectedOutLayersNames())
        if u.shape[1] < 17 or u.shape[-1] != 384 or v.shape[-1] != 512:
            raise ValueError("Expected 192x256 SimCC outputs in COCO order")
        a, b = u[0, :17], v[0, :17]
        p = np.stack([a.argmax(1)/2, b.argmax(1)/2, np.minimum(a.max(1), b.max(1))], axis=1)
        if flip:
            p = p[[0,2,1,4,3,6,5,8,7,10,9,12,11,14,13,16,15]]
            p[:, 0] = 191 - p[:, 0]
        p[:, 0] = (p[:, 0]-96)/scale + cx
        p[:, 1] = (p[:, 1]-128)/scale + cy
        predictions.append(p)
    labels = ["nose"] + [side+joint for joint in ["Eye","Ear","Shoulder","Elbow","Wrist","Hip","Knee","Ankle"] for side in ["left","right"]]
    points = {}
    for name, group in zip(labels, np.stack(predictions, axis=1)):
        mx, my, confidence = np.median(group, axis=0)
        noise = np.median(np.hypot(group[:,0]-mx, group[:,1]-my)) / (y1-y)
        strength = np.clip(confidence*1.15, 0, 1) / (1+(noise/.035)**2)
        if strength > .1 and 0 <= mx < w and 0 <= my < h:
            points[name] = [round(mx, 2), round(my, 2), round(strength, 3)]
    return points


if __name__ == "__main__":
    with Image.open(sys.argv[1]) as source:
        if source.width * source.height > 24000000:
            raise ValueError("Image exceeds 24 megapixels")
        frame = ImageOps.exif_transpose(source)
        if len(sys.argv) > 3 and sys.argv[3]:
            x, y, width, height = map(int, sys.argv[3].split(","))
            if min(x, y) < 0 or min(width, height) < 32 or x+width > frame.width or y+height > frame.height:
                raise ValueError("Crop outside image")
            frame = frame.crop((x, y, x+width, y+height))
        frame = frame.convert("RGBA")
    hints = keypoints(frame, sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2] else {}
    header = dict(width=frame.width, height=frame.height, hints=hints)
    sys.stdout.buffer.write((json.dumps(header) + "\n").encode("ascii"))
    sys.stdout.buffer.write(frame.tobytes())
