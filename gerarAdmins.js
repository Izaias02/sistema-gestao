import bcrypt from "bcryptjs";

const logins = ["10001","10002","10003","10004","10005","10006","10007","10008","10009","10010"];
const senhas = ["123456","234567","345678","456789","567890","678901","789012","890123","901234","012345"];

async function gerarAdmins() {
  for (let i = 0; i < logins.length; i++) {
    const hash = await bcrypt.hash(senhas[i], 10);
    console.log(`Login: ${logins[i]} | Senha: ${senhas[i]} | Hash: ${hash}`);
  }
}

gerarAdmins();
