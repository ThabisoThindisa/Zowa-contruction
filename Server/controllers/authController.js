const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../config/db");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordByteLimit = 72;

const initializeAuthTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS auth_users (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(254) NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id),
      UNIQUE KEY unique_auth_users_email (email)
    ) ENGINE=InnoDB
  `);
};

const createToken = (user) => jwt.sign(
  { name: user.name, email: user.email },
  process.env.JWT_SECRET,
  { subject: String(user.id), expiresIn: "12h", issuer: "zowa-api" }
);

const register = async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!name || name.length > 100 || !emailPattern.test(email) || email.length > 254) {
    return res.status(400).json({ message: "Enter a valid name and email address." });
  }
  if (Buffer.byteLength(password, "utf8") < 8 || Buffer.byteLength(password, "utf8") > passwordByteLimit) {
    return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.query(
      "INSERT INTO auth_users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, passwordHash]
    );
    const user = { id: result.insertId, name, email };

    return res.status(201).json({
      token: createToken(user),
      user
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    console.error("Registration failed:", error);
    return res.status(500).json({ message: "Unable to create your account right now." });
  }
};

const login = async (req, res) => {
  const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body.password === "string" ? req.body.password : "";

  if (!emailPattern.test(email) || !password || Buffer.byteLength(password, "utf8") > passwordByteLimit) {
    return res.status(400).json({ message: "Enter a valid email address and password." });
  }

  try {
    const [users] = await pool.query(
      "SELECT id, name, email, password_hash FROM auth_users WHERE email = ? LIMIT 1",
      [email]
    );
    const user = users[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }

    return res.status(200).json({
      token: createToken(user),
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (error) {
    console.error("Login failed:", error);
    return res.status(500).json({ message: "Unable to sign in right now." });
  }
};

module.exports = { initializeAuthTable, login, register };
