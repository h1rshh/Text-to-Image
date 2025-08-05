// middlewares/auth.js

import jwt from 'jsonwebtoken';

const userAuth = async (req, res, next) => {
  // 1. Get token from the standard 'Authorization' header
  const authHeader = req.headers.authorization;

  // 2. Check if the header exists and is in the correct format ('Bearer TOKEN')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // Send a 401 Unauthorized status code for authentication errors
    return res.status(401).json({ success: false, message: 'Not Authorized. Token not found.' });
  }

  try {
    // 3. Extract the token from the header
    const token = authHeader.split(' ')[1];

    // Verify the token
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach user ID to the request object (best practice)
    req.user = { id: tokenDecode.id };

    next(); // If everything is successful, proceed to the next function

  } catch (error) {
    console.error("Authentication Error:", error.message);
    // Send a 401 status for invalid/expired tokens
    return res.status(401).json({ success: false, message: 'Not Authorized. Invalid Token.' });
  }
};

export default userAuth;