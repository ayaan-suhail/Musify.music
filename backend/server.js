const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// ensure uploads folder exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// multer config
const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// serve uploaded songs
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// upload endpoint
app.post("/upload", upload.single("song"), (req, res) => {
  res.json({
    file: req.file.filename,
    url: `http://localhost:5000/uploads/${req.file.filename}`,
  });
});

// get all uploaded songs
app.get("/songs", (req, res) => {
  const files = fs.readdirSync(uploadDir);
  const songs = files.map((file) => ({
    file,
    song: `http://localhost:5000/uploads/${file}`,
  }));
  res.json(songs);
});
app.delete("/songs/:name", (req, res) => {
  const filePath = path.join(uploadDir, req.params.name);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "File not found" });
  }

  fs.unlinkSync(filePath);
  res.json({ success: true });
});


app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
