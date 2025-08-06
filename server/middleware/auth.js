import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(403).json({ error: 'Token missing' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    req.userId = decoded.id;
    next();
    

  } catch(error) {
    console.error("JWT Error:", error.message);
    res.status(401).json({ error: 'Invalid token' });
    console.log("Auth Header:", req.headers.authorization);

  }
};
