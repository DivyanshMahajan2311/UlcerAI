const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const cors = require("cors");

const db = require("./db");

const app = express();
app.use(cors());
app.use("/uploads", express.static("uploads"));

const upload = multer({ dest: "uploads/" });

const getRecommendation = (stage) => {
  switch (stage) {
    case "Stage-1":
      return "Relieve pressure regularly";

    case "Stage-2":
      return "Keep wound clean";

    case "Stage-3":
      return "Medical attention needed";

    case "Stage-4":
      return "Immediate care required";

    default:
      return "";
  }
};

app.post("/analyze", upload.single("image"), async (req, res) => {

  const username = req.body.username;
  const isGuest =
    username.startsWith("Guest_");

  // const imagePath = req.file.path;

  // const imagePath = req.file.filename;
  // const imageName = req.file.filename;

  const imageName = req.file
    ? req.file.filename
    : "";
  const imagePath = `uploads/${imageName}`;

  const type = req.body.type || "predict";

  const predictionMode =
    req.body.prediction_mode || "";

  try {
    const formData = new FormData();
    formData.append("image", fs.createReadStream(imagePath));

    const response = await axios.post("http://localhost:5000/predict", formData, {
      headers: formData.getHeaders()
    });

    const result = response.data;

    const recommendation = getRecommendation(result.stage);

    const timestamp = new Date().toLocaleString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });

    // Save to DB
    if (!isGuest) {

      db.run(
        `INSERT INTO predictions 
        (username, stage, confidence, risk, recommendation, image, gradcam, timestamp, type, prediction_mode)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          username,
          result.stage,
          result.confidence,
          result.risk,
          recommendation,
          imageName,
          result.gradcam,
          timestamp,
          type,
          predictionMode
        ]
      );
    }

    res.json({
      ...result,
      image: imageName
    });

  } catch (err) {
    res.status(500).json({ error: "Prediction failed" });
  }
});

app.use(express.json());

// REGISTER
app.post("/register", upload.single("image"), (req, res) => {
// app.post("/register", (req, res) => {
  // const { username, password } = req.body;
  const { username, password, full_name, age, email, phone } = req.body;

  const profilePic = req.file
    ? req.file.path
    : "";

  if (username.length > 20 || password.length < 8 || password.length > 15) {
    return res.status(400).send("Invalid input");
  }

  // db.run(
  //   "INSERT INTO users(username, password) VALUES (?,?)",
  //   [username, password],

  // db.run(
  //   `INSERT INTO users(username, password, full_name, age, email, phone)
  //   VALUES (?, ?, ?, ?, ?, ?)`,
  //   [username, password, full_name, age, email, phone],

  db.run(
  `INSERT INTO users(
    username,
    password,
    full_name,
    age,
    email,
    phone,
    profile_pic
  )
  VALUES (?, ?, ?, ?, ?, ?, ?)`,
  [
    username,
    password,
    full_name,
    age,
    email,
    phone,
    profilePic
  ],
    (err) => {
      if (err) return res.status(400).send("User exists");
      res.send("Registered");
    }
  );
});

app.get("/user/:username", (req, res) => {
  db.get(
    "SELECT * FROM users WHERE username=?",
    [req.params.username],
    (err, row) => res.json(row)
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=? AND password=?",
    [username, password],
    (err, row) => {
      if (!row) return res.status(401).send("Invalid");

      res.json({ username });
    }
  );
});

// ✅ FIXED HISTORY (PER USER)
app.get("/history/:username", (req, res) => {

  const user = req.params.username;

  db.all(
    "SELECT * FROM predictions WHERE username=? ORDER BY id DESC",
    [user],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
});

app.delete("/delete/:id", (req, res) => {

  const id = req.params.id;

  db.run("DELETE FROM predictions WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

app.post("/upload-profile", upload.single("image"), (req, res) => {

  const username = req.body.username;
  if (username.startsWith("Guest_")) {

    return res.json({
      success: false,
      message:
        "Guest users cannot save profile pictures"
    });

  }
  const path = req.file.path;

  db.run(
    "UPDATE users SET profile_pic=? WHERE username=?",
    [path, username],
    () => res.json({ success: true, path })
  );
});

app.listen(3001, () => console.log("Backend running on 3001"));
