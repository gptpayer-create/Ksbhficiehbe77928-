(function(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var D=document,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
function add(c){var e=D.createElement("div");e.className=c;e.setAttribute("aria-hidden","true");D.body.appendChild(e);return e}
var bar=add("prog");add("grain");
// kinetic headline: split, animate, then restore plain text so translation keeps working
var h=D.querySelector(".hero h1");if(h){var t=h.textContent,n=0;h.setAttribute("aria-label",t);h.textContent="";t.split(" ").forEach(function(word){var s=D.createElement("span");s.className="wd";Array.from(word).forEach(function(c){var l=D.createElement("span");l.className="ch";l.textContent=c;l.style.animationDelay=(n++*35)+"ms";s.appendChild(l)});h.appendChild(s);h.appendChild(D.createTextNode(" "))});setTimeout(function(){h.textContent=t},n*35+1100)}
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(function(){e.target.classList.remove("rvl","in")},1300)}})},{threshold:0});
D.querySelectorAll("main section>.wrap>:not(.bk-t),.ab").forEach(function(el,i){el.classList.add("rvl");el.style.transitionDelay=(i%3*90)+"ms";io.observe(el)})}
var v=D.querySelector(".bgv"),hw=D.querySelector(".hero .wrap"),b=D.querySelector(".b3"),sh=D.querySelector(".shop img"),tick=false;
function sc(){tick=false;var y=scrollY,H=innerHeight,max=D.documentElement.scrollHeight-H;bar.style.transform="scaleX("+(max>0?y/max:0)+")";
var p=Math.min(1,y/H);if(v)v.style.transform="scale("+(1+p*.22)+")";if(hw)hw.style.transform="translateY("+(p*40)+"px)";if(b)b.style.setProperty("--o",Math.min(1,p*1.8));
if(sh){var r=sh.getBoundingClientRect();if(r.top<H&&r.bottom>0)sh.style.setProperty("--z",1+.18*Math.max(0,1-r.top/H))}}
addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(sc)}},{passive:true});sc();
if(fine){D.addEventListener("pointermove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;if(b){b.style.setProperty("--x",x*30+"deg");b.style.setProperty("--y",-y*18+"deg")}
var bt=e.target.closest(".btn"),f=e.target.closest(".bk");D.querySelectorAll(".btn").forEach(function(q){if(q!==bt)q.style.translate=""});D.querySelectorAll(".bk .fg").forEach(function(q){if(!f||!f.contains(q))q.parentNode.style.transform=""});
if(bt){var r=bt.getBoundingClientRect();bt.style.translate=(e.clientX-r.left-r.width/2)*.18+"px "+(e.clientY-r.top-r.height/2)*.3+"px"}
if(f){var k=f.getBoundingClientRect();f.style.transform="rotateY("+(-26+((e.clientX-k.left)/k.width-.5)*30)+"deg) rotateX("+(.5-(e.clientY-k.top)/k.height)*14+"deg) scale(1.04)"}},{passive:true})}})();