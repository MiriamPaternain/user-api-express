module.exports = function authMiddleware(req, res, next) {
  const password = req.headers['x-api-password'];

  if (!password) {
    return res.status(401).json({
      success: false,
      error: 'Password header missing',
    });
  }

  if (password !== process.env.API_PASSWORD) {
    return res.status(403).json({
      success: false,
      error: 'Invalid password',
    });
  }

  next();
};
