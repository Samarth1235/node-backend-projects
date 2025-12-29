const jwt = require('jsonwebtoken')

const authMiddleware = (req, res, next) => {

  const authHeader = req.headers['authorization'];
  console.log("Authorization header:", authHeader);

  // Extract token from header if exists
  const token = authHeader && authHeader.split(" ")[1];

  // Check if token is missing
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided."
    });
  }

//decode token to verify the authenticity 
  try{
    const decodedTokenInfo = jwt.verify(token , process.env.JWT_SECRET_KEY);
    console.log(decodedTokenInfo);

    req.userInfo = decodedTokenInfo;
    next();
  }
  
  catch(e){
    return res.status(500).json({
      success: false,
      message: "Token provided is not valid"
    });
  }

  
};

module.exports = authMiddleware;


//here we are getting token generated at the time of login
//we verify that if token is correct print welcome 
// otherwise access denied 