/* Capacity Orbit app logic: pages, matching and forms. */
(function(){
"use strict";
var RESOURCES=["Internship slot","Computer lab / facility","Staff training","Promotion & content","Mentor","Equipment sharing","Digital skills training"];
var ORGS=[
 {id:"ds",name:"Demo Softworks",type:"SME",loc:"Dhaka",have:"Internship slot",need:"Staff training",verified:true,reliability:9.0,date:"2027-01-10",match:92,color:"#14277e",initials:"DS",img:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=90",alt:"Software team collaborating around laptops in a bright office (illustrative demo photo)"},
 {id:"scu",name:"Sample City University",type:"University",loc:"Dhaka",have:"Computer lab / facility",need:"Internship slot",verified:true,reliability:9.0,date:"2027-01-16",match:90,color:"#5b2ee5",initials:"SC",img:"https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=2400&q=90",alt:"University students in a tiered seminar hall (illustrative demo photo)"},
 {id:"ecf",name:"Example Care Foundation",type:"NGO",loc:"Dhaka",have:"Staff training",need:"Computer lab / facility",verified:true,reliability:8.0,date:"2027-01-22",match:89,color:"#0a1f6e",initials:"EC",img:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2400&q=90",alt:"Community volunteers joining hands in a care programme (illustrative demo photo)"},
 {id:"mock",name:"Mock Crafts Ltd",type:"SME",loc:"Chattogram",have:"Mentor",need:"Staff training",verified:false,reliability:6.4,date:"2027-01-14",match:74,color:"#6d00c2",initials:"MC",img:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2400&q=90",alt:"Makers working in a small craft workshop (illustrative demo photo)"},
 {id:"trade",name:"Demo Trade Link Ltd",type:"SME",loc:"Sylhet",have:"Promotion & content",need:"Mentor",verified:true,reliability:8.8,date:"2027-01-15",match:88,color:"#6d00c2",initials:"DT",img:"assets/images/img-09.jpg",alt:"SME team presenting to a customer audience (illustrative demo photo)"},
 {id:"startup",name:"Sample Startup Studio",type:"Startup",loc:"Dhaka",have:"Equipment sharing",need:"Digital skills training",verified:true,reliability:8.4,date:"2027-01-13",match:86,color:"#14277e",initials:"SS",img:"assets/images/img-03.jpg",alt:"Startup team meeting around a table with laptops (illustrative demo photo)"},
 {id:"creator",name:"Example Creator Collective",type:"Content Creator",loc:"Dhaka",have:"Promotion & content",need:"Equipment sharing",verified:true,reliability:8.6,date:"2027-01-18",match:87,color:"#8a00e6",initials:"CC",img:"assets/images/img-01.png",alt:"Content creators filming and editing together (illustrative demo photo)"},
 {id:"youth",name:"Example Youth Network",type:"NGO",loc:"Sylhet",have:"Digital skills training",need:"Promotion & content",verified:false,reliability:6.9,date:"2027-01-20",match:71,color:"#0a1f6e",initials:"EY",img:"assets/images/img-18.jpg",alt:"Young people taking part in a group training session (illustrative demo photo)"}
];
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var MONTHS=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function fmtDate(iso){var p=iso.split("-");return parseInt(p[2],10)+" "+MONTHS[parseInt(p[1],10)-1]+" "+p[0]}
function parseDate(iso){var p=iso.split("-");return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]))}
var toastTimer=null;
function toast(html){var t=$("toast");t.innerHTML=html;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("show")},4200)}

var PAGES=["home","partners","have-need","circle-finder","impact","login","dashboard","docs"];
var PAGE_TITLES={
  "home":"Capacity Orbit — Connecting Resources. Creating Opportunities.",
  "partners":"Partners · Capacity Orbit",
  "have-need":"Have / Need · Capacity Orbit",
  "circle-finder":"Circle Finder · Capacity Orbit",
  "impact":"Impact & SDG 17.16 · Capacity Orbit",
  "login":"Login / Register · Capacity Orbit",

  "dashboard":"Dashboard · Capacity Orbit",
  "docs":"Docs · Capacity Orbit"
};
var currentPage=null;
function showPage(page){
  if(PAGES.indexOf(page)===-1)page="home";
  if(page==="dashboard"&&!currentUser){
    page="login";
    pendingAfterLogin=function(){goToPage("dashboard")};

    setTimeout(function(){toast("<b>Login required</b> — browsing is free, but your dashboard needs demo login.")},60);
  }
  if(page==="dashboard"&&currentUser)renderDashboard();
  PAGES.forEach(function(p){

    var el=$("page-"+p);
    el.classList.toggle("show",p===page);
    el.setAttribute("aria-hidden",p===page?"false":"true");
    if("inert" in el)el.inert=p!==page;
  });
  document.querySelectorAll("[data-nav]").forEach(function(a){
    var on=a.getAttribute("data-nav")===page;
    a.classList.toggle("active",on);
    if(on){a.setAttribute("aria-current","page")}else{a.removeAttribute("aria-current")}
  });
  document.title=PAGE_TITLES[page];
  document.body.setAttribute("data-page",page);
  currentPage=page;
  window.scrollTo({top:0,left:0,behavior:"instant"});
}
function goToPage(page){
  if(PAGES.indexOf(page)===-1)page="home";
  closeMenu();
  if(location.hash==="#"+page){showPage(page)}
  else{location.hash=page}
}
function route(){
  var h=(location.hash||"#home").replace("#","");
  if(h==="finder"){
    try{history.replaceState(null,"","#circle-finder")}catch(e){}
    h="circle-finder";
  }
  showPage(h);
}
window.addEventListener("hashchange",route);

document.addEventListener("click",function(e){
  var a=e.target.closest?e.target.closest('a[href^="#"]'):null;
  if(!a||a.hasAttribute("data-doc"))return;
  var target=(a.getAttribute("href")||"").replace("#","");
  if(target==="finder")target="circle-finder";
  if(PAGES.indexOf(target)===-1)return;
  e.preventDefault();
  goToPage(target);
});
document.querySelectorAll("[data-doc]").forEach(function(a){
  a.addEventListener("click",function(e){
    e.preventDefault();
    var target=a.getAttribute("data-doc");
    if(location.hash!=="#docs"){location.hash="docs"}else{showPage("docs")}
    setTimeout(function(){var el=$(target);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},60);
    closeMenu();
  });
});
var burger=$("burger"),menu=$("mobileMenu");
function closeMenu(){menu.classList.remove("open");burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Open menu")}
burger.addEventListener("click",function(){
  var open=menu.classList.toggle("open");
  burger.setAttribute("aria-expanded",open?"true":"false");
  burger.setAttribute("aria-label",open?"Close menu":"Open menu");
});
menu.querySelectorAll("a").forEach(function(a){a.addEventListener("click",closeMenu)});
function verifiedBadge(o){
  return o.verified
    ? '<span class="verified yes" title="Identity checked by a platform admin (simulated in this demo)">Admin-verified (demo)</span>'
    : '<span class="verified no" title="Admin check not completed yet">Not verified</span>';
}

function ggHtml(o){
  return '<div class="gg">'

    +'<div><span><span class="tag gives">HAVE</span>&nbsp; '+esc(o.have)+'</span></div>'
    +'<div><span><span class="tag gets">NEED</span>&nbsp; '+esc(o.need)+'</span></div></div>';

}

$("storyCards").innerHTML=ORGS.slice(0,3).map(function(o){
  return '<article class="story"><div class="story-body"><span class="ava img-ico" aria-hidden="true"><img src="'+o.img+'" alt="" loading="lazy"></span>'
    +'<h3>'+esc(o.name)+'</h3><div class="meta">'+esc(o.type)+' · '+esc(o.loc)+'</div>'
    +'<div class="gg"><div><span>Gives</span><b>'+esc(o.have)+'</b></div>'
    +'<div><span>Gets</span><b>'+esc(o.need)+'</b></div></div></div></article>';
}).join("");


var CAT_META={
  "Internship slot":{img:"assets/images/img-06.jpg",color:"#14277e",icon:'<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3 13h18"/>'},
  "Computer lab / facility":{img:"assets/images/img-07.jpg",color:"#5b2ee5",icon:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'},
  "Staff training":{img:"assets/images/img-08.jpg",color:"#0a1f6e",icon:'<path d="M12 4 2 9l10 5 10-5-10-5zM6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5M22 9v5"/>'},
  "Promotion & content":{img:"assets/images/img-09.jpg",color:"#6d00c2",icon:'<path d="m4 11 14-6v14L4 13v-2zM7 13v6a2 2 0 0 0 4 0v-4.5"/>'},
  "Mentor":{img:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2400&q=90",color:"#6d00c2",icon:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'},
  "Equipment sharing":{img:"assets/images/img-14.jpg",color:"#14277e",icon:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>'},
  "Digital skills training":{img:"assets/images/img-18.jpg",color:"#0a1f6e",icon:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m8 9-2 2 2 2M16 9l2 2-2 2M13 8l-2 6"/>'}
};
function fillResources(sel,withAll){
  sel.innerHTML=(withAll?'<option value="">All resources</option>':"")
    +RESOURCES.map(function(r){return '<option>'+r+'</option>'}).join("");
}
fillResources($("pResource"),true);
fillResources($("bResource"),true);
fillResources($("fHave"),false);
fillResources($("fNeed"),false);
$("fHave").value="Internship slot";
$("fNeed").value="Staff training";

function partnerCard(o){
  return '<article class="pcard"><div class="ph"><img src="'+o.img+'" alt="'+esc(o.alt)+'" loading="lazy">'
    +'<span class="ph-chip">'+esc(o.type)+' · '+esc(o.loc)+'</span><span class="ph-demo">DEMO PHOTO</span>'
    +'<div class="score-badge"><b>'+o.match+'%</b><span>MATCH</span></div></div>'
    +'<div class="pcard-body"><h3>'+esc(o.name)+'</h3><div class="meta">'+esc(o.type)+' · '+esc(o.loc)+' · Simulated demo profile</div>'
    +verifiedBadge(o)+ggHtml(o)
    +'<div class="facts"><div><span>RELIABILITY (DEMO)</span><b>'+o.reliability.toFixed(1)+' / 10</b>'
    +'<div class="relbar"><i style="width:'+(o.reliability*10)+'%"></i></div></div>'
    +'<div><span>AVAILABLE</span><b>'+fmtDate(o.date)+'</b><div style="color:var(--muted);font-size:12px;margin-top:5px">Simulated date</div></div></div>'
    +'<button class="btn btn-navy btn-sm" data-view="'+o.id+'">View Partner</button></div></article>';
}
function renderPartners(){
  var q=$("pSearch").value.trim().toLowerCase(),type=$("pType").value,res=$("pResource").value,
      loc=$("pLocation").value,sort=$("pSort").value;
  var list=ORGS.filter(function(o){
    var hay=(o.name+" "+o.type+" "+o.loc+" "+o.have+" "+o.need).toLowerCase();
    return (!q||hay.indexOf(q)>-1)&&(!type||o.type===type)&&(!loc||o.loc===loc)
      &&(!res||o.have===res||o.need===res);
  });
  list=list.slice().sort(function(a,b){
    if(sort==="match-asc")return a.match-b.match;
    if(sort==="name")return a.name.localeCompare(b.name);
    return b.match-a.match;
  });
  $("pCount").innerHTML="Showing <b>"+list.length+"</b> of <b>"+ORGS.length+"</b> demo organisations";
  $("partnerGrid").innerHTML=list.length?list.map(partnerCard).join("")
    :'<div class="empty"><span class="icon-tile img-ico empty-ico" aria-hidden="true"><img src="assets/images/img-13.jpg" alt="" loading="lazy"></span>'
     +'<h3>No partners match those filters</h3><p>No demo partner fits that combination yet. Try a different resource or city — or clear everything and browse all eight demo organisations. Browsing is free, no login needed.</p>'
     +'<button class="btn btn-primary" id="clearFilters">Clear Filters</button></div>';
  var cf=$("clearFilters");
  if(cf)cf.addEventListener("click",function(){
    $("pSearch").value="";$("pType").value="";$("pResource").value="";$("pLocation").value="";$("pSort").value="match-desc";
    syncChips();renderPartners();
  });
  $("partnerGrid").querySelectorAll("[data-view]").forEach(function(b){
    b.addEventListener("click",function(){openProfile(b.getAttribute("data-view"),b)});
  });
}
["pSearch","pType","pResource","pLocation","pSort"].forEach(function(id){
  $(id).addEventListener("input",renderPartners);
  $(id).addEventListener("change",renderPartners);
});
renderPartners();


$("supplySummary").innerHTML=RESOURCES.map(function(r){
  var h=ORGS.filter(function(o){return o.have===r}).length;
  var n=ORGS.filter(function(o){return o.need===r}).length;
  return '<div class="s"><b>'+esc(r)+'</b><div class="nums"><span class="h">'+h+' HAVE</span><span class="n">'+n+' NEED</span></div></div>';
}).join("");

function renderBoard(){
  var res=$("bResource").value,loc=$("bLocation").value,type=$("bType").value;
  var q=($("bSearch")?$("bSearch").value:"").trim().toLowerCase();
  var list=ORGS.filter(function(o){
    var hay=(o.name+" "+o.type+" "+o.loc+" "+o.have+" "+o.need).toLowerCase();
    return (!q||hay.indexOf(q)>-1)&&(!res||o.have===res||o.need===res)&&(!loc||o.loc===loc)&&(!type||o.type===type);
  });
  $("bCount").innerHTML="Showing <b>"+list.length+"</b> of <b>"+ORGS.length+"</b> demo organisations";

  $("boardList").innerHTML=list.length?list.map(function(o){
    return '<article class="board-row"><div class="org">'

      +'<span class="ava"><img src="'+o.img+'" alt="'+esc(o.alt)+'" loading="lazy"></span>'
      +'<div><h3>'+esc(o.name)+'</h3><div class="meta">'+esc(o.type)+' · '+esc(o.loc)+' · '+(o.verified?"Admin-verified (demo)":"Not verified")+'</div></div>'
      +'<button class="btn btn-outline btn-sm" data-view="'+o.id+'">View Partner</button></div>'
      +'<div class="exchange">'

      +'<div class="side have"><div class="lbl">● HAVE — CAN GIVE</div><div class="res">'+esc(o.have)+'</div><div class="sub">Available '+fmtDate(o.date)+' (simulated)</div></div>'
      +'<div class="bridge" aria-hidden="true"><span class="orb"><img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2400&q=90" alt="" loading="lazy"></span></div>'
      +'<div class="side need"><div class="lbl">● NEED — LOOKING FOR</div><div class="res">'+esc(o.need)+'</div><div class="sub">Reliability '+o.reliability.toFixed(1)+' / 10 (demo)</div></div>'
      +'</div></article>';
  }).join("")
  :'<div class="empty"><span class="icon-tile img-ico empty-ico" aria-hidden="true"><img src="assets/images/img-13.jpg" alt="" loading="lazy"></span><h3>No Have / Need listings match</h3><p>No demo organisation has posted that combination yet. Clear a filter to see the full board — or post your own Have / Need after demo login.</p><button class="btn btn-primary" id="clearBoard">Clear Filters</button></div>';
  var cb=$("clearBoard");

  if(cb)cb.addEventListener("click",function(){$("bResource").value="";$("bLocation").value="";$("bType").value="";if($("bSearch"))$("bSearch").value="";syncBoardChips();renderBoard()});
  $("boardList").querySelectorAll("[data-view]").forEach(function(b){
    b.addEventListener("click",function(){openProfile(b.getAttribute("data-view"),b)});
  });

}
["bResource","bLocation","bType"].forEach(function(id){$(id).addEventListener("change",renderBoard)});
if($("bSearch"))$("bSearch").addEventListener("input",renderBoard);
function syncBoardChips(){
  document.querySelectorAll("[data-board-chip]").forEach(function(c){
    c.classList.toggle("on",c.getAttribute("data-board-chip")===$("bType").value);
  });
}
document.querySelectorAll("[data-board-chip]").forEach(function(c){
  c.addEventListener("click",function(){
    $("bType").value=c.getAttribute("data-board-chip");
    syncBoardChips();renderBoard();
  });
});
$("bType").addEventListener("change",syncBoardChips);
syncBoardChips();
$("bSearchBtn").addEventListener("click",function(){
  renderBoard();

  $("boardList").scrollIntoView({behavior:"smooth",block:"start"});
});
renderBoard();

var lastOpener=null;
function openProfile(id,opener){
  var o=ORGS.filter(function(x){return x.id===id})[0];if(!o)return;
  lastOpener=opener||null;
  $("modalCard").innerHTML=
    '<button class="x" id="modalClose" aria-label="Close profile"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#001450" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'
    +'<div class="ph"><img src="'+o.img+'" alt="'+esc(o.alt)+'"><span class="ph-chip">'+esc(o.type)+' · '+esc(o.loc)+'</span><span class="ph-demo">ILLUSTRATIVE DEMO PHOTO</span></div><div class="modal-body">'
    +'<div class="top"><div><h2 id="modalTitle">'+esc(o.name)+'</h2><div class="meta">'+esc(o.type)+' · '+esc(o.loc)+' · Simulated demo profile</div>'+verifiedBadge(o)+'</div></div>'
    +ggHtml(o)
    +'<div class="facts"><div><span>MATCH SCORE</span><b>'+o.match+'%</b></div>'
    +'<div><span>RELIABILITY</span><b>'+o.reliability.toFixed(1)+' / 10</b></div>'
    +'<div><span>AVAILABLE</span><b>'+fmtDate(o.date)+'</b></div></div>'
    +'<div class="proposed"><b>Proposed exchange:</b> '+esc(o.name)+' can give <b>'+esc(o.have)+'</b> and needs <b>'+esc(o.need)+'</b>. If your organisation can offer '+esc(o.need.toLowerCase())+', the Circle Finder can check whether a third partner completes a zero-money loop.</div>'
    +"<div class='modal-extra'><div><h3>Trust check (demo)</h3><p>"+(o.verified?'✓ Admin-verified: identity checked by platform admin (simulated)':'○ Not verified: admin check not completed yet')+'<br>✓ Reliability '+o.reliability.toFixed(1)+' / 10<br>✓ Availability shown before booking<br>✓ Delivery confirmed by both sides after acceptance</p></div>'
    +'<div><h3>Partner review (simulated)</h3><p><span class="stars">★★★★★</span><br>“Clear Have / Need and a transparent exchange.”<br><b>Demo partner review</b></p></div></div>'
    +'<div class="booking-field"><label for="bookingDate">PREFERRED EXCHANGE / BOOKING DATE</label><input id="bookingDate" type="date" value="'+o.date+'"></div>'
    +'<div class="success-box" id="modalSuccess"></div>'
    +'<div class="actions"><button class="btn btn-primary" id="modalSend">Request &amp; Book Exchange</button>'
    +'<button class="btn btn-outline" id="modalFinder">Try in Circle Finder</button></div>'
    +'<p class="muted" style="font-size:12.5px;text-align:center;margin:14px 0 0">Simulated demo data — this organisation is fictional, the photo is illustrative, and no real request is sent.</p></div>';
  $("modalBack").classList.add("open");
  $("modalClose").addEventListener("click",closeProfile);
  $("modalClose").focus();
  $("modalSend").addEventListener("click",function(){
    if(!currentUser){
      var pid=o.id;closeProfile();
      requireLogin("send a partnership request and book this exchange",function(){openProfile(pid)});
      return;
    }
    var s=$("modalSuccess");
    var bookDate=($("bookingDate")&&$("bookingDate").value)||o.date;
    recordRequest("Exchange with "+o.name,"You offer "+o.need+" · You receive "+o.have+" · Booking date "+fmtDate(bookDate)+" (simulated)","pending");
    s.innerHTML="<b>Simulated request &amp; booking sent!</b> "+esc(o.name)+" would now review your Have / Need for <b>"+esc(fmtDate(bookDate))+"</b>. Track it in your dashboard. Nothing was actually sent — this is demo data.";
    s.classList.add("show");
    this.disabled=true;this.textContent="Request Sent ✓";
    toast("<b>Simulated request &amp; booking saved</b> — see it in your dashboard.");

  });
  $("modalFinder").addEventListener("click",function(){
    closeProfile();
    $("fHave").value=o.need;$("fNeed").value=o.have;$("fLocation").value=o.loc;
    goToPage("circle-finder");
    setTimeout(function(){runSearch(true)},80);
  });
}
function closeProfile(){
  $("modalBack").classList.remove("open");
  if(lastOpener)lastOpener.focus();
}
$("modalBack").addEventListener("click",function(e){if(e.target===this)closeProfile()});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape")closeProfile();
  if(e.key==="Tab"&&$("modalBack").classList.contains("open")){
    var f=$("modalCard").querySelectorAll("button,input,select,textarea,a[href]");
    if(!f.length)return;
    var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
});


function datePoints(diffDays){
  if(diffDays<=2)return 15;
  if(diffDays<=5)return 12;
  if(diffDays<=9)return 9;
  if(diffDays<=14)return 6;
  return 3;
}
function handover(giver,receiver){
  var diff=Math.abs(Math.round((parseDate(giver.date)-parseDate(receiver.date))/86400000));
  var parts={
    category:40,
    location:giver.loc===receiver.loc?20:10,
    date:datePoints(diff),
    verification:giver.verified?15:5,
    reliability:giver.reliability
  };
  parts.total=parts.category+parts.location+parts.date+parts.verification+parts.reliability;
  return parts;
}
function findCircles(user){
  var results=[];
  ORGS.forEach(function(b){
    if(b.need!==user.have)return;
    if(b.name.toLowerCase()===user.name.toLowerCase())return;
    ORGS.forEach(function(c){

      if(c.id===b.id)return;
      if(c.name.toLowerCase()===user.name.toLowerCase())return;
      if(c.need!==b.have||c.have!==user.need)return;
      var hs=[handover(user,b),handover(b,c),handover(c,user)];
      var avg={};
      ["category","location","date","verification","reliability","total"].forEach(function(k){
        avg[k]=(hs[0][k]+hs[1][k]+hs[2][k])/3;
      });
      results.push({user:user,b:b,c:c,handovers:hs,avg:avg,score:Math.round(avg.total)});
    });
  });
  results.sort(function(a,b){return b.avg.total-a.avg.total});
  return results;
}

var currentCircles=[],currentIndex=0;
function nodeCard(node,role,gives,gets,isYou){
  var img=isYou?"assets/images/img-13.jpg":node.img;
  return '<div class="node-card'+(isYou?" you":"")+'">'
    +'<span class="ava"><img src="'+img+'" alt="'+esc(isYou?'Shared workspace listed as your spare capacity (illustrative demo photo)':node.alt)+'" loading="lazy"></span>'
    +'<div><h3>'+esc(node.name)+(isYou?' <span class="tag gets">YOU</span>':"")+'</h3>'
    +'<div class="meta">'+esc(node.type)+' · '+esc(node.loc)+' · '+role+'</div></div>'
    +'<div class="gg2"><span class="g">Gives: '+esc(gives)+'</span><br><span class="t">Gets: '+esc(gets)+'</span></div></div>';
}

function arrowRow(resource,from,to){
  return '<div class="arrow-row"><span class="arr" aria-hidden="true"><img src="assets/images/img-03.jpg" alt="" loading="lazy"></span>'
    +esc(resource)+' <span>· '+esc(from)+' → '+esc(to)+'</span></div>';
}
function bdRow(label,pts,max){
  var pct=Math.max(0,Math.min(100,(pts/max)*100));
  var shown=(Math.round(pts*10)/10).toString().replace(/\.0$/,"");
  return '<div class="bd-row"><span>'+label+'</span><span class="bar"><i style="width:'+pct+'%"></i></span><span class="pts">'+shown+' / '+max+'</span></div>';
}
function renderCircle(){
  var r=currentCircles[currentIndex],u=r.user,b=r.b,c=r.c;
  var circ=2*Math.PI*54,filled=circ*(r.score/100);
  var html='<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">'
    +'<h2 style="margin:0">Circle Found</h2>'

    +'<span class="pill-live">● 3-WAY MATCH</span>'
    +(currentCircles.length>1?'<span class="chip">Circle '+(currentIndex+1)+' of '+currentCircles.length+'</span>':"")
    +'</div>'
    +'<p class="hint" style="margin-top:8px">Everyone gives one resource and gets one back. Money needed: <b style="color:var(--verified)">৳0</b>.</p>'
    +'<div class="circle-flow">'
    +nodeCard(u,"You give first",u.have,u.need,true)
    +arrowRow(u.have,u.name,b.name)
    +nodeCard(b,"Partner B",b.have,b.need,false)
    +arrowRow(b.have,b.name,c.name)
    +nodeCard(c,"Partner C",c.have,c.need,false)
    +arrowRow(c.have,c.name,u.name)
    +'</div>'
    +'<div class="score-flex"><div class="ring" role="img" aria-label="Match score '+r.score+' out of 100">'
    +'<svg width="128" height="128" viewBox="0 0 128 128"><circle cx="64" cy="64" r="54" fill="none" stroke="#e6e0f5" stroke-width="13"/>'
    +'<circle cx="64" cy="64" r="54" fill="none" stroke="#6d00c2" stroke-width="13" stroke-linecap="round" stroke-dasharray="'+filled+' '+circ+'"/></svg>'
    +'<div class="val"><div><b>'+r.score+'%</b><br><span>MATCH SCORE</span></div></div></div>'
    +'<div class="breakdown">'
    +bdRow("Category",r.avg.category,40)
    +bdRow("Location",r.avg.location,20)
    +bdRow("Date",r.avg.date,15)
    +bdRow("Verification",r.avg.verification,15)
    +bdRow("Reliability",r.avg.reliability,10)
    +'</div></div>'
    +'<div class="why"><b>Why this circle works:</b> '+esc(b.name)+' needs exactly what you have ('+esc(u.have.toLowerCase())+'), '+esc(c.name)+' needs what '+esc(b.name)+' has ('+esc(b.have.toLowerCase())+'), and '+esc(c.name)+' can give you the '+esc(u.need.toLowerCase())+' you need. Each handover is scored and the circle shows the average. Location and date compare giver with receiver; verification and reliability belong to the giver.</div>'
    +'<div class="booking-field"><label>BOOKING WINDOW (SIMULATED)</label><div style="font-weight:700;line-height:1.6">Earliest start, when all three are available: '+esc(fmtDate([u.date,b.date,c.date].sort()[2]))+' · You '+esc(fmtDate(u.date))+' · Partner B '+esc(fmtDate(b.date))+' · Partner C '+esc(fmtDate(c.date))+'<br><span style="color:var(--muted);font-weight:600">All three partners confirm the final exchange dates after accepting.</span></div></div>'
    +'<div class="success-box" id="finderSuccess"></div>'
    +'<div class="result-actions"><button class="btn btn-primary" id="sendRequest">Send Partnership Request</button>'
    +(currentCircles.length>1?'<button class="btn btn-outline" id="tryAnother">Try Another Circle ('+(currentCircles.length-1)+' more)</button>':"")
    +'</div>';
  $("resultPanel").innerHTML=html;
  $("sendRequest").addEventListener("click",function(){
    if(!currentUser){
      requireLogin("send this circle request and book the exchange",function(){
        goToPage("circle-finder");
        setTimeout(function(){var btn=$("sendRequest");if(btn&&!btn.disabled)btn.click()},120);
      });
      return;
    }
    var s=$("finderSuccess");
    recordRequest("3-way circle: "+u.name+" → "+b.name+" → "+c.name,"Give "+u.have+" · Get "+u.need+" · Match "+r.score+"/100 · From "+fmtDate(u.date)+" (simulated)","pending");
    s.innerHTML="<b>Simulated request sent!</b> "+esc(b.name)+" and "+esc(c.name)+" would now review this circle and accept the exchange dates. After the exchange, each side confirms delivery in the dashboard. Nothing was actually sent — all organisations here are fictional demo data.";
    s.classList.add("show");
    this.disabled=true;this.textContent="Request Sent ✓";
    toast("<b>Simulated circle booking saved</b> — track it in your dashboard.");
  });
  var ta=$("tryAnother");
  if(ta)ta.addEventListener("click",function(){
    currentIndex=(currentIndex+1)%currentCircles.length;
    renderCircle();
  });
}
function renderNoMatch(user){
  $("resultPanel").innerHTML='<div class="state-box">'
    +'<span class="icon-tile img-ico empty-ico" aria-hidden="true"><img src="assets/images/img-14.jpg" alt="" loading="lazy"></span>'
    +'<h3>No circle found yet</h3>'
    +'<p>No pair of demo partners can complete a circle where you give <b>'+esc(user.have)+'</b> and get <b>'+esc(user.need)+'</b> back. Matching uses exact categories only, so try a different Have or Need — or browse the partner directory to see what is available.</p>'
    +'<a class="btn btn-navy" href="#partners">Browse Partners</a> '
    +'<button class="btn btn-outline" id="retryExample">Run the Demo Example</button></div>';
  $("retryExample").addEventListener("click",function(){applyPreset("default");runSearch(true)});
}
function readUser(){
  var name=$("fName").value.trim()||"Your Organisation";
  var known=ORGS.filter(function(o){return o.name.toLowerCase()===name.toLowerCase()})[0];
  return {
    name:name,type:$("fType").value,loc:$("fLocation").value,
    have:$("fHave").value,need:$("fNeed").value,date:$("fDate").value,
    verified:known?known.verified:false,reliability:known?known.reliability:5.0
  };
}
function runSearch(withLoading){
  var user=readUser(),err=$("formError");
  err.classList.remove("show");err.textContent="";
  if(user.have===user.need){
    err.textContent="Your Have and Need are the same ("+user.have+"). Choose two different resources so the circle can trade something.";
    err.classList.add("show");
    $("resultPanel").innerHTML='<div class="state-box"><h3>Check your Have and Need</h3><p>A swap circle needs two different resources: one you give, and a different one you get back. Change either field and search again.</p></div>';
    return;
  }
  if(!user.date){
    err.textContent="Please choose your available date so we can score how well the exchange dates line up.";
    err.classList.add("show");
    return;
  }
  function finish(){
    currentCircles=findCircles(user);currentIndex=0;
    if(currentCircles.length)renderCircle();else renderNoMatch(user);
    var btn=$("findBtn");btn.disabled=false;btn.textContent="Find a Circle →";
  }

  if(withLoading){
    var btn=$("findBtn");btn.disabled=true;btn.textContent="Searching…";
    $("resultPanel").innerHTML='<div class="state-box"><div class="spinner" role="status" aria-label="Searching for swap circles"></div><h3>Searching swap circles…</h3><p>Checking every demo partner pair for an exact Have / Need loop with you.</p></div>';
    setTimeout(finish,750);
  }else{finish()}
}
$("finderForm").addEventListener("submit",function(e){e.preventDefault();runSearch(true)});
var PRESETS={
  "default":{name:"Demo Softworks",type:"SME",loc:"Dhaka",have:"Internship slot",need:"Staff training",date:"2027-01-10"},
  "alt":{name:"Example Care Foundation",type:"NGO",loc:"Dhaka",have:"Staff training",need:"Computer lab / facility",date:"2027-01-22"},
  "none":{name:"Sample Startup Studio",type:"Startup",loc:"Dhaka",have:"Mentor",need:"Computer lab / facility",date:"2027-01-13"}
};
function applyPreset(key){
  var p=PRESETS[key];if(!p)return;
  $("fName").value=p.name;$("fType").value=p.type;$("fLocation").value=p.loc;
  $("fHave").value=p.have;$("fNeed").value=p.need;$("fDate").value=p.date;

}
document.querySelectorAll("[data-preset]").forEach(function(b){
  b.addEventListener("click",function(){applyPreset(b.getAttribute("data-preset"));runSearch(true)});
});
function syncChips(){
  document.querySelectorAll("[data-type-chip]").forEach(function(c){
    c.classList.toggle("on",c.getAttribute("data-type-chip")===$("pType").value);
  });
}
document.querySelectorAll("[data-type-chip]").forEach(function(c){
  c.addEventListener("click",function(){
    $("pType").value=c.getAttribute("data-type-chip");
    syncChips();renderPartners();
  });
});
$("pType").addEventListener("change",syncChips);
syncChips();
$("pSearchBtn").addEventListener("click",function(){
  renderPartners();
  $("partnerGrid").scrollIntoView({behavior:"smooth",block:"start"});
});
$("finderTopSearch").addEventListener("submit",function(e){
  e.preventDefault();
  $("pSearch").value=$("finderSearch").value.trim();
  renderPartners();
  goToPage("partners");
});


var RM=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
(function(){
  document.documentElement.classList.add("js-anim");
  [".sec-head",".story",".cta"].forEach(function(sel){
    document.querySelectorAll("#page-home "+sel).forEach(function(el,i){
      if(!el.hasAttribute("data-reveal")){el.setAttribute("data-reveal","up");el.style.setProperty("--d",((i%4)*0.09)+"s")}
    });

  });
  function countUp(el){
    var target=+el.getAttribute("data-count"),suffix=el.getAttribute("data-suffix")||"";
    if(RM){el.textContent=target+suffix;return}
    var t0=null;
    function tick(t){
      if(!t0)t0=t;
      var k=Math.min(1,(t-t0)/1250),e=1-Math.pow(1-k,3);
      el.textContent=Math.round(target*e)+suffix;
      if(k<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var revealEls=document.querySelectorAll("[data-reveal]");
  if(!("IntersectionObserver" in window)||RM){
    revealEls.forEach(function(el){el.classList.add("in")});
    document.querySelectorAll("[data-count]").forEach(countUp);

    return;
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(!en.isIntersecting)return;
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-count]").forEach(countUp);
      if(en.target.hasAttribute("data-count"))countUp(en.target);
      io.unobserve(en.target);
    });
  },{threshold:.1,rootMargin:"0px 0px 18% 0px"});
  revealEls.forEach(function(el){io.observe(el)});
  document.querySelectorAll(".stats-band [data-count]").forEach(function(el){
    new IntersectionObserver(function(es,o){if(es[0].isIntersecting){countUp(el);o.disconnect()}},{threshold:.4}).observe(el);
  });
})();

(function(){
  var nav=document.querySelector("header.nav");
  window.addEventListener("scroll",function(){nav.classList.toggle("scrolled",window.scrollY>10)},{passive:true});
  var hero=document.querySelector(".hero"),art=document.querySelector(".hero-art");
  if(!hero||!art||RM||!window.matchMedia("(pointer: fine)").matches)return;
  hero.addEventListener("pointermove",function(e){
    var r=hero.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    art.style.setProperty("--px",(x*14)+"px");art.style.setProperty("--py",(y*10)+"px");
  });
  hero.addEventListener("pointerleave",function(){art.style.setProperty("--px","0px");art.style.setProperty("--py","0px")});
})();
(function(){
  var btn=$("svcBtn"),mega=$("megaMenu"),mBtn=$("mSvcBtn"),mPanel=$("mSvcPanel");
  if(!btn||!mega)return;
  var hoverable=window.matchMedia&&window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var closeTimer=null,pinned=false;
  function isOpen(){return mega.classList.contains("open")}
  function openMega(){
    clearTimeout(closeTimer);
    mega.classList.add("open");btn.classList.add("open");
    btn.setAttribute("aria-expanded","true");
  }
  function closeMega(){
    clearTimeout(closeTimer);pinned=false;
    mega.classList.remove("open");btn.classList.remove("open");
    btn.setAttribute("aria-expanded","false");
  }
  function scheduleClose(){
    if(pinned)return;
    clearTimeout(closeTimer);
    closeTimer=setTimeout(function(){
      if(mega.contains(document.activeElement)||document.activeElement===btn)return;
      closeMega();
    },220);
  }
  if(hoverable){
    btn.addEventListener("mouseenter",openMega);
    btn.addEventListener("mouseleave",scheduleClose);
    mega.addEventListener("mouseenter",openMega);
    mega.addEventListener("mouseleave",scheduleClose);
  }
  btn.addEventListener("click",function(){
    if(isOpen()&&pinned){closeMega()}
    else{pinned=true;openMega()}

  });
  btn.addEventListener("keydown",function(e){

    if(e.key==="ArrowDown"){
      e.preventDefault();pinned=true;openMega();
      var first=mega.querySelector(".mega-link");
      if(first)first.focus();
    }
  });
  mega.addEventListener("focusout",function(e){
    if(!mega.contains(e.relatedTarget)&&e.relatedTarget!==btn&&!pinned)scheduleClose();
  });
  document.addEventListener("click",function(e){
    if(isOpen()&&!mega.contains(e.target)&&e.target!==btn&&!btn.contains(e.target))closeMega();
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&isOpen()){closeMega();btn.focus()}
  });
  window.addEventListener("hashchange",closeMega);
  if(mBtn&&mPanel){
    mBtn.addEventListener("click",function(){
      var open=mPanel.classList.toggle("open");
      mBtn.classList.toggle("open",open);
      mBtn.setAttribute("aria-expanded",open?"true":"false");
    });
  }
  function clearPartnerFilters(){
    $("pSearch").value="";$("pType").value="";$("pResource").value="";$("pLocation").value="";
    syncChips();
  }
  function goDoc(id){
    if(location.hash!=="#docs"){location.hash="docs"}else{showPage("docs")}
    setTimeout(function(){var el=$(id);if(el)el.scrollIntoView({behavior:"smooth",block:"start"})},60);
  }
  document.querySelectorAll("[data-svc]").forEach(function(el){
    el.addEventListener("click",function(){
      var parts=el.getAttribute("data-svc").split(":");
      var kind=parts[0],value=parts.slice(1).join(":");
      closeMega();closeMenu();
      if(kind==="resource"&&RESOURCES.indexOf(value)>-1){
        clearPartnerFilters();$("pResource").value=value;renderPartners();
        goToPage("partners");
        toast("Showing partners for <b>"+esc(value)+"</b> (simulated demo data)");
      }else if(kind==="resource"){
        $("bSearch").value=value;$("bResource").value="";$("bType").value="";$("bLocation").value="";
        syncBoardChips();renderBoard();
        goToPage("have-need");
        toast("<b>"+esc(value)+"</b> is a full-version category — no demo listings yet");
      }else if(kind==="org"){
        clearPartnerFilters();$("pType").value=value;syncChips();renderPartners();
        goToPage("partners");
        toast("Showing <b>"+esc(value)+"</b> partners (simulated demo data)");
      }else if(kind==="location"){
        clearPartnerFilters();$("pLocation").value=value;renderPartners();
        goToPage("partners");
        toast("Showing partners in <b>"+esc(value)+"</b> (simulated demo data)");
      }else if(kind==="doc"){
        goDoc(value);
      }else if(kind==="page"){
        goToPage(value);
      }
    });
  });
})();



var currentUser=null;
var pendingAfterLogin=null;
var demoRequests=[
  {title:"3-way circle: Demo Softworks → Sample City University → Example Care Foundation",detail:"Give Internship slot · Get Staff training · Match 92/100 · From 10 Jan 2027 (simulated)",status:"confirmed"},
  {title:"Exchange with Demo Trade Link Ltd (SME)",detail:"You offer Mentor · You receive Promotion & content · Booking date 15 Jan 2027 (simulated)",status:"pending"}
];
var userListing={have:"Internship slot",need:"Staff training",city:"Dhaka",date:"2027-01-10"};
function initialsOf(name){
  return name.split(/\s+/).filter(Boolean).slice(0,2).map(function(w){return w[0].toUpperCase()}).join("")||"CO";
}
function updateAuthUI(){
  var nav=$("authNavBtn"),mob=$("authMobileBtn"),tab=$("tabAuthLink"),tabLabel=$("tabAuthLabel");
  if(currentUser){
    if(nav){nav.textContent="Dashboard · "+initialsOf(currentUser.org);nav.href="#dashboard";nav.classList.add("logged")}
    if(mob){mob.textContent="Open Dashboard";mob.href="#dashboard"}
    if(tab){tab.href="#dashboard";tab.setAttribute("data-nav","dashboard")}
    if(tabLabel)tabLabel.textContent="Dashboard";
  }else{
    if(nav){nav.textContent="Login / Register";nav.href="#login";nav.classList.remove("logged")}
    if(mob){mob.textContent="Login / Register";mob.href="#login"}
    if(tab){tab.href="#login";tab.setAttribute("data-nav","login")}
    if(tabLabel)tabLabel.textContent="Login";
  }
}
function requireLogin(action,after){
  if(currentUser){if(after)after();return true}
  pendingAfterLogin=after||function(){goToPage("dashboard")};
  goToPage("login");
  setTimeout(function(){toast("<b>Login required</b> to "+esc(action)+". Browsing stays free — demo login takes one tap.")},70);
  return false;
}
function completeLogin(user,method){
  currentUser=user;
  userListing.city=user.city||"Dhaka";
  updateAuthUI();renderDashboard();
  toast("<b>Welcome, "+esc(user.org)+"!</b> "+esc(method)+" (simulated demo login).");
  var next=pendingAfterLogin;pendingAfterLogin=null;
  if(next)setTimeout(next,80);else goToPage("dashboard");
}
function recordRequest(title,detail,status){
  demoRequests.unshift({title:title,detail:detail,status:status||"pending"});
  renderRequests();updateDashStats();
}
function updateDashStats(){
  if($("statRequests"))$("statRequests").textContent=demoRequests.length;
  if($("statCircles"))$("statCircles").textContent=demoRequests.filter(function(r){return r.status==="confirmed"}).length||1;
}
function renderRequests(){
  var box=$("requestList");if(!box)return;
  box.innerHTML=demoRequests.length?demoRequests.map(function(r,i){
    return '<article class="request-item"><div class="req-top"><b>'+esc(r.title)+'</b>'
      +'<span class="req-status '+r.status+'">'+(r.status==="delivered"?"DELIVERY CONFIRMED ✓":r.status==="confirmed"?"ACCEPTED — AWAITING DELIVERY":"PENDING")+'</span></div>'
      +'<p>'+esc(r.detail)+'</p>'
      +(r.status==="pending"?'<div class="req-actions"><button type="button" class="btn btn-navy btn-sm" data-req-accept="'+i+'">Simulate Partner Accept</button><button type="button" class="btn btn-outline btn-sm" data-req-remove="'+i+'">Cancel Request</button></div>':"")
      +(r.status==="confirmed"?'<div class="req-actions"><button type="button" class="btn btn-primary btn-sm" data-req-deliver="'+i+'">Confirm Delivery (Simulated)</button></div>':"")
      +(r.status==="delivered"?'<p style="color:#001450;font-weight:800">✓ Delivery confirmed by both sides — trust record updated (simulated).</p>':"")
      +'</article>';
  }).join(""):'<div class="empty"><span class="icon-tile img-ico empty-ico" aria-hidden="true"><img src="assets/images/img-03.jpg" alt="" loading="lazy"></span><h3>No requests yet</h3><p>Find a circle or open a partner profile to send your first simulated request.</p><a class="btn btn-primary" href="#circle-finder">Find a Circle →</a></div>';
  box.querySelectorAll("[data-req-accept]").forEach(function(b){
    b.addEventListener("click",function(){
      demoRequests[+b.getAttribute("data-req-accept")].status="confirmed";
      renderRequests();updateDashStats();
      toast("<b>Partners accepted (simulated).</b> Next step: confirm delivery in your dashboard.");
    });
  });
  box.querySelectorAll("[data-req-deliver]").forEach(function(b){
    b.addEventListener("click",function(){
      demoRequests[+b.getAttribute("data-req-deliver")].status="delivered";
      renderRequests();updateDashStats();
      toast("<b>Delivery confirmed (simulated).</b> Both sides confirmed — the trust record is updated.");
    });

  });
  box.querySelectorAll("[data-req-remove]").forEach(function(b){
    b.addEventListener("click",function(){
      demoRequests.splice(+b.getAttribute("data-req-remove"),1);
      renderRequests();updateDashStats();
      toast("Simulated request cancelled.");
    });
  });
}
function renderDashboard(){
  if(!currentUser)return;
  $("dashAvatar").textContent=initialsOf(currentUser.org);
  $("dashOrgName").textContent=currentUser.org;
  $("dashMeta").textContent=currentUser.type+" · "+currentUser.city+" · "+currentUser.email;
  $("listHave").value=userListing.have;$("listNeed").value=userListing.need;
  $("listCity").value=userListing.city;$("listDate").value=userListing.date;
  $("dashCurrentListing").innerHTML="<b>Current listing (simulated):</b> HAVE <b>"+esc(userListing.have)+"</b> · NEED <b>"+esc(userListing.need)+"</b> · "+esc(userListing.city)+" · Available "+esc(fmtDate(userListing.date));
  $("dashNextFlow").innerHTML='<div><span>HAVE — YOU GIVE</span><b>'+esc(userListing.have)+'</b></div><div><span class="need">NEED — YOU GET</span><b>'+esc(userListing.need)+'</b></div><div><span style="color:#14277e">MONEY NEEDED</span><b>৳0</b></div>';
  renderRequests();updateDashStats();
}
fillResources($("listHave"),false);fillResources($("listNeed"),false);
$("listHave").value=userListing.have;$("listNeed").value=userListing.need;
function refreshBoardSummaries(){
  $("supplySummary").innerHTML=RESOURCES.map(function(r){
    var h=ORGS.filter(function(o){return o.have===r}).length;
    var n=ORGS.filter(function(o){return o.need===r}).length;
    return '<div class="s"><b>'+esc(r)+'</b><div class="nums"><span class="h">'+h+' HAVE</span><span class="n">'+n+' NEED</span></div></div>';
  }).join("");
  renderImpactBars();
}
$("listingForm").addEventListener("submit",function(e){
  e.preventDefault();
  var have=$("listHave").value,need=$("listNeed").value,city=$("listCity").value,date=$("listDate").value;
  var err=$("listingError"),ok=$("listingSuccess");
  err.classList.remove("show");ok.classList.remove("show");
  if(have===need){err.textContent="Your Have and Need are the same. Choose two different resources.";err.classList.add("show");return}
  if(!date){err.textContent="Please choose an available date.";err.classList.add("show");return}
  userListing={have:have,need:need,city:city,date:date};
  var existing=ORGS.filter(function(o){return o.name.toLowerCase()===currentUser.org.toLowerCase()})[0];
  if(existing){existing.have=have;existing.need=need;existing.loc=city;existing.date=date}
  else{
    var imgByType={"SME":"https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2400&q=90","University":"https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=2400&q=90","NGO":"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2400&q=90","Startup":"assets/images/img-03.jpg","Content Creator":"assets/images/img-01.png","Individual / User":"assets/images/img-18.jpg"};
    ORGS.push({id:"user-"+Date.now(),name:currentUser.org,type:currentUser.type,loc:city,have:have,need:need,verified:false,reliability:5.0,date:date,match:50,color:"#56009c",initials:initialsOf(currentUser.org),img:imgByType[currentUser.type]||"assets/images/img-03.jpg",alt:"Illustrative demo photo for a newly listed organisation"});
  }
  renderPartners();renderBoard();refreshBoardSummaries();renderDashboard();
  ok.innerHTML="<b>Listing saved to the exchange board (simulated).</b> Partners can now find your "+esc(have.toLowerCase())+" in this demo session.";
  ok.classList.add("show");
  toast("<b>Have / Need listing saved</b> to the board (simulated).");
});
$("dashFindBtn").addEventListener("click",function(){
  $("fName").value=currentUser.org;
  $("fType").value=["SME","University","NGO","Startup","Content Creator"].indexOf(currentUser.type)>-1?currentUser.type:"SME";
  $("fLocation").value=userListing.city;$("fHave").value=userListing.have;$("fNeed").value=userListing.need;$("fDate").value=userListing.date;
  goToPage("circle-finder");
  setTimeout(function(){runSearch(true)},90);
});
$("logoutBtn").addEventListener("click",function(){
  currentUser=null;pendingAfterLogin=null;updateAuthUI();
  goToPage("home");
  toast("<b>Logged out.</b> You can keep browsing freely — login again only to collaborate.");

});

function setAuthTab(tab){
  var login=tab!=="register";
  $("authLoginPanel").hidden=!login;$("authRegisterPanel").hidden=login;$("googleChooser").hidden=true;
  $("tabLogin").setAttribute("aria-selected",login?"true":"false");
  $("tabRegister").setAttribute("aria-selected",login?"false":"true");
}
document.querySelectorAll("[data-auth-tab]").forEach(function(b){
  b.addEventListener("click",function(){setAuthTab(b.getAttribute("data-auth-tab"))});
});
function validEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)}
$("loginForm").addEventListener("submit",function(e){
  e.preventDefault();
  var email=$("loginEmail").value.trim(),pass=$("loginPassword").value,err=$("loginError");
  err.classList.remove("show");
  if(!validEmail(email)){err.textContent="Please enter a valid email address.";err.classList.add("show");$("loginEmail").focus();return}
  if(pass.length<6){err.textContent="Password must be at least 6 characters for this demo.";err.classList.add("show");$("loginPassword").focus();return}
  if(email.toLowerCase()!=="demo@capacityorbit.example"){
    err.textContent="This demo has one login account: demo@capacityorbit.example (or create your own organisation with Register).";
    err.classList.add("show");$("loginEmail").focus();return;
  }
  completeLogin({name:"Demo User",org:"Demo Softworks",type:"SME",city:"Dhaka",email:email},"Logged in with the demo account");
});
$("registerForm").addEventListener("submit",function(e){
  e.preventDefault();
  var name=$("regName").value.trim(),org=$("regOrg").value.trim(),email=$("regEmail").value.trim(),pass=$("regPassword").value,err=$("registerError");
  err.classList.remove("show");
  if(name.length<2){err.textContent="Please enter your name.";err.classList.add("show");$("regName").focus();return}
  if(org.length<2){err.textContent="Please enter your organisation name.";err.classList.add("show");$("regOrg").focus();return}
  if(!validEmail(email)){err.textContent="Please enter a valid email address.";err.classList.add("show");$("regEmail").focus();return}
  if(pass.length<6){err.textContent="Create a password with at least 6 characters.";err.classList.add("show");$("regPassword").focus();return}
  completeLogin({name:name,org:org,type:$("regType").value,city:$("regCity").value,email:email},"Account created");
});
document.querySelectorAll("[data-show-pass]").forEach(function(b){

  b.addEventListener("click",function(){
    var input=$(b.getAttribute("data-show-pass"));
    var show=input.type==="password";
    input.type=show?"text":"password";b.textContent=show?"Hide":"Show";
    b.setAttribute("aria-label",show?"Hide password":"Show password");
  });
});
$("regPassword").addEventListener("input",function(){
  var v=this.value,score=Math.min(100,v.length*11+( /[A-Z]/.test(v)?15:0)+(/[0-9]/.test(v)?15:0)+(/[^A-Za-z0-9]/.test(v)?15:0));
  $("passMeterBar").style.width=score+"%";
  $("passHint").textContent=v.length<6?"Use 6+ characters for this demo.":(score<65?"Good — add a number or symbol to make it stronger.":"Strong demo password.");
});
$("fillDemoBtn").addEventListener("click",function(){
  setAuthTab("login");
  $("loginEmail").value="demo@capacityorbit.example";$("loginPassword").value="demo1234";
  toast("<b>Demo login filled.</b> Tap Login &amp; Open Dashboard.");
  $("loginEmail").focus();
});
$("forgotBtn").addEventListener("click",function(){
  toast("<b>Demo login:</b> use demo@capacityorbit.example / demo1234, or Continue with Google.");
});
function openGoogleChooser(){
  $("authLoginPanel").hidden=true;$("authRegisterPanel").hidden=true;$("googleChooser").hidden=false;

}
$("googleLoginBtn").addEventListener("click",openGoogleChooser);
$("googleRegisterBtn").addEventListener("click",openGoogleChooser);
$("googleChooserBack").addEventListener("click",function(){setAuthTab("login")});

document.querySelectorAll("[data-google-account]").forEach(function(b){

  b.addEventListener("click",function(){
    var parts=b.getAttribute("data-google-account").split("|");
    completeLogin({name:parts[0],org:parts[0],type:parts[1],city:"Dhaka",email:parts[2]},"Continued with Google");
  });
});


document.querySelectorAll("[data-auth-action]").forEach(function(b){
  b.addEventListener("click",function(){
    var action=b.getAttribute("data-auth-action");
    if(action==="list"){
      requireLogin("list your organisation’s Have / Need",function(){
        goToPage("dashboard");
        setTimeout(function(){var el=$("listHave");if(el)el.focus()},120);
      });
    }else if(action==="book"){
      requireLogin("book a partnership service",function(){
        goToPage("partners");
        toast("<b>Choose a partner</b> to request &amp; book an exchange (simulated).");
      });
    }
  });
});

document.querySelectorAll("[data-org-card]").forEach(function(card){
  card.addEventListener("click",function(){
    var type=card.getAttribute("data-org-card");
    $("pSearch").value="";$("pResource").value="";$("pLocation").value="";$("pType").value=type;
    syncChips();renderPartners();goToPage("partners");
    toast("Showing <b>"+esc(type)+"</b> partners — browsing needs no login.");
  });
});

function renderImpactBars(){
  var box=$("impactBars");if(!box)return;
  box.innerHTML=RESOURCES.map(function(r){
    var h=ORGS.filter(function(o){return o.have===r}).length;
    var n=ORGS.filter(function(o){return o.need===r}).length;
    var pct=Math.round(((h+n)/Math.max(1,ORGS.length))*100);
    return '<div class="impact-bar"><div><span>'+esc(r)+'</span><span>'+h+' HAVE · '+n+' NEED</span></div><div class="bar"><i style="width:'+Math.min(100,pct)+'%"></i></div></div>';
  }).join("");
}
renderImpactBars();


(function(){

  var slides=document.querySelectorAll(".hero-slide"),bgs=document.querySelectorAll(".hero-bg-slide"),dots=document.querySelectorAll("[data-hero-slide]");
  if(!slides.length)return;
  var idx=0,timer=null,paused=false;
  function show(n){
    idx=(n+slides.length)%slides.length;
    slides.forEach(function(sl,i){sl.classList.toggle("active",i===idx)});
    bgs.forEach(function(bg,i){bg.classList.toggle("active",i===idx)});
    dots.forEach(function(d,i){d.classList.toggle("active",i===idx)});
  }
  function play(){
    if(RM||paused||document.hidden)return;
    clearTimeout(timer);
    timer=setTimeout(function(){show(idx+1);play()},4200);
  }
  dots.forEach(function(d){d.addEventListener("click",function(){show(+d.getAttribute("data-hero-slide"));play()})});
  var hero=$("heroSection");
  if(hero){
    hero.addEventListener("mouseenter",function(){paused=true;clearTimeout(timer)});
    hero.addEventListener("mouseleave",function(){paused=false;play()});
    hero.addEventListener("focusin",function(){paused=true;clearTimeout(timer)});
    hero.addEventListener("focusout",function(){paused=false;play()});
  }
  document.addEventListener("visibilitychange",function(){if(document.hidden)clearTimeout(timer);else play()});
  show(0);play();
})();
updateAuthUI();


route();
runSearch(false);
})();
