// server/middleware/auth.js
const checkRole = (role) => {
  return (req, res, next) => {
    const roles = req.auth.payload['https://tryhardcomponents.com/roles'] || [];
    
    if (roles.includes(role) || roles.includes('admin')) { // El admin tiene acceso a todo
      next();
    } else {
      res.status(403).json({ message: 'Forbidden: Insufficient role' });
    }
  };
};

module.exports = { checkRole };