const picks = [
 {id:"chatgpt",name:"ChatGPT",category:"Technology",type:"AI assistant",desc:"An all-round AI assistant for writing, learning, ideas and more.",emoji:"✳",bg:"linear-gradient(135deg,#143b36,#101b22)",votes:1284,rank:1},
 {id:"minecraft",name:"Minecraft",category:"Gaming",type:"Sandbox game",desc:"A limitless world built around creativity, exploration and play.",emoji:"▦",bg:"linear-gradient(135deg,#395b36,#182b25)",votes:967,rank:2},
 {id:"nike",name:"Nike",category:"Fashion",type:"Sportswear brand",desc:"A globally recognised sportswear and sneaker brand.",emoji:"✓",bg:"linear-gradient(135deg,#4b3022,#171313)",votes:843,rank:3},
 {id:"nvidia",name:"NVIDIA",category:"Business",type:"Technology company",desc:"A major force in accelerated computing and graphics technology.",emoji:"◉",bg:"linear-gradient(135deg,#31552b,#152019)",votes:791,rank:4},
 {id:"claude",name:"Claude",category:"Technology",type:"AI assistant",desc:"An AI assistant designed for thoughtful writing and problem-solving.",emoji:"✺",bg:"linear-gradient(135deg,#5b4433,#211a17)",votes:732,rank:5},
 {id:"elden-ring",name:"Elden Ring",category:"Gaming",type:"Action RPG",desc:"A vast fantasy adventure with challenging combat and exploration.",emoji:"☼",bg:"linear-gradient(135deg,#51472b,#1d1a16)",votes:689,rank:6},
 {id:"uniqlo",name:"Uniqlo",category:"Fashion",type:"Clothing brand",desc:"Everyday clothing focused on simple design and functionality.",emoji:"U",bg:"linear-gradient(135deg,#563035,#24171b)",votes:542,rank:7},
 {id:"apple",name:"Apple",category:"Business",type:"Technology company",desc:"A leading consumer technology company known for its devices and ecosystem.",emoji:"●",bg:"linear-gradient(135deg,#424955,#171a21)",votes:516,rank:8}
 ,{id:"microsoft",name:"Microsoft",category:"Business",type:"Technology company",desc:"A global software, cloud and computing company.",emoji:"▦",bg:"linear-gradient(135deg,#31506b,#151b25)",votes:0,rank:9}
 ,{id:"google",name:"Google",category:"Business",type:"Technology company",desc:"A global technology company known for search, Android and cloud services.",emoji:"G",bg:"linear-gradient(135deg,#344a67,#171b25)",votes:0,rank:10}
 ,{id:"amazon",name:"Amazon",category:"Business",type:"Technology and retail company",desc:"A global company spanning e-commerce, cloud computing and logistics.",emoji:"a",bg:"linear-gradient(135deg,#59452d,#211a16)",votes:0,rank:11}
 ,{id:"meta",name:"Meta",category:"Business",type:"Technology company",desc:"A technology company building social platforms and virtual-reality products.",emoji:"∞",bg:"linear-gradient(135deg,#244d69,#151b25)",votes:0,rank:12}
 ,{id:"tesla",name:"Tesla",category:"Business",type:"Electric vehicle company",desc:"An electric vehicle and energy company.",emoji:"T",bg:"linear-gradient(135deg,#5b292e,#211719)",votes:0,rank:13}
 ,{id:"openai",name:"OpenAI",category:"Business",type:"AI research and technology company",desc:"An AI research and deployment company.",emoji:"✳",bg:"linear-gradient(135deg,#31554c,#14201e)",votes:0,rank:14}
 ,{id:"tsmc",name:"TSMC",category:"Business",type:"Semiconductor foundry",desc:"A leading semiconductor manufacturer serving chip designers worldwide.",emoji:"◉",bg:"linear-gradient(135deg,#354d72,#171c2a)",votes:0,rank:15}
 ,{id:"samsung",name:"Samsung",category:"Business",type:"Electronics and semiconductor company",desc:"A global electronics and semiconductor company.",emoji:"S",bg:"linear-gradient(135deg,#2c4a75,#151c2b)",votes:0,rank:16}
 ,{id:"asml",name:"ASML",category:"Business",type:"Semiconductor equipment company",desc:"A key supplier of advanced lithography systems for chipmaking.",emoji:"A",bg:"linear-gradient(135deg,#354c66,#171d25)",votes:0,rank:17}
 ,{id:"spacex",name:"SpaceX",category:"Business",type:"Aerospace company",desc:"An aerospace company developing launch vehicles and spacecraft.",emoji:"✦",bg:"linear-gradient(135deg,#39414f,#151820)",votes:0,rank:18}
 ,{id:"berkshire",name:"Berkshire Hathaway",category:"Business",type:"Conglomerate",desc:"A multinational holding company with businesses and investments across sectors.",emoji:"B",bg:"linear-gradient(135deg,#5b4534,#211b17)",votes:0,rank:19}
 ,{id:"jpmorgan",name:"JPMorgan Chase",category:"Business",type:"Financial services company",desc:"A global financial services firm.",emoji:"◆",bg:"linear-gradient(135deg,#344c69,#171d28)",votes:0,rank:20}
 ,{id:"roblox",name:"Roblox",category:"Gaming",type:"Online game platform",desc:"A platform for user-created games and interactive experiences.",emoji:"◇",bg:"linear-gradient(135deg,#444b55,#171a20)",votes:0,rank:21}
 ,{id:"gta-v",name:"Grand Theft Auto V",category:"Gaming",type:"Open-world action game",desc:"An open-world action game set in the fictional state of San Andreas.",emoji:"V",bg:"linear-gradient(135deg,#4c6543,#1a241a)",votes:0,rank:22}
 ,{id:"rdr2",name:"Red Dead Redemption 2",category:"Gaming",type:"Action-adventure game",desc:"An expansive western adventure focused on story and exploration.",emoji:"R",bg:"linear-gradient(135deg,#694331,#241812)",votes:0,rank:23}
 ,{id:"fortnite",name:"Fortnite",category:"Gaming",type:"Battle royale game",desc:"A multiplayer game featuring battle royale and creative modes.",emoji:"✦",bg:"linear-gradient(135deg,#51417b,#1c1830)",votes:0,rank:24}
 ,{id:"valorant",name:"Valorant",category:"Gaming",type:"Tactical shooter",desc:"A competitive tactical shooter built around agents and team strategy.",emoji:"V",bg:"linear-gradient(135deg,#71313a,#28171c)",votes:0,rank:25}
 ,{id:"cyberpunk",name:"Cyberpunk 2077",category:"Gaming",type:"Role-playing game",desc:"An open-world role-playing game set in Night City.",emoji:"2077",bg:"linear-gradient(135deg,#76612d,#282013)",votes:0,rank:26}
 ,{id:"witcher-3",name:"The Witcher 3",category:"Gaming",type:"Role-playing game",desc:"A fantasy role-playing adventure with a large world and story-driven quests.",emoji:"⚔",bg:"linear-gradient(135deg,#455044,#1b211b)",votes:0,rank:27}
 ,{id:"baldurs-gate-3",name:"Baldur's Gate 3",category:"Gaming",type:"Role-playing game",desc:"A choice-driven fantasy role-playing game.",emoji:"✧",bg:"linear-gradient(135deg,#57456e,#211a2b)",votes:0,rank:28}
 ,{id:"zelda-botw",name:"The Legend of Zelda: Breath of the Wild",category:"Gaming",type:"Action-adventure game",desc:"An open-world adventure built around exploration and discovery.",emoji:"△",bg:"linear-gradient(135deg,#58704a,#20291c)",votes:0,rank:29}
 ,{id:"god-of-war",name:"God of War",category:"Gaming",type:"Action-adventure game",desc:"An action-adventure series inspired by mythology.",emoji:"Ω",bg:"linear-gradient(135deg,#40546b,#19212a)",votes:0,rank:30}
 ,{id:"counter-strike-2",name:"Counter-Strike 2",category:"Gaming",type:"Tactical shooter",desc:"A competitive team-based tactical first-person shooter.",emoji:"⌖",bg:"linear-gradient(135deg,#66563b,#252016)",votes:0,rank:31}
 ,{id:"mit",name:"MIT",category:"Education",type:"University · United States",desc:"Massachusetts Institute of Technology, known for science, engineering and research.",emoji:"M",bg:"linear-gradient(135deg,#713a42,#28171d)",votes:0,rank:32}
 ,{id:"stanford",name:"Stanford University",category:"Education",type:"University · United States",desc:"A research university in California's Silicon Valley region.",emoji:"S",bg:"linear-gradient(135deg,#713a42,#28171d)",votes:0,rank:33}
 ,{id:"harvard",name:"Harvard University",category:"Education",type:"University · United States",desc:"A research university based in Cambridge, Massachusetts.",emoji:"H",bg:"linear-gradient(135deg,#6b3038,#26151b)",votes:0,rank:34}
 ,{id:"wharton",name:"Wharton School",category:"Education",type:"Business school · University of Pennsylvania",desc:"The business school of the University of Pennsylvania.",emoji:"W",bg:"linear-gradient(135deg,#344c70,#171d2a)",votes:0,rank:35}
 ,{id:"oxford",name:"University of Oxford",category:"Education",type:"University · United Kingdom",desc:"A historic research university in Oxford, England.",emoji:"O",bg:"linear-gradient(135deg,#344c70,#171d2a)",votes:0,rank:36}
 ,{id:"cambridge",name:"University of Cambridge",category:"Education",type:"University · United Kingdom",desc:"A research university in Cambridge, England.",emoji:"C",bg:"linear-gradient(135deg,#3b604b,#18251e)",votes:0,rank:37}
 ,{id:"princeton",name:"Princeton University",category:"Education",type:"University · United States",desc:"A research university in Princeton, New Jersey.",emoji:"P",bg:"linear-gradient(135deg,#70452e,#281b15)",votes:0,rank:38}
 ,{id:"caltech",name:"Caltech",category:"Education",type:"University · United States",desc:"California Institute of Technology, focused on science and engineering.",emoji:"C",bg:"linear-gradient(135deg,#4d5262,#1c1f29)",votes:0,rank:39}
 ,{id:"berkeley",name:"UC Berkeley",category:"Education",type:"University · United States",desc:"A public research university in the San Francisco Bay Area.",emoji:"B",bg:"linear-gradient(135deg,#344c70,#171d2a)",votes:0,rank:40}
 ,{id:"imperial",name:"Imperial College London",category:"Education",type:"University · United Kingdom",desc:"A London university focused on science, engineering, medicine and business.",emoji:"I",bg:"linear-gradient(135deg,#4a536b,#1a1e29)",votes:0,rank:41}
 ,{id:"eth-zurich",name:"ETH Zurich",category:"Education",type:"University · Switzerland",desc:"A science and technology university based in Zurich.",emoji:"E",bg:"linear-gradient(135deg,#4b5d54,#1a241f)",votes:0,rank:42}
 ,{id:"yale",name:"Yale University",category:"Education",type:"University · United States",desc:"A research university in New Haven, Connecticut.",emoji:"Y",bg:"linear-gradient(135deg,#344c70,#171d2a)",votes:0,rank:43}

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