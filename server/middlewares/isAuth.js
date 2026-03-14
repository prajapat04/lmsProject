import jwt from 'jsonwebtoken';


const isAuth = async (req, res, next) => {
   try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
    req.id = decoded.userId;
    next();
   } catch (error) {
    console.error(error);
   }
}

export default isAuth;