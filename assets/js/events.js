(function(){var T=document.getElementById("evt"),R=document.getElementById("evr"),D=document.getElementById("evd"),S=[].slice.call(R.children),N=S.length,G=12,p=N,q=N,sx=0,sp=N,drag=false,busy=false;
S.forEach(function(x){R.appendChild(x.cloneNode(true))});S.forEach(function(x){R.appendChild(x.cloneNode(true))});
for(var k=0;k<N;k++)D.appendChild(document.createElement("i"));
function st(){return R.children[0].offsetWidth+G}
function wrap(v){while(v>=2*N)v-=N;while(v<N)v+=N;return v}
function put(a){R.style.transition=a?"transform .35s ease":"none";R.style.transform="translate3d("+(-p*st())+"px,0,0)";var c=((Math.round(p)%N)+N)%N;[].forEach.call(D.children,function(d,i){d.className=i==c?"on":""})}
T.addEventListener("pointerdown",function(e){if(busy){busy=false;p=wrap(Math.round(p));put(false)}drag=true;sx=e.clientX;sp=p;q=p;try{T.setPointerCapture(e.pointerId)}catch(x){}});
T.addEventListener("pointermove",function(e){if(!drag)return;q=sp-(e.clientX-sx)/st();p=wrap(q);put(false)});
function up(){if(!drag)return;drag=false;var d=q-sp,t=Math.abs(d)>1?Math.round(q):Math.round(sp)+(d>.15?1:d<-.15?-1:0);p=p+(t-q);busy=true;put(true)}
T.addEventListener("pointerup",up);T.addEventListener("pointercancel",up);
R.addEventListener("transitionend",function(e){if(e.target!==R||!busy)return;busy=false;p=wrap(Math.round(p));put(false)});
T.addEventListener("dragstart",function(e){e.preventDefault()});addEventListener("resize",function(){put(false)});put(false)})();