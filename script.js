const card = document.getElementById("card");
const msg = document.querySelector(".message");
const sound = document.getElementById("wkwkSound");

const monkeys = ["🐵","🙈","🙉","🙊"];
let done = false;

card.addEventListener("click", () => {
  if (done) return;
  done = true;

  msg.textContent = "MAU AJA DISURUH2 LU MONYET 😭";
  sound.currentTime = 0;
  sound.play();

  burstMonkey();
  screenShake();
});

function burstMonkey(){
  for(let i=0;i<32;i++){
    const m = document.createElement("div");
    m.className = "monkey";
    m.textContent = monkeys[Math.floor(Math.random()*monkeys.length)];
    m.style.left = "50%";
    m.style.top = "50%";
    m.style.fontSize = Math.random()*60 + 80 + "px";

    const x = (Math.random()-0.5)*900;
    const y = (Math.random()-1)*900;
    const r = (Math.random()-0.5)*360;

    m.animate([
      {transform:"translate(-50%,-50%) scale(.3)",opacity:0},
      {opacity:1},
      {transform:`translate(${x}px,${y}px) scale(1.6) rotate(${r}deg)`,opacity:0}
    ],{
      duration:1700+Math.random()*800,
      easing:"cubic-bezier(.2,.8,.2,1)"
    });

    document.body.appendChild(m);
    setTimeout(()=>m.remove(),3000);
  }
}

function screenShake(){
  document.body.animate([
    {transform:"translate(0,0)"},
    {transform:"translate(-10px,6px)"},
    {transform:"translate(8px,-8px)"},
    {transform:"translate(-6px,4px)"},
    {transform:"translate(0,0)"}
  ],{
    duration:350
  });
}
