(function(){var D=document,red=matchMedia("(prefers-reduced-motion:reduce)").matches;
// optional ambient sound, off until pressed
var s=D.createElement("button"),ac;s.className="snd";s.type="button";s.textContent="♪";s.setAttribute("aria-label","Ambient sound");s.setAttribute("aria-pressed","false");D.body.appendChild(s);
s.onclick=function(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return;var on=s.getAttribute("aria-pressed")!=="true";s.setAttribute("aria-pressed",on);
if(!ac){ac=new A();var g=ac.createGain();g.gain.value=.025;g.connect(ac.destination);[130.8,196,261.6].forEach(function(f){var o=ac.createOscillator();o.frequency.value=f;o.connect(g);o.start()})}
on?ac.resume():ac.suspend()};
if(!red&&matchMedia("(hover:hover) and (pointer:fine)").matches){var last=0;D.addEventListener("pointermove",function(e){if(e.timeStamp-last<40)return;last=e.timeStamp;var d=D.createElement("span");d.className="dot";d.style.left=e.clientX-4+"px";d.style.top=e.clientY-4+"px";D.body.appendChild(d);setTimeout(function(){d.remove()},600)},{passive:true})}
// scroll scene: dust assembles into words while books orbit
var sc=D.querySelector(".scn");if(!sc)return;var st=sc.firstElementChild,c=st.querySelector("canvas"),x=c.getContext("2d"),P=[],W,H,q=false;
function build(){W=c.width=st.clientWidth;H=c.height=st.clientHeight;var o=D.createElement("canvas");o.width=W;o.height=H;var k=o.getContext("2d"),fs=Math.min(W/7.2,120);k.font="700 "+fs+"px Montserrat,sans-serif";k.textAlign="center";k.fillText("STORYTELLER",W/2,H*.26,W*.94);
var d=k.getImageData(0,0,W,H).data,step=W<700?4:6;P=[];for(var yy=0;yy<H;yy+=step)for(var xx=0;xx<W;xx+=step)if(d[(yy*W+xx)*4+3]>128)P.push([xx,yy,Math.random()*W,Math.random()*H,Math.random()])}
function draw(T){q=false;var r=sc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var p=red?1:Math.max(0,Math.min(1,(63-r.top)/(r.height-st.clientHeight)));st.style.setProperty("--p",p);
var a=Math.min(1,p*2.2),e=a*a*(3-2*a),s=(T||0)/1000;x.clearRect(0,0,W,H);P.forEach(function(n){var o=n[4]*6.283,dx=n[2]+Math.sin(s*(.25+n[4]*.3)+o*7)*28,dy=n[3]+Math.cos(s*(.2+n[4]*.25)+o*11)*28,z=2.5+(1-e)*n[4]*1.5;x.fillStyle=n[4]>.8?"#f2055c":n[4]>.6?"#3d8bff":"#f9b84e";x.globalAlpha=.55+.45*e;x.fillRect(dx+(n[0]-dx)*e,dy+(n[1]-dy)*e,z,z)});if(!red)req()}
function req(){if(!q){q=true;requestAnimationFrame(draw)}}
var lw=innerWidth;addEventListener("scroll",req,{passive:true});addEventListener("resize",function(){if(lw!==innerWidth){lw=innerWidth;build();req()}});
(D.fonts?D.fonts.ready:Promise.resolve()).then(function(){build();draw()})})();