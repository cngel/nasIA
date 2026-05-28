async function sendMessage() {

  const input = document.getElementById('message');

  const text = input.value;

  if (!text) return;

  const chatBox = document.getElementById('chat-box');

  chatBox.innerHTML += `
    <div class="message user">
      <strong>Você:</strong> ${text}
    </div>
  `;

  input.value = '';

  const response = await fetch('/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      message: text
    })
  });

  const data = await response.json();

  chatBox.innerHTML += `
    <div class="message bot">
      <strong>IA:</strong> ${data.answer}
    </div>
  `;

  chatBox.scrollTop = chatBox.scrollHeight;
}