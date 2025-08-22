// utilis/auth.js
import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  try {
    const token =
      req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res
        .status(401)
        .json({ message: "No token ,authorization denied " });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Access denied admin only my G" });
    }
    req.user = decoded;
    next()
    //console.log("this is decoded info from header", req.user.firstName);
  } catch (error) {
    console.error("error decoding token", error);
  }
};

export const verifyWorker = (req, res, next) => {
  try {
    const token =
      req.cookies?.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res
        .status(401)
        .json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Accept both worker and admin roles (admin sometimes tests worker endpoints)
    if (!["worker", "admin"].includes(decoded.role)) {
      return res.status(403).json({ message: "Access denied" });
    }

    // normalize names: some tokens may contain workerId under id or workerId
    req.user = {
      workerId: decoded.workerId || decoded.id,
      role: decoded.role,
    };
    next();
  } catch (err) {
    console.error("verifyWorker error:", err);
    res.status(401).json({ message: "Invalid token" });
  }
};
