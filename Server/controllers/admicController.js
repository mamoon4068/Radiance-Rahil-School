import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password ||
    password.length > 72
  ) {
    return res.status(400).json({
      message: "Valid email and password are required",
    });
  }

  const validPassword = await bcrypt.compare(
    password,
    process.env.ADMIN_PASSWORD_HASH
  );

  if (
    email.trim().toLowerCase() !==
      process.env.ADMIN_EMAIL.toLowerCase() ||
    !validPassword
  ) {
    return res.status(401).json({
      message: "Invalid email or password",
    });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    {
      subject: process.env.ADMIN_EMAIL,
      expiresIn: "2h",
      algorithm: "HS256",
    }
  );

  res.status(200).json({
    success: true,
    message: "Login successful",
    token,
  });
};