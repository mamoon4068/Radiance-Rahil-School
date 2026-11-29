import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Admin login required",
    });
  }

  const token = authorization.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
    const adminEmail = process.env.ADMIN_EMAIL;

    if (!adminEmail || decoded.role !== "admin" || decoded.sub !== adminEmail) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

export default adminAuth;
