'use strict';

// Public endpoint. Cloudflare credentials stay outside the website.
const chatEndpoint = 'https://ask-aditya-chat.aditya-raninga.workers.dev';
const chatEngine = {
  mode:'ready',
  status:'Ask me about my experience or a project you’re planning.',
  check() {updateChatControls();},
  async generate(messages) {
    const question = messages.at(-1).content;
    const history = [];
    for (let i = 1; i < messages.length - 1; i += 2) {
      if (messages[i]?.role === 'user' && messages[i+1]?.role === 'assistant') {
        history.push({question:messages[i].content,answer:messages[i+1].content});
      }
    }
    if (!chatEndpoint) throw new Error('Chat is being connected. Please try again shortly.');
    const response = await fetch(chatEndpoint + '/chat',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question,history}),
      signal:AbortSignal.timeout(45000)
    });
    const result = await response.json();
    if (!response.ok || !result.answer) throw new Error(result.error || 'Please try again in a moment.');
    return result.answer;
  }
};
