var DIST={Kathmandu:[27.70,85.32],Sindhupalchok:[27.95,85.70],Kaski:[28.21,83.99],Morang:[26.65,87.28],Chitwan:[27.55,84.45],Banke:[28.05,81.62],Jumla:[29.27,82.18],Solukhumbu:[27.70,86.72],Dang:[28.10,82.30]};
var OUT=[[80.06,28.83],[80.25,29.2],[80.55,29.3],[80.95,29.75],[81.1,30.18],[81.45,30.35],[81.8,30.0],[82.2,29.6],[82.7,29.7],[83.4,29.3],[83.9,29.3],[84.2,28.9],[84.2,28.5],[84.6,28.6],[85.0,28.4],[85.7,28.2],[86.0,27.95],[86.5,27.95],[87.0,27.85],[88.0,27.9],[88.1,27.5],[88.2,26.4],[87.5,26.4],[86.5,26.45],[85.8,26.6],[85.0,26.75],[84.2,27.3],[83.4,27.45],[82.7,27.5],[82.0,28.0],[81.5,28.4],[80.5,28.5]];
var alerts=[
{id:1,type:"Flood",sev:"High",d:"Morang",t:"Koshi river rising",x:"River levels are above the warning mark. Residents near the banks should move to higher ground."},
{id:2,type:"Landslide",sev:"Severe",d:"Sindhupalchok",t:"Landslide blocks highway",x:"Araniko Highway is blocked near a slope failure. Avoid travel and use alternate routes."},
{id:3,type:"Earthquake",sev:"Moderate",d:"Solukhumbu",t:"Magnitude 4.8 tremor felt",x:"Light damage possible to old structures. Expect aftershocks and check buildings before re-entering."},
{id:4,type:"Fire",sev:"Moderate",d:"Chitwan",t:"Forest fire near buffer zone",x:"Smoke affecting nearby villages. Keep children and elderly indoors."},
{id:5,type:"Flood",sev:"Moderate",d:"Kaski",t:"Heavy rainfall warning",x:"Heavy rain expected for 24 hours. Flash floods possible in small streams."},
{id:6,type:"Other",sev:"Low",d:"Jumla",t:"Cold wave advisory",x:"Temperatures dropping sharply. Keep warm and check on neighbours."}];
var ROUTES=[
{n:"Kathmandu → Pokhara",v:"Prithvi Highway",s:"Open",a:"Kathmandu",b:"Kaski"},
{n:"Kathmandu → Sindhupalchok",v:"Araniko Highway",s:"Blocked",a:"Kathmandu",b:"Sindhupalchok"},
{n:"Kathmandu → Chitwan",v:"Narayangadh road",s:"Open",a:"Kathmandu",b:"Chitwan"},
{n:"Morang → Kathmandu",v:"East–West Highway",s:"Caution",a:"Morang",b:"Kathmandu"},
{n:"Banke → Dang",v:"East–West Highway",s:"Open",a:"Banke",b:"Dang"}];
var SHELT={Kathmandu:["Tundikhel open ground","Tribhuvan University grounds","Ratna Park open space"],Sindhupalchok:["Chautara school ground","District hospital premises"],Kaski:["Pokhara Rangasala","Prithvi Narayan Campus ground"],Morang:["Biratnagar municipal hall","Itahari sports ground"],Chitwan:["Bharatpur stadium","Narayangadh school ground"],Banke:["Nepalgunj stadium","District administration office"],Jumla:["Khalanga school ground"],Solukhumbu:["Salleri school ground"],Dang:["Ghorahi stadium","Tulsipur school ground"]};
var TIPS={Flood:["Move to higher ground immediately.","Never walk or drive through floodwater.","Switch off electricity and gas at the main."],Landslide:["Stay away from steep slopes during heavy rain.","Listen for rumbling sounds and watch for tilting trees.","Move sideways, out of the path of the slide."],Earthquake:["Drop, cover and hold on.","Stay away from windows and heavy furniture.","After shaking stops, go to an open area."],Fire:["Leave the area and call 101.","Cover nose and mouth with a wet cloth.","Never go back inside a burning building."],Kit:["Water for 3 days and dry food.","Torch, power bank, radio, first-aid kit.","Copies of ID papers and emergency numbers."]};
var COL={Severe:"#c62828",High:"#e8710a",Moderate:"#c99a00",Low:"#2e7d32",Unverified:"#777"};
var $=function(i){return document.getElementById(i)};
var filter="All",selId=null,routeSel=null;
function P(lon,lat){return[(lon-79.9)*95,(30.55-lat)*80]}
try{var saved=JSON.parse(localStorage.getItem("nda_reports")||"[]");if(Array.isArray(saved))alerts=saved.concat(alerts)}catch(e){}

function drawMap(){
 var path=OUT.map(function(p,i){var q=P(p[0],p[1]);return(i?"L":"M")+q[0].toFixed(0)+" "+q[1].toFixed(0)}).join(" ")+"Z";
 var h='<path class="land" d="'+path+'"/>';
 if(routeSel){var r=ROUTES[routeSel-1],a=P(DIST[r.a][1],DIST[r.a][0]),b=P(DIST[r.b][1],DIST[r.b][0]);
  var c=r.s=="Open"?"#2e7d32":r.s=="Blocked"?"#c62828":"#c99a00";
  h+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="4" stroke-dasharray="8 6"/>'}
 Object.keys(DIST).forEach(function(k){var q=P(DIST[k][1],DIST[k][0]);h+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="2.5" fill="#888"/><text x="'+(q[0]+6)+'" y="'+(q[1]+14)+'" font-size="11" fill="#888">'+k+'</text>'});
 vis().forEach(function(a){var q=P(DIST[a.d][1],DIST[a.d][0]),r=a.sev=="Severe"?26:a.sev=="High"?22:16,c=COL[a.sev];
  q=[q[0]+((a.id%5)-2)*6,q[1]-((a.id%3)*5)];
  h+='<g style="cursor:pointer" onclick="pick('+a.id+')"><circle class="pulse" cx="'+q[0]+'" cy="'+q[1]+'" r="'+r+'" fill="'+c+'"/><circle cx="'+q[0]+'" cy="'+q[1]+'" r="8" fill="'+c+'" stroke="#fff" stroke-width="2"/></g>'});
 $("svg").innerHTML=h}
function vis(){return alerts.filter(function(a){return filter=="All"||a.type==filter})}
function drawList(){
 var l=vis();$("list").innerHTML=l.length?l.map(function(a){return'<div class="alert sev-'+a.sev+(a.id==selId?" sel":"")+'" onclick="pick('+a.id+')"><h3>'+esc(a.t)+'<span class="tag">'+a.sev+'</span></h3><p>'+a.type+' · '+a.d+'</p></div>'}).join(""):"<p>No alerts for this filter.</p>"}
function drawStats(){
 $("stats").innerHTML=[["Active alerts",alerts.length],["Severe / High",alerts.filter(function(a){return a.sev=="Severe"||a.sev=="High"}).length],["Roads blocked",ROUTES.filter(function(r){return r.s=="Blocked"}).length],["Districts affected",new Set(alerts.map(function(a){return a.d})).size]].map(function(s){return'<div class="card stat"><b>'+s[1]+'</b><small>'+s[0]+'</small></div>'}).join("");
 $("tick").textContent=alerts.slice(0,5).map(function(a){return"● "+a.type.toUpperCase()+" – "+a.d+": "+a.t}).join("      ")}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pick(id){selId=id;var a=alerts.filter(function(x){return x.id==id})[0];if(!a)return;
 $("detail").innerHTML="<b>"+esc(a.t)+"</b> ("+a.sev+", "+a.d+")<br>"+esc(a.x);drawList()}
function drawFilters(){
 $("filters").innerHTML=["All","Flood","Landslide","Earthquake","Fire","Other"].map(function(f){return'<button class="chip'+(f==filter?" on":"")+'" onclick="setF(\''+f+'\')">'+f+'</button>'}).join("")}
function setF(f){filter=f;drawFilters();drawList();drawMap()}
function drawRoutes(){
 $("rbody").innerHTML=ROUTES.map(function(r,i){return"<tr><td>"+r.n+"</td><td>"+r.v+'</td><td class="st '+r.s+'">'+r.s+'</td><td><button class="chip" onclick="showR('+(i+1)+')">Show on map</button></td></tr>'}).join("")}
function showR(i){routeSel=i;drawMap();location.hash="#map"}
function drawShel(){var d=$("shd").value;$("shl").innerHTML=(SHELT[d]||[]).map(function(s){return"<li>"+s+"</li>"}).join("")}
function drawTips(){
 var k=Object.keys(TIPS);$("tipTabs").innerHTML=k.map(function(t){return'<button class="chip" id="tt'+t+'" onclick="tip(\''+t+'\')">'+(t=="Kit"?"Emergency kit":t)+'</button>'}).join("");tip("Flood")}
function tip(t){$("tips").innerHTML=TIPS[t].map(function(x){return"<li>"+x+"</li>"}).join("");Object.keys(TIPS).forEach(function(k){$("tt"+k).classList.toggle("on",k==t)})}
function toast(m){var t=$("toast");t.textContent=m;t.style.display="block";setTimeout(function(){t.style.display="none"},3000)}
$("form").addEventListener("submit",function(e){e.preventDefault();
 var ph=$("rp").value.trim(),tx=$("rx").value.trim();
 if(!/^\d{7,10}$/.test(ph.replace(/\D/g,""))||tx.length<10){toast("Enter a valid phone number and a short description.");return}
 var r={id:Date.now()%1e7,type:$("rt").value,sev:"Unverified",d:$("rd").value,t:"Citizen report: "+$("rt").value,x:tx+" (Contact: "+ph+")"};
 alerts.unshift(r);try{localStorage.setItem("nda_reports",JSON.stringify(alerts.filter(function(a){return a.sev=="Unverified"})))}catch(e){}
 $("form").reset();drawAll();pick(r.id);toast("Report submitted. Authorities will verify it.");location.hash="#map"});
$("theme").onclick=function(){var r=document.documentElement,d=r.getAttribute("data-theme")=="dark"||(!r.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);r.setAttribute("data-theme",d?"light":"dark")};
function drawAll(){drawStats();drawFilters();drawList();drawMap()}
var opts=Object.keys(DIST).map(function(k){return"<option>"+k+"</option>"}).join("");
$("rd").innerHTML=opts;$("shd").innerHTML=opts;$("shd").onchange=drawShel;
drawAll();drawRoutes();drawShel();drawTips();