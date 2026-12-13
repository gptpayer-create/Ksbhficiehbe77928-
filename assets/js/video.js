(function(){var v=document.querySelector(".bgv");if(!v)return;v.muted=true;v.loop=true;
function p(){if(!document.hidden&&v.paused){var r=v.play();if(r)r.catch(function(){})}}
["pageshow","focus","touchstart","click","scroll"].forEach(function(e){addEventListener(e,p,{passive:true})});
document.addEventListener("visibilitychange",p);["pause","stalled","ended","canplay"].forEach(function(e){v.addEventListener(e,function(){setTimeout(p,100)})});
addEventListener("pageshow",function(e){if(e.persisted){v.load();p()}});p()})();