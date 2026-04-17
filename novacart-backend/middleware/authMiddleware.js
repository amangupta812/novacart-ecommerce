const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }
};

module.exports = protect;
// ```javascript
// /**
//  * Middleware to restrict access to admin users only.
//  * This should be used after the 'protect' middleware to ensure req.user is populated.
//  */
// const admin = (req, res, next) => {
//   // Check if the user object exists and has the 'admin' role
//   if (req.user && req.user.role === "admin") {
//     next(); // User is authorized, proceed to the next middleware/controller
//   } else {
//     // Return 403 Forbidden if the user is not an admin
//     res.status(403).json({ message: "Not authorized as an admin" });
//   }
// };

// module.exports = { protect, admin };
// ```
