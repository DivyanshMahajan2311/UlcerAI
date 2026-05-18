import "./Footer.css";
import { useNavigate } from "react-router-dom";

function Footer() {

    const navigate = useNavigate();

    return (
        <div className="footer">

            {/* TOP SECTION
      <div className="footer-top">
        <h2>Stay Updated with UlcerAI</h2>

        <div className="subscribe">
          <input placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div> */}

            {/* MAIN FOOTER */}
            <div className="footer-main">

                <div className="footer-col">
                    <h3>UlcerAI</h3>
                    <p>
                        AI-powered system for pressure ulcer detection and classification,
                        helping improve early diagnosis and patient care.
                    </p>
                </div>

                <div className="footer-col">
                    <h3>Navigation</h3>
                    <li onClick={() => navigate("/about")}>Home</li>
                    <li onClick={() => navigate("/predict")}>Predict</li>
                    <li onClick={() => navigate("/upload")}>Upload Image</li>
                    <li onClick={() => navigate("/camera")}>Real-Time Capture</li>
                    <li onClick={() => navigate("/gradcam")}>Grad-CAM</li>
                    <li onClick={() => navigate("/profile")}>Profile</li>
                </div>

                {/* <div className="footer-col">
                    <h3>Technologies</h3>
                    <p>Swin Transformer</p>
                    <p>Grad-CAM</p>
                    <p>React.js</p>
                    <p>Node.js</p>
                    <p>SQLite3</p>
                </div> */}

                <div className="footer-col">
                    <h3>Contact</h3>
                    <li>Address: xxxx</li>
                    <li>Email: abcd@gmail.com</li>
                    <li>Contact: 9876543210</li>
                    <li>Location: India</li>
                </div>

            </div>

            {/* BOTTOM */}
            <div className="footer-bottom">
                Copyright © UlcerAI 2026 | All Rights Reserved
            </div>

        </div>
    );
}

export default Footer;