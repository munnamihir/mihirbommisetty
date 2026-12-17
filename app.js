"use strict";
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const menu=document.getElementById("menu");
const nav=document.getElementById("nav-links");
menu?.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded","false");
}));
document.querySelectorAll(".node[data-target]").forEach(node=>{
  node.addEventListener("click",()=>document.getElementById(node.dataset.target)?.scrollIntoView({behavior:reduceMotion?"instant":"smooth",block:"center"}));
});
const universe=document.getElementById("universe");
if(universe && !reduceMotion && matchMedia("(pointer:fine)").matches){
  const stage=universe.closest(".spatial-stage");
  stage.addEventListener("pointermove",ev=>{
    const r=stage.getBoundingClientRect();
    const x=(ev.clientX-r.left-r.width/2)/r.width, y=(ev.clientY-r.top-r.height/2)/r.height;
    universe.style.setProperty("--rx",(-7-y*13)+"deg");
    universe.style.setProperty("--ry",(x*20)+"deg");
  },{passive:true});
  stage.addEventListener("pointerleave",()=>{universe.style.removeProperty("--rx");universe.style.removeProperty("--ry")});
}
if("IntersectionObserver" in window && !reduceMotion){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}});
  },{threshold:.08,rootMargin:"0px 0px -25px 0px"});
  document.querySelectorAll(".reveal").forEach(el=>obs.observe(el));
}else{document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"))}
