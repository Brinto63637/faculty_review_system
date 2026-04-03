export const isAdmin = (req, res, next) => {
  if (req.session.role === "admin") return next();
  res.status(403).send("Access Denied");
};
