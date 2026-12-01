/* Swift Cam job map: pins spread inside each postcode area, clustered like a reports map. Postcode areas only, never addresses. */
(function(){
function rnd(seed){var x=Math.sin(seed)*10000;return x-Math.floor(x)}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return h}
var pinSvg='<svg xmlns="http://www.w3.org/2000/svg" width="26" height="36" viewBox="0 0 26 36"><path d="M13 35C13 35 25 21.5 25 13A12 12 0 0 0 1 13C1 21.5 13 35 13 35Z" fill="#2f86d0" stroke="#fff" stroke-width="2"/><circle cx="13" cy="13" r="4.6" fill="#fff"/></svg>';
window.SCLMap=function(el,opts){
 opts=opts||{};var P=window.JOBS||[];if(!el||!window.L||!P.length)return null;
 var m=L.map(el,opts.map||{scrollWheelZoom:false});
 L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:16,minZoom:5,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(m);
 var icon=L.divIcon({className:'scl-pin',html:pinSvg,iconSize:[26,36],iconAnchor:[13,35]});
 var cl=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:50,spiderfyOnMaxZoom:true,
  iconCreateFunction:function(c){var n=c.getChildCount(),s=n<10?38:n<30?48:n<80?58:68;
   return L.divIcon({className:'scl-cluster',html:'<div style="width:'+s+'px;height:'+s+'px"><span>'+n+'</span></div>',iconSize:[s,s]})}});
 var b=[];
 P.forEach(function(p){var h=hash(p[0]);
  for(var i=0;i<p[1];i++){var a=rnd(h+i*7.1)*Math.PI*2,r=Math.sqrt(rnd(h+i*3.7+1))*0.012;
   var lat=p[3]+Math.sin(a)*r,lng=p[4]+Math.cos(a)*r*1.6;
   var mk=L.marker([lat,lng],{icon:icon,keyboard:false,interactive:!opts.static});
   if(!opts.static)mk.bindTooltip(p[0],{direction:'top',offset:[0,-30]});
   cl.addLayer(mk);b.push([lat,lng]);}});
 m.addLayer(cl);var bb=L.latLngBounds(b).pad(0.05);m.fitBounds(bb);
 if(!opts.static)m.once('focus',function(){m.scrollWheelZoom.enable()});
 m._sclFit=function(){m.invalidateSize();m.fitBounds(bb)};
 return m;};
})();
