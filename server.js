const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const app = express();
const root = __dirname;
const dataFile = path.join(root, "data.json");
const uploadRoot = path.join(root, "assets", "uploads");

fs.mkdirSync(uploadRoot, { recursive: true });

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => callback(null, uploadRoot),
  filename: (_request, file, callback) => {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    const allowedImages = ["image/jpeg", "image/png", "image/webp"];
    const allowedPdfs = ["application/pdf"];
    const allowedPresentations = [
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation"
    ];
    if ([...allowedImages, ...allowedPdfs, ...allowedPresentations].includes(file.mimetype)) {
      callback(null, true);
    } else {
      callback(new Error("Unsupported file type."));
    }
  }
});

function readData() {
  return JSON.parse(fs.readFileSync(dataFile, "utf8"));
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function removeUploadedFile(fileUrl) {
  if (!fileUrl || !fileUrl.startsWith("/assets/uploads/")) return;
  const filePath = path.join(root, fileUrl.replace(/^\//, ""));
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

function requireAdmin(request, response, next) {
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const header = request.headers.authorization || "";
  if (!header.startsWith("Basic ")) return response.status(401).send("Unauthorized");
  const [username, suppliedPassword] = Buffer.from(header.slice(6), "base64").toString().split(":");
  if (username === "admin" && suppliedPassword === password) return next();
  return response.status(401).send("Unauthorized");
}

app.use(express.static(root));
app.use("/assets/uploads", express.static(uploadRoot));

app.get("/api/content", (_request, response) => {
  response.json(readData());
});

app.post("/api/projects", requireAdmin, upload.fields([
  { name: "image", maxCount: 1 },
  { name: "ppt", maxCount: 1 },
  { name: "pdf", maxCount: 1 }
]), (request, response) => {
  const data = readData();
  const project = {
    id: crypto.randomUUID(),
    name: request.body.name?.trim(),
    description: request.body.description?.trim(),
    image: request.files.image ? `/assets/uploads/${request.files.image[0].filename}` : "",
    ppt: request.files.ppt ? `/assets/uploads/${request.files.ppt[0].filename}` : "",
    pdf: request.files.pdf ? `/assets/uploads/${request.files.pdf[0].filename}` : ""
  };
  if (!project.name || !project.description) {
    return response.status(400).json({ error: "Project name and description are required." });
  }
  data.projects.unshift(project);
  writeData(data);
  response.status(201).json(project);
});

app.post("/api/certificates", requireAdmin, upload.single("pdf"), (request, response) => {
  const data = readData();
  const certificate = {
    id: crypto.randomUUID(),
    name: request.body.name?.trim(),
    pdf: request.file ? `/assets/uploads/${request.file.filename}` : ""
  };
  if (!certificate.name || !certificate.pdf) {
    if (request.file) removeUploadedFile(certificate.pdf);
    return response.status(400).json({ error: "Certificate name and PDF are required." });
  }
  data.certificates.unshift(certificate);
  writeData(data);
  response.status(201).json(certificate);
});

app.delete("/api/projects/:id", requireAdmin, (request, response) => {
  const data = readData();
  const project = data.projects.find((item) => item.id === request.params.id);
  if (!project) return response.status(404).json({ error: "Project not found." });
  data.projects = data.projects.filter((item) => item.id !== request.params.id);
  writeData(data);
  removeUploadedFile(project.image);
  removeUploadedFile(project.ppt);
  removeUploadedFile(project.pdf);
  response.json({ success: true });
});

app.delete("/api/certificates/:id", requireAdmin, (request, response) => {
  const data = readData();
  const certificate = data.certificates.find((item) => item.id === request.params.id);
  if (!certificate) return response.status(404).json({ error: "Certificate not found." });
  data.certificates = data.certificates.filter((item) => item.id !== request.params.id);
  writeData(data);
  removeUploadedFile(certificate.pdf);
  response.json({ success: true });
});

app.use((error, _request, response, _next) => {
  response.status(400).json({ error: error.message || "Unable to process upload." });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Portfolio CMS running at http://localhost:${port}`));
