/* =====================================
   YILDIZLI ARKA PLAN
===================================== */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let stars = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

for(let i=0;i<160;i++){

    stars.push({

        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,

        r:Math.random()*2+0.4,

        speed:Math.random()*0.4+0.1,

        alpha:Math.random()

    });

}

function drawStars(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    stars.forEach(star=>{

        ctx.beginPath();

        ctx.fillStyle=`rgba(255,255,255,${star.alpha})`;

        ctx.arc(star.x,star.y,star.r,0,Math.PI*2);

        ctx.fill();

        star.y+=star.speed;

        star.alpha+=((Math.random()-0.5)*0.05);

        if(star.alpha<0.2) star.alpha=0.2;
        if(star.alpha>1) star.alpha=1;

        if(star.y>canvas.height){

            star.y=0;
            star.x=Math.random()*canvas.width;

        }

    });

    requestAnimationFrame(drawStars);

}

drawStars();


/* =====================================
   OYUN KARTLARI
===================================== */

document.querySelectorAll(".game").forEach((card,index)=>{

    card.style.opacity="0";
    card.style.transform="translateY(30px)";

    setTimeout(()=>{

        card.style.transition=".5s";

        card.style.opacity="1";

        card.style.transform="translateY(0px)";

    },500+(index*120));

});


/* =====================================
   KAÇAN BUTON
===================================== */

const btn=document.getElementById("noButton");
const card=document.querySelector(".card");
const message=document.getElementById("message");

const texts=[

"Onu yapaman",

"YOKKKKK",

"OYUNA BASSSSSSSSSS",

"Yeteneksizsin",

"ESSEK ELA",

"Ada denesin bide",

"Bas bas",

"abi fuck ya",

"of ya"

];

function randomMove(){

    const area = document.querySelector(".bottom");

    const areaWidth = area.clientWidth;
    const areaHeight = area.clientHeight;

    const x = Math.random() * (areaWidth - btn.offsetWidth);
    const y = Math.random() * (areaHeight - btn.offsetHeight);

    btn.style.transform = "none";
    btn.style.left = x + "px";
    btn.style.top = y + "px";

    showMessage();

}

function showMessage(){

    message.innerHTML = texts[Math.floor(Math.random() * texts.length)];

    const maxX = card.clientWidth - 250;
    const maxY = card.clientHeight - 120;

    message.style.left = (20 + Math.random() * maxX) + "px";
    message.style.top = (20 + Math.random() * maxY) + "px";

    message.style.opacity = "1";
    message.style.transform = "scale(0.6)";

    setTimeout(() => {
        message.style.transform = "scale(1)";
    }, 20);

    clearTimeout(window.msgTimeout);

    window.msgTimeout = setTimeout(() => {
        message.style.opacity = "0";
    }, 900);
}

/* Bilgisayar */

btn.addEventListener("mouseenter",randomMove);

/* Telefon */

btn.addEventListener("touchstart",(e)=>{

    e.preventDefault();

    randomMove();

},{passive:false});


/* =====================================
   İLK POZİSYON
===================================== */

btn.style.left="50%";
btn.style.top="25px";
btn.style.transform="translateX(-50%)";
