export default function requireAdmin(_req, res) {
  return res.status(503).json({
    success: false,
    message: "Admin authentication is not configured",
  });
}
