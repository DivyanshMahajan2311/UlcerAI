import "./Landing.css";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Landing() {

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

  // const headingAnimation = {
  //   hidden: {
  //     opacity: 0
  //     // width: 0,
  //   },

  //   visible: {
  //     opacity: 1
  //     // width: "100%",

  //     // transition: {
  //     //   duration: 1.2,
  //     //   ease: "easeInOut",
  //     //   delay: 1.2
  //     // }
  //   }
  // };

  return (
    <div>
      <motion.div id="hero" className="hero" initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }} variants={imageAnimation}>
        <div className="hero-content">
          <h1 className="typing-effect">UlcerAI</h1>
          <motion.ul className="hero-points" variants={fadeLeft}>
            <li>AI-powered pressure ulcer stage detection.</li>
            <li>Accurate classification with confidence scoring.</li>
            <li>Risk severity analysis with clinical recommendations.</li>
            <li>Explainable results using Grad-CAM visualization.</li>
          </motion.ul>
        </div>
      </motion.div>

      <motion.div
        id="about"
        className="section"
        variants={imageAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <div style={{ position: "relative", zIndex: 10 }}>
          {/* <h2>About</h2> */}
          <h2 className="typing-effect">About</h2>
          <motion.p
            variants={fadeLeft}>
            Pressure ulcers, also known as bed sores or pressure injuries, are areas of damaged skin and underlying tissue that develop when a person remains in one position for a long time, causing continuous pressure on certain parts of the body. This pressure reduces blood flow to the skin, which is essential for delivering oxygen and nutrients, and over time, the affected tissue begins to break down. These ulcers commonly occur on bony areas such as the back, hips, heels, ankles, and elbows, where the skin is more vulnerable. They are most frequently seen in patients who are bedridden, use wheelchairs, or have limited mobility due to illness, injury, or aging.
          </motion.p>
          <motion.p
            variants={fadeLeft}>
            Pressure ulcers progress through different stages, starting from mild skin discoloration and irritation (Stage-1) to deep wounds that may expose muscles or bones (Stage-4). If not detected and treated early, they can lead to serious complications such as infections, delayed healing, severe pain, and even life-threatening conditions. Prevention and early diagnosis are therefore extremely important in healthcare settings. However, manual assessment can sometimes be inconsistent and time-consuming, especially in busy clinical environments.
          </motion.p>
          <motion.p
            variants={fadeLeft}>
            This is where technology plays a crucial role. By using advanced techniques like deep learning and computer vision, it is possible to assist in accurately identifying and classifying pressure ulcers at an early stage. This project focuses on developing an AI-based system that can analyze images of wounds and predict their stage with high accuracy, helping healthcare professionals make faster and more reliable decisions, ultimately improving patient care and outcomes.
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        id="how"
        className="section"
        variants={imageAnimation}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        <h2 className="typing-effect">How the Project Started?</h2>
        <motion.p
          variants={fadeLeft}>
          While exploring medical image analysis using Deep Learning to solve real-world healthcare problems, we came across pressure ulcers, which are often difficult to monitor consistently and can become severe if not detected early. This led us to think about building a system that could assist in classifying these wounds more accurately and quickly. We began experimenting with Deep Learning models, learning how they interpret visual patterns, and gradually developed this application by combining AI with a practical web interface, which evolved into a meaningful project aimed at supporting early detection and improving patient care.
        </motion.p>
      </motion.div>

      <motion.div id="mission" className="section" variants={imageAnimation} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
        <div style={{ marginBottom: "40px" }} className="mini-card">
          {/* <h3>🌟 Vision</h3> */}
          <h3 className="typing-effect">🌟 Vision</h3>
          <motion.p
            variants={fadeLeft}>
            To create a future where technology actively supports healthcare professionals in making faster and more accurate decisions. The goal is to make advanced AI tools accessible and practical in real-world medical settings. By combining innovation with usability, the vision is to improve early detection and overall patient care. Ultimately, it aims to contribute to a healthcare system that is more efficient, reliable, and patient-focused.
          </motion.p>
        </div>

        <div className="mini-card">
          <h3 className="typing-effect">🎯 Mission</h3>
          <motion.p
            variants={fadeLeft}>
            To develop a reliable and easy-to-use AI-based system that can assist in identifying and classifying pressure ulcers with accuracy. The focus is on simplifying the diagnostic process while maintaining high performance through deep learning techniques. This project aims to bridge the gap between advanced technology and everyday healthcare needs. Through continuous improvement, the mission is to create a solution that is both effective and meaningful in real-world applications.
          </motion.p>
        </div>
      </motion.div>

      <motion.div id="tools" className="section" variants={imageAnimation} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
        <div className="tool-card">
          <h3 className="typing-effect">Techniques & Tools Used</h3>
          <motion.ul className="hero-points" variants={fadeLeft}>
            <li><b>Deep Learning Model: </b>Swin-Transformer</li>
            <li><b>Frontend: </b>React.js</li>
            <li><b>Backend: </b>Node.js & Express</li>
            <li><b>Model Deployment: </b>Flask (Python Framework)</li>
            <li><b>Database: </b>SQLite3</li>
            <li>Grad-CAM Visualization</li>
          </motion.ul>
        </div>

        <div className="tool-card">
          <h3 className="typing-effect">Key Features</h3>
          <motion.ul className="hero-points" variants={fadeLeft}>

            <li>Upload & Real-time Capture based Stage Prediction</li>
            <li>Stage Classification with Confidence</li>
            <li>Risk Severity Analysis</li>
            <li>Prediction History Tracking</li>
            <li>AI Explainability using Grad-CAM</li>
          </motion.ul>
        </div>
      </motion.div>

      <motion.div id="predict" className="section" variants={imageAnimation} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
        {/* <h2>Predict</h2> */}
        <h2 className="typing-effect">
          Prediction of Pressure Ulcer Stages
        </h2>
        <motion.p
          variants={fadeLeft}>
          The Predict module of UlcerAI enables users to accurately identify the stage of pressure ulcers using advanced deep learning techniques. By either uploading an image or capturing one in real time, the system analyzes the wound and provides a detailed classification along with confidence score, risk severity, and clinical recommendations. This feature is designed to assist in early diagnosis, reduce human error, and support timely medical intervention, ultimately improving patient care and treatment outcomes.
        </motion.p>
        <motion.button variants={fadeLeft} className="landing-btn" onClick={() => navigate("/predict")}>
          Start Prediction →
        </motion.button>
      </motion.div>

      <motion.div id="gradcam" className="section" variants={imageAnimation} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
        <h2 className="typing-effect">
          Grad-CAM Visualization
        </h2>
        <motion.p
          variants={fadeLeft}>
          The Grad-CAM Visualization module in UlcerAI enhances the interpretability of the deep learning model by highlighting the specific regions of an image that influence its predictions. Instead of treating the model as a “black box,” this feature provides visual explanations that help users understand why a particular stage classification was made. By overlaying a heatmap on the original image, Grad-CAM makes the decision-making process transparent and more trustworthy, which is especially important in medical applications. This not only aids clinicians in validating AI outputs but also helps users gain confidence in the system’s reliability.
        </motion.p>
        <div>
          <motion.button variants={fadeLeft} className="landing-btn" onClick={() => navigate("/gradcam")}>
            Open Grad-CAM →
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

export default Landing;