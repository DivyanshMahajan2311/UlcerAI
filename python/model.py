import torch
import torch.nn as nn
# from torchvision import models
import timm

# def load_model(path, device):
#     model = models.swin_t(weights=None)

#     model.head = nn.Sequential(
#         nn.Dropout(0.5),
#         nn.Linear(model.head.in_features, 4)
#     )

#     model.load_state_dict(torch.load(path, map_location=device))
#     model.to(device)
#     model.eval()

#     return model

def load_model(path, device):

    model = timm.create_model(
        "swin_tiny_patch4_window7_224",
        pretrained=False,
        num_classes=4
    )

    checkpoint = torch.load(path, map_location=device)

    model.load_state_dict(checkpoint)

    model.to(device)
    model.eval()

    return model


import cv2
import numpy as np
import torch

from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image

def generate_gradcam(model, input_tensor, original_img):

    model.eval()

    # ---------------------------------
    # TARGET LAYER FOR SWIN TRANSFORMER
    # ---------------------------------

    target_layer = model.layers[-1].blocks[-1].norm1
    # target_layer = model.layers[-1].blocks[-1]

    # ---------------------------------
    # RESHAPE TRANSFORM
    # ---------------------------------

    def reshape_transform(tensor):

        if isinstance(tensor, list):
            tensor = tensor[-1]

        # Shape: [B, N, C]
        if len(tensor.shape) == 3:

            B, N, C = tensor.shape

            H = W = int(np.sqrt(N))

            tensor = tensor.reshape(B, H, W, C)

            tensor = tensor.permute(0, 3, 1, 2)

            return tensor

        # Shape: [B, H, W, C]
        elif len(tensor.shape) == 4:

            return tensor.permute(0, 3, 1, 2)

        else:
            raise ValueError("Unexpected tensor shape")

    # ---------------------------------
    # CREATE GRADCAM
    # ---------------------------------

    cam = GradCAM(
        model=model,
        target_layers=[target_layer],
        reshape_transform=reshape_transform
    )

    # ---------------------------------
    # GENERATE CAM
    # ---------------------------------

    grayscale_cam = cam(input_tensor=input_tensor)

    grayscale_cam = grayscale_cam[0]
    
    # Mild normalization
    grayscale_cam = grayscale_cam - grayscale_cam.min()

    grayscale_cam = grayscale_cam / (
        grayscale_cam.max() + 1e-8
    )

    # Light suppression of weak regions
    grayscale_cam[grayscale_cam < 0.18] *= 0.35
    
    # Resize CAM to original image size
    grayscale_cam = cv2.resize(
        grayscale_cam,
        (
            original_img.shape[1],
            original_img.shape[0]
        ),
        interpolation=cv2.INTER_CUBIC
    )
    
    grayscale_cam = cv2.GaussianBlur(
        grayscale_cam,
        (5,5),
        0
    )

    # ---------------------------------
    # PREPARE ORIGINAL IMAGE
    # ---------------------------------

    rgb_img = original_img.astype(np.float32) / 255.0

    # ---------------------------------
    # OVERLAY CAM
    # ---------------------------------

    visualization = show_cam_on_image(
        rgb_img,
        grayscale_cam,
        use_rgb=True,
        # image_weight=0.82
        # image_weight=0.70
        # image_weight=0.65
    )

    return visualization