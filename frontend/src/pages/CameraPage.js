import "./CameraPage.css";
import Webcam from "react-webcam";
import { useRef, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function CameraPage() {

  const webcamRef = useRef(null);
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // const [preview, setPreview] = useState(null);

  // const handle = (e) => {
  //   const file = e.target.files[0];
  //   setImage(file);
  //   setPreview(URL.createObjectURL(file));
  // };

  const capture = () => {
    const screenshot = webcamRef.current.getScreenshot();
    setImage(screenshot);
  };

  // const analyze = async () => {

  //   const blob = await fetch(image).then(res => res.blob());
  //   const formData = new FormData();
  //   formData.append("image", blob);
  //   formData.append("username", localStorage.getItem("user"));
  //   formData.append("type", "predict");
  //   formData.append("prediction_mode", "Real-Time Image Capture");

  //   const res = await axios.post("http://localhost:3001/analyze", formData);

  //   setResult(res.data);
  // };

  const analyze = async () => {

    try {
      setLoading(true);
      const blob = await fetch(image).then(res => res.blob());
      const formData = new FormData();
      formData.append("image", blob);
      formData.append(
        "username",
        localStorage.getItem("user")
      );

      formData.append("type", "predict");
      formData.append(
        "prediction_mode",
        "Real-Time Image Capture"
      );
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
    <div className="camera-page">

      <motion.div className="hero-rt" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={imageAnimation}>
        <div className="hero-rt-content">
          <h1 className="typing-effect">Pressure Ulcer Stage Prediction by Capturing a Real-Time Image</h1>
          <motion.p
            variants={fadeLeft}
          >
            Captures a real-time image of a pressure ulcer to provide us an AI-powered stage
            prediction along with confidence scoring, severity assessment,
            and clinical recommendations. The system analyzes wound features
            in real-time to assist in faster, more accurate, and explainable
            ulcer stage identification for healthcare support.
          </motion.p>
        </div>
      </motion.div>

      <h2 className="typing-effect" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>Real-Time Image Capture</h2>

      <div className="camera-box">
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
            {loading && (
              <div className="loading-box-c">
                <div className="loader-c"></div>
                <p>Processing Real-Time Prediction...</p>
              </div>
            )}
          </>
        )}
      </div>

      {result && (
        <div className="result-box-c">
          <div className="result-c">
            <img src={`http://localhost:5000${result.gradcam}`} alt="Gradient visualization of analysis result" />
            <div>
              <p><b>Stage:</b> {result.stage}</p>
              <p><b>Confidence:</b> {result.confidence}</p>
              <p><b>Risk:</b> {result.risk}</p>
              <p><b>Recommendation:</b> {getRecommendation(result.stage)}</p>
            </div>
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

export default CameraPage;