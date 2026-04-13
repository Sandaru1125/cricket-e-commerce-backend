export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};

export const isVendorOrAdmin = (req, res, next) => {
  if (
    req.user &&
    (req.user.role === "vendor" || req.user.role === "admin")
  ) {
    next();
  } else {
    res.status(403).json({ message: "Vendor or Admin access only" });
  }
};