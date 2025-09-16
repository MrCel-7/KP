import express from "express";
import cors from "cors";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import multer from "multer";
import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// serve file statis
app.use("/uploads", express.static("uploads"));

const JWT_SECRET = process.env.JWT_SECRET;

// --- CONFIG MULTER ---
const upload = multer({ dest: "uploads/" });

// ----------------- AUTH -----------------

// Register
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res.status(400).json({ error: "Email already exists" });

    const hashed = await argon2.hash(password);

    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: role || "sales" },
    });

    res.json({ message: "User registered", user });
  } catch (err) {
    console.error("Register error: ", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await argon2.verify(user.password, password);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ message: "Login success", token, user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ----------------- PROFILE PICTURE -----------------

// Get user detail
app.get("/api/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Upload / Replace profile picture
app.post("/api/user/:id/upload", upload.single("file"), async (req, res) => {
  try {
    const { id } = req.params;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "No file uploaded" });

    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ error: "User not found" });

    // hapus foto lama kalau ada
    if (user.profilePicture) {
      const oldPath = path.join("uploads", user.profilePicture);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    // simpan nama file baru ke db
    const updated = await prisma.user.update({
      where: { id: Number(id) },
      data: { profilePicture: file.filename },
    });

    res.json(updated);
  } catch (err) {
    console.error("Upload error: ", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete profile picture
app.delete("/api/user/:id/picture", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.profilePicture) {
      const oldPath = path.join(process.cwd(), "uploads", user.profilePicture);
      console.log("Deleting files", oldPath);
      if (fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath);
        console.log("File detected: ", oldPath);
      } else {
        console.log("File not found: ", oldPath);
      }

      await prisma.user.update({
        where: { id: Number(id) },
        data: { profilePicture: null },
      });
    }

    res.json({ message: "Profile picture deleted" });
  } catch (err) {
    console.error("Delete error: ", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ----------------- SERVER -----------------
const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
