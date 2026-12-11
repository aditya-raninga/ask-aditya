'use strict';

// Each example pairs a past result with an approach to a prospective assignment.
const examples = [
  {id: 'capital', terms: /construction|capital project|facilit(y|ies)|site opening|physical site|hospital build|open(?:ing)? (?:a |an |our |the |new )*(?:clinic|hospital|studio)/i,
    proof: 'At Amuree, I directed a $2M capital program to open the company’s first wellness studio in India. I delivered it in ten months.',
    plan: 'I’d bring the technical leads, vendors, and sponsor together to sequence approvals, procurement, and handover against the opening date.'},
  {id: 'healthcare', terms: /health\s*care|health tech|healthtech|pharma|hospital|clinical|clinic\b|patient|medical|life sciences/i,
    proof: 'At Northern Commerce, I managed eCommerce and content platform delivery for a major Canadian pharmaceutical company. I coordinated business, engineering, and operations teams and achieved 98% on-time and on-budget delivery.',
    plan: 'For your project, I’d agree on the rollout criteria with operations and involve clinical, privacy, or compliance leads in decisions that need their sign-off.'},
  {id: 'recovery', terms: /behind schedule|recover|rescue|delay|stall|off track|overrun|turnaround|slip|derail|missed deadline/i,
    proof: 'At Northern Commerce, I shortened delivery cycles by 18% and achieved 98% on-time and on-budget delivery.',
    plan: 'I’d start by finding the dependency holding up the next release. Then I’d agree on recovery options with the sponsor, put an owner and date against each decision, and track progress against the revised milestones.'},
  {id: 'platform', terms: /salesforce|crm|migration|migrate|rollout|roll out|implementation|sap\b|erp\b|adoption|cactus|adobe/i,
    proof: 'At Cactus Creative, I led a $12M Salesforce and Adobe rollout for 2,500+ users. Release predictability improved by 28% and defects fell by 20%.',
    plan: 'I’d map the business processes that must keep running, agree on acceptance criteria with their owners, and rehearse cutover and rollback with engineering before launch.'},
  {id: 'commercial', terms: /revenue|growth|startup|start-up|founder|commercial|amuree|mrr|growing business/i,
    proof: 'At Amuree, I led a $500K technology and operations program that reached $145K+ in monthly recurring revenue within six months.',
    plan: 'I’d agree on the customer or revenue outcome first, then prioritize the releases and partnerships that can move that measure.'},
  {id: 'people', terms: /team|stakeholder|leadership|people|conflict|align|squad|vendor|saascend/i,
    proof: 'At SaaScend, I led teams of 30+ across six concurrent implementations with about $500K in combined scope.',
    plan: 'I’d bring the leads together around one delivery plan, agree on who makes cross-team decisions, and resolve competing priorities with the sponsor.'},
  {id: 'enterprise', terms: /rbc|portfolio|complex|large|bank|budget|million|billion|governance|enterprise|transformation|\bai\b/i,
    proof: 'At RBC, I coordinate 15+ initiatives across nine lines of business within a $200M AI and technology portfolio. My reporting work increased visibility by 40%.',
    plan: 'I’d agree on the business outcome with the sponsor, map funding and dependencies across workstreams, and give leadership a clear view of the decisions that affect delivery.'}
];

function profileReply(question, previous, preset) {
  const fromTopic = t => ({answer: t.answer, topic: t.id});
  if (preset) return fromTopic(preset);
  const q = question.toLowerCase().replace(/[’']/g, '').replace(/[-–]/g, ' ');
  const words = new Set(q.match(/[a-z0-9]+/g) || []);
  const topic = id => fromTopic(topics.find(t => t.id === id));
  const example = examples.find(e => e.terms.test(q));
  const prior = examples.find(e => e.id === previous?.example);
  const follow = /^(and |what about |what (was|were|did|would) |how (did|would) |tell me more|why|give me an example|what happened|what next)/.test(q);
  const evidence = example || (follow && prior) || examples.at(-1);
  const fit = /\b(can|could|would|will) (you|adi|aditya|he)\b|\b(are you|is (he|adi|aditya)) .*\b(fit|right|qualified|ready|capable)|\b(your fit|good fit|we need|looking for|why (should|would) we|suited for|handle our|take over)\b/.test(q);
  if (/\b(contact|email|linkedin|available|availability|salary|compensation|visa|relocate|reach you|connect with)\b/.test(q)) return topic('contact');
  if (/contractor|full time|\bfte\b|return to rbc|career at rbc/.test(q)) return topic('rbc');
  if (/\b(degree|certified|certification|certifications|pmp|pgmp|study|studied|university|education)\b/.test(q)) return topic('education');
  const informationRequest = /\b(can|could|would) you (tell|show|explain|describe|share|give|walk)\b/.test(q);
  const approach = /how (would|will|do) you (handle|approach|manage|run|recover|lead|start)/.test(q);
  if (example && ['healthcare','capital'].includes(example.id)) {
    const healthContext = example.id === 'capital' && prior?.id === 'healthcare';
    const ending = healthContext ? ' For a healthcare facility, I’d build the opening plan around site readiness and agree on sign-off with the clinical and operations leads.' : ' ' + example.plan;
    return {example:example.id, answer:(fit ? 'Yes. ' : '') + example.proof + ending};
  }
  if ((fit && !informationRequest) || approach) {
    return {example: evidence.id, answer: (approach ? '' : 'Yes. I can lead the delivery work. ') + evidence.plan + '\n\n' + evidence.proof};
  }
  if (follow && previous && !example && prior) {
    return {example: prior.id, answer: /result|outcome|impact|happen|achieve/.test(q) ? prior.proof : prior.plan + '\n\n' + prior.proof};
  }
  if (/biggest|largest|how (big|large)|monetary|dollar value/.test(q)) return {example:'enterprise', answer:examples.at(-1).proof + ' For a single implementation, I led a $12M Salesforce and Adobe rollout at Cactus Creative.'};
  if (/how many years|how long have you|years of experience/.test(q)) return {topic:'intro', answer:'I bring 7+ years of project and program management experience. My career has taken me from project delivery into enterprise technology and AI transformation at RBC.'};
  const employer = stories.find(s => q.includes(s.company.toLowerCase()) || q.includes(s.company.split(' ')[0].toLowerCase()));
  const priorEmployer = follow && !example && stories.find(s => s.company === previous?.company);
  if (employer || priorEmployer) {
    const s = employer || priorEmployer;
    const metric = /result|outcome|impact|improve|achieve|metric/.test(q);
    return {company:s.company, topic:s.topic, answer:metric ? s.outcome : s.description + '\n\n' + s.outcome};
  }
  const ranked = topics.map(t => ({t, score:t.keys.filter(k => !['about','who','project'].includes(k) && (words.has(k) || words.has(k + 's'))).length})).sort((a,b) => b.score - a.score);
  if (example && (example.id === 'recovery' || !ranked[0].score)) return {example:example.id, answer:example.proof + '\n\n' + example.plan};
  if (ranked[0].score) return {...fromTopic(ranked[0].t), example:example?.id};
  if (follow && previous?.topic) return topic(previous.topic);
  return {answer:'What would success look like on your project? Give me a detail such as the rollout, the team, or the business result you need, and I’ll connect it to a specific example from my work.'};
}

function relevantExample(question, history) {
  const direct = examples.find(e => e.terms.test(question));
  if (direct) return direct;
  if (/^(what if|what about|and |how would|what would|tell me more)/i.test(question)) {
    return examples.find(e => e.id === history.at(-1)?.example);
  }
}

function modelMessages(question, history, example) {
  if (example) {
    return [
      {role:'system', content:'You write the next sentence for Aditya Raninga. His verified project example will already appear above your sentence. Write only a practical future action for this visitor’s project in first person, beginning with "I would". Use the visitor’s project type and priorities. Never recount past work, names of former clients, numbers, or credentials.'},
      {role:'user', content:JSON.stringify({earlierQuestion:history.at(-1)?.question, currentQuestion:question, verifiedExample:example.proof, possibleApproach:example.plan})}
    ];
  }
  const career = stories.map(s => s.company + ': ' + s.description + ' ' + s.outcome);
  const education = topics.find(t => t.id === 'education').answer;
  const instructions = [
    'Speak as Aditya (Adi) Raninga, in first person. Answer the visitor’s actual question in up to four sentences.',
    'Use only the career evidence below for past achievements. Choose the closest industry AND project type. Connect prospective work to a concrete first step. Distinguish project leadership from licensed clinical or specialist practice.',
    'Healthcare digital delivery relates to Northern Commerce. For a facility opening use Amuree’s capital program. When a follow-up changes the project, change the evidence. Use earlier turns only to resolve references.',
    'For contact use raningaaditya@gmail.com. For unclear questions ask a focused follow-up. Do not invent roles, promises, private facts, numbers or client names.',
    ...career, education, topics.find(t => t.id === 'tools').answer,
    'At Ashri IT I coordinated a $6M technology portfolio across three continents and reduced delays by 22%. At RBC I led three Agile squads on mainframe modernization and application security. I have 7+ years of experience.',
    ...timeline.map(entry => entry.join(' · '))
  ];
  const messages = [{role:'system', content:instructions.join('\n')}];
  for (const item of history.slice(-3)) {
    messages.push({role:'user', content:item.question.slice(0,500)}, {role:'assistant', content:item.answer.slice(0,600)});
  }
  messages.push({role:'user', content:question});
  return messages;
}

function projectAnswer(question, example, generatedPlan) {
  const sentences = (generatedPlan || '').trim().split(/(?<=[.!?])\s+/);
  const plan = sentences.filter(s => /^I(?: would|’d|'d| will|’ll|'ll)\b/i.test(s)
    && !/\b(led|managed|achieved|delivered|coordinated|RBC|Amuree|Cactus|Northern Commerce|SaaScend)\b|[$%]/i.test(s)).slice(0,2).join(' ');
  const opening = /^(can|could|would|will|is|are)\b/i.test(question.trim()) ? 'Yes. ' : '';
  return opening + example.proof + ' ' + (plan || example.plan);
}
