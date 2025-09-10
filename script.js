function appendMessage(role, text) {
  const chatWindow = document.getElementById('chatWindow');
  const row = document.createElement('div');
  row.className = 'message-row ' + (role === 'user' ? 'user' : 'assistant');

  const avatar = document.createElement('div');
  avatar.className = 'avatar';
  avatar.textContent = role === 'user' ? '🧑' : '🤖';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  const p = document.createElement('p');
  p.textContent = text;
  const time = document.createElement('span');
  time.className = 'time';
  const now = new Date();
  time.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  bubble.appendChild(p);
  bubble.appendChild(time);

  row.appendChild(avatar);
  row.appendChild(bubble);
  chatWindow.appendChild(row);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function handlePrompt(prompt) {
  // Minimal canned responses to emulate the UI in the mock
  const lower = prompt.toLowerCase();
  if (lower.includes('appointment') && lower.includes('summary')) {
    return 'You have 18 appointments today. Peak times: 10–12 and 2–4.';
  }
  if (lower.includes('reorder') || lower.includes('inventory')) {
    return 'Vaccines and flea treatments are low. Reorder recommended within 5 days.';
  }
  if (lower.includes('revenue') && lower.includes('weekly')) {
    return 'Last week revenue: $24,320. Dental cleanings showed 23% higher margins.';
  }
  if (lower.includes('available') || lower.includes('slots')) {
    return 'Tomorrow has 6 open slots: 9:30, 11:00, 13:30, 15:00, 15:30, 16:15.';
  }
  return "Got it. I’ll analyze your clinic data and get back with insights.";
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatText');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    appendMessage('user', text);
    input.value = '';
    setTimeout(() => appendMessage('assistant', handlePrompt(text)), 400);
  });

  document.querySelectorAll('.suggestion').forEach((btn) => {
    btn.addEventListener('click', () => {
      const msg = btn.getAttribute('data-msg');
      appendMessage('user', msg);
      setTimeout(() => appendMessage('assistant', handlePrompt(msg)), 350);
    });
  });
});

