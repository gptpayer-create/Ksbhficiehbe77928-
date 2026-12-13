(function(){var k="ck",v;try{v=localStorage.getItem(k)}catch(e){}
function g(){gtag("consent","update",{analytics_storage:"granted"})}
if(v==="yes")return g();if(v==="no")return;
var d=document.createElement("div");d.className="ck";d.innerHTML='We use Google Analytics cookies to understand visits. <a href="cookie-policy.html"><u>Cookie Policy</u></a><br><button class="btn">Accept</button><button class="btn o">Decline</button>';document.body.appendChild(d);
d.querySelectorAll("button").forEach(function(b,i){b.onclick=function(){try{localStorage.setItem(k,i?"no":"yes")}catch(e){}if(!i)g();d.remove()}})})();