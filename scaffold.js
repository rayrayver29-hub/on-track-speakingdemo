// Two levels of support for the initial attempt. No timer survives navigation.
const attemptChunks=[[["总体来说", "Overall"], ["我们的产品开发", "our product development"], ["在按计划推进", "be on track with …"]], [["听起来", "It sounds like …"], ["我们", "we"], ["还没有完全", "not quite"], ["达成共识", "be on the same page"]], [["我们来", "Let’s …"], ["深挖一下", "drill into"], ["用户提到的", "users mentioned"], ["痛点", "the pain points"]], [["我们来", "Let’s …"], ["对齐一下", "align on"], ["先解决哪些问题", "what we need to fix first"]], [["我们商定", "We agreed to …"], ["把截止日期推迟", "push the deadline"], ["到下周五", "to next Friday"]], [["我们", "Let’s …"], ["周四", "on Thursday"], ["再回头讨论这件事", "circle back"], ["看看进展如何", "to see where we are"]]];
const transferChunks=[[[["我们的网站更新", "our website update"], ["仍在按计划推进", "still be on track with …"]], [["你的周报", "your weekly report"], ["在按计划推进吗", "be on track with …?"]]], [[["对于截止日期", "about the deadline"], ["我们", "we"], ["达成共识了吗", "Are … on the same page?"]], [["我想确认", "I want to make sure …"], ["我们对这件事的理解一致", "we’re on the same page"]]], [[["在做调整之前", "before we make changes"], ["我们需要", "We need to …"], ["深挖痛点", "drill into the pain points"]], [["我们能", "Can we …?"], ["深挖一下", "drill into"], ["上次用户测试中发现的", "from the last user test"], ["痛点吗", "the pain points"]]], [[["在告诉客户之前", "before we tell the client"], ["我们能", "Can we …?"], ["先对齐一下", "align on"], ["时间安排吗", "the timeline"]], [["我们来", "Let’s …"], ["对齐一下", "align on"], ["由谁处理用户反馈", "who will handle the user feedback"]]], [[["我们能", "Can we …?"], ["把截止日期推迟", "push the deadline"], ["到周一吗", "to Monday"]], [["如果需求有变化", "if the requirements change"], ["我们就需要", "We’ll need to …"], ["推迟截止日期", "push the deadline"]]], [[["我会", "I will …"], ["在明天", "tomorrow"], ["和客户", "with the client"], ["回头再聊", "circle back"]], [["我们", "Let’s …"], ["会后", "after the meeting"], ["再回头讨论", "circle back to"], ["预算", "the budget"]]]];
let attemptSupport=null,guideFrame=null;
function clearAttemptSupport(){
 if(attemptSupport?.timer)clearTimeout(attemptSupport.timer);
 attemptSupport=null;removeChunkGuide();
}
const scaffoldLayout=layout,scaffoldShell=shell;
layout=function(body){clearAttemptSupport();stopGoalAudio();scaffoldLayout(body)};
shell=function(...args){clearAttemptSupport();stopGoalAudio();scaffoldShell(...args)};
function attemptHasStarted(){return !!($('#answer')?.value.trim())||!!attemptSupport?.started}
function markAttemptStarted(){if(!attemptSupport)return;attemptSupport.started=true;if(attemptSupport.timer)clearTimeout(attemptSupport.timer);attemptSupport.timer=null}
function supportQuestion(){
 const s=sentences[activeSentence],q=phase===0||phase===1?null:current();
 let chunks=attemptChunks[activeSentence];
 if(q&&q.id.startsWith('transfer_'))chunks=transferChunks[activeSentence][Number(q.id.split('_')[1])];
 return {zh:q?q.prompt:s.zh,en:q?q.solution:s.en,chunks,initial:phase===0,extra:!!q&&isExtraQuestion(q)};
}
function chunkSentence(zh,chunks){
 let rest=zh,out='';
 chunks.forEach(([cn],i)=>{const at=rest.indexOf(cn);if(at<0)return;const before=rest.slice(0,at);rest=rest.slice(at+cn.length);const punctuation=rest.match(/^[，。？！、：]/)?.[0]||'';rest=rest.slice(punctuation.length);out+=esc(before)+`<span role="button" tabindex="0" class="zh-chunk" id="zhChunk${i}" onclick="lookupAttemptChunk(${i},event)" onkeydown="activateAttemptChunk(${i},event)" aria-expanded="false" aria-controls="chunkTranslation">${esc(cn+punctuation)}</span>`});
 return out+esc(rest);
}
function learningStem(q=supportQuestion()){
 const s=sentences[activeSentence];
 return `<div class="learning-stem" id="reviewPrompt"><div class="stem-context">${q.extra?'<span class="extra-pill">加练题</span>':esc(s.context)}</div><div class="attempt-question-row"><div class="attempt-sentence" id="attemptSentence">“${chunkSentence(q.zh,q.chunks)}”<button class="whole-entry" id="wholeEntry" onclick="showWholeAttempt()" aria-label="看整句" aria-expanded="false" aria-controls="wholeTranslation">${bulbIcon}</button></div><div class="chunk-translation" id="chunkTranslation" role="status" hidden></div></div><div class="whole-support" id="wholeSupport"><div id="wholeTranslation" class="whole-translation" hidden><p lang="en">${esc(q.en)}<button class="audio-icon" onclick="speak(attemptSupport.question.en)" aria-label="朗读整句">${speakerIcon}</button></p><div class="whole-tools"><button class="collapse-icon" onclick="hideWholeAttempt()" aria-label="收起翻译"><span aria-hidden="true">▴</span></button></div><span id="audioNote" role="status"></span></div></div></div>`;
}
function initLearningSupport(guide=false){
 attemptSupport={root:$('#attemptSentence'),timer:null,looked:false,started:false,open:-1,question:supportQuestion()};
 if(guide&&!progress.chunkGuideSeen)guideFrame=requestAnimationFrame(showChunkGuide);
}
function renderSupportedQuestion(){
 const q=supportQuestion();
 layout(`${learningStem(q)}<section class="answer-area">${input('待回答',q.initial?'尝试用英语说出：':'请翻译：')}<div id="feedback" role="status"></div></section><div class="actions" id="actions"><button class="primary" id="continue" onclick="${q.initial?'submitFirst()':'check()'}">继续</button></div>${q.initial?samples(true):''}`);
 initLearningSupport(true);
}

renderStart=renderSupportedQuestion;
const scaffoldTask=renderTask;
renderTask=function(){const q=current();if(q?.mode==='text'&&(q.id==='recall'||q.id.startsWith('transfer_')))renderSupportedQuestion();else scaffoldTask();checkpoint()};
function activateAttemptChunk(i,event){if(event.key==='Enter'||event.key===' '){event.preventDefault();lookupAttemptChunk(i,event)}}
function lookupAttemptChunk(i,event){
 const a=attemptSupport;if(!a||page!=='learning')return;
 const bubble=$('#chunkTranslation');
 document.querySelectorAll('.zh-chunk').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-expanded','false')});
 if(a.open===i){a.open=-1;bubble.hidden=true;return}
 a.open=i;const button=$('#zhChunk'+i);button.classList.add('selected');button.setAttribute('aria-expanded','true');
 bubble.innerHTML=`<b lang="en">${esc(a.question.chunks[i][1])}</b>`;bubble.hidden=false;
 const sr=a.root.getBoundingClientRect(),rects=Array.from(button.getClientRects?.()||[]),br=rects.find(r=>event?.type==='click'&&event.clientY>=r.top&&event.clientY<=r.bottom&&event.clientX>=r.left&&event.clientX<=r.right)||rects[rects.length-1]||button.getBoundingClientRect();bubble.style.setProperty('--pointer-left',Math.max(18,Math.min(sr.width-18,br.left-sr.left+br.width/2))+'px');
 if(a.question.initial)firstHint++;
 a.looked=true;checkpoint();
}
function showWholeAttempt(){
 if(!attemptSupport)return;
 if(!$('#wholeTranslation').hidden)return hideWholeAttempt();
 $('#wholeTranslation').hidden=false;$('#wholeEntry').setAttribute('aria-expanded','true');$('#chunkTranslation').hidden=true;
 document.querySelectorAll('.zh-chunk').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-expanded','false')});
 attemptSupport.open=-1;if(attemptSupport.question.initial)firstHint++;checkpoint();
}
function hideWholeAttempt(){
 if('speechSynthesis' in window)speechSynthesis.cancel();
 $('#wholeTranslation').hidden=true;$('#wholeEntry').hidden=false;$('#wholeEntry').setAttribute('aria-expanded','false');$('#answer')?.focus();checkpoint();
}
document.addEventListener('input',e=>{if(e.target.id==='answer'&&e.target.value.trim())markAttemptStarted()});
document.addEventListener('compositionstart',e=>{if(e.target.id==='answer')markAttemptStarted()});
const scaffoldRecord=record,scaffoldExample=fillExample;
record=function(){markAttemptStarted();if(phase===1&&learningMode==='lesson'){$('#answer').value=sentences[activeSentence].core;checkpoint();return}scaffoldRecord()};fillExample=function(n){markAttemptStarted();scaffoldExample(n)};
function restoreAttemptSupport(){
 if(page==='learning'&&(phase===0||(phase===3&&current()&&!pending&&index<queue.length))){
 const answer=$('#answer')?.value||'';phase===0?renderStart():renderTask();$('#answer').value=answer;if(answer.trim())markAttemptStarted();checkpoint();
 }
}
const restoreQuestionSupport=restoreAttemptSupport;
restoreAttemptSupport=function(){restoreQuestionSupport();if(page==='learning'&&phase===1)initLearningSupport()};
const scaffoldResume=resumeLesson,scaffoldBack=goBack;
resumeLesson=function(){clearAttemptSupport();scaffoldResume();restoreAttemptSupport()};goBack=function(){clearAttemptSupport();scaffoldBack();restoreAttemptSupport()};
addEventListener('pagehide',()=>{clearAttemptSupport();stopGoalAudio()});
const scaffoldChat=startChat;startChat=function(){clearAttemptSupport();stopGoalAudio();scaffoldChat()};
function removeChunkGuide(){
 if(guideFrame!==null){cancelAnimationFrame(guideFrame);guideFrame=null}
 document.getElementById('chunkGuide')?.remove();document.body.classList.remove('guide-open');
}
function finishChunkGuide(lookup=false){progress.chunkGuideSeen=true;save();removeChunkGuide();if(lookup)lookupAttemptChunk(0);$('#zhChunk0')?.focus()}
function replayChunkGuide(){
 if(!attemptSupport||page!=='learning')return;
 removeChunkGuide();
 $('#zhChunk0')?.scrollIntoView({block:'center',behavior:'instant'});
 showChunkGuide(true);
}
function showChunkGuide(force=false){
 guideFrame=null;if(!attemptSupport||(progress.chunkGuideSeen&&force!==true)||page!=='learning')return;
 const guide=document.createElement('div');guide.id='chunkGuide';guide.className='chunk-guide';guide.setAttribute('role','dialog');guide.setAttribute('aria-modal','true');guide.setAttribute('aria-label','查词引导');
 guide.innerHTML=`<button class="guide-hole" aria-label="关闭查词引导"></button><div class="guide-caption"><img src="assets/goal/guide-tip.svg" class="guide-tip" alt=""><p>点击中文，可以查词哦～</p></div>`;
 guide.onclick=e=>{e.preventDefault();e.stopPropagation();finishChunkGuide()};
 document.body.append(guide);document.body.classList.add('guide-open');positionChunkGuide();guide.querySelector('.guide-hole').focus();
}
function positionChunkGuide(){
 const guide=document.getElementById('chunkGuide'),target=$('#zhChunk0');if(!guide||!target)return;
 const r=target.getBoundingClientRect(),hole=guide.querySelector('.guide-hole'),caption=guide.querySelector('.guide-caption'),body=document.body.getBoundingClientRect();
 Object.assign(hole.style,{left:r.left-6+'px',top:r.top-4+'px',width:r.width+12+'px',height:r.height+8+'px'});
 const width=Math.min(body.width-32,340),left=Math.max(body.left+16,Math.min(r.left-8,body.right-width-16));
 Object.assign(caption.style,{left:left+'px',width:width+'px',top:Math.max(12,r.top-94)+'px'});caption.style.setProperty('--tip-left',Math.max(20,Math.min(width-30,r.left+r.width/2-left))+'px');
}
addEventListener('resize',positionChunkGuide);
document.addEventListener('keydown',e=>{const guide=document.getElementById('chunkGuide');if(!guide)return;if(e.key==='Escape'){e.preventDefault();finishChunkGuide()}if(e.key==='Tab'){e.preventDefault();guide.querySelector('.guide-hole').focus()}});
