const express = require('express');
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const auth = require('../middlewares/auth.middleware');

const prisma = new PrismaClient();
const router = express.Router();

router.post('/assessor', auth('admin'), async (req, res) => {
  const dados = req.body;
  dados.senha = await bcrypt.hash(dados.senha, 10);
  dados.adminId = req.user.id;

  await prisma.assessor.create({ data: dados });
  res.json({ mensagem: "Assessor cadastrado com sucesso" });
});

module.exports = router;
