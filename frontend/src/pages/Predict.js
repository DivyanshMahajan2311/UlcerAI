import "./Predict.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Predict() {

  const navigate = useNavigate();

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
    <div className="predict-home">

      <motion.div className="hero-p" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={imageAnimation}>
        <div className="hero-p-content">
          <h1 className="typing-effect">Pressure Ulcer Stages Prediction</h1>
          <motion.p
            variants={fadeLeft}
          >
            An AI-powered intelligent healthcare system designed for
            early pressure ulcer assessment and clinical support.
            The system analyzes wound images using deep learning
            techniques to accurately classify ulcer severity,
            provide confidence-based predictions, and assist in
            faster medical decision-making.
          </motion.p>

          <motion.ul className="hero-p-points" variants={fadeLeft}>
            <li>
              AI-powered pressure ulcer stage detection and analysis.
            </li>

            <li>
              Supports both <i>Uploaded Image Prediction </i>
              and <i>Real-time Camera-based Prediction</i>.
            </li>

            <li>
              Accurate stage classification with confidence scoring.
            </li>

            <li>
              Risk severity estimation with clinical recommendations.
            </li>

            <li>
              Explainable AI outputs using Grad-CAM visualization.
            </li>

            <li>
              Helps healthcare professionals in early diagnosis,
              monitoring, and treatment planning.
            </li>
          </motion.ul>
        </div>
      </motion.div>

      <h1 className="typing-effect" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>Choose Prediction Method</h1>

      <div className="options">

        <motion.div className="card-p" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeLeft}>
          <motion.h2 variants={fadeLeft}>By Uploading an Image</motion.h2>
          <motion.p variants={fadeLeft}>
            The Upload Image feature allows users to analyze previously captured wound images using the AI-powered pressure ulcer classification system. Users can simply upload an ulcer image from their device, and the model processes it to predict the ulcer stage with confidence scoring, risk severity analysis, and clinical recommendations. This feature is especially useful for medical record analysis, remote patient monitoring, and comparative assessment of wound progression over time.
          </motion.p>
          <motion.p variants={fadeLeft}>
            The system also generates Grad-CAM visualizations to highlight the regions of the wound that influenced the AI model’s decision, improving transparency and interpretability of predictions for healthcare professionals.
          </motion.p>
          <div>
            <motion.button variants={fadeLeft} className="landing-p-btn" onClick={() => navigate("/upload")}>
              Go to Upload Image Prediction Page →
            </motion.button>
          </div>
        </motion.div>

        <motion.div className="card-p" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeLeft}>
          <motion.h2 variants={fadeLeft}>By Capturing a Real-time Image</motion.h2>
          <motion.p variants={fadeLeft}>The Real-Time Prediction feature enables live ulcer stage assessment directly through the system camera. Users can capture wound images instantly, allowing immediate AI-based analysis without manually uploading files. This helps in rapid bedside screening, quick clinical evaluation, and real-time monitoring during patient examination.</motion.p>
          <motion.p variants={fadeLeft}>
            The feature provides instant stage prediction, confidence score, severity assessment, recommendations, and explainable Grad-CAM visualization, making the system more interactive, efficient, and suitable for practical healthcare environments.</motion.p>
          <div>
            <motion.button variants={fadeLeft} className="landing-p-btn" onClick={() => navigate("/camera")}>
              Go to Real-time Image Prediction Page →
            </motion.button>
          </div>
        </motion.div>

      </div>

      {/* <p className="back" onClick={() => navigate("/about")}>
        ← Back to Main Page
      </p> */}

    </div>
  );
}

export default Predict;











// import "./Predict.css";
// import { useNavigate } from "react-router-dom";

// function Predict() {

//   const navigate = useNavigate();

//   return (
//     <div className="predict-home">

//       <h1 style={{ textAlign: "center", marginBottom: "40px", textShadow: "1px 1px 2px white" }}>Select Prediction Method</h1>

//       <div className="options">

//         <div className="option-card" onClick={() => navigate("/upload")}>
//           <h4>📤 Upload a Photo</h4>
//           <p>Select an image from your device</p>
//         </div>

//         <div className="option-card" onClick={() => navigate("/camera")}>
//           <h4>📷 Capture in Real-time</h4>
//           <p>Use your camera for capturing live image</p>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default Predict;