import "./GradcamPage.css";
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function GradcamPage() {

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [gradcam, setGradcam] = useState(null);
  const [loading, setLoading] = useState(false);

  const handle = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // const generate = async () => {

  //   const form = new FormData();
  //   form.append("image", image);
  //   form.append("username", localStorage.getItem("user"));
  //   form.append("type", "gradcam");

  //   const res = await axios.post("http://localhost:3001/analyze", form);
  //   // const res = await axios.post("http://localhost:5000/predict", form);
  //   console.log(res.data);
  //   console.log("Response:", res.data);

  //   setGradcam(res.data.gradcam);
  // };

  const generate = async () => {

    try {
      setLoading(true);
      const form = new FormData();
      form.append("image", image);
      form.append(
        "username",
        localStorage.getItem("user")
      );
      form.append("type", "gradcam");
      const res = await axios.post(
        "http://localhost:3001/analyze",
        form
      );
      setGradcam(res.data.gradcam);
    }

    finally {
      setLoading(false);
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
    <div className="gradcam-page">

      <motion.div className="hero-g" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={imageAnimation}>
        <div className="hero-g-content">
          <h1 className="typing-effect">Grad-CAM Visualization</h1>
          <motion.p
            variants={fadeLeft}
          >
            An explainable AI visualization system designed to
            highlight the critical wound regions influencing the
            deep learning model’s prediction. Grad-CAM helps in
            understanding how the AI analyzes pressure ulcer images,
            improving transparency, interpretability, and trust in
            the prediction process for healthcare applications.
          </motion.p>

          <motion.ul className="hero-g-points" variants={fadeLeft}>
            <li>
              Visualizes important ulcer regions used by the AI model.
            </li>

            <li>
              Generates heatmap-based attention maps using Grad-CAM.
            </li>

            <li>
              Supports explainable analysis for uploaded wound images.
            </li>

            <li>
              Helps identify tissue damage, inflammation, and severity.
            </li>

            <li>
              Improves transparency and reliability of AI predictions.
            </li>

            <li>
              Assists clinicians in understanding model decision-making.
            </li>

          </motion.ul>
        </div>
      </motion.div>

      <h2 className="typing-effect" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>Grad-CAM Visualization</h2>

      <div className="grad-options">
        <div className="grad-box">
          <label className="upload-area">
            <input
              type="file"
              onChange={handle}
              hidden
            />
            <div className="upload-content">
              {preview ? (
                <img
                  className="preview"
                  src={preview}
                  alt="Selected preview"
                // style={{ width: "100%", borderRadius: "12px", objectFit: "cover" }}
                />
              ) : (
                <>
                  <i className="fa-regular fa-file upload-icon"></i>
                  <h3>Upload Pressure Ulcer Image here</h3>
                  <p><span>upload here</span></p>
                </>
              )}
            </div>
          </label>

          <button className="landing-g-btn" onClick={generate}>
            Generate Gradcam
          </button>
        </div>

        <div className="grad-box-r">
          {gradcam ? (
            <img
              className="grad"
              src={`http://localhost:5000${gradcam}`}
              alt="Grad-cam Pic"
            />
          ) : (
            <div className="grad-placeholder">
              <div className="grad-placeholder-content">
                <i className="fa-solid fa-wave-square grad-icon"></i>
                <p>
                  Generated Grad-CAM visualization will appear here
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      {loading && (
        <div className="loading-box-g">
          <div className="loader-g"></div>
          <p>Generating Grad-CAM Visualization...</p>
        </div>
      )}
    </div>
  );
}

export default GradcamPage;