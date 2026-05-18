import "./UploadPage.css";
import { useState } from "react";
import axios from "axios";
// import Cropper from "react-easy-crop";
import { motion } from "framer-motion";

function UploadPage() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  // const [crop, setCrop] = useState({ x: 0, y: 0 });
  // const [zoom, setZoom] = useState(1);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // const analyze = async () => {

  //   const formData = new FormData();
  //   formData.append("image", image);
  //   formData.append("username", localStorage.getItem("user"));
  //   formData.append("type", "predict");
  //   formData.append("prediction_mode", "Upload Image");

  //   const res = await axios.post("http://localhost:3001/analyze", formData);

  //   setResult(res.data);
  // };

  const analyze = async () => {
    try {

      setLoading(true);
      const formData = new FormData();
      formData.append("image", image);
      formData.append("username", localStorage.getItem("user"));
      formData.append("type", "predict");
      formData.append("prediction_mode", "Upload Image");

      const res = await axios.post(
        "http://localhost:3001/analyze",
        formData
      );
      setResult(res.data);
    }

    finally {
      setLoading(false);
    }
  };

  const getRecommendation = (stage) => {
    switch (stage) {
      case "Stage-1": return "Relieve pressure regularly";
      case "Stage-2": return "Keep wound clean";
      case "Stage-3": return "Medical attention needed";
      case "Stage-4": return "Immediate care required";
      default: return "";
    }
  };

  const fadeLeft = {
    hidden: {
      opacity: 0,
      x: -100
    },
    visible: {
      opacity: 1,
      x: 0,
      delay: 1.2,
      transition: {
        duration: 1.2
      }
    }
  };

  const imageAnimation = {
    hidden: {
      opacity: 0,
      scale: 0.7,
      rotate: -8
    },

    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,

      transition: {
        duration: 1.2,

        // IMPORTANT
        when: "beforeChildren",

        // children start AFTER image animation
        delayChildren: 1.2,

        // heading + para together
        staggerChildren: 0
      }
    }
  };

  return (
    <div className="upload-page">

      <motion.div className="hero-u" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={imageAnimation}>
        <div className="hero-u-content">
          <h1 className="typing-effect">Pressure Ulcer Stage Prediction by Uploading an Image</h1>
          <motion.p
            variants={fadeLeft}
          >
            Upload a pressure ulcer image to receive an AI-powered stage
            prediction along with confidence scoring, severity assessment,
            and clinical recommendations. The system analyzes wound features
            in real-time to assist in faster, more accurate, and explainable
            ulcer stage identification for healthcare support.
          </motion.p>
        </div>
      </motion.div>

      <h2 className="typing-effect" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>Upload an Image</h2>

      <div className="upload-u-box">
        <label className="upload-u-area">
          <input type="file" onChange={handleImage} hidden />
          <div className="upload-u-content">
            {preview ? (
              <img
                className="preview-u"
                src={preview}
                alt="Selected preview"
              />
            ) : (
              <>
                <i className="fa-regular fa-file upload-u-icon"></i>
                <h3>Upload Pressure Ulcer Image here</h3>
                <p><span>upload here</span></p>
              </>
            )}
          </div>
        </label>

        <button className="landing-u-btn" onClick={analyze}>Analyze</button>
        {loading && (
          <div className="loading-box-u">
            <div className="loader-u"></div>
            <p>Analyzing Pressure Ulcer Image...</p>
          </div>
        )}

      </div>

      {/* <div className="camera-box">
        {!image ? (
          <>
            <Webcam ref={webcamRef} screenshotFormat="image/jpeg" />
          </>
        ) : (
          <>
            <img src={image} className="preview-c" alt="Captured preview" />
          </>
        )}
        {!image ? (
          <>
            <button className="landing-c-btn" onClick={capture}>Capture</button>
          </>
        ) : (
          <>
            <p style={{ color: "green", fontSize: "small", fontWeight: "bold", margin: "20px" }}>Image Captured!</p>
            <button className="landing-c-btn" onClick={analyze}>Analyze</button>
          </>
        )}
      </div> */}

      {/* <input type="file" onChange={handleImage} />

      {preview && (
        <div style={{ position: "relative", width: "300px", height: "300px", margin: "auto" }}>
          <Cropper
            image={preview}
            crop={crop}
            zoom={zoom}
            onCropChange={setCrop}
            onZoomChange={setZoom}
          />
        </div>
      )
      }

      <button onClick={analyze}>Analyze</button> */}

      {result && (
        <div className="result-box-u">
          <div className="result-u">
            <img src={`http://localhost:5000${result.gradcam}`} alt="gradcam" />

            {/* <div className="details"> */}
            <div>
              <p><b>Stage:</b> {result.stage}</p>
              <p><b>Confidence:</b> {result.confidence}</p>
              <p><b>Risk:</b> {result.risk}</p>
              <p><b>Recommendation:</b> {getRecommendation(result.stage)}</p>
            </div>
            {/* </div> */}
          </div>
          <p style={{ color: "red", textAlign: "justify" }}>⚠️ Disclaimer: The prediction results generated by this AI system are
            intended only for supportive and educational purposes and should
            not be considered a final medical diagnosis. Although the model is
            trained to identify pressure ulcer stages with high accuracy,
            results may vary depending on image quality and clinical conditions.
            Users are strongly advised to consult qualified healthcare
            professionals or specialized doctors for proper medical evaluation,
            diagnosis, and treatment confirmation.</p>
        </div>
      )}
    </div>
  );
}

export default UploadPage;