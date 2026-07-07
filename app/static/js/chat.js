// chat.js - simple chat UI + fetch code
(() => {
    const messagesEl = document.getElementById('messages');
    const inputEl = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const modeToggle = document.getElementById('modeToggle');
    const modeLabel = document.querySelector('.mode-label');
  
    // config from template
    const cfg = window.CHAT_CONFIG || { getResponseUrl: '/get_response', useAIByDefault: false };
    modeToggle.checked = cfg.useAIByDefault;
    modeLabel.textContent = modeToggle.checked ? 'AI' : 'Local';
  
    modeToggle.addEventListener('change', () => {
      modeLabel.textContent = modeToggle.checked ? 'AI' : 'Local';
    });
  
    function appendMessage(text, who='bot', meta='') {
      const div = document.createElement('div');
      div.className = `msg ${who}`;
      if (meta) {
        const m = document.createElement('div');
        m.className = 'meta';
        m.textContent = meta;
        div.appendChild(m);
      }
      const p = document.createElement('div');
      p.className = 'text';
      // allow safe HTML limited (basic)
      p.innerText = text;
      div.appendChild(p);
      messagesEl.appendChild(div);
      messagesEl.scrollTop = messagesEl.scrollHeight - messagesEl.clientHeight;
    }
  
    function showTyping() {
      const t = document.createElement('div');
      t.className = 'msg bot typing-wrapper';
      t.id = '__typing';
      const inner = document.createElement('div');
      inner.className = 'typing';
      t.appendChild(inner);
      messagesEl.appendChild(t);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  
    function hideTyping() {
      const t = document.getElementById('__typing');
      if (t) t.remove();
    }
  
    async function sendMessage(rawText) {
      const text = (rawText || '').trim();
      if (!text) return;
      appendMessage(text, 'you', 'You');
      inputEl.value = '';
      showTyping();
  
      try {
        const payload = new URLSearchParams();
        payload.append('message', text);
        payload.append('mode', modeToggle.checked ? 'ai' : 'local'); // optional mode hint
  
        const res = await fetch(cfg.getResponseUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: payload.toString()
        });
  
        hideTyping();
  
        if (!res.ok) {
          appendMessage('Sorry, the chatbot service failed. Try again later.', 'bot', 'Error');
          return;
        }
  
        const data = await res.json();
        if (data && data.reply) {
          appendMessage(data.reply, 'bot', 'SustainAG');
        } else {
          appendMessage('I could not form a reply — try different phrasing.', 'bot', 'SustainAG');
        }
      } catch (err) {
        hideTyping();
        appendMessage('Network error. Check your connection.', 'bot', 'Error');
        console.error(err);
      }
    }
  
    sendBtn.addEventListener('click', () => sendMessage(inputEl.value));
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage(inputEl.value);
      }
    });
  
    // welcome message
    appendMessage('Hi! I can help with crop recommendations, fertilizer tips, and plant disease guidance. Try: "What fertilizer for tomato?"', 'bot', 'SustainAG');
  })();
  