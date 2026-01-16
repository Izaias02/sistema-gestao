const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const router = express.Router();

// LOGIN ADMIN
router.post('/login-admin', async (req, res) => {
  const { login, senha } = req.body;

  const admin = await prisma.admin.findUnique({ where: { login } });
  if (!admin) return res.status(401).json({ erro: "Credenciais inválidas" });

  const valido = await bcrypt.compare(senha, admin.senha);
  if (!valido) return res.status(401).json({ erro: "Credenciais inválidas" });

  const token = jwt.sign(
    { id: admin.id, tipo: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token });
});

// LOGIN ASSESSOR
router.post('/login-assessor', async (req, res) => {
  const { registro, senha } = req.body;

  const assessor = await prisma.assessor.findUnique({ where: { registro } });
  if (!assessor) return res.status(401).json({ erro: "Credenciais inválidas" });

  const valido = await bcrypt.compare(senha, assessor.senha);
  if (!valido) return res.status(401).json({ erro: "Credenciais inválidas" });

  const token = jwt.sign(
    { id: assessor.id, tipo: 'assessor', adminId: assessor.adminId },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token });
});

module.exports = router;
