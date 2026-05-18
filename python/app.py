from flask import Flask, request, jsonify
import torch
from PIL import Image
import torchvision.transforms as transforms

from model import load_model
from flask_cors import CORS

app = Flask(__name__, static_folder="static")
CORS(app)

# device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
device = torch.device("cpu")

model = None

def get_model():

    global model

    if model is None:

        model = load_model(
            "../python/swin_model.pth",
            device
        )

    return model

# model = load_model("../python/swin_model.pth", device)
# model = load_model("../python/swint_PIID_final.pth", device)

transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406],
                         [0.229,0.224,0.225])
])

CLASSES = ["Stage-1","Stage-2","Stage-3","Stage-4"]

@app.route("/")
def home():
    return "Flask API Running"

import cv2
import numpy as np
from model import load_model, generate_gradcam

@app.route("/predict", methods=["POST"])
def predict():

    file = request.files["image"]

    img = Image.open(file).convert("RGB")
    original = np.array(img)

    input_tensor = transform(img).unsqueeze(0).to(device)
    
    loaded_model = get_model()

    # outputs = model(input_tensor)
    outputs = loaded_model(input_tensor)
    probs = torch.softmax(outputs, dim=1)

    pred = torch.argmax(probs, dim=1).item()
    confidence = probs[0][pred].item()

    # GradCAM
    gradcam_img = generate_gradcam(
        loaded_model,
        input_tensor,
        original
    )
    
    # gradcam_img = generate_gradcam(model, input_tensor, original)
    
    import time
    filename = f"gradcam_{int(time.time())}.jpg"
    gradcam_path = f"static/{filename}"
    
    # cv2.imwrite(gradcam_path, gradcam_img)
    
    cv2.imwrite(
        gradcam_path,
        np.uint8(gradcam_img)
    )

    risk = ["Low","Moderate","High","Critical"][pred]

    return jsonify({
        "stage": CLASSES[pred],
        "confidence": float(confidence),
        "risk": risk,
        "gradcam": f"/static/{filename}"
    })

if __name__ == "__main__":
    # app.run(host="0.0.0.0", port=5000)
    import os

    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )