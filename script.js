document.getElementById("talks").innerHTML=talks.map(x=>{const[y,n,v]=x.split("|");return `<li>${n}. <span class="m">${v}, ${y}</span></li>`}).join("");

document.getElementById("pubs").innerHTML=pubs.map(([y,t,d])=>`<div class="row"><b class="m">${y}</b><div>${t}<br><span class="m">${d}</span></div></div>`).join("");
const links=[...document.querySelectorAll("aside ol a")];
function mark(){let c=links[0];for(const a of links){if(document.querySelector(a.hash).getBoundingClientRect().top<200)c=a}links.forEach(a=>a.classList.toggle("on",a===c))}
addEventListener("scroll",mark);mark();
const hand=document.querySelector(".top svg");
if(hand&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
hand.style.overflow="visible";
const label=document.getElementById("greet"),lines=hand.querySelectorAll("polyline"),dots=hand.querySelectorAll("circle");
const base=[...dots].map(c=>[+c.getAttribute("cx"),+c.getAttribute("cy")]);
const chains=[[0,1,2,3],[0,4,5,6],[0,7,8,9],[0,10,11,12],[0,13,14,15]];
requestAnimationFrame(function move(t){const bye=t%4400>=2200,u=(t%2200)/2200;
const k=bye?(1-Math.cos(4*Math.PI*u))/2:0,turn=bye?0:20*Math.sin(4*Math.PI*u);
chains.forEach((c,f)=>{const b=base[c[1]];const q=c.map((i,j)=>j<2||!f?base[i]:base[i].map((v,a)=>b[a]+(v-b[a])*(1-.7*k)));
lines[f].setAttribute("points",q.join(" "));c.forEach((i,j)=>{dots[i].setAttribute("cx",q[j][0]);dots[i].setAttribute("cy",q[j][1])})});
hand.querySelectorAll("polyline,circle").forEach(e=>e.setAttribute("transform",`rotate(${turn} 35 100)`));
label.textContent=bye?"Bye!":"Welcome!";requestAnimationFrame(move)})}
