const chatBox = document.getElementById('chat-box');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');


let messages = JSON.parse(localStorage.getItem('chatMessages')) || [];

function renderMessages() {
  chatBox.innerHTML = '';
  messages.forEach(msg => {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', msg.type);
    messageDiv.innerHTML = `<span>${msg.text}</span><br><small>${msg.time}</small>`;
    chatBox.appendChild(messageDiv);
  });
  chatBox.scrollTop = chatBox.scrollHeight; 
}


function addMessage(text, type = 'sent') {
  const time = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  const msg = { text, type, time };
  messages.push(msg);
  localStorage.setItem('chatMessages', JSON.stringify(messages));
  renderMessages();
}


function botReply(userText) {
  const botResponses = {
    hi: "Hello! How can I help you?",
    hello: "Hi there! Need assistance?",
    bye: "Goodbye! Have a great day!",
    thanks: "You're welcome! 😊"
  };

  const reply = botResponses[userText.toLowerCase()] || "I'm just a simple bot!";
  setTimeout(() => addMessage(reply, 'received'), 500); // Simulate typing delay
}


sendBtn.addEventListener('click', () => {
  const text = chatInput.value.trim();
  if (!text) return;
  addMessage(text, 'sent');
  chatInput.value = '';
  botReply(text);
});

chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendBtn.click();
  }
});


renderMessages();
