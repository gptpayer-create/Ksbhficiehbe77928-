(function(){var t=document.getElementById("bkt"),sc=document.querySelector(".scn"),q=false;if(!t||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
function c(v){return Math.max(0,Math.min(1,v))}
function f(){q=false;var H=innerHeight,a=c((H-t.getBoundingClientRect().top)/(H*.42));t.style.setProperty("--a",a);
if(sc){var r=sc.getBoundingClientRect();sc.firstElementChild.style.setProperty("--q",c(((63-r.top)/(r.height-sc.firstElementChild.clientHeight)-.85)/.15+Math.max(0,H-r.bottom)/(H*.4)))}}
addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(f)}},{passive:true});addEventListener("resize",f);f()})();