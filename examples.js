// Deliberately authored demo answers; scores apply only to these recognized examples.
const demoAnswers={
 track:[{"text": "Overall, we is on track with the product development.", "g": 80, "m": 100, "red": ["is"], "yellow": [], "grammar": "we 后用 are，可缩写为 we’re。", "semantic": "表达了产品开发总体按计划推进。"}, {"text": "Overall, we're ahead of schedule with the product development.", "g": 100, "m": 60, "red": [], "yellow": ["ahead of schedule"], "grammar": "主谓搭配与句子结构正确。", "semantic": "ahead of schedule 表示超前；按计划推进用 on track with。"}, {"text": "Overall, we is ahead of schedule with the product development.", "g": 80, "m": 60, "red": ["is"], "yellow": ["ahead of schedule"], "grammar": "we 后用 are，不能用 is。", "semantic": "ahead of schedule 表示超前，与按计划推进不同。"}],
 same_page:[
  {text:"It sounds like we is not quite on the same page.",g:80,m:100,red:['is'],yellow:[],grammar:'we 后需要 are，不能用 is；可缩写为 we’re。',semantic:'保留了 not quite，表达了双方还没有完全达成共识。'},
  {text:"It sounds like we're completely on the same page.",g:100,m:40,red:[],yellow:['completely on the same page'],grammar:'主谓一致和句子结构正确。',semantic:'completely on the same page 表示完全达成共识，与题目中“还没有完全达成共识”相反。'},
  {text:"It sounds like we is completely on the same page.",g:80,m:40,red:['is'],yellow:['completely on the same page'],grammar:'we 后需要 are，不能用 is。',semantic:'completely on the same page 表示完全达成共识，需要用 not quite 表达尚未完全达成共识。'}
 ],
 pain_points:[
  {text:"Let's drill into the pain points users mentions.",g:80,m:100,red:['mentions'],yellow:[],grammar:'users 是复数，不能搭配 mentions；这里回指已经提到的内容，用 mentioned。',semantic:'已经表达深入分析用户提到的痛点。'},
  {text:"Let's list the pain points users mentioned.",g:100,m:70,red:[],yellow:['list'],grammar:'Let’s 后接动词原形，后面的修饰结构也正确。',semantic:'list 只是列出痛点，没有表达“深挖”、进一步分析问题及原因。'},
  {text:"Let's list the new features users mentions.",g:80,m:40,red:['mentions'],yellow:['list the new features'],grammar:'users 是复数，不能搭配 mentions；这里用 mentioned 表示用户已经提到的内容。',semantic:'列出新功能与深挖用户痛点不同：既改变了讨论对象，也没有深入分析问题。'}
 ],
 align:[
  {text:"Let's aligns on what we need to fix first.",g:80,m:100,red:['aligns'],yellow:[],grammar:'Let’s 后接动词原形 align，不能加 -s。',semantic:'已表达对齐优先解决的问题。'},
  {text:"Let's align on what we need to fix last.",g:100,m:50,red:[],yellow:['last'],grammar:'align on 的搭配和后面的从句结构正确。',semantic:'last 指最后解决的问题；题目要讨论优先解决什么，需要用 first。'},
  {text:"Let's aligns on what we need to fix last.",g:80,m:50,red:['aligns'],yellow:['last'],grammar:'Let’s 后需要动词原形 align。',semantic:'last 把优先顺序说反了，需要用 first 表示先解决。'}
 ],
 push_deadline:[
  {text:'We agreed to pushes the deadline to next Friday.',g:80,m:100,red:['pushes'],yellow:[],grammar:'agreed to 后接动词原形 push，不能用 pushes。',semantic:'已表达商定推迟截止日期，并准确说出了下周五。'},
  {text:'We agreed to push the deadline to this Friday.',g:100,m:70,red:[],yellow:['this Friday'],grammar:'agreed to push 和截止时间的表达结构正确。',semantic:'this Friday 是本周五，题目中的新截止日期是下周五，需要用 next Friday。'},
  {text:'We agreed to pushes the deadline to this Friday.',g:80,m:70,red:['pushes'],yellow:['this Friday'],grammar:'agreed to 后需要动词原形 push。',semantic:'把下周五说成了本周五，需要将 this Friday 改为 next Friday。'}
 ],
 circle_back:[
  {text:"Let's circles back on Thursday to see where we are.",g:80,m:100,red:['circles'],yellow:[],grammar:'Let’s 后接动词原形 circle，不能加 -s。',semantic:'已表达周四回到之前的事项，继续讨论并检查进展。'},
  {text:"Let's meet on Thursday to discuss a new project.",g:100,m:40,red:[],yellow:['discuss a new project'],grammar:'Let’s meet 和 to discuss 的结构正确。',semantic:'虽然保留了周四，但改成了讨论新项目。circle back 强调回到之前讨论的同一事项，继续跟进。'},
  {text:"Let's meets on Friday to discuss a new project.",g:80,m:30,red:['meets'],yellow:['on Friday','discuss a new project'],grammar:'Let’s 后需要动词原形 meet，不能用 meets。',semantic:'时间从周四变成周五，讨论内容也换成新项目，没有表达回头讨论原来的交付计划。'}
 ]
};
function highlightDemoAnswer(text,example){
 const marks=[];
 for(const color of ['red','yellow'])for(const phrase of example[color]){
  const start=text.toLowerCase().indexOf(phrase.toLowerCase());
  if(start>=0)marks.push({start,end:start+phrase.length,color});
 }
 marks.sort((a,b)=>a.start-b.start);let html='',cursor=0;
 for(const mark of marks){if(mark.start<cursor)continue;html+=esc(text.slice(cursor,mark.start))+`<span class="${mark.color}">${esc(text.slice(mark.start,mark.end))}</span>`;cursor=mark.end}
 return html+esc(text.slice(cursor));
}
const diagnoseWithoutExamples=diagnose,fillOriginalExample=fillExample;
diagnose=function(text){
 const examples=demoAnswers[sentences[activeSentence].id];
 const example=examples?.find(x=>normalize(x.text)===normalize(text));
 if(!example)return diagnoseWithoutExamples(text);
 return {html:highlightDemoAnswer(text,example),g:example.g,m:example.m,notes:['语法：'+example.grammar,'语义：'+example.semantic]};
};
fillExample=function(n){
 const sample=demoAnswers[sentences[activeSentence].id]?.[n];
 markAttemptStarted();$('#answer').value=n===3?sentences[activeSentence].en:sample?.text||'';checkpoint();
};
