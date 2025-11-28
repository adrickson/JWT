# 🔐 Autenticação e Autorização com JWT usando Node.js + Express.js

Este projeto demonstra, na prática, como implementar **JWT (JSON Web Token)** em uma API construída com **Node.js** e **Express.js**, incluindo autenticação, autorização e rotas protegidas.

---

## 📦 Instalação

Após clonar o repositório, instale todas as dependências listadas no arquivo package.json:

```bash
npm install

```
Em seguida, crie um arquivo **.env** na raiz do projeto e adicione a variável de ambiente responsável pela assinatura do token JWT:

```bash

SECRET_KEY=<sua senha aqui>

```
Certifique-se de substituir <sua senha aqui> por uma chave segura de sua preferência.

## 🔑 Criação do Token JWT

O token é gerado dentro da rota POST /login.

# 📸
<img width="1930" height="562" alt="code" src="https://github.com/user-attachments/assets/7cff331a-b34e-4c41-bd9f-e62a39fee2c7" />

---

# 📁 Estrutura das Rotas

As rotas estão dentro da pasta: **/routes**

### Rotas criadas para testes:

* POST /login — gera o token
* GET /protected — rota autenticada
* GET /admin — rota exclusiva para admins

---

## 🧪 Usabilidade — Como Testar as Rotas

Para testar as rotas foi utilizada a extensão **Thunder Client**.

<p align="center">
  <img width="593" height="161" alt="image" src="https://github.com/user-attachments/assets/7038f1bd-b3c9-45df-9f5a-67e4f814de7c" />
</p>

**👤 Usuários utilizados nos testes**
```
const users = [
  {
    id: 1,
    username: "Adrickson",
    password: "senhaMaisDificilDeTodas123",
    role: "admin",
  },
  {
    id: 2,
    username: "Felipe",
    password: "senhaDificil2",
    role: "user",
  },
];
```
## 1️⃣ Login — Gerando o Token

Crie uma requisição POST para:
```
http://localhost:3000/login
```

**Body (JSON):**
```
{
  "username": "Adrickson",
  "password": "senhaMaisDificilDeTodas123"
}
```
<br>
<p align="center">
  <img width="779" height="259" alt="image" src="https://github.com/user-attachments/assets/64c14913-88e9-4695-aa6c-98102917378c" />
</p>

<p align="center">O token será retornado no response.
👉 Copie o token gerado (sem aspas).</p>

## 2️⃣ Acessando a rota protegida /protected

Crie uma requisição GET para:
```
http://localhost:3000/protected
```

Adicione no campo header: **Authorization** <br>
Adicione no campo value: **token copiado** <br>
Se estiver tudo certo, receberá a mensagem: **"Bem-vindo à rota autenticada!"**
<p align="center">
  <img width="715" height="153" alt="image" src="https://github.com/user-attachments/assets/90016402-ea48-4fd0-b478-3141a332c88d" />
</p>

<p align="center"> Se o token estiver alterado ou incorreto: </p>
<p align="center">
  <img width="606" height="146" alt="image" src="https://github.com/user-attachments/assets/c4ec23b7-24ef-4dc0-b21e-75f3dbc67901" />
</p>

## 3️⃣ Acessando a rota /admin

Crie uma requisição GET para:
```
http://localhost:3000/admin
```

Adicione no campo header: **Authorization** <br>
Adicione no campo value: **token copiado** <br>

### ✔️ Se o usuário for admin
<img width="626" height="154" alt="image" src="https://github.com/user-attachments/assets/fed47647-6627-46f3-85f6-8f46d7a9732b" />

### ❌ Se o usuário NÃO for admin
<img width="478" height="146" alt="image" src="https://github.com/user-attachments/assets/f457a5a2-bdbe-4d9c-a341-0dd8f83e7085" />
