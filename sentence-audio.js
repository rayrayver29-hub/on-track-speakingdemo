const sentenceRecordings = [{"text": "Are we on the same page about the deadline?", "path": "assets/audio/sentences/026a1c3de0e5.mp3"}, {"text": "Are you on track with the weekly report?", "path": "assets/audio/sentences/f23979b04cfb.mp3"}, {"text": "Can we align on the timeline before we tell the client?", "path": "assets/audio/sentences/cf9904c8701f.mp3"}, {"text": "Can we drill into the pain points from the last user test?", "path": "assets/audio/sentences/ec8bb3f199f0.mp3"}, {"text": "Can we push the deadline to Monday?", "path": "assets/audio/sentences/952ded598bff.mp3"}, {"text": "I want to make sure we're on the same page.", "path": "assets/audio/sentences/6f7122b209a2.mp3"}, {"text": "I will circle back with the client tomorrow.", "path": "assets/audio/sentences/87878dee147a.mp3"}, {"text": "It sounds like we're not quite on the same page.", "path": "assets/audio/sentences/0e5eada0fe17.mp3"}, {"text": "Let's align on what we need to fix first.", "path": "assets/audio/sentences/15f76111c999.mp3"}, {"text": "Let's align on who will handle the user feedback.", "path": "assets/audio/sentences/a9e5d84c2a7c.mp3"}, {"text": "Let's circle back on Thursday to see where we are.", "path": "assets/audio/sentences/585dfbb9d51d.mp3"}, {"text": "Let's circle back to the budget after the meeting.", "path": "assets/audio/sentences/4a286cb1a9bd.mp3"}, {"text": "Let's drill into the pain points users mentioned.", "path": "assets/audio/sentences/c26add278881.mp3"}, {"text": "Overall, we're on track with the product development.", "path": "assets/audio/sentences/6cfd7dd03fcd.mp3"}, {"text": "We agreed to push the deadline to next Friday.", "path": "assets/audio/sentences/5782fefa641b.mp3"}, {"text": "We need to drill into the pain points before we make changes.", "path": "assets/audio/sentences/2d308f84efb8.mp3"}, {"text": "We'll need to push the deadline if the requirements change.", "path": "assets/audio/sentences/b88e3007af29.mp3"}, {"text": "We're still on track with the website update.", "path": "assets/audio/sentences/dda1507b6df1.mp3"}];
function recordingKey(text){return text.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim()}
const sentenceRecordingMap=new Map(sentenceRecordings.map(item=>[recordingKey(item.text),item.path]));
let sentenceAudio=null,sentenceAudioKey='';
function stopSentenceAudio(){if(sentenceAudio){sentenceAudio.pause();sentenceAudio.onended=null;sentenceAudio.onerror=null;sentenceAudio=null}sentenceAudioKey=''}
const synthesizedSpeak=speak;
speak=function(text){
 const key=recordingKey(text),src=sentenceRecordingMap.get(key);
 if(!src){stopSentenceAudio();return synthesizedSpeak(text)}
 if('speechSynthesis' in window)speechSynthesis.cancel();
 if(sentenceAudio&&sentenceAudioKey===key){if(!sentenceAudio.paused){sentenceAudio.pause();return}sentenceAudio.play().catch(()=>{stopSentenceAudio();const note=$('#audioNote');if(note)note.textContent='未能播放，请再试一次'});return}
 stopSentenceAudio();const audio=new Audio(src);sentenceAudio=audio;sentenceAudioKey=key;audio.preload='none';
 const note=$('#audioNote');if(note)note.textContent='';
 audio.onended=()=>{if(sentenceAudio===audio)stopSentenceAudio()};
 const fail=()=>{if(sentenceAudio!==audio)return;stopSentenceAudio();const note=$('#audioNote');if(note)note.textContent='未能播放，请再试一次'};
 audio.onerror=fail;audio.play().catch(fail);
};
const stopGoalWithSentenceAudio=stopGoalAudio;stopGoalAudio=function(){stopSentenceAudio();stopGoalWithSentenceAudio()};
const hideWholeWithSentenceAudio=hideWholeAttempt;hideWholeAttempt=function(){stopSentenceAudio();hideWholeWithSentenceAudio()};
const renderChatWithSentenceAudio=renderChat;renderChat=function(...args){stopSentenceAudio();return renderChatWithSentenceAudio(...args)};
addEventListener('pagehide',stopSentenceAudio);
