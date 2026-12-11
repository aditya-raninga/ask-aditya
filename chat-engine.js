'use strict';

const chatEngine = {
  mode:'checking', status:'Checking this device for local AI…', worker:null, pending:null, timer:null,
  update(mode, status) {
    this.mode = mode;
    this.status = status;
    updateChatControls();
  },
  async check() {
    const options = {expectedInputs:[{type:'text', languages:['en']}], expectedOutputs:[{type:'text', languages:['en']}]};
    try {
      if (await globalThis.LanguageModel?.availability(options) === 'available') {
        this.nativeOptions = options;
        this.update('native','On-device AI is ready.');
        return;
      }
    } catch { /* Test the downloadable model next. */ }
    try {
      if (await navigator.gpu?.requestAdapter()) {
        this.update('optional','Guided Q&A is ready. Enable AI for free-form replies. The first download is about 1 GB.');
        return;
      }
    } catch { /* Guided answers also work without GPU access. */ }
    this.update('guided','Guided Q&A is ready. This browser does not support the on-device AI model.');
  },
  stop(message) {
    clearTimeout(this.timer);
    this.worker?.terminate();
    this.worker = null;
    this.pending?.(null);
    this.pending = null;
    this.update('optional',message);
  },
  load() {
    if (this.mode !== 'optional') return;
    this.update('loading','Preparing the AI download. You can ask questions while it loads.');
    try {
      this.worker = new Worker('chat-worker.mjs?v=1',{type:'module'});
      const watchdog = () => {
        clearTimeout(this.timer);
        this.timer = setTimeout(() => this.stop('AI timed out. Guided Q&A is ready. You can retry the download.'), 180000);
      };
      watchdog();
      this.worker.onerror = () => this.stop('AI could not start here. Guided Q&A is ready.');
      this.worker.onmessage = ({data}) => {
        if (data.type === 'progress') {
          watchdog();
          this.update('loading','Loading AI on this device. ' + data.text);
        } else if (data.type === 'ready') {
          clearTimeout(this.timer);
          this.update('ready','On-device AI is ready.');
          const last = state.history.at(-1);
          if (last?.label === 'Guided Q&A' && state.view === 'ask') {
            state.history.pop();
            answer(last.question);
          }
        } else if (data.type === 'reply') {
          clearTimeout(this.timer);
          this.pending?.(data.text);
          this.pending = null;
        } else {
          this.stop('AI could not finish on this device. Guided Q&A is ready.');
        }
      };
      this.worker.postMessage({type:'load'});
    } catch { this.stop('AI could not start here. Guided Q&A is ready.'); }
  },
  async generate(messages) {
    if (this.mode === 'ready') {
      return new Promise(resolve => {
        this.pending = resolve;
        this.timer = setTimeout(() => this.stop('AI timed out. Guided Q&A is ready.'),120000);
        this.worker.postMessage({type:'answer',messages});
      });
    }
    if (this.mode !== 'native') return null;
    let session;
    try {
      const signal = AbortSignal.timeout(45000);
      session = await LanguageModel.create({...this.nativeOptions, initialPrompts:messages.slice(0,-1), signal});
      return await session.prompt(messages.at(-1).content,{signal});
    } catch {
      this.update(navigator.gpu ? 'optional' : 'guided','Built-in AI could not finish. Guided Q&A is ready.');
      return null;
    } finally { session?.destroy(); }
  }
};
