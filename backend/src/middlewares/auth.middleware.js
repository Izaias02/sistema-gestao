const jwt = require('jsonwebtoken');

module.exports = (tipo) => {
  return (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) return res.status(401).json({ erro: "Token ausente" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (decoded.tipo !== tipo) {
        return res.status(403).json({ erro: "Acesso negado" });
      }
      req.user = decoded;
      next();
    } catch {
      res.status(401).json({ erro: "Token inválido" });
    }
  };
};
