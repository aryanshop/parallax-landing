const layers = document.querySelectorAll(".layer");

window.addEventListener("scroll",()=>{

let scroll = window.pageYOffset;

layers.forEach(layer=>{

let speed = layer.dataset.speed;

layer.style.transform =
`translateY(${scroll*speed}px)`;

});

// Progress Bar

let totalHeight =
document.body.scrollHeight-window.innerHeight;

let progress =
(scroll/totalHeight)*100;

document.getElementById("progress").style.width =
progress+"%";

// Reveal Animation

document.querySelectorAll(".reveal").forEach(el=>{

let top = el.getBoundingClientRect().top;

if(top<window.innerHeight-100){
el.classList.add("active");
}

});

});