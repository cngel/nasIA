const { NlpManager } = require('node-nlp');
const intents = require('./data/intents.json');

const manager = new NlpManager({
  languages: ['pt'],
  forceNER: true
});

async function trainBot() {

  intents.forEach(item => {

    item.questions.forEach(question => {
      manager.addDocument('pt', question, item.intent);
    });

    manager.addAnswer('pt', item.intent, item.answer);

  });

  await manager.train();

  manager.save('./model.nlp');

  console.log('IA treinada com sucesso!');
}

trainBot();