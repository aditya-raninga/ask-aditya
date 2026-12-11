'use strict';
const $=s=>document.querySelector(s);
const panel=$('#panel');
const state={view:'meet',started:false,story:0,selected:new Set(),history:[]};
const stories=[
{company:'RBC',title:'How I went from contractor to full-time at RBC',date:'October 2025 to February 2026 · June 2026 to present',description:'I first joined RBC on contract in October 2025. I led three Agile squads and coordinated 18+ specialists on mainframe modernization and application security through February 2026. I returned on contract in June and became a full-time member of Engineering, Architecture & Innovation in October 2026.',outcome:'Today I coordinate delivery across 15+ initiatives and nine lines of business within a $200M AI and technology portfolio. I brought financial, risk, and delivery reporting together in Power BI and Jira, increasing reporting visibility by 40%.',tags:['$200M portfolio','15+ initiatives','9 lines of business'],topic:'rbc'},
{company:'Cactus Creative',title:'From platform implementation to adoption.',date:'January 2023 to October 2024',description:'I led a $12M Salesforce multi-cloud and Adobe Experience Manager implementation for 2,500+ users. I managed delivery from discovery and requirements through vendor coordination, production rollout, and stakeholder adoption.',outcome:'I improved release predictability by 28% and reduced defects by 20%.',tags:['$12M implementation','2,500+ users','End-to-end delivery'],topic:'transformation'},
{company:'Northern Commerce',title:'Delivery discipline that shows up in results.',date:'April to October 2025',description:'I managed enterprise eCommerce, Adobe Experience Manager, and CMS delivery for a major Canadian pharmaceutical company, coordinating business, engineering, and operations across concurrent initiatives.',outcome:'My results included 98% on-time and on-budget delivery, a 22% improvement in sprint velocity, and an 18% reduction in delivery cycle time.',tags:['98% on time / budget','22% velocity increase','18% shorter cycle'],topic:'delivery'},
{company:'SaaScend',title:'Bringing specialists together. Moving six initiatives.',date:'March to September 2026 · Fractional contract',description:'I led delivery teams of 30+ across Salesforce, HubSpot, and AI-enabled GTM implementations. I managed six concurrent enterprise implementations with approximately $500K in combined scope.',outcome:'I coordinated architects, consultants, developers, QA, and integration specialists across sprint cadences, resource allocation, releases, and production deployments.',tags:['30+ specialists','6 implementations','Salesforce + HubSpot'],topic:'startup'},
{company:'Amuree',title:'Connecting technology delivery to commercial growth.',date:'January to December 2022',description:'I led a $500K technology and operations program for eCommerce platform delivery and B2B retail partnerships. I also directed a $2M capital program for the company’s first wellness studio in India.',outcome:'The technology and operations program achieved $145K+ in monthly recurring revenue within six months. I delivered the wellness studio within ten months.',tags:['$500K technology program','$145K+ MRR','$2M capital program'],topic:'startup'}];
const priorities=[
{name:'AI transformation',evidence:'At RBC, I direct a $200M enterprise AI and technology transformation portfolio spanning 15+ initiatives. I’ve introduced AI-enabled delivery workflows and internal tooling.'},
{name:'Program governance',evidence:'I’ve established portfolio governance, RAID logs, steering committee reporting, resource forecasts, change control, and executive dashboards across RBC, Cactus Creative, and Ashri IT.'},
{name:'Technical delivery',evidence:'I led a $12M Salesforce and AEM implementation for 2,500+ users. My delivery experience also spans mainframe modernization, application security, eCommerce, and enterprise integrations.'},
{name:'Team leadership',evidence:'I led teams of 30+ at SaaScend, directed delivery across three Agile squads at RBC, and coordinated stakeholders across nine lines of business.'},
{name:'Business outcomes',evidence:'My results include 98% on-time and on-budget delivery at Northern Commerce. At Amuree, my technology and operations program achieved $145K+ MRR within six months.'},
{name:'Startup delivery',evidence:'I bring fractional delivery leadership from SaaScend, experience managing six concurrent implementations, and technology and operations program delivery at Amuree.'}];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(message){const el=$('#toast');el.textContent=message;el.hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.hidden=true,5000)}
function setContent(html){panel.innerHTML=html;panel.style.animation='none';void panel.offsetWidth;panel.style.animation='';}
function nav(view){state.view=view;document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===view;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});$('#mode-label').textContent=({meet:'Let’s get acquainted',stories:'My career',fit:'Program scale and results',ask:'What would you like to know?'})[view];({meet:renderMeet,stories:renderStories,fit:renderFit,ask:renderAsk})[view]();}
function renderMeet(){if(!state.started){setContent('<div class="panel-kicker">GOOD TO MEET YOU.</div><h2>Hi, I’m Aditya.<br>You can call me <em>Adi.</em></h2><p>I bring technology, people, and business priorities together to deliver complex programs.</p><p>Would you like a quick introduction, or shall we jump into what matters to you?</p><div class="actions"><button class="primary" id="intro">Tell me about yourself</button><button class="secondary" id="skip">Let’s explore</button></div>');$('#intro').onclick=()=>{state.started=true;renderMeet()};$('#skip').onclick=()=>nav('stories');return;}
setContent('<div class="panel-kicker">A LITTLE ABOUT ME</div><h2>I understand the technology.<br><em>I connect it to delivery.</em></h2><p>I’m a PgMP and PMP-certified project and program management professional. I work with engineering teams and business leaders to turn complex priorities into coordinated action.</p><div class="metrics"><div><b>7+</b><span>years of experience</span></div><div><b>$200M</b><span>portfolio scope at RBC</span></div><div><b>30+</b><span>team members I led at SaaScend</span></div></div><p>My experience spans enterprise AI, Salesforce, Adobe, platform modernization, and transformation. What would you like to explore?</p><div class="choices"><button id="hiring"><b>I’m hiring</b><span>See my leadership and results</span></button><button id="business"><b>I’m building a business</b><span>See my delivery and growth experience</span></button><button id="experience"><b>Show me your work</b><span>Explore the programs I’ve led</span></button><button id="question"><b>I have a question</b><span>Ask about my experience</span></button></div>');$('#hiring').onclick=()=>nav('fit');$('#business').onclick=()=>{state.story=4;nav('stories')};$('#experience').onclick=()=>nav('stories');$('#question').onclick=()=>nav('ask');}
function renderStories(){const s=stories[state.story];setContent('<div class="panel-kicker">MY EXPERIENCE</div><div class="story-tabs" aria-label="Choose an experience">'+stories.map((s,i)=>'<button data-story="'+i+'" aria-pressed="'+(i===state.story)+'">'+escapeHTML(s.company)+'</button>').join('')+'</div><div class="story-body"><div class="story-date">'+escapeHTML(s.date)+'</div><h3>'+escapeHTML(s.title)+'</h3><p>'+escapeHTML(s.description)+'</p><p>'+escapeHTML(s.outcome)+'</p></div><div class="story-tags">'+s.tags.map(t=>'<span>'+escapeHTML(t)+'</span>').join('')+'</div><div class="actions"><button class="primary" id="more-story">Tell me more</button><button class="secondary" id="next-story">Next experience</button></div><button class="back-link" id="timeline" style="margin:20px 0 0">Explore my full career timeline</button>');document.querySelectorAll('[data-story]').forEach(b=>b.onclick=()=>{state.story=Number(b.dataset.story);renderStories()});$('#next-story').onclick=()=>{state.story=(state.story+1)%stories.length;renderStories()};$('#more-story').onclick=()=>renderTopic(s.topic);$('#timeline').onclick=renderTimeline;}
function renderTimeline(){setContent('<button class="back-link" id="back">Back to my experience</button><h2>My career.<br><em>Across different contexts.</em></h2><div class="answer-history">'+timeline.map(([title,date])=>'<div class="story-body" style="margin-bottom:22px"><h3 style="font-size:17px">'+escapeHTML(title)+'</h3><div class="story-date">'+escapeHTML(date)+'</div></div>').join('')+'</div>');$('#back').onclick=renderStories;}
function renderFit(){setContent('<div class="panel-kicker">MY IMPACT</div><h2>What can I deliver <em>for your team?</em></h2><p>I’ve led a $12M platform rollout for 2,500+ users and teams of 30+ specialists. Choose what matters to you to see the scale, the people involved, and the results.</p><div class="skill-chips">'+priorities.map((p,i)=>'<button data-priority="'+i+'" aria-pressed="'+state.selected.has(i)+'">'+p.name+'</button>').join('')+'</div><button class="primary" id="build-fit">Show me the results</button><div id="fit-result"></div><p class="welcome-note">Have a specific role in mind? <a href="mailto:raningaaditya@gmail.com">Let’s talk about it.</a></p>');document.querySelectorAll('[data-priority]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.priority);state.selected.has(i)?state.selected.delete(i):state.selected.add(i);b.setAttribute('aria-pressed',String(state.selected.has(i)));$('#fit-result').replaceChildren()});$('#build-fit').onclick=()=>{if(!state.selected.size){toast('Pick at least one priority, and let’s explore the connection.');return;}const chosen=[...state.selected].map(i=>priorities[i]);$('#fit-result').innerHTML='<div class="fit-result"><h3>Where I’ve delivered</h3>'+chosen.map(p=>'<p><strong>'+p.name+':</strong> '+escapeHTML(p.evidence)+'</p>').join('')+'</div>';};}
function renderTopic(id){const t=topics.find(t=>t.id===id);setContent('<button class="back-link" id="back">Back to exploring</button><h2>'+escapeHTML(t.label.replace(/\?$/,''))+'.</h2><div class="answer-history"><p>'+escapeHTML(t.answer).replace(/\n\n/g,'</p><p>')+'</p></div><div class="actions"><button class="primary" id="followup">Ask me another question</button><button class="secondary" id="connect">Let’s discuss an opportunity</button></div>');$('#back').onclick=()=>nav(state.view);$('#followup').onclick=()=>nav('ask');$('#connect').onclick=()=>location.href='mailto:raningaaditya@gmail.com';}
let generating = false;

function renderAsk() {
  setContent(`
    <h2>Hi, I’m <em>Adi.</em></h2>
    <p>Want to know a bit about me? Ask about my experience, or tell me about a project you need someone to lead.</p>
    <div class="answer-history" id="history" role="log" aria-label="Conversation"></div>
    <form id="question-form">
      <label class="field-label" for="question">Ask me a question</label>
      <div class="question-row"><input id="question" maxlength="1200" autocomplete="off" placeholder="Could you lead a healthcare project?"><button class="primary" type="submit">Ask</button></div>
    </form>
    <div class="ai-controls"><p id="ai-status"></p><button class="secondary" id="ai-control" hidden></button></div>
    <div class="choices" id="preset-questions"></div>`);
  const presets = ['Can you lead a healthcare project?', 'How did you go from contract to full-time at RBC?', 'Tell me about your largest program.'];
  for (const question of presets) {
    const button = document.createElement('button');
    button.textContent = question;
    button.onclick = () => answer(question);
    $('#preset-questions').append(button);
  }
  $('#ai-control').onclick = () => {
    if (chatEngine.mode === 'loading') chatEngine.stop('Download paused. Guided Q&A is ready.');
    else chatEngine.load();
  };
  $('#question-form').onsubmit = e => {
    e.preventDefault();
    const input = $('#question');
    if (input.value.trim() && !generating) {
      const question = input.value.trim();
      input.value = '';
      answer(question);
      input.focus();
    }
  };
  renderHistory();
  updateChatControls();
}

function updateChatControls() {
  if (!$('#ai-status')) return;
  $('#ai-status').textContent = chatEngine.status;
  const control = $('#ai-control');
  control.hidden = !['optional','loading'].includes(chatEngine.mode);
  control.textContent = chatEngine.mode === 'loading' ? 'Cancel download' : 'Enable AI chat';
  $('#question-form button').disabled = generating;
  $('#preset-questions').querySelectorAll('button').forEach(button => button.disabled = generating);
}

function renderHistory() {
  const el = $('#history');
  if (!el) return;
  el.replaceChildren();
  for (const item of state.history) {
    const article = document.createElement('article');
    const q = document.createElement('div');
    q.className = 'qa-user';
    q.textContent = item.question;
    const label = document.createElement('small');
    label.textContent = item.label;
    const p = document.createElement('p');
    p.textContent = item.answer;
    article.append(q,label,p);
    el.append(article);
  }
  $('#preset-questions').hidden = Boolean(state.history.length);
  el.scrollTop = el.scrollHeight;
}

async function answer(question) {
  if (generating) return;
  const reply = profileReply(question, state.history.at(-1));
  const ai = ['ready','native'].includes(chatEngine.mode);
  const example = ai && relevantExample(question,state.history);
  // Ground project-fit answers in one verified result. Factual lookups use the full career record.
  const project = example && !reply.company && !reply.topic && reply.example === example.id ? example : null;
  const messages = ai && modelMessages(question,state.history,project);
  const item = {...reply, question, label:ai ? 'On-device AI' : 'Guided Q&A', answer:ai ? 'Thinking…' : reply.answer};
  state.history.push(item);
  state.history = state.history.slice(-20);
  renderHistory();
  if (!ai) return;
  generating = true;
  updateChatControls();
  try {
    const result = await chatEngine.generate(messages);
    const clean = result?.trim().replace(/\u2014/g, ', ');
    item.answer = project && clean ? projectAnswer(question,project,clean) : clean || reply.answer;
    if (!result?.trim()) item.label = 'Guided Q&A';
  } catch {
    item.answer = reply.answer;
    item.label = 'Guided Q&A';
  } finally {
    generating = false;
    renderHistory();
    updateChatControls();
  }
}
function reset(){state.started=false;state.story=0;state.selected.clear();state.history=[];nav('meet');}
$('#restart').onclick=reset;$('.brand').onclick=e=>{e.preventDefault();reset()};document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>nav(b.dataset.view));
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');const portrait=$('#avatar');$('#avatar-space').addEventListener('pointermove',e=>{if(reducedMotion.matches||e.pointerType==='touch')return;const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/r.width;const y=(e.clientY-r.top-r.height/2)/r.height;portrait.style.setProperty('--tilt-x',(x*5).toFixed(2)+'deg');portrait.style.setProperty('--tilt-y',(-y*4).toFixed(2)+'deg')},{passive:true});$('#avatar-space').addEventListener('pointerleave',()=>{portrait.style.setProperty('--tilt-x','0deg');portrait.style.setProperty('--tilt-y','0deg')});
nav(location.hash === '#meet' ? 'meet' : 'ask');
chatEngine.check();
