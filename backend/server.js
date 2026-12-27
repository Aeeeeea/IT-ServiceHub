const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./database-pg");
const authRoutes = require("./routes/auth");
const ticketRoutes = require("./routes/tickets");
const userRoutes = require("./routes/users");
const commentRoutes = require("./routes/comments");
const notificationRoutes = require("./routes/notifications");
const knowledgeBaseRoutes = require("./routes/knowledgebase");
const alertRoutes = require("./routes/alerts");

const app = express();
const PORT = process.env.PORT || 5001;

// ==========================================
// MIDDLEWARE & CORS
// ==========================================

app.use(
  cors({
    origin: true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  })
);

app.options(/.*/, cors());

app.use(express.json());

// Serve ticket attachments.
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==========================================
// HEALTH CHECK
// ==========================================

app.get("/", (req, res) => {
  res.json({
    message: "IT ServiceHub API is running.",
  });
});

// ==========================================
// ROUTES
// ==========================================

app.use("/api/auth", authRoutes);
app.use("/api/tickets", ticketRoutes);
app.use("/api/users", userRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/knowledge-base", knowledgeBaseRoutes);
app.use("/api/alerts", alertRoutes);

// ==========================================
// GET SINGLE USER BY ID
// ==========================================

app.get("/api/users/:id", async (req, res) => {
  try {
    const result = await db.query(
      `
        SELECT
          id,
          name,
          email,
          role,
          created_at
        FROM users
        WHERE id = $1
      `,
      [req.params.id]
    );

    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.json(user);
  } catch (error) {
    console.error("Failed to load user:", error);

    res.status(500).json({
      message: "Failed to load user.",
    });
  }
});

// ==========================================
// 404 HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found.",
  });
});

// ==========================================
// GLOBAL ERROR HANDLER
// ==========================================

app.use((error, req, res, next) => {
  console.error("Server error:", error);

  res.status(500).json({
    message: error.message || "Internal server error.",
  });
});

// ==========================================
// START SERVER AFTER DATABASE CHECK
// ==========================================

db.query("SELECT 1")
  .then(() => {
    console.log("Neon PostgreSQL connection verified.");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`IT ServiceHub API running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Could not connect to Neon PostgreSQL:", error.message);
    process.exit(1);
  });
