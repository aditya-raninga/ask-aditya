'use strict';
function modelMessages(question, history) {
  const messages = [{role:'system',content:''}];
  for (const item of history.filter(item => item.label === 'Adi').slice(-4)) {
    messages.push({role:'user',content:item.question},{role:'assistant',content:item.answer});
  }
  messages.push({role:'user',content:question});
  return messages;
}
