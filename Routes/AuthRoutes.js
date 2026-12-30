import express from "express";
import pgclient from "../db.js";

const router = express.Router();
router.post("/signup", async (req, res) => {
  const { email, password_hash, role, full_name, phone } = req.body;

  const exists = await pgclient.query(
    "SELECT * FROM users WHERE email = $1", [email]
  );

  if (exists.rows.length > 0)
    return res.status(400).json({ message: "User already exists" });

  const result = await pgclient.query(
    "INSERT INTO users (email, password_hash, role, full_name, phone) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [email, password_hash, role, full_name , phone]
  );

  res.status(201).json({ user: result.rows[0] });
});


router.post("/login", async (req, res) => {
  const { email, password_hash } = req.body;
  const result = await pgclient.query(
    "SELECT * FROM users WHERE email = $1 AND password_hash = $2",
    [email, password_hash]
  );
  if (result.rows.length === 0) {
    return res.status(401).json({ message: "Invalid email or password" });

  }
  res.json({ user: result.rows[0] });
});
export default router;