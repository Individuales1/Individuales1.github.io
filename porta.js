const canvas = document.getElementById("cyberpunk-bg");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

/* PARTICULAS */

const particles = [];

for(let i=0;i<120;i++){

particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:Math.random()*2,
speedX:(Math.random()-0.5)*0.5,
speedY:(Math.random()-0.5)*0.5
})

}

/* GRID FUTURISTA */

function drawGrid(){

const gridSize = 60

ctx.strokeStyle = "rgba(0,255,255,0.08)"
ctx.lineWidth = 1

for(let x=0;x<canvas.width;x+=gridSize){

ctx.beginPath()
ctx.moveTo(x,0)
ctx.lineTo(x,canvas.height)
ctx.stroke()

}

for(let y=0;y<canvas.height;y+=gridSize){

ctx.beginPath()
ctx.moveTo(0,y)
ctx.lineTo(canvas.width,y)
ctx.stroke()

}

}

/* PARTICULAS */

function drawParticles(){

ctx.fillStyle="#00ffff"

particles.forEach(p=>{

ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fill()

})

}

/* MOVIMIENTO PARTICULAS */

function updateParticles(){

particles.forEach(p=>{

p.x += p.speedX
p.y += p.speedY

if(p.x <0 || p.x>canvas.width) p.speedX *= -1
if(p.y <0 || p.y>canvas.height) p.speedY *= -1

})

}

/* LINEAS ENTRE PARTICULAS */

function connectParticles(){

for(let a=0;a<particles.length;a++){

for(let b=a;b<particles.length;b++){

let dx = particles[a].x - particles[b].x
let dy = particles[a].y - particles[b].y

let distance = Math.sqrt(dx*dx+dy*dy)

if(distance < 120){

ctx.strokeStyle="rgba(0,255,255,0.08)"

ctx.beginPath()
ctx.moveTo(particles[a].x,particles[a].y)
ctx.lineTo(particles[b].x,particles[b].y)
ctx.stroke()

}

}

}

}

/* ANIMACION */

function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

drawGrid()

updateParticles()

drawParticles()

connectParticles()

requestAnimationFrame(animate)

}

animate()

/* RESPONSIVE */

window.addEventListener("resize",()=>{

canvas.width = window.innerWidth
canvas.height = window.innerHeight

})