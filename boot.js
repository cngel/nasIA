const qrcode = require('qrcode-terminal');

const { Client } = require('whatsapp-web.js');

const { NlpManager } = require('node-nlp');

const client = new Client();

const manager = new NlpManager({
  languages: ['pt']
});

(async () => {

  await manager.load('./model.nlp');

})();

client.on('qr', qr => {

  qrcode.generate(qr, {
    small: true
  });

});

client.on('ready', () => {
  console.log('Bot WhatsApp conectado!');
});

client.on('message', async message => {

  const response = await manager.process(
    'pt',
    message.body
  );

  await message.reply(
    response.answer ||
    'Desculpe, não entendi.'
  );

});

client.initialize();