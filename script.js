// Basic state with local persistence
const state = JSON.parse(localStorage.getItem("pumpk_state") || "{}");
let hunger = state.hunger ?? 60;
let fun = state.fun ?? 75;
let energy = state.energy ?? 90;

const $ = (q)=>document.querySelector(q);

function save(){
  localStorage.setItem("pumpk_state", JSON.stringify({hunger, fun, energy}));
}

function updateBars(){
  $("#bar-hunger").style.width = hunger+"%";
  $("#bar-fun").style.width = fun+"%";
  $("#bar-energy").style.width = energy+"%";
  $("#val-hunger").textContent = Math.round(hunger)+"%";
  $("#val-fun").textContent = Math.round(fun)+"%";
  $("#val-energy").textContent = Math.round(energy)+"%";
}

function clamp(v){ return Math.max(0, Math.min(100, v)); }

function toast(msg){
  if (window.Telegram && Telegram.WebApp) {
    Telegram.WebApp.showToast(msg);
  } else {
    alert(msg);
  }
}

// Actions
function feed(){
  hunger = clamp(hunger + 12);
  toast("Yum! 😋");
  updateBars(); save();
}

function play(){
  fun = clamp(fun + 12);
  energy = clamp(energy - 6);
  toast("That was fun! 🎉");
  updateBars(); save();
}

function rest(){
  energy = clamp(energy + 16);
  fun = clamp(fun - 4);
  toast("Rested. 😌");
  updateBars(); save();
}

// Simple 'chat' demo with Web Speech (no external API)
async function chat(){
  const lines = [
    "Hey fren! I'm Pumpk, your green bull buddy.",
    "Feed me, play with me, and I'll stay happy!",
    "Tip: press Reset Save if you want to restart."
  ];
  const msg = lines[Math.floor(Math.random()*lines.length)];
  toast("Pumpk: " + msg);
  try{
    const synth = window.speechSynthesis;
    if(synth){
      const u = new SpeechSynthesisUtterance(msg);
      u.rate = 1.0; u.pitch = 1.1;
      synth.speak(u);
    }
  }catch(e){}
}

// Bindings
$("#btn-feed").onclick = feed;
$("#btn-play").onclick = play;
$("#btn-rest").onclick = rest;
$("#btn-chat").onclick = chat;
$("#btn-reset").onclick = () => {
  hunger=60; fun=75; energy=90; updateBars(); save(); toast("Progress reset.");
};

// Telegram init
if (window.Telegram && Telegram.WebApp) {
  Telegram.WebApp.ready();
  const user = Telegram.WebApp.initDataUnsafe?.user;
  if (user) {
    document.getElementById("tg-username").textContent = "@" + (user.username || (user.first_name||"User"));
  }
  // Set theme to match Telegram
  const theme = Telegram.WebApp.colorScheme;
  document.documentElement.dataset.theme = theme;
}

updateBars();
