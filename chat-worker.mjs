import {CreateMLCEngine} from './vendor/web-llm/runtime.mjs';

let engine;
self.onmessage = async ({data}) => {
  try {
    if (data.type === 'load') {
      const adapter = await navigator.gpu?.requestAdapter();
      if (!adapter) throw new Error('GPU unavailable');
      const precision = adapter.features.has('shader-f16') ? 'q4f16_1' : 'q4f32_1';
      engine = await CreateMLCEngine('Qwen2.5-1.5B-Instruct-' + precision + '-MLC', {
        initProgressCallback: report => self.postMessage({type:'progress', text:report.text})
      });
      self.postMessage({type:'ready'});
    } else {
      const result = await engine.chat.completions.create({
        messages:data.messages, temperature:0.2, max_tokens:220
      });
      self.postMessage({type:'reply', text:result.choices[0].message.content});
    }
  } catch {
    self.postMessage({type:'failed'});
  }
};
