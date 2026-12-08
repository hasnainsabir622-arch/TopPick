const picks = [
 {id:"chatgpt",name:"ChatGPT",category:"Technology",type:"AI assistant",desc:"An all-round AI assistant for writing, learning, ideas and more.",emoji:"✳",bg:"linear-gradient(135deg,#143b36,#101b22)",votes:1284,rank:1},
 {id:"minecraft",name:"Minecraft",category:"Gaming",type:"Sandbox game",desc:"A limitless world built around creativity, exploration and play.",emoji:"▦",bg:"linear-gradient(135deg,#395b36,#182b25)",votes:967,rank:2},
 {id:"nike",name:"Nike",category:"Fashion",type:"Sportswear brand",desc:"A globally recognised sportswear and sneaker brand.",emoji:"✓",bg:"linear-gradient(135deg,#4b3022,#171313)",votes:843,rank:3},
 {id:"nvidia",name:"NVIDIA",category:"Business",type:"Technology company",desc:"A major force in accelerated computing and graphics technology.",emoji:"◉",bg:"linear-gradient(135deg,#31552b,#152019)",votes:791,rank:4},
 {id:"claude",name:"Claude",category:"Technology",type:"AI assistant",desc:"An AI assistant designed for thoughtful writing and problem-solving.",emoji:"✺",bg:"linear-gradient(135deg,#5b4433,#211a17)",votes:732,rank:5},
 {id:"elden-ring",name:"Elden Ring",category:"Gaming",type:"Action RPG",desc:"A vast fantasy adventure with challenging combat and exploration.",emoji:"☼",bg:"linear-gradient(135deg,#51472b,#1d1a16)",votes:689,rank:6},
 {id:"uniqlo",name:"Uniqlo",category:"Fashion",type:"Clothing brand",desc:"Everyday clothing focused on simple design and functionality.",emoji:"U",bg:"linear-gradient(135deg,#563035,#24171b)",votes:542,rank:7},
 {id:"apple",name:"Apple",category:"Business",type:"Technology company",desc:"A leading consumer technology company known for its devices and ecosystem.",emoji:"●",bg:"linear-gradient(135deg,#424955,#171a21)",votes:516,rank:8}
];
const grid=document.getElementById("picksGrid"), searchInput=document.getElementById("searchInput"), empty=document.getElementById("emptyState"), resultsLabel=document.getElementById("resultsLabel");
let activeCategory="All", query="", showAll=false;
const voted=()=>{try{return JSON.parse(localStorage.getItem("toppick-votes")||"[]")}catch{return[]}};
function saveVotes(v){localStorage.setItem("toppick-votes",JSON.stringify(v))}
function render(){
 const votes=voted();
 const filtered=picks.filter(p=>(activeCategory==="All"||p.category===activeCategory)&&[p.name,p.category,p.type,p.desc].join(" ").toLowerCase().includes(query.toLowerCase()));
 const shown=showAll?filtered:filtered.slice(0,8);
 grid.innerHTML=shown.map(p=>{const hasVoted=votes.includes(p.id);return `<article class="pick-card"><div class="pick-art" style="--artbg:${p.bg}"><span class="rank-badge">#${p.rank} TOP PICK</span><span class="pick-category">${p.category}</span><span class="pick-emoji">${p.emoji}</span></div><div class="pick-info"><div class="pick-title-row"><h3 class="pick-title">${p.name}</h3><span class="pick-rating">★ COMMUNITY</span></div><p class="pick-desc">${p.desc}</p><div class="pick-footer"><span class="vote-count">${(p.votes+(hasVoted?1:0)).toLocaleString()} votes</span><button class="vote-button ${hasVoted?"voted":""}" data-vote="${p.id}" ${hasVoted?"disabled":""}>${hasVoted?"✓ Voted":"+ Vote"}</button></div></div></article>`}).join("");
 empty.hidden=filtered.length!==0;grid.hidden=filtered.length===0;
 resultsLabel.textContent=`SHOWING ${filtered.length} ${filtered.length===1?"PICK":"PICKS"}`;
 document.getElementById("showMore").style.display=filtered.length>8?"inline-block":"none";
 document.getElementById("showMore").textContent=showAll?"Show fewer ↑":"Explore all picks ↗";
}
function setCategory(cat){activeCategory=cat;showAll=false;document.querySelectorAll(".filter-tab").forEach(b=>b.classList.toggle("active",b.dataset.filter===cat));document.querySelectorAll(".category-card").forEach(b=>b.classList.toggle("selected",b.dataset.category===cat));render();document.getElementById("trending").scrollIntoView({behavior:"smooth",block:"start"})}
document.getElementById("categoryGrid").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(b)setCategory(b.dataset.category)});
document.getElementById("filterTabs").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setCategory(b.dataset.filter)});
document.getElementById("searchForm").addEventListener("submit",e=>{e.preventDefault();query=searchInput.value.trim();showAll=true;render();document.getElementById("trending").scrollIntoView({behavior:"smooth"})});
searchInput.addEventListener("input",()=>{query=searchInput.value.trim();showAll=true;render()});
document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>{searchInput.value=b.dataset.search;query=b.dataset.search;showAll=true;render();document.getElementById("trending").scrollIntoView({behavior:"smooth"})}));
grid.addEventListener("click",e=>{const b=e.target.closest("[data-vote]");if(!b)return;const current=voted();if(current.includes(b.dataset.vote))return;current.push(b.dataset.vote);saveVotes(current);render();toast("Your vote has been counted on this device!")});
document.getElementById("showMore").addEventListener("click",()=>{showAll=!showAll;render()});
document.getElementById("clearSearch").addEventListener("click",()=>{searchInput.value="";query="";activeCategory="All";setCategory("All")});
document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");localStorage.setItem("toppick-theme",document.body.classList.contains("light")?"light":"dark")});
if(localStorage.getItem("toppick-theme")==="light")document.body.classList.add("light");
let toastTimer;function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2600)}
render();