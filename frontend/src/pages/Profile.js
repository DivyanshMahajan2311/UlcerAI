import "./Profile.css";
import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";

function Profile() {

  const user = localStorage.getItem("user");

  const isGuest =
    user.startsWith("Guest_");

  const [history, setHistory] = useState([]);
  const [mode, setMode] = useState("predict");
  // const [setProfilePic] = useState(null);
  const [profilePic, setProfilePic] = useState("");
  const [userData, setUserData] = useState({});

  const fetchUser = async () => {
    const res = await axios.get(`http://localhost:3001/user/${user}`);
    setUserData(res.data);
  };

  const fetchHistory = async () => {
    const res = await axios.get(`http://localhost:3001/history/${user}`);
    setHistory(res.data);
  };

  // useEffect(() => {
  //   fetchHistory();
  //   fetchUser();
  //   // eslint-disable-next-line
  // }, []);

  useEffect(() => {
    if (!isGuest) {
      fetchHistory();
      fetchUser();
    }
    // eslint-disable-next-line
  }, []);

  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:3001/delete/${id}`);
    fetchHistory();
  };

  // const uploadProfile = async (e) => {
  //   const file = e.target.files[0];

  //   const form = new FormData();
  //   form.append("image", file);
  //   form.append("username", user);

  //   const res = await axios.post("http://localhost:3001/upload-profile", form);

  //   setProfilePic(res.data.path);
  // };

  const uploadProfile = async (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const form = new FormData();

    form.append("image", file);

    form.append("username", user);

    try {

      const res = await axios.post(
        "http://localhost:3001/upload-profile",
        form,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      // Update image instantly
      setProfilePic(res.data.path);

      // Refresh user data
      fetchUser();

    }

    catch (err) {

      console.log(err);

      alert("Failed to upload profile picture");

    }
  };

  const getBase64FromUrl = async (url) => {

    const data = await fetch(url);

    const blob = await data.blob();

    return new Promise((resolve) => {

      const reader = new FileReader();

      reader.readAsDataURL(blob);

      reader.onloadend = () => {
        resolve(reader.result);
      };

    });
  };

  const downloadPDF = async (item) => {

    const doc = new jsPDF();

    // ---------------------------------
    // PAGE BORDER
    // ---------------------------------

    doc.setDrawColor(0, 0, 0);

    doc.setLineWidth(0.3);

    doc.setLineDashPattern([3, 3], 0);

    doc.rect(
      10,
      10,
      190,
      277
    );

    // Reset line style
    doc.setLineDashPattern([], 0);

    // ---------------------------------
    // TITLE
    // ---------------------------------

    if (item.type === "predict") {
      doc.setFontSize(22);
      doc.text("UlcerAI Prediction Report", 20, 20);
    }

    else {
      doc.setFontSize(22);
      doc.text("Grad-CAM Report", 20, 20);
    }

    // ---------------------------------
    // TIMESTAMP
    // ---------------------------------

    doc.setFontSize(12);

    doc.text(
      `Generated On: ${item.timestamp}`,
      20,
      35
    );

    // // ---------------------------------
    // // LOAD ORIGINAL IMAGE
    // // ---------------------------------

    // const originalImg =
    //   `http://localhost:3001/uploads/${item.image}`;

    // // ---------------------------------
    // // LOAD GRADCAM IMAGE
    // // ---------------------------------

    // const gradcamImg =
    //   `http://localhost:5000${item.gradcam}`;

    const originalImg = await getBase64FromUrl(
      `http://localhost:3001/uploads/${item.image}`
    );

    const gradcamImg = await getBase64FromUrl(
      `http://localhost:5000${item.gradcam}`
    );

    // ---------------------------------
    // ADD ORIGINAL IMAGE
    // ---------------------------------

    doc.setFontSize(14);

    doc.text("Original Image", 20, 50);

    doc.addImage(
      originalImg,
      "JPEG",
      20,
      60,
      70,
      70
    );

    // ---------------------------------
    // ADD GRADCAM IMAGE
    // ---------------------------------

    doc.text("Grad-CAM Visualization", 110, 50);

    doc.addImage(
      gradcamImg,
      "JPEG",
      110,
      60,
      70,
      70
    );

    // ---------------------------------
    // PREDICTION DETAILS
    // ---------------------------------

    if (item.type === "predict") {

      doc.setFontSize(16);

      doc.text("Prediction Details", 20, 150);

      doc.setFontSize(12);

      doc.text(
        `Prediction Type: ${item.prediction_mode}`,
        20,
        165
      );

      doc.text(
        `Predicted Stage: ${item.stage}`,
        20,
        175
      );

      doc.text(
        `Confidence: ${(item.confidence * 100).toFixed(2)}%`,
        20,
        185
      );

      doc.text(
        `Risk Severity: ${item.risk}`,
        20,
        195
      );

      doc.text(
        `Recommendation: ${item.recommendation}`,
        20,
        205
      );

      // Disclaimer

      doc.setTextColor(180, 0, 0);

      doc.setFontSize(10);

      doc.text(
        "Disclaimer: The prediction results generated by this AI system are intended only for supportive and educational purposes and should not be considered a final medical diagnosis. Although the model is trained to identify pressure ulcer stages with high accuracy, results may vary depending on image quality and clinical conditions. Users are strongly advised to consult qualified healthcare professionals or specialized doctors for proper medical evaluation, diagnosis, and treatment confirmation.",
        20,
        225,
        { maxWidth: 170 }
      );
    }

    // ---------------------------------
    // SAVE PDF
    // ---------------------------------

    if (item.type === "predict") {
      doc.save("UlcerAI_Prediction_Report.pdf");
    }

    else {
      doc.save("UlcerAI_GradCAM_Report.pdf");
    }
  };

  return (
    <div className="profile-page">

      <div className="profile-header">
        <h2>User's Dashboard</h2>
        <div className="dashboard">
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
            <img
              // src={profilePic ? `http://localhost:3001/${profilePic}` : "https://via.placeholder.com/100"} className="avatar" alt={`${user}'s profile`}
              // src={
              //   userData.profile_pic
              //     ? `http://localhost:3001/${userData.profile_pic}`
              //     : "https://via.placeholder.com/150"
              // }
              src={
                profilePic
                  ? `http://localhost:3001/${profilePic}`
                  : userData.profile_pic
                    ? `http://localhost:3001/${userData.profile_pic}`
                    : "https://via.placeholder.com/150"
              }
              className="avatar"
              alt={`${user}'s profile`}
            />
            {/* <input className="p-pic" type="file" onChange={uploadProfile} /> */}
            {!isGuest && (
              <label className="upload-profile-btn">
                Change Profile Picture
                <input
                  type="file"
                  accept="image/*"
                  onChange={uploadProfile}
                  hidden
                />
              </label>
            )}
          </div>

          <div className="user-info">
            <p style={{ fontSize: "30px", fontWeight: "bold", marginBottom: "30px", marginTop: "0" }}>
              {/* {userData.full_name} */}
              {isGuest
                ? "Guest User"
                : userData.full_name}
            </p>

            {/* <p><b>Username: </b>{user}</p>
            <p><b>Age: </b>{userData.age}</p>
            <p><b>Email: </b>{userData.email}</p>
            <p><b>Phone: </b>{userData.phone}</p> */}

            {isGuest ? (
              <p style={{ color: "gray", width: "300px", lineHeight: "1.8" }}>
                Guest mode is enabled.
                Prediction history, profile data,
                and reports are not stored
                permanently for guest users.
              </p>
            ) : (
              <>
                <p><b>Username: </b>{user}</p>
                <p><b>Age: </b>{userData.age}</p>
                <p><b>Email: </b>{userData.email}</p>
                <p><b>Phone: </b>{userData.phone}</p>
              </>
            )}
          </div>
        </div>
      </div>

      <p className="disclaimer-p">⚠️ Disclaimer: The prediction results generated by this AI system are
        intended only for supportive and educational purposes and should
        not be considered a final medical diagnosis. Although the model is
        trained to identify pressure ulcer stages with high accuracy,
        results may vary depending on image quality and clinical conditions.
        Users are strongly advised to consult qualified healthcare
        professionals or specialized doctors for proper medical evaluation,
        diagnosis, and treatment confirmation.</p>

      <div className="toggle">
        <button onClick={() => setMode("predict")}>Prediction</button>
        <button onClick={() => setMode("gradcam")}>Grad-CAM</button>
      </div>



      <div className="history">
        {/* {history.length === 0 ? ( */}
        {isGuest ? (
          // <p style={{ color: "white", textAlign: "center", textShadow: "1px 1px 3px black" }}>No records found</p>
          <p style={{ color: "white", textAlign: "center", textShadow: "1px 1px 3px black", fontSize: "18px" }}>
            No history is saved for guest users.
          </p>
          // ) : (
        ) : history.length === 0 ? (
          <p style={{ color: "white", textAlign: "center", textShadow: "1px 1px 3px black", fontSize: "18px" }}>
            No records found
          </p>
        ) : (
          history
            .filter(item => item.type === mode)
            .map((item, i) => (

              <div className="history-card" key={i}>
                <div className="left-h">
                  {mode === "predict" && (
                    <>
                      <img className="predict-img" src={`http://localhost:3001/uploads/${item.image}`} alt="" />
                      <img className="predict-img" src={`http://localhost:5000${item.gradcam}`} alt="gradcam" />
                    </>
                  )}
                  {/* {mode === "gradcam" && (
                    // <img src={`http://localhost:3001/uploads/${item.gradcam}`} alt="" />
                    <img className="grad-img" src={`http://localhost:5000${item.gradcam}`} alt="" />
                  )} */}
                  {mode === "gradcam" && (
                    <>
                      <img className="predict-img" src={`http://localhost:3001/uploads/${item.image}`} alt="original" />
                      <img className="predict-img" src={`http://localhost:5000${item.gradcam}`} alt="gradcam" />
                    </>
                  )}
                </div>

                <div className={`right-h  ${mode === "gradcam" ? "gradcam-layout" : ""}`}>
                  <div className="p-details">
                    {/* <div className="p-details"> */}
                    {mode === "predict" && (
                      <>
                        <p className="mode">{item.prediction_mode}</p>
                        <p style={{ color: "gray", fontSize: "14px", marginBottom: "30px" }}>{item.timestamp}</p>
                        <p><b>Predicted Stage:</b> {item.stage}</p>
                        <p><b>Confidence:</b> {(item.confidence * 100).toFixed(2)}%</p>
                        <p><b>Risk Severity:</b> {item.risk}</p>
                        <p><b>Recommendation:</b> {item.recommendation}</p>
                      </>
                    )}

                    {mode === "gradcam" && (
                      <>
                        <p className="mode">Grad-CAM Visualization</p>
                        <p style={{ color: "gray", fontSize: "14px" }}>{item.timestamp}</p>
                      </>
                    )}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", margin: "auto", gap: "10px" }}>
                    <button className="btn-h" onClick={() => downloadPDF(item)}>
                      Download Report
                    </button>

                    <button className="btn-d" onClick={() => deleteItem(item.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

export default Profile;