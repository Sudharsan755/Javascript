const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
    const header = req.headers.authorization;

    // token must come as: Authorization: Bearer <token>
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Login required' });
    }

    try {
        const token = header.split(' ')[1];
        req.user = jwt.verify(token, process.env.JWT_SECRET); // { userId, role }
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};

module.exports = auth;