const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const usersRouter = require('./routes/users');

app.use(express.json());
app.use('/usuarios', usersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
