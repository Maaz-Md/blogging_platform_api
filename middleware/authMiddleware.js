const jwt = require("jsonwebtoken");


const authMiddleware = async (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "No token provided"
            })
        }

        // extract token from headers
        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();


    } catch (error) {

        if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                message: 'Token has expired, Please login again'
            });
        }  
        
        if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                 message: 'Invalid token'
            });
        }

        res.status(500).json({
            message: 'Internal server error'
        });
    }
       
}

module.exports = authMiddleware;