const scenes = [...document.querySelectorAll(".scene")];
function showScene(id){
  scenes.forEach(s=>s.classList.toggle("active",s.id===id));
  window.scrollTo({top:0,behavior:"smooth"});
}
const card=document.getElementById("profile-card");
const like=document.getElementById("like-btn");
const nope=document.getElementById("nope-btn");
let startX=0,startY=0,dragging=false;
function match(){
  card.animate([{transform:"translateX(0) rotate(0)",opacity:1},{transform:"translateX(130%) rotate(18deg)",opacity:0}],{duration:480,easing:"ease-in",fill:"forwards"});
  setTimeout(()=>{showScene("chat-scene");card.style.transform="";card.style.opacity="";},430);
}
like.addEventListener("click",match);
nope.addEventListener("click",()=>{nope.style.opacity="0";nope.style.visibility="hidden";nope.style.pointerEvents="none";});
card.addEventListener("pointerdown",e=>{startX=e.clientX;startY=e.clientY;dragging=true;card.setPointerCapture(e.pointerId)});
card.addEventListener("pointerup",e=>{if(!dragging)return;dragging=false;const dx=e.clientX-startX;if(dx>65)match();});
card.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-startX;card.style.transform=`translateX(${dx}px) rotate(${dx/22}deg)`;});
card.addEventListener("pointercancel",()=>{dragging=false;card.style.transform="";});

const messages=[
  {who:"MATIN",text:"i have lots of surprises",side:"matin"},
  {who:"NIKTA",text:"but dude you're younger than me...",side:"nikta"},
  {who:"MATIN",text:"age is just plot twist...",side:"matin"},
  {who:"MATIN",text:"the real surprise is how good the story gets from here",side:"matin"},
  {who:"NIKTA",text:"😂😂😂",side:"nikta"}
];
let messageIndex=0;
const messageBox=document.getElementById("chat-messages");
const startChat=document.getElementById("start-chat");
const toCafe=document.getElementById("to-cafe");
function addMessage(){
  if(messageIndex>=messages.length)return;
  const m=messages[messageIndex++];
  const row=document.createElement("div");row.className=`message-row ${m.side}`;
  const avatar=document.createElement("img");avatar.className="chat-avatar";
  avatar.src=m.side==="matin"?"assets/matin-talk.png":"assets/nikta-talk.png";
  avatar.alt=m.who==="MATIN"?"Matin pixel avatar":"Nikta pixel avatar";
  const content=document.createElement("div");content.className="message-content";
  const name=document.createElement("span");name.className="message-name";name.textContent=m.who;
  const bubble=document.createElement("div");bubble.className="bubble";bubble.textContent=m.text;
  content.append(name,bubble);row.append(avatar,content);messageBox.append(row);
  messageBox.scrollTop=messageBox.scrollHeight;
  if(messageIndex===messages.length){setTimeout(()=>toCafe.classList.remove("hidden"),650);}
}
startChat.addEventListener("click",(e)=>{e.stopPropagation();startChat.remove();messageBox.querySelector(".chat-placeholder")?.remove();addMessage();});
messageBox.addEventListener("click",()=>{if(messageIndex>0&&messageIndex<messages.length)addMessage();});
document.getElementById("to-cafe").addEventListener("click",()=>showScene("cafe-scene"));

const cafeLines=[
 "Somewhere between the coffee, the laughter, and all the little things...",
 "I wish I could pause moments like this and keep them a little longer.",
 "But maybe the best part is knowing there are more memories waiting for us."
];
let cafeIndex=0;
const cafeText=document.querySelector("#cafe-dialogue p");
const cafeNext=document.getElementById("cafe-next");
const toLetter=document.getElementById("to-letter");
cafeNext.addEventListener("click",()=>{
  cafeIndex++;
  if(cafeIndex<cafeLines.length){cafeText.textContent=cafeLines[cafeIndex];cafeText.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:450});}
  else{document.getElementById("cafe-dialogue").classList.add("hidden");toLetter.classList.remove("hidden");}
});
toLetter.addEventListener("click",()=>showScene("letter-scene"));
document.getElementById("restart").addEventListener("click",()=>{
  messageIndex=0;cafeIndex=0;
  messageBox.innerHTML=`<div class="chat-placeholder"><span class="tiny-heart">♥</span><p>One little conversation changed the plot...</p><button class="primary-btn" id="start-chat">Open the chat <span>→</span></button></div>`;
  document.getElementById("start-chat").addEventListener("click",(e)=>{e.stopPropagation();messageBox.querySelector(".chat-placeholder")?.remove();addMessage();});
  toCafe.classList.add("hidden");toLetter.classList.add("hidden");document.getElementById("cafe-dialogue").classList.remove("hidden");
  cafeText.textContent=cafeLines[0];cafeNext.classList.remove("hidden");showScene("match-scene");
});
