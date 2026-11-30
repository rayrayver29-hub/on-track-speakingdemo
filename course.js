// Curriculum and browser-local learning history. Dialogue is a scripted demo.
const units=[
 {name:'和团队重新确认产品交付计划',story:'一场早会：确认开发进度，发现交付目标理解不一，再对齐用户问题和时间安排。',lessons:['汇报进度，说明理解分歧','讨论用户问题，确认优先级','确认延期，约定跟进','AI实战演练'],ready:true},
 {name:'请同事反馈方案初稿',story:'发出初稿，问清修改意见，约定新版提交时间。',lessons:['请同事看看方案初稿','向同事问清修改意见','和老板约定提交时间','AI实战演练']},
 {name:'安排客户的首次来访',story:'确认来访时间，接待客户，再安排会后跟进。',lessons:['和客户确认来访时间','带客户去会议室','和老板约定会后跟进','AI实战演练']}
];
const sentences=[
 {id:'track',lesson:0,zh:'总体来说，我们的产品开发在按计划推进。',en:"Overall, we're on track with the product development.",core:'on track with',focus:'按计划推进',meaning:'某项工作按计划推进。',usage:'用 be on track with 表示某项工作按计划推进；with 后接名词或名词短语，例如 the product development。',chunks:['Overall',"we're",'on track with','the product development'],words:['总体来说','我们','','产品开发'],context:'早会上，老板请你汇报目前的开发进度。',transfer:[["我们的网站更新仍在按计划推进。", "We're still on track with the website update."], ["你的周报在按计划推进吗？", "Are you on track with the weekly report?"]],extra:[['我的报告在按计划推进。',"I'm on track with my report."],['我们的学习在按计划推进。',"We're on track with our studies."]]},
 {"id": "same_page", "lesson": 0, "zh": "听起来，我们还没有完全达成共识。", "en": "It sounds like we're not quite on the same page.", "core": "on the same page", "focus": "达成共识", "meaning": "对同一件事有一致的理解，达成共识。", "usage": "用 be on the same page 表示理解一致；not quite on the same page 表示还没有完全达成共识。", "chunks": ["It sounds like", "we're not quite", "on the same page"], "words": ["听起来", "我们还没有完全……", ""], "context": "会上发现，大家对于交付目标的理解并不一致。", "transfer": [["对于截止日期，我们达成共识了吗？", "Are we on the same page about the deadline?"], ["我想确认我们对这件事的理解一致。", "I want to make sure we're on the same page."]], "extra": [["我们需要达成共识。", "We need to be on the same page."], ["我想确认我们达成了共识。", "I want to make sure we're on the same page."]]},
 {"id": "pain_points", "lesson": 1, "zh": "我们来深挖一下用户提到的痛点。", "en": "Let's drill into the pain points users mentioned.", "core": "drill into the pain points", "focus": "深挖", "meaning": "深挖痛点：深入了解用户遇到的具体问题及其原因。", "usage": "drill into 后接要深入分析的问题。the pain points 后可以接 users mentioned，说明是用户提到的痛点。", "chunks": ["Let's", "drill into the pain points", "users mentioned"], "words": ["我们来……", "", "用户提到的"], "context": "同事拿出用户反馈，问你该从哪里开始讨论。", "transfer": [["在做调整之前，我们需要深挖痛点。", "We need to drill into the pain points before we make changes."], ["我们能深挖一下上次用户测试中发现的痛点吗？", "Can we drill into the pain points from the last user test?"]], "extra": [["我们需要深挖痛点。", "We need to drill into the pain points."], ["我们明天来深挖一下痛点。", "Let's drill into the pain points tomorrow."]]},
 {"id": "align", "lesson": 1, "zh": "我们来对齐一下，先解决哪些问题。", "en": "Let's align on what we need to fix first.", "core": "align on", "focus": "对齐一下", "meaning": "对齐一下：就某件事形成共同理解或一致安排。", "usage": "align on 后接要对齐的事项，可以是名词，也可以是 what 引导的内容，例如 what we need to fix first。", "chunks": ["Let's", "align on", "what we need to fix first"], "words": ["我们来……", "", "我们需要先解决哪些问题"], "context": "用户问题已经梳理清楚，同事问接下来怎么推进。", "transfer": [["在告诉客户之前，我们能先对齐一下时间安排吗？", "Can we align on the timeline before we tell the client?"], ["我们来对齐一下，由谁处理用户反馈。", "Let's align on who will handle the user feedback."]], "extra": [["我们来对齐一下计划。", "Let's align on the plan."], ["我们需要对齐一下优先事项。", "We need to align on the priorities."]]},
 {"id": "push_deadline", "lesson": 2, "zh": "我们商定把截止日期推迟到下周五。", "en": "We agreed to push the deadline to next Friday.", "core": "push the deadline", "focus": "把截止日期推迟", "meaning": "推迟截止日期。", "usage": "push the deadline to 后接新的截止时间，例如 to next Friday；也可以只用 push the deadline，表示需要推迟截止日期。", "chunks": ["We agreed to", "push the deadline", "to next Friday"], "words": ["我们商定……", "", "到下周五"], "context": "会议快结束了，开发请你确认新的截止日期。", "transfer": [["我们能把截止日期推迟到周一吗？", "Can we push the deadline to Monday?"], ["如果需求有变化，我们就需要推迟截止日期。", "We'll need to push the deadline if the requirements change."]], "extra": [["我们来把截止日期推迟到周三。", "Let's push the deadline to Wednesday."], ["我们能把截止日期推迟两天吗？", "Can we push the deadline back two days?"]]},
 {"id": "circle_back", "lesson": 2, "zh": "我们周四再回头讨论这件事，看看进展如何。", "en": "Let's circle back on Thursday to see where we are.", "core": "circle back", "focus": "再回头讨论", "meaning": "之后再回到之前讨论过的事项，继续讨论或跟进；不是泛指再见一次面。", "usage": "circle back 指之后再回到之前的事项。with 后接要再次沟通的人，to 后接要回头讨论的事项；也可直接接时间，如 on Thursday。", "chunks": ["Let's", "circle back", "on Thursday", "to see where we are"], "words": ["我们来……", "", "在周四", "看看进展如何"], "context": "时间定好后，同事问什么时候再跟进这份计划。", "transfer": [["我会在明天和客户回头再聊。", "I will circle back with the client tomorrow."], ["我们会后再回头讨论预算。", "Let's circle back to the budget after the meeting."]], "extra": [["我们周一再回头讨论这件事。", "Let's circle back on Monday."], ["我们能稍后再回头讨论这件事吗？", "Can we circle back to this later?"]]}
];
const expressionNotes=[{"meaning": "某项工作按计划推进。", "usage": "be on track with + 工作事项。", "collocations": ["be on track with the website update / the weekly report"], "pitfall": "with 后接事项，不直接接动词。"}, {"meaning": "对同一件事理解一致，达成共识。", "usage": "be on the same page；not quite 表示还未完全一致。", "collocations": ["on the same page about + 具体事项"], "pitfall": "page 前要有 the。"}, {"meaning": "深入分析用户遇到的问题。", "usage": "drill into + 问题；into 后接名词。", "collocations": ["the pain points from + 来源（如 the last user test）"]}, {"meaning": "就某件事对齐理解或安排。", "usage": "align on + 事项，也可接 what / who 引导的内容。", "collocations": ["align on the timeline", "align on who will handle …"], "pitfall": "对齐事项用 on。"}, {"meaning": "推迟截止日期。", "usage": "push the deadline to + 新日期。", "collocations": ["push the deadline back + 时长（如 two days）"], "pitfall": "to Monday 指推迟到周一；back two days 指推迟两天。"}, {"meaning": "之后再回到之前的事项，继续讨论或跟进。", "usage": "circle back 后可直接加时间，如 on Thursday。", "collocations": ["circle back with + 人：再与某人沟通", "circle back to + 事项：回头讨论某事"], "pitfall": "with 接人，to 接事项。"}];
sentences.forEach((s,i)=>Object.assign(s,expressionNotes[i]));
function coreExplanation(s){return `<div class="core-meaning"><b>${esc(s.core)}</b><p><span class="explanation-label">意思</span>${esc(s.meaning)}</p><p><span class="explanation-label">用法</span>${esc(s.usage)}</p>${s.collocations?.length?`<div class="collocation-lines"><span class="explanation-label">常见搭配</span>${s.collocations.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`:''}${s.pitfall?`<p><span class="explanation-label">易错点</span>${esc(s.pitfall)}</p>`:''}</div>`}
const STORE='expression-lab-course-v1';
let progress;try{progress=JSON.parse(localStorage.getItem(STORE))}catch{};progress=progress&&progress.version===1?progress:{version:1,entries:{},lessons:[],resume:null,chat:null};
// Retain old records separately; never resume old questions against the revised corpus.
if(progress.curriculumVersion!==2){
 const ids=new Set(sentences.map(s=>s.id));progress.archivedEntries=progress.archivedEntries||{};
 for(const [id,e] of Object.entries(progress.entries))if(!ids.has(id)){progress.archivedEntries[id]=e;delete progress.entries[id]}
 progress.curriculumVersion=2;progress.resume=null;progress.chat=null;progress.lessons=[];
 try{localStorage.setItem(STORE,JSON.stringify(progress))}catch{}
}
if(progress.trackQuestionVersion!==3){
 if(progress.entries.track){progress.archivedEntries=progress.archivedEntries||{};progress.archivedEntries.track_previous=progress.entries.track;progress.entries.track={...progress.entries.track,examples:[],lastReview:null};}
 progress.resume=null;progress.chat=null;progress.trackQuestionVersion=3;
 try{localStorage.setItem(STORE,JSON.stringify(progress))}catch{}
}
let reviewMode='analysis';
let activeSentence=0,activeLesson=0,learningMode='lesson',page='home',libraryFilter='all',chatState=null;
const originalDiagnose=diagnose,originalAssess=assess,originalCheck=check,originalPick=pick,originalBack=goBack,originalRemember=remember;
const speakerIcon='<img src="assets/goal/speaker.svg" width="24" height="24" alt="">';
const micIcon='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8"/></svg>';
function save(){try{localStorage.setItem(STORE,JSON.stringify(progress))}catch{const n=$('#saveNotice');if(n)n.textContent='当前浏览器无法保存记录';}}
function entry(s){return progress.entries[s.id]||(progress.entries[s.id]={favorite:false,status:'学习中',examples:[],attempts:0})}
function avatar(){return '<span class="wolf-avatar"><img src="wolf.png" alt="白狼教练"></span>'}
function setHeader(title,back='home()'){if(units.some(u=>u.lessons.slice(0,3).includes(title)))title='';document.querySelector('header').innerHTML=`<button class="course-menu" onclick="leaveLearning()" aria-label="返回单元列表" title="单元列表"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><b>${esc(title)}</b><button class="quiet" onclick="showInfo()" aria-label="演示说明">ⓘ</button>`}
function nav(tab){return `<nav class="course-nav"><button class="${tab==='home'?'active':''}" onclick="home()"><span>▤</span>课程</button><button class="${tab==='library'?'active':''}" onclick="library('favorites')"><span>☆</span>我的收藏</button></nav>`}
function shell(title,body,dock='',back='home()',tab=''){page=tab||'other';document.body.classList.remove('in-lesson','goal-view');setHeader(title,back);$('#steps').innerHTML='';$('#app').innerHTML=`<div class="lesson-scroll course-scroll">${body}</div>${dock?`<div class="bottom-dock">${dock}</div>`:''}${tab?nav(tab):''}`;}
function showInfo(){const prior=$('#info');if(prior)return prior.remove();const box=document.createElement('div');box.id='info';box.className='info-toast';box.innerHTML='交互演示：麦克风填入参考作答，评分和对话为预设模拟。学习记录保存在当前浏览器。<button onclick="this.parentElement.remove()">知道了</button>';$('#app').append(box)}
function home(){checkpoint();page='home';shell('成人英语口语',`${units.map((u,i)=>`<section class="unit-block"><div class="unit-heading"><span class="unit-number">${String(i+1).padStart(2,'0')}</span><div><h3>${u.name}</h3>${i===0?'':'<small>课程预览</small>'}</div></div><div class="lesson-list">${u.lessons.map((l,j)=>`<button class="lesson-row ${j===3?'practice-row':''}" onclick="lessonIntro(${i},${j})"><span class="lesson-symbol">${j===3?'◇':j+1}</span><div><b>${l}</b></div>${i===0&&progress.lessons.includes(j)?'<span class="lesson-status">已完成</span>':''}<span class="lesson-chevron">›</span></button>`).join('')}</div></section>`).join('')}<button class="link reset-link" onclick="resetDemo()">重置体验</button><div id="saveNotice" class="small"></div>`, '', 'home()','home');}
// One task definition feeds the goal board, spoken introduction, bridge and practice cues.
const lessonGoals=[
 {context:'早会上，老板请你汇报开发进度。讨论中，你发现大家对交付目标的理解不一致。',goal:'汇报开发进度，并指出大家对交付目标的理解不一致。',summary:'汇报进度，说明目标分歧',parts:['在早会上汇报进度','指出理解分歧'],intro:'早会上，老板请你汇报开发进度。讨论中，你发现大家对交付目标的理解不一致。学完这课，你会掌握这个场景中的两个常见表达～',expressions:['……在按计划推进','……没有达成共识']},
 {context:'为了明确交付目标，你和同事一起看用户反馈，讨论先解决哪些问题。',goal:'深挖用户提到的痛点，并对齐优先解决的问题。',summary:'深挖痛点，对齐优先级',parts:['深挖用户提到的痛点','对齐优先解决的问题'],intro:'为了明确交付目标，你和同事一起看用户反馈，讨论先解决哪些问题。学完这课，你会掌握这个场景中的两个常见表达～',expressions:['深挖……的痛点','对齐一下……']},
 {context:'解决这些问题需要更多时间。会议快结束了，你需要确认新的截止日期，并约定跟进时间。',goal:'确认新的截止日期，并约定回头讨论交付进展。',summary:'确认延期，约定后续讨论',parts:['确认截止日期推迟到下周五','约定周四回头讨论交付进展'],intro:'解决用户问题需要更多时间。会议快结束了，你需要确认新的截止日期，并约定下次跟进的时间。学完这课，你会掌握这个场景中的两个常见表达～',expressions:['推迟截止日期','再回头讨论……']}
];
const missionContext=lessonGoals.map(lesson=>lesson.context);
const goalRecordings=['assets/audio/unit1-lesson1-intro.mp3','assets/audio/unit1-lesson2-intro.mp3','assets/audio/unit1-lesson3-intro.mp3','assets/audio/unit1-lesson4-intro.mp3'];
let currentGoalText='',goalLesson=0,goalAudio=null,resumeFromGoal=false;
function stopGoalAudio(){if('speechSynthesis' in window)speechSynthesis.cancel();if(goalAudio){const audio=goalAudio;goalAudio=null;audio.onended=null;audio.onerror=null;audio.pause();audio.currentTime=0}const button=$('.goal-speaker');if(button){button.classList.remove('playing');button.setAttribute('aria-pressed','false')}const note=$('#goalAudioStatus');if(note)note.textContent=''}
const practiceBackgrounds=['周一早会上，你向老板汇报开发进度。用户反馈带来了新的需求，团队需要重新对齐优先级和交付安排……','你把方案初稿发给同事，准备听听对方的反馈……','客户即将首次来访，你正在和同事确认接待安排……'];
function lessonIntro(u,l,resuming=false){
 resumeFromGoal=resuming;checkpoint();const unit=units[u];
 if(u!==0){shell(l===3?'实战口语':unit.name,`${l===3?`<p class="practice-intro-copy">${practiceBackgrounds[u]}</p>`:`<h2 class="intro-title">${unit.lessons[l]}</h2>`}<div class="box">本单元已排好课程，语料暂未开放。</div>`,`<div class="actions"><button class="primary" onclick="home()">继续</button></div>`);return}
 const practiceBackground=practiceBackgrounds[u];
 goalLesson=l;currentGoalText=l===3?practiceBackground:lessonGoals[l].intro?lessonGoals[l].intro+lessonGoals[l].expressions.join('。')+'。':missionContext[l]+'这个场景中，常会用到这两种表达：'+lessonGoals[l].parts.join('。')+'。先来尝试说说看吧！';
 const context=l===3?practiceBackground:(lessonGoals[l].intro||missionContext[l]);
 shell(l===3?'实战口语':unit.lessons[l],`<div class="goal-background" aria-hidden="true"></div><div class="goal-content"><div class="goal-board"><img class="goal-wolf" src="assets/goal/wolf-lite.webp" width="160" height="276" fetchpriority="high" decoding="async" alt="白狼教练"><div class="paper-face"><div class="goal-badge"><b>${l===3?'实战口语':'口语目标'}</b></div><div class="goal-text">${l===3?`<p class="practice-intro-copy">${context}</p>`:`<p class="goal-scene">${context}</p>${lessonGoals[l].intro?'':'<p class="goal-context">这个场景中，常会用到这两种表达：</p>'}<div class="goal-task-list">${(lessonGoals[l].expressions||lessonGoals[l].parts).map((t,i)=>`<div><b>${t}</b></div>`).join('')}</div>${lessonGoals[l].intro?'':'<p class="goal-invitation">先来尝试说说看吧！</p>'}`}<button class="goal-speaker" aria-label="${l===3?'朗读任务背景':'朗读本课目标'}" onclick="readGoal(this)"><img src="assets/goal/speaker.svg" alt=""></button><span id="goalAudioStatus" role="status"></span></div></div></div></div>`,`<div class="actions"><button class="primary" onclick="continueGoal(${l})">继续</button></div>`);
 document.body.classList.add('goal-view');
 readGoal($('.goal-speaker'));
}
function continueGoal(l){stopGoalAudio();if('speechSynthesis' in window)speechSynthesis.cancel();document.body.classList.remove('goal-view');l===3?startChat():resumeFromGoal?(resumeFromGoal=false,startSentence()):startLesson(l)}
function readGoal(button){
 if(!button)return;
 if(goalLesson<=3)return readLearningGoal(button);
 const note=$('#goalAudioStatus');
 if(goalAudio&&!goalAudio.paused){goalAudio.pause();button.classList.remove('playing');button.setAttribute('aria-pressed','false');button.setAttribute('aria-label','继续播放情景引入');return}
 if('speechSynthesis' in window)speechSynthesis.cancel();
 const audio=goalAudio||new Audio(goalRecordings[goalLesson]);goalAudio=audio;
 audio.preload='none';if(note)note.textContent='';button.classList.add('playing');button.setAttribute('aria-pressed','true');button.setAttribute('aria-label','暂停情景引入');
 const fail=(error)=>{if(goalAudio!==audio||error?.name==='AbortError')return;button.classList.remove('playing');button.setAttribute('aria-pressed','false');button.setAttribute('aria-label','播放情景引入');if(error?.name==='NotAllowedError')return;stopGoalAudio();if(note)note.textContent='未能播放，请再试一次'};
 audio.onended=()=>{if(goalAudio===audio){stopGoalAudio();button.setAttribute('aria-label','重新播放情景引入')}};audio.onerror=fail;
 audio.play().catch(fail);
}
function snapshot(){return {flowVersion:16,reviewMode,readyVersion:2,activeSentence,activeLesson,learningMode,phase,index,first,firstHint,hints,errors,selected,picked,results,queue,pending,navHistory,html:$('#app').innerHTML,steps:$('#steps').innerHTML,answer:$('#answer')?.value}}
function checkpoint(){if(page==='learning'){progress.resume=snapshot();save()}if(page==='chat'){progress.chat=chatState;save()}}
function refreshScenePrompt(){if($('#app').innerHTML.includes('class="lesson-bridge"')){sentenceBridge();return}document.querySelectorAll('.lesson-bridge>h2,.lesson-bridge>.goal-copy').forEach(el=>el.remove());if(phase===2){document.querySelectorAll('.inline-hint,#hint').forEach(el=>el.remove());}document.querySelectorAll('.goal-audio').forEach(b=>b.remove());const hint=$('#hint');if(hint&&hint.textContent.trim()){const s=sentences[activeSentence],q=current();hint.innerHTML=phase===0?translationHint(s.zh,s.en):q?translationHint(q.prompt,q.mode==='gap'||q.mode==='order'?s.en:q.solution):hint.innerHTML;}if(phase===0){const p=$('.scene p');if(p)p.textContent=sentences[activeSentence].context+'尝试用英语说出：'}}
function resumeLesson(){const r=progress.resume;if(!r)return home();if(r.flowVersion!==16){activeLesson=r.activeLesson;activeSentence=r.activeSentence;learningMode=r.learningMode;return startSentence()}activeSentence=r.activeSentence;activeLesson=r.activeLesson;learningMode=r.learningMode;reviewMode=r.reviewMode||'analysis';configure();({phase,index,first,firstHint,hints,errors,selected,picked,results,queue,pending,navHistory}=r);page='learning';document.body.classList.remove('goal-view');document.body.classList.add('in-lesson');setHeader(learningMode==='original'?'口头翻译':units[0].lessons[activeLesson],learningMode==='original'?'leaveOriginal()':'leaveLearning()');$('#app').innerHTML=r.html;$('#steps').innerHTML=stageNav();if($('#answer'))$('#answer').value=r.answer||'';refreshScenePrompt();if(activeSentence===1&&r.readyVersion!==2){navHistory=[];results=[];if(phase===0){renderStart();$('#answer').value=r.answer||''}else if(phase===1)renderReview();else if(phase<4){queue=tasks.map(t=>({...t}));index=Math.min(index,queue.length-1);loadTask()}else renderLessonReview(false);checkpoint();}}
function leaveLearning(){checkpoint();page='other';home()}
function startLesson(l){progress.questionDrafts=progress.questionDrafts||{};for(const key of Object.keys(progress.questionDrafts))if([l*2,l*2+1].includes(Number(key.split(':')[0])))delete progress.questionDrafts[key];progress.lessonAnswers=progress.lessonAnswers||{};progress.lessonAnswers[l]=[];delete sentenceViews[l*2];delete sentenceViews[l*2+1];activeLesson=l;activeSentence=l*2;learningMode='lesson';startSentence()}
function configure(){const s=sentences[activeSentence];target=s.en;dictionary=s.chunks.map((word,i)=>({word,meaning:s.words[i]}));tasks=[{id:'recall',mode:'text',stage:3,skill:'原句表达',title:'',translate:true,prompt:s.zh,solution:s.en,hint:s.core},...s.transfer.map((t,i)=>({id:'transfer_'+i,mode:'text',stage:3,skill:'新句运用',title:'',translate:true,prompt:t[0],solution:t[1],hint:s.core}))];}
function startSentence(){reviewMode='analysis';configure();navHistory=[];phase=0;index=0;first='';firstHint=0;hints=0;errors=0;results=[];queue=[];pending=null;page='learning';document.body.classList.remove('goal-view');document.body.classList.add('in-lesson');setHeader(units[0].lessons[activeLesson],'leaveLearning()');renderStart();first=getQuestionDraft('attempt');$('#answer').value=first;checkpoint()}
const sentenceViews={};
function expandedStages(){if(learningMode!=='lesson')return '';const selected=phase===4?2:activeSentence%2;return `<nav class="lesson-route" aria-label="本课进度">${['第 1 句','第 2 句','学习回顾'].map((title,i)=>`<button class="route-item ${selected===i?'active':''}" onclick="${i===2?'jumpStage(4)':`jumpSentence(${i})`}" ${selected===i?'aria-current="step"':''}>${title}</button>`).join('')}</nav>${phase===4?'':`<nav class="sentence-stages" aria-label="当前句学习环节">${[[0,'尝试表达'],[1,'反馈解析'],[3,phase===3&&index<queue.length?`加练 ${index+1}/${queue.length}`:'加练']].map(([i,l],n)=>`<button class="step ${i===phase?'active':''}" onclick="jumpStage(${i})" ${i===phase?'aria-current="step"':''}>${l}</button>`).join('')}</nav>`}`}
function lessonProgress(){
 const total=sentences.filter(s=>s.lesson===activeLesson).reduce((n,s)=>n+2+s.transfer.length,0);
 return {total,done:Math.min(total,(progress.lessonAnswers?.[activeLesson]||[]).length)};
}
function markLessonAnswer(kind){
 if(learningMode!=='lesson')return;
 progress.lessonAnswers=progress.lessonAnswers||{};const list=progress.lessonAnswers[activeLesson]||(progress.lessonAnswers[activeLesson]=[]),key=activeSentence+':'+kind;
 if(!list.includes(key))list.push(key);save();$('#steps').innerHTML=stageNav();
}
function stageNav(){
 if(learningMode!=='lesson')return `<div class="learning-navigation">${questionBackButton()}</div>`;
 const {total,done}=lessonProgress();
 return `<div class="learning-navigation">${questionBackButton()}<details class="lesson-progress-menu"><summary aria-label="展开或收起学习进度与环节跳转"><span class="whole-lesson-progress" role="progressbar" aria-label="整课答题进度" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}" aria-valuetext="已作答 ${done} 题，共 ${total} 题"><i style="width:${total?done/total*100:0}%"></i></span></summary><div class="progress-popover"><p>${done} / ${total} 题</p>${expandedStages()}</div></details></div>`;
}
const firstAttemptSubmit=submitFirst;
submitFirst=function(){if($('#answer')?.value.trim()){storeQuestionDraft('attempt',$('#answer').value);markLessonAnswer('attempt')}firstAttemptSubmit()};

function cacheSentenceView(){if(learningMode==='lesson'&&page==='learning'&&phase<4)sentenceViews[activeSentence]=structuredClone(snapshot())}
function jumpSentence(n){if(phase!==4&&activeSentence%2===n)return;cacheSentenceView();const next=activeLesson*2+n,saved=sentenceViews[next];if(saved){progress.resume=structuredClone(saved);resumeLesson();checkpoint()}else{activeSentence=next;startSentence()}}
function jumpStage(n){cacheSentenceView();remember();page='learning';document.body.classList.remove('goal-view');document.body.classList.add('in-lesson');phase=n;pending=null;if(n===0){renderStart();if($('#answer'))$('#answer').value=first}else if(n===1){renderReview()}else if(n===4){renderLessonReview(false)}else{configure();queue=tasks.filter(t=>t.id!=='recall').map(t=>({...t}));index=0;loadTask()}checkpoint()}
const oldLayout=layout;
layout=function(body){oldLayout(body);if(page==='learning'){$('#steps').innerHTML=stageNav();if(index>=queue.length&&queue.length){const count=$('.topline>span');if(count)count.textContent=''}const tag=$('.tag');if(tag)tag.textContent=learningMode==='lesson'?`第 ${activeSentence%2+1} / 2 句`:'表达再练';} };
renderStart=function(){const s=sentences[activeSentence];layout(`<div class="scene"><p>${s.context}尝试用英语说出：</p><strong>${s.zh}</strong></div>${input()}<button class="link inline-hint" onclick="startHint()">查看提示</button><div id="hint"></div><div id="feedback"></div><div class="actions"><button class="primary" onclick="submitFirst()">继续</button></div>${samples(true)}`)};
function translationHint(zh,en){return `<div class="box">${esc(zh)}：${esc(en)}</div>`}
startHint=function(){firstHint++;const s=sentences[activeSentence];$('#hint').innerHTML=translationHint(s.zh,s.en);checkpoint()};
taskHint=function(){if(pending||current()?.stage===2)return;hints++;const q=current(),s=sentences[activeSentence];$('#hint').innerHTML=translationHint(q.prompt,q.mode==='gap'||q.mode==='order'?s.en:q.solution);checkpoint()};
diagnose=function(t){const s=sentences[activeSentence];if(normalize(t)===normalize(s.en))return {html:esc(t),g:100,m:100,notes:[]};const missing=!normalize(t).includes(normalize(s.core));return {html:esc(t),g:null,m:null,notes:[missing?'请对照目标表达检查意思。':'核心表达已出现，请对照整句检查。']}};
function scoreCards(d){
 const reason=(prefix,fallback)=>d.notes.find(n=>n.startsWith(prefix))?.slice(prefix.length)||fallback;
 return `<div class="scoregrid">${[['语法正确性',d.g,reason('语法：',d.g===null?'暂无法评测':'句子结构与主谓搭配正确。')],['语义贴合度',d.m,reason('语义：',d.m===null?'暂无法评测':'完整传达了题目中的意思。')]].map(([label,n,why])=>`<div class="score"><div class="scoreline"><span>${label}</span><strong>${n??'—'}</strong></div><p>${esc(why)}</p></div>`).join('')}</div>`;
}
renderReview=function(nextAction="begin()"){
 reviewMode='analysis';const s=sentences[activeSentence],d=first?diagnose(first):{html:'尚未作答',g:null,m:null,notes:[]},practice=learningMode==='lesson';
 layout(`${learningStem()}<div id="reviewLower"><div class="english review-target">${esc(s.en).replace(esc(s.core),`<span class="green">${esc(s.core)}</span>`)}<button class="audio-icon" aria-label="朗读目标表达" onclick="speak(target)">${speakerIcon}</button></div><div class="explain-panel">${coreExplanation(s)}</div><details class="answer-analysis" ${d.g===100&&d.m===100?'':'open'}><summary>你的回答 <span>语法 ${d.g??'—'} · 语义 ${d.m??'—'}</span></summary><p class="answer-original">${d.html}</p>${scoreCards(d)}</details></div><div class="actions"><button class="primary" id="continue" onclick="${practice?'beginReviewSpeaking()':nextAction}">继续</button></div>`);initLearningSupport();entry(s);save();checkpoint();
};
function beginReviewSpeaking(){
 if(learningMode!=='lesson')return;
 reviewMode='speaking';clearAttemptSupport();stopGoalAudio();
 const lower=$('#reviewLower'),dock=$('.bottom-dock');
 lower.innerHTML=`<section class="review-speaking">${input('待回答')}<div id="feedback" role="status"></div></section>`;
 const mic=$('#reviewLower .recordbar');dock.innerHTML='';if(mic)dock.append(mic);
 const actions=document.createElement('div');actions.className='actions';actions.innerHTML='<button class="primary" id="continue" onclick="submitReviewPractice()">继续</button>';dock.append(actions);
 initLearningSupport();$('#chunkTranslation').hidden=true;$('#wholeTranslation').hidden=true;$('#wholeEntry').setAttribute('aria-expanded','false');$('#answer').value=getQuestionDraft('repeat');const scroll=$('.lesson-scroll');if(scroll)scroll.scrollTop=0;checkpoint();
}
function questionBackButton(){return '<button class="question-back" onclick="goBack()" aria-label="返回上一题或上一页"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'}
function storeQuestionDraft(kind,text){progress.questionDrafts=progress.questionDrafts||{};progress.questionDrafts[activeSentence+':'+kind]=text;save()}
function getQuestionDraft(kind){return progress.questionDrafts?.[activeSentence+':'+kind]||''}
function openPreviousExtra(n){
 page='learning';configure();queue=tasks.filter(t=>t.id!=='recall').map(t=>({...t}));index=n;loadTask();$('#answer').value=getQuestionDraft(current().id);checkpoint();
}
function submitReviewPractice(){
 if(reviewMode!=='speaking')return;
 const text=$('#answer')?.value.trim();if(!text)return feedback('请先作答。');
 stopRecord();const d=diagnose(text),e=entry(sentences[activeSentence]);
 storeQuestionDraft('repeat',text);e.lastReview={answer:text,grammar:d.g,semantic:d.m,notes:d.notes};e.last=Date.now();markLessonAnswer('repeat');save();
 $('#feedback').innerHTML=scoreCards(d);$('#feedback').scrollIntoView({block:'nearest'});$('#continue').setAttribute('onclick','begin()');checkpoint();
}
begin=function(){remember();queue=tasks.filter(t=>t.id!=='recall').map(t=>({...t}));index=0;results=[];retryKeys=new Set();loadTask()};
renderTask=function(){const q=current(),s=sentences[activeSentence],isWords=q.mode==='gap'||q.mode==='order';let content='';if(isWords){const slots=q.correct.map((_,i)=>`<span class="word-slot" id="slot${i}" aria-label="第 ${i+1} 个词"></span>`).join('');if(q.mode==='gap'){const parts=s.en.split(s.core);content=`<div class="gapline">${esc(parts[0])}<span class="inline-slots">${slots}</span>${esc(parts[1]||'')}</div>`}else content=`<div class="answertray" id="tray">${slots}</div>`;content+=`<div class="tilebank">${q.tiles.map((t,i)=>`<button class="tile" id="tile${i}" onclick="pick(${i})">${esc(t)}</button>`).join('')}</div>`}else content=input();const prompt=q.mode==='gap'?esc(s.zh).replace(esc(s.focus),`<span class="translation-focus">${esc(s.focus)}</span>`):esc(q.prompt);layout(`${isExtraQuestion(q)?'<span class="extra-pill">加练题</span>':''}${q.title?`<h2>${q.title}</h2>`:''}<div class="scene">${q.translate?'<p class="small">尝试用英语说出</p>':''}<strong>${prompt}</strong></div>${content}${isWords?'':'<button class="link inline-hint" onclick="taskHint()">查看提示</button><div id="hint"></div>'}<div id="feedback"></div><div class="actions" id="actions"><button class="primary" id="continue" onclick="check()" ${isWords?'disabled':''}>继续</button></div>`);checkpoint()};
const oldNormalize=normalize;normalize=function(t){return oldNormalize(t).replace(/\bwe'll\b/g,'we will').replace(/\bi'll\b/g,'i will').replace(/\bwe've\b/g,'we have')};
assess=function(q,t){if(normalize(t)===normalize(q.solution||target))return null;const s=sentences[activeSentence];if(!normalize(t).includes(normalize(s.core)))return `试着用 ${s.core} 再表达一次。`;return '请核对人物、事项和时间，再试一次。也可以查看提示。'};
function scoreOriginalReview(){const text=$('#answer')?.value.trim();if(!text)return feedback('请先作答。');stopRecord();remember();first=text;firstHint=0;const d=diagnose(text),e=entry(sentences[activeSentence]);e.last=Date.now();e.attempts++;e.lastReview={answer:text,grammar:d.g,semantic:d.m,notes:d.notes};e.status=d.g===100&&d.m===100?'已完成练习':'需要再练';if(d.g===100&&d.m===100)e.examples=[...new Set([...e.examples,text])];save();phase=1;renderReview('leaveOriginal()');checkpoint()}
function isExtraQuestion(q){return !!q&&/^(transfer_|extra_)/.test(q.id)}
function scoreExtraQuestion(){
 if(pending)return advance();
 const q=current(),text=$('#answer')?.value.trim();if(!text)return feedback('请先作答。');
 stopRecord();remember();const exact=normalize(text)===normalize(q.solution);
 const known=sentences.flatMap(s=>[s.en,...s.transfer.map(x=>x[1]),...s.extra.map(x=>x[1])]).some(t=>normalize(t)===normalize(text));
 const corrected=normalize(text).replace(/\bwe is\b/g,'we are').replace(/\bare you on track to\b/g,'are you on track with').replace(/\bon track to the\b/g,'on track with the').replace(/\blets\b/g,"let's");
 const minorError=!exact&&corrected===normalize(q.solution);
 const g=exact||known?100:minorError?80:null,m=exact||minorError?100:null;
 storeQuestionDraft(q.id,text);pending={id:q.id,skill:q.skill,stage:q.stage,text,status:exact?'complete':'reviewed',grammar:g,semantic:m};markLessonAnswer(q.id);
 layout(`${learningStem()}<div class="compare"><label>你的回答</label><p>${esc(text)}</p></div><div class="scoregrid">${[['语法正确性',g,g===100?'句子结构与语法正确。':g===80?'意思已表达清楚，请核对参考表达中的动词或介词搭配。':'演示暂无法准确判断这句的语法，请对照参考表达。'],['语义贴合度',m,m===100?'完整传达了题目中的意思。':'演示暂无法准确判断语义贴合度，请对照参考表达。']].map(([label,n,reason])=>`<div class="score"><div class="scoreline"><span>${label}</span><strong>${n??'—'}${n===null?'':'<small> / 100</small>'}</strong></div><p>${reason}</p></div>`).join('')}</div><div class="explain-panel"><span class="small">参考表达</span><p class="english">${esc(q.solution)}<button class="audio-icon" aria-label="朗读参考表达" onclick="speak(current().solution)">${speakerIcon}</button></p></div><div class="actions"><button class="primary" onclick="advance()">继续</button></div>`);initLearningSupport();checkpoint();
}
check=function(){if(learningMode==='original')return scoreOriginalReview();if(isExtraQuestion(current()))return scoreExtraQuestion();originalCheck();checkpoint()};pick=function(i){originalPick(i);checkpoint()};
remember=function(){originalRemember();navHistory[navHistory.length-1].activeSentence=activeSentence};
goBack=function(){
 stopRecord();if('speechSynthesis' in window)speechSynthesis.cancel();
 if(learningMode!=='lesson'){
  if(learningMode!=='original'&&phase===3&&index>0){index--;loadTask();return}
  return leaveOriginal();
 }
 if(phase===0)storeQuestionDraft('attempt',$('#answer')?.value||'');
 if(phase===1&&reviewMode==='speaking')storeQuestionDraft('repeat',$('#answer')?.value||'');
 if(phase===3&&current()&&!pending)storeQuestionDraft(current().id,$('#answer')?.value||'');
 navHistory=[];page='learning';
 if(phase===1){pending=null;if(reviewMode==='speaking'){renderReview();checkpoint();return}phase=0;renderStart();$('#answer').value=getQuestionDraft('attempt')||first||'';checkpoint();return}
 if(phase===3&&pending){pending=null;loadTask();$('#answer').value=getQuestionDraft(current().id);checkpoint();return}
 if(phase===4){activeSentence=activeLesson*2+1;return openPreviousExtra(sentences[activeSentence].transfer.length-1)}
 if(phase===3&&index>=queue.length&&queue.length)return openPreviousExtra(sentences[activeSentence].transfer.length-1);
 if(phase===3&&current()){
  if(index>0)return openPreviousExtra(index-1);
  first=getQuestionDraft('attempt');phase=1;pending=null;renderReview();return beginReviewSpeaking();
 }
 if(activeSentence%2===1){activeSentence=activeLesson*2;configure();queue=tasks.filter(t=>t.id!=='recall').map(t=>({...t}));index=queue.length;pending=null;return sentenceBridge()}
 lessonIntro(0,activeLesson,true);
};
feedback=function(t,good=false){$('#feedback').innerHTML=`<div class="feedback ${good?'success':''}">${t}</div>`;$('#feedback').scrollIntoView({block:'nearest'})};
function favoriteControls(s){const saved=!!progress.entries[s.id]?.favorite;return `<div class="favorite-controls"><button class="favorite ${saved?'saved':''}" onclick="toggleFavorite('${s.id}',this)">${saved?'★ 已收藏':'☆ 收藏'}</button><button class="favorites-entry" onclick="library('favorites')">我的收藏 <span aria-hidden="true">›</span></button></div>`}
function harvest(s){return `<div class="harvest-card"><h3>${s.core}</h3><p class="english">${esc(s.en)}</p><p>${s.zh}</p>${favoriteControls(s)}</div>`}
renderResults=function(){const s=sentences[activeSentence],e=entry(s),tested=results.filter(r=>r.stage===3),pass=tested.length>0&&tested.every(r=>r.status==='complete');e.status=pass?'已完成练习':'需要再练';e.last=Date.now();e.attempts++;e.examples=[...new Set([...e.examples,...tested.filter(r=>r.status==='complete').map(r=>r.text)])];save();if(learningMode==='lesson'){if(activeSentence%2===0)return sentenceBridge();if(!progress.lessons.includes(activeLesson))progress.lessons.push(activeLesson);progress.resume=null;save();return renderLessonReview(true)}layout(`<div class="bigcheck">${pass?'✓':'↗'}</div><h2>本次再练完成</h2>${harvest(s)}<div class="actions"><button class="primary" onclick="finishSentence()">继续</button></div>`);checkpoint()};
function sentenceBridge(){
 phase=3;const expressions=lessonGoals[activeLesson].expressions||lessonGoals[activeLesson].parts;
 layout(`<div class="lesson-bridge"><div class="bridge-done"><span>✓ 已掌握</span><h3>${esc(expressions[0])}</h3></div><div class="bridge-next"><span>接下来</span><h3>${esc(expressions[1])}</h3></div></div><div class="actions"><button class="primary" onclick="nextSentence()">继续</button></div>`);checkpoint();
}
function nextSentence(){cacheSentenceView();remember();const bridge=navHistory[navHistory.length-1];activeSentence=activeLesson*2+1;startSentence();navHistory=[bridge];renderStart();checkpoint()}
function renderLessonReview(completed=false){phase=4;layout(`<h2 class="lesson-complete-title">${completed?'本课已完成':'本课回顾'}</h2>${sentences.filter(s=>s.lesson===activeLesson).map(harvest).join('')}${completed?'':''}<div class="actions"><button class="primary" onclick="finishLessonReview()">完成</button></div>`);if(completed){page='review';progress.resume=null;save()}else checkpoint()}
function finishLessonReview(){progress.resume=null;save();page='other';home()}
function leaveOriginal(){progress.resume=null;save();page='other';library()}
function finishSentence(){if(learningMode==='original')return leaveOriginal();progress.resume=null;save();page='other';expressionDetail(activeSentence)}
function toggleFavorite(id,button){const s=sentences.find(x=>x.id===id),e=entry(s);e.favorite=!e.favorite;save();if(button){button.textContent=e.favorite?'★ 已收藏':'☆ 收藏';button.classList.toggle('saved',e.favorite)}}
function library(){checkpoint();libraryFilter='favorites';const list=sentences.filter(s=>progress.entries[s.id]?.favorite);shell('我的收藏',`${list.length?list.map(s=>`<button class="expression-card" onclick="reviewExpression(${sentences.indexOf(s)},false,true)"><div><b>${s.core}</b><span>★</span></div><p class="expression-original" lang="en">${esc(s.en)}</p><p class="expression-translation">${s.zh}</p></button>`).join(''):'<div class="empty-state"><span>☆</span><h3>还没有收藏</h3><button class="primary" onclick="home()">去学习</button></div>'}`,'','home()','library')}
function expressionDetail(i){checkpoint();const s=sentences[i],e=entry(s);shell('表达详情',`<div class="expression-heading"><span class="small">${units[0].lessons[s.lesson]}</span><h2>${s.core}</h2>${favoriteControls(s)}</div><p>${s.meaning}</p><div class="harvest-card"><span class="small">学习句</span><p class="english">${esc(s.en)}<button class="audio-icon" aria-label="朗读句子" onclick="speak(sentences[${i}].en)">${speakerIcon}</button></p><p>${s.zh}</p>${coreExplanation(s)}</div>${e.examples.length?`<h3 class="section-title">我练过的句子</h3>${e.examples.filter(t=>normalize(t)!==normalize(s.en)).map(t=>`<p class="example-history">${esc(t)}</p>`).join('')}`:''}<p class="small">${e.status}${e.attempts?' · 已练 '+e.attempts+' 次':''}</p>`,`<div class="actions"><button class="primary" onclick="reviewExpression(${i})">复习一下</button><button class="secondary" onclick="chooseMore(${i})">换个情境练</button></div>`,'library()')}
function reviewExpression(i,extra=false,originalOnly=false){activeSentence=i;activeLesson=sentences[i].lesson;learningMode=originalOnly?'original':extra?'extra':'review';configure();navHistory=[];results=[];first='';firstHint=0;queue=extra?sentences[i].extra.map((t,n)=>({id:'extra_'+n,mode:'text',stage:3,skill:'新句运用',translate:true,title:'',prompt:t[0],solution:t[1],hint:sentences[i].core})):tasks.filter(t=>originalOnly?t.id==='recall':t.stage===3);index=0;page='learning';document.body.classList.remove('goal-view');document.body.classList.add('in-lesson');setHeader(originalOnly?'口头翻译':extra?'换个情境练':'复习表达',originalOnly?'leaveOriginal()':'leaveLearning()');loadTask()}
function chooseMore(i){shell('换个情境练',`<span class="pill">${sentences[i].core}</span><h2 class="intro-title">换两句话，再用一次。</h2><div class="task-outline">${sentences[i].extra.map((x,n)=>`<div><span>${n+1}</span>${x[0]}</div>`).join('')}</div><p class="small">本版使用预设例句。</p>`,`<div class="actions"><button class="primary" onclick="reviewExpression(${i},true)">继续</button></div>`,`expressionDetail(${i})`)}
function reviewNext(){const i=sentences.map((s,i)=>({i,e:progress.entries[s.id]})).filter(x=>x.e).sort((a,b)=>(a.e.last||0)-(b.e.last||0))[0]?.i;if(i===undefined)return library();reviewExpression(i)}
function resetDemo(){shell('重置体验','<h2>重新从头体验？</h2><p>会清除当前浏览器中的课程进度、收藏和练习记录。</p>','<div class="actions"><button class="primary" onclick="confirmReset()">重置体验</button><button class="link" onclick="home()">取消</button></div>')}
function confirmReset(){progress={version:1,curriculumVersion:2,entries:{},lessons:[],resume:null,chat:null};page='other';save();home()}
reset=resetDemo;
document.addEventListener('input',e=>{if(e.target.id==='answer')checkpoint()});addEventListener('pagehide',checkpoint);
const chatTasks=[
 {sentenceIndex:0,label:'汇报开发进度'},
 {sentenceIndex:3,label:'对齐优先解决的问题'},
 {sentenceIndex:5,label:'约定下次跟进'}
];
const chatGoals=chatTasks.map(task=>task.label);
const chatPrompts=[
 'Morning, everyone. Thanks for joining. Let’s start with our current plan. How is the product development going?',
 'Good to hear. We also have some user feedback. Some users can’t log in. Others say the app is slow. We have different priorities. How should we move forward?',
 'Agreed. Let’s fix the login issue first. We’ll move the deadline to next Friday. When should we check our progress again?'
];
const chatTranslations=[
 '大家早上好。谢谢大家来参加。我们先说说目前的计划。产品开发进展怎么样？',
 '听到这个消息真好。我们也收到了一些用户反馈。有些用户无法登录。还有人说应用很慢。大家的优先考虑不一样。接下来我们怎么推进？',
 '同意。我们先解决登录问题。截止日期改到下周五。我们什么时候再一起看看进展？'
];
const chatSpeakers=['老板','老板','老板'];
const bulbIcon='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 18h6M10 21h4M8.4 14.7a6 6 0 1 1 7.2 0c-1 .8-1.1 1.5-1.1 2.3h-5c0-.8-.1-1.5-1.1-2.3Z"/></svg>';
function chatLines(text,translation,name='同事'){
 const english=text.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[text],chinese=translation.match(/[^。！？]+[。！？]+|[^。！？]+$/g)||[translation];
 if(english[0]?.trim()==='Morning, everyone.'&&english[1]?.trim()==='Thanks for joining.'){english.splice(0,2,english[0].trim()+' '+english[1].trim());chinese.splice(0,2,chinese[0]+chinese[1])}
 return english.map((line,i)=>({role:'ai',name,text:line.trim(),translation:(chinese[i]||'').trim()}));
}
let chatRevealTimer=null;
function newChat(){return {version:15,checks:Array(3).fill(false),messages:[{role:'scene',text:'产品早会'},...chatLines(chatPrompts[0],chatTranslations[0],chatSpeakers[0])],visibleCount:2,group:0,draft:'',inputMode:'voice',hintLevel:0,done:false}}
function chatWaiting(){return chatState.visibleCount<chatState.messages.length}
function revealChatLine(){
 if(chatRevealTimer)clearTimeout(chatRevealTimer);chatRevealTimer=null;
 if(!chatWaiting())return;const c=chatState;
 chatRevealTimer=setTimeout(()=>{chatRevealTimer=null;if(page!=='chat'||chatState!==c)return;c.visibleCount++;renderChat()},1000);
}
const keyboardIcon='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M5 9h2m3 0h2m3 0h2m2 0h1M5 12h2m3 0h2m3 0h2M7 15h10"/></svg>';
function chatComposer(){const keyboard=chatState.inputMode==='keyboard';return `<div class="voice-controls">${keyboard?'':`<button class="mic" aria-label="麦克风作答" onclick="chatMic()">${micIcon}</button>`}<button class="input-mode-toggle" aria-label="${keyboard?'切换为语音作答':'切换为键盘输入'}" onclick="toggleChatInput()">${keyboard?micIcon:keyboardIcon}</button><button class="send-message" onclick="sendChat()">发送</button></div>`}
function toggleChatInput(){if(chatWaiting()||chatState.done)return;keepChatDraft();chatState.inputMode=chatState.inputMode==='keyboard'?'voice':'keyboard';renderChat();if(chatState.inputMode==='keyboard')$('#chatAnswer')?.focus()}

function startChat(){checkpoint();page='chat';chatState=progress.chat?.version===15?progress.chat:newChat();renderChat()}
function chatTargets(g){return [sentences[chatTasks[g].sentenceIndex]]}
function chatFeedback(f){return `<section class="dialog-feedback grammar-only"><div class="grammar-scoreline"><span>语法准确性</span><b>${f.g??'—'}${f.g===null?'':'<small> / 100</small>'}</b></div><p>${esc(f.grammar)}</p><details class="dialog-analysis"><summary>参考表达</summary>${chatTargets(f.group).map(s=>`<p class="english">${esc(s.en).replace(esc(s.core),`<span class="green">${esc(s.core)}</span>`)}</p>`).join('')}</details></section>`}
function renderChatMessage(m,i){
 if(m.role==='feedback')return chatFeedback(m);
 if(m.role==='scene')return `<div class="chat-scene">${esc(m.text)}</div>`;
 return `<div class="chat-msg ${m.role}">${m.role==='ai'?avatar():''}<div><span class="speaker">${m.role==='ai'?m.name:'你'}</span><div class="bubble"><span lang="en">${esc(m.text)}</span>${m.role==='ai'?`<div class="message-tools"><button class="translate-button ${m.translated?'active':''}" aria-label="${m.translated?'收起':'查看'}这句话的中文翻译" aria-expanded="${!!m.translated}" aria-controls="chatTranslation${i}" onclick="toggleChatTranslation(${i})">译</button></div><p class="message-translation" id="chatTranslation${i}" lang="zh-CN" ${m.translated?'':'hidden'}>${esc(m.translation)}</p>`:''}</div></div></div>`;
}
function chatSupport(){
 const c=chatState,s=chatTargets(c.group)[0];
 return `<div class="chat-support"><div class="chat-hint-controls"><button class="expression-toggle ${c.hintLevel===1?'active':''}" onclick="chatHint()" aria-expanded="${c.hintLevel>0}" aria-controls="chatHintContent">${bulbIcon}<span>表达提示</span></button>${c.hintLevel>0?`<button class="expression-toggle ${c.hintLevel===2?'active':''}" onclick="chatFullHint()" aria-expanded="${c.hintLevel===2}" aria-controls="chatHintContent">${bulbIcon}<span>整句提示</span></button>`:''}</div>${c.hintLevel>0?`<div id="chatHintContent" aria-live="polite">${c.hintLevel===1?`<div class="chat-core-hint"><span class="core-chip" lang="en">${esc(s.core)}</span></div>`:`<div class="chat-full-hint"><p lang="en">${esc(s.en)}<button class="audio-icon" aria-label="朗读参考表达" onclick="speak(chatTargets(chatState.group)[0].en)">${speakerIcon}</button></p><p lang="zh-CN">${esc(s.zh)}</p></div>`}</div>`:''}</div>`;
}
function pendingChatReply(){
 const c=chatState;
 return `<div class="chat-msg user pending-turn" id="pendingReply"><div class="pending-content"><label class="speaker pending-label" for="chatAnswer">你</label><div class="bubble pending-bubble"><textarea id="chatAnswer" rows="2" aria-label="你的待回答对话框" placeholder="待回答" ${c.inputMode==='keyboard'?'':'readonly'}>${esc(c.draft)}</textarea></div>${chatSupport()}</div></div>`;
}
function renderChat(keepScroll=false){
 const oldScroll=$('.chatlog')?.scrollTop||0;page='chat';document.body.classList.remove('in-lesson','goal-view');setHeader('AI实战演练','leaveChat()');$('#steps').innerHTML='';const c=chatState;
 $('#app').innerHTML=`<div class="mission-list">${chatGoals.map((t,i)=>`<div class="${c.checks[i]?'done':''}"><span>${c.checks[i]?'✓':i===c.group&&!c.done?'●':'○'}</span>${t}</div>`).join('')}</div><div class="lesson-scroll chatlog">${c.messages.slice(0,c.visibleCount).map(renderChatMessage).join('')}${chatWaiting()?'<div class="chat-typing" aria-label="同事正在输入"><span></span><span></span><span></span></div>':c.done?'':pendingChatReply()}</div><div class="bottom-dock chat-composer">${chatWaiting()?'':c.done?'<div class="actions"><button class="primary" onclick="finishChat()">继续</button></div>':chatComposer()}</div>`;
 const log=$('.chatlog');log.scrollTop=keepScroll?oldScroll:log.scrollHeight;progress.chat=c;save();revealChatLine();
}
function keepChatDraft(){if($('#chatAnswer'))chatState.draft=$('#chatAnswer').value}
function toggleChatTranslation(i){const m=chatState.messages[i];if(m?.role!=='ai')return;keepChatDraft();m.translated=!m.translated;renderChat(true)}
function chatMic(){if(chatState.done||chatWaiting()||chatState.inputMode==='keyboard')return;chatState.draft=chatTargets(chatState.group).map(s=>s.en).join(' ');$('#chatAnswer').value=chatState.draft;save()}
function chatHint(){keepChatDraft();chatState.hintLevel=chatState.hintLevel===1?0:1;renderChat()}
function chatFullHint(){if(chatState.hintLevel<1)return;keepChatDraft();chatState.hintLevel=chatState.hintLevel===2?1:2;renderChat()}
function scoreChat(text,group){
 const n=normalize(text),s=chatTargets(group)[0];
 const example=typeof demoAnswers!=='undefined'?demoAnswers[s.id]?.find(x=>normalize(x.text)===n):null;
 const known=sentences.some(x=>[x.en,...x.transfer.map(t=>t[1]),...x.extra.map(t=>t[1])].some(t=>normalize(t)===n));
 return {role:'feedback',answer:text,group,g:example?example.g:known?100:null,
 grammar:example?example.grammar:known?'句子结构和搭配正确。':'当前 demo 暂无法可靠判断这句的语法。'};
}
function chatClosing(text){
 // A small demo branch keeps the agreed follow-up day consistent with the reply.
 // Open-ended understanding will be handled by the company API.
 const days={monday:['Monday','周一'],tuesday:['Tuesday','周二'],wednesday:['Wednesday','周三'],thursday:['Thursday','周四'],friday:['Friday','周五'],saturday:['Saturday','周六'],sunday:['Sunday','周日'],tomorrow:['Tomorrow','明天']};
 const match=normalize(text).match(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow)\b/g);
 const followUp=/\b(circle back|check|talk|meet|follow up|catch up)\b/i.test(text);
 const negative=/\b(not|can't|cannot|won't)\b/i.test(text);
 if(followUp&&!negative&&match?.length===1){const [en,zh]=days[match[0]];return {text:`${en} works. Let’s check our progress then. Thanks, everyone.`,translation:`${zh}可以。到时我们再一起看看进展。谢谢大家。`}}
 return {text:'Thanks. We still need to agree on a time to follow up.',translation:'谢谢。我们还需要确定下次跟进的时间。'};
}
function sendChat(){
 const c=chatState;if(c.done||chatWaiting())return;const text=$('#chatAnswer').value.trim();if(!text)return;
 const g=c.group,f=scoreChat(text,g);c.messages.push({role:'user',text},{...f});c.checks[g]=true;
 c.draft='';c.hintLevel=0;c.visibleCount=c.messages.length+1;
 if(g<chatTasks.length-1){c.group++;c.messages.push(...chatLines(chatPrompts[c.group],chatTranslations[c.group],chatSpeakers[c.group]))}
 else {const closing=chatClosing(text);c.messages.push(...chatLines(closing.text,closing.translation));c.done=true}
 renderChat();
}
function leaveChat(){if(chatRevealTimer)clearTimeout(chatRevealTimer);chatRevealTimer=null;chatState.draft=$('#chatAnswer')?.value||'';progress.chat=chatState;save();page='other';home()}
function finishChat(){
 const c=chatState,feedbacks=c.messages.filter(m=>m.role==='feedback');
 chatTasks.forEach((task,i)=>{const s=sentences[task.sentenceIndex],f=feedbacks.find(x=>x.group===i),e=entry(s);e.status=f?.g===100?'已完成练习':f?.g===null?'已作答':'需要再练';e.last=Date.now();e.lastPracticeGrammar=f?.g??null});
 if(!progress.lessons.includes(3))progress.lessons.push(3);progress.chat=null;save();page='other';
 shell('实战回顾',`<h2>本次实战已完成</h2>${chatTasks.map((task,i)=>{const s=sentences[task.sentenceIndex],f=feedbacks.find(x=>x.group===i);return `<div class="harvest-card"><span class="small">${task.label}</span><h3>${esc(s.core)}</h3><p class="english">${esc(f?.answer||'')}</p><div class="grammar-scoreline"><span>语法准确性</span><b>${f?.g??'—'}${f?.g==null?'':'<small> / 100</small>'}</b></div><p>${esc(f?.grammar||'尚未作答')}</p>${favoriteControls(s)}</div>`}).join('')}`,`<div class="actions"><button class="primary" onclick="home()">完成</button><button class="secondary" onclick="library('favorites')">我的收藏</button></div>`);
}
document.addEventListener('input',e=>{if(e.target.id==='chatAnswer'&&chatState){chatState.draft=e.target.value;progress.chat=chatState;save()}});
home();

function readLearningGoal(button){
 const note=$('#goalAudioStatus');
 if(!('speechSynthesis' in window)){note.textContent='当前浏览器不支持朗读';return}
 const synth=window.speechSynthesis;
 if(synth.paused){synth.resume();button.classList.add('playing');button.setAttribute('aria-label','暂停朗读');button.setAttribute('aria-pressed','true');return}
 if(synth.speaking){synth.pause();button.classList.remove('playing');button.setAttribute('aria-label','继续朗读');button.setAttribute('aria-pressed','false');return}
 const utterance=new SpeechSynthesisUtterance(currentGoalText);utterance.lang='zh-CN';utterance.rate=.95;
 utterance.onstart=()=>{button.classList.add('playing');button.setAttribute('aria-label','暂停朗读');button.setAttribute('aria-pressed','true')};
 utterance.onend=()=>{button.classList.remove('playing');button.setAttribute('aria-label','朗读本课目标');button.setAttribute('aria-pressed','false')};
 utterance.onerror=()=>{button.classList.remove('playing');button.setAttribute('aria-pressed','false')};
 synth.speak(utterance);
}
