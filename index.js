const express = require('express');
const { NlpManager } = require('node-nlp');

const app = express();

app.use(express.json());
app.use(express.static('public'));

const manager = new NlpManager({
  languages: ['pt']
});

(async () => {

  await manager.load('./model.nlp');

})();

app.post('/chat', async (req, res) => {

  const message = req.body.message;

  const response = await manager.process('pt', message);

  res.json({
    answer: response.answer || 'Desculpe, não entendi a pergunta.'
  });

});

app.listen(3000, () => {
  console.log('Servidor iniciado em http://localhost:3000');
});