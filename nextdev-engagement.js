/* NEXTDEV / ND-003 — three-question interactive logic checkpoint */
(() => {
  "use strict";
  if (window.__NEXTDEV_CHALLENGE__) return;
  window.__NEXTDEV_CHALLENGE__ = true;
  const playground = document.getElementById("codePlayground");
  if (!playground) return;
  const questions = [
    {label:"01 / LOOPS",prompt:"What value will total contain after this loop finishes?",code:"let total = 0;\nfor (let i = 1; i <= 3; i++) {\n  total += i;\n}\nconsole.log(total);",options:["3","6","123"],answer:1,feedback:"The loop adds 1, then 2, then 3. So total becomes 1 + 2 + 3 = 6."},
    {label:"02 / CONDITIONS",prompt:"The speed is 110. Which branch runs?",code:"const speed = 110;\nif (speed > 120) {\n  status = 'FAST';\n} else {\n  status = 'SAFE';\n}",options:["FAST","SAFE","Both"],answer:1,feedback:"110 is not greater than 120, so the condition is false and the else branch runs."},
    {label:"03 / STRINGS",prompt:"What does this expression return?",code:"const parts = ['N', 'D'];\nconsole.log(parts.join('/'));",options:["N D","ND/","N/D"],answer:2,feedback:"join('/') combines the array items and places a slash between them: N/D."}
  ];
  const panel=document.createElement("section");
  panel.className="nd-challenge";panel.id="ndChallenge";panel.setAttribute("aria-labelledby","ndChallengeTitle");
  panel.innerHTML=`<div class="nd-challenge-head"><div><p class="nd-challenge-kicker">INTERACTIVE CHECKPOINT / 003</p><h3 class="nd-challenge-title" id="ndChallengeTitle">Think before<br><em>you execute.</em></h3></div><span class="nd-challenge-count" data-count>QUESTION 01 / 03</span></div><div class="nd-challenge-progress" role="progressbar" aria-label="Challenge progress" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0"><span data-progress></span></div><div class="nd-challenge-body"><div class="nd-challenge-main"><p class="nd-challenge-kicker" data-label>01 / LOOPS</p><p class="nd-challenge-question" data-question></p><pre class="nd-challenge-code" data-code></pre><div class="nd-challenge-options" data-options></div></div><aside class="nd-challenge-aside"><small data-feedback-label>YOUR CALL?</small><p class="nd-challenge-feedback" data-feedback aria-live="polite">Choose an answer. The explanation appears here.</p><button class="nd-challenge-next" type="button" data-next disabled>NEXT QUESTION ↗</button></aside></div>`;
  playground.after(panel);
  const $=s=>panel.querySelector(s),count=$("[data-count]"),label=$("[data-label]"),question=$("[data-question]"),code=$("[data-code]"),options=$("[data-options]"),feedback=$("[data-feedback]"),feedbackLabel=$("[data-feedback-label]"),next=$("[data-next]"),progress=$("[data-progress]"),progressBar=$(".nd-challenge-progress");
  let index=0,score=0,answered=false,showingResult=false;
  function render(){
    const item=questions[index];answered=false;showingResult=false;
    count.textContent="QUESTION "+String(index+1).padStart(2,"0")+" / 03";label.textContent=item.label;question.textContent=item.prompt;code.textContent=item.code;
    feedbackLabel.textContent="YOUR CALL?";feedback.textContent="Choose an answer. The explanation appears here.";
    next.disabled=true;next.textContent="NEXT QUESTION ↗";options.innerHTML="";
    item.options.forEach((choice,i)=>{const button=document.createElement("button");button.type="button";button.className="nd-challenge-option";const key=document.createElement("span");key.className="nd-option-key";key.textContent=String.fromCharCode(65+i);const value=document.createElement("span");value.textContent=choice;button.append(key,value);button.addEventListener("click",()=>choose(i));options.append(button);});
    progress.style.width=(index/questions.length*100)+"%";progressBar.setAttribute("aria-valuenow",String(index));
  }
  function choose(choiceIndex){
    if(answered)return;answered=true;const item=questions[index],correct=choiceIndex===item.answer;if(correct)score++;
    Array.from(options.children).forEach((button,i)=>{button.disabled=true;if(i===item.answer)button.classList.add("is-correct");else if(i===choiceIndex)button.classList.add("is-wrong");});
    feedbackLabel.textContent=correct?"CORRECT / GOOD READ":"NOT QUITE / LEARN THE WHY";feedback.textContent=item.feedback;next.disabled=false;
    next.textContent=index===questions.length-1?"SEE RESULT ↗":"NEXT QUESTION ↗";
  }
  function showResult(){
    showingResult=true;const percent=Math.round(score/questions.length*100);
    label.textContent="CHECKPOINT COMPLETE";count.textContent="03 QUESTIONS / COMPLETE";
    question.textContent="You scored "+score+" / 3.";code.textContent=percent===100?"SIGNAL: CLEAR\nNEXT: BUILD SOMETHING.":"SIGNAL: LEARNING\nNEXT: TRY AGAIN, THEN BUILD.";
    options.innerHTML="";feedbackLabel.textContent="YOUR RESULT";
    feedback.textContent=percent===100?"All three correct. You read the logic cleanly. Keep that curiosity moving.":"Every attempt is useful. Review the explanations, then run the checkpoint again.";
    next.disabled=false;next.textContent="RETRY CHECKPOINT ↻";progress.style.width="100%";progressBar.setAttribute("aria-valuenow","3");
  }
  next.addEventListener("click",()=>{
    if(showingResult){index=0;score=0;render();return;}
    if(!answered)return;
    if(index===questions.length-1){showResult();return;}
    index++;render();
  });
  render();
})();