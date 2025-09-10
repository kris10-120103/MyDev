function appendMessage({ text, sender }) {
  const chatBody = document.getElementById('chatBody');
  const row = document.createElement('div');
  row.className = `msg ${sender}`;

  const avatar = document.createElement('div');
  avatar.className = 'avatar small';
  avatar.textContent = sender === 'user' ? '🙂' : '🤖';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatBody.appendChild(row);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function sendFromInput() {
  const input = document.getElementById('chatInput');
  const value = input.value.trim();
  if (!value) return;
  appendMessage({ text: value, sender: 'user' });
  input.value = '';
  // Mock assistant reply
  setTimeout(() => {
    appendMessage({ text: 'Got it! This is a demo response.', sender: 'bot' });
  }, 400);
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('chatSend').addEventListener('click', sendFromInput);
  document.getElementById('chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendFromInput();
  });

  document.querySelectorAll('.suggestion').forEach((btn) => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-text') || btn.textContent.trim();
      document.getElementById('chatInput').value = text;
      document.getElementById('chatInput').focus();
    });
  });
});
