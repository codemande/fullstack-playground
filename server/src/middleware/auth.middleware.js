export const protect = (req, res, next) => {
  // Later: verify JWT here
  const isAuthenticated = false;

  if (!isAuthenticated) {
    return res.status(401).json({ message: "Not authorized" });
  }

  next();
};