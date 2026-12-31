// Built by @frenkiofficial — https://github.com/frenkiofficial
const T_trips=JSON.parse(JSON.stringify(TAXI_DATA.trips));
let T_filter="All",T_selected=T_trips[0].id,T_seq=511;
const T_$=id=>document.getElementById(id);
const T_money=n=>"$"+n.toFixed(2);
const T_fare=t=>TAXI_DATA.baseFare+TAXI_DATA.perKm*t.km;
const T_next={Waiting:"Assigned",Assigned:"En route","En route":"Completed"};
function T_render(){
 T_$("statTrips").textContent=T_trips.length;
 T_$("statWaiting").textContent=T_trips.filter(t=>t.status==="Waiting").length;
 T_$("statActive").textContent=T_trips.filter(t=>t.status==="Assigned"||t.status==="En route").length;
 T_$("statDone").textContent=T_trips.filter(t=>t.status==="Completed").length+" of "+T_trips.length;
 T_$("statRevenue").textContent=T_money(T_trips.reduce((s,t)=>s+T_fare(t),0));
 const q=T_$("search").value.toLowerCase();
 const rows=T_trips.filter(t=>(T_filter==="All"||t.status===T_filter)&&JSON.stringify(t).toLowerCase().includes(q));
 T_$("listMeta").textContent=rows.length+" of "+T_trips.length+" trips shown, sorted by pickup time.";
 T_$("list").innerHTML=rows.slice().sort((a,b)=>a.time.localeCompare(b.time)).map(t=>
  `<div class="row ${t.id===T_selected?"sel":""}" data-id="${t.id}"><div><strong>${t.id} · ${t.passenger}</strong><div class="meta">${t.from} → ${t.to} · pickup ${t.time} · ${t.km} km</div></div><div style="text-align:right"><span class="badge">${t.status}</span><div class="meta">${t.driver==="Unassigned"?"No driver yet":t.driver+" · "+t.vehicle} · ${T_money(T_fare(t))}</div></div></div>`).join("")||'<p class="meta">No trips match.</p>';
 document.querySelectorAll(".row").forEach(r=>r.onclick=()=>{T_selected=r.dataset.id;T_render();});
 const t=T_trips.find(x=>x.id===T_selected)||T_trips[0];
 T_$("detailTitle").textContent=t.id+" — "+t.passenger;
 T_$("detail").innerHTML=`
  <div class="kv"><span>Route</span><strong>${t.from} → ${t.to}</strong></div>
  <div class="kv"><span>Pickup</span><strong>${t.time}</strong></div>
  <div class="kv"><span>Driver / vehicle</span><strong>${t.driver==="Unassigned"?"Unassigned":t.driver+" · "+t.vehicle}</strong></div>
  <div class="kv"><span>Distance</span><strong>${t.km} km</strong></div>
  <div class="kv"><span>Fare</span><strong>${T_money(T_fare(t))} ($4.00 + ${t.km} × $1.60)</strong></div>
  <div class="kv"><span>Status</span><strong>${t.status}</strong></div>
  <div class="detail-actions">${T_next[t.status]?`<button class="primary" id="advanceBtn">${t.status==="Waiting"?"Assign a driver":"Move to "+T_next[t.status]}</button>`:""}</div>`;
 const adv=T_$("advanceBtn");
 if(adv) adv.onclick=()=>{
   if(t.status==="Waiting"){t.driver="Ana Ruiz";t.vehicle="Sedan 12";}
   t.status=T_next[t.status];
   T_$("note").textContent=t.id+" is now "+t.status+(t.status==="Assigned"?" — "+t.driver+" ("+t.vehicle+") is on it.":".");
   T_render();
 };
}
["All","Waiting","Assigned","En route","Completed"].forEach(f=>{
 const b=document.createElement("button");b.textContent=f;if(f==="All")b.className="active";
 b.onclick=()=>{T_filter=f;document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("active",x===b));T_render();};
 T_$("filters").appendChild(b);
});
T_$("search").oninput=T_render;
T_$("addBtn").onclick=()=>{
 const s=TAXI_DATA.sample;
 const t={id:"T-"+(T_seq++),passenger:s.passenger,driver:"Unassigned",vehicle:"—",from:s.from,to:s.to,time:s.time,km:s.km,status:"Waiting"};
 T_trips.push(t);T_selected=t.id;
 T_$("note").textContent="Booked trip "+t.id+" for "+s.passenger+" ("+T_money(T_fare(t))+") — waiting for a car.";T_render();
};
T_$("resetBtn").onclick=()=>location.reload();
T_render();
