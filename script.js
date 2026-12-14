/* Briauna Renee · UGC portfolio · v4 (Dec 2026) */
(()=>{
const wash=(c,d)=>`<path class="wash" fill="${c}" d="${d}"/>`;
const steps=[["Brief & moodboard","Day 1","We agree on the goal, the audience, what I can and can't say, and the feeling.","who's it for? what's the one feeling?",wash('#ffc2dc','M30 60C20 130 80 200 160 195C250 190 290 120 260 60C230 10 50 0 30 60Z')+`<rect class="ln" x="30" y="34" width="240" height="160" rx="10"/><rect class="ln" x="52" y="58" width="64" height="56" transform="rotate(-6 84 86)"/><rect class="ln" x="134" y="50" width="64" height="56" transform="rotate(5 166 78)"/><rect class="ln" x="214" y="70" width="40" height="40"/><path class="ln" d="M64 80h38M66 94h30M146 74h40M146 88h28M80 180v-34h18v34M120 176q50-40 104-10M216 158l10 10-14 6"/>`],
["Hook ideas","0–2s","Three different openings for every video, so your team can test what stops the scroll.","“wait, why is no one talking about this?”",wash('#c9b3ff','M80 30C30 90 60 200 160 200C250 200 270 100 230 45C200 0 110 0 80 30Z')+`<rect class="ln" x="118" y="22" width="84" height="170" rx="14"/><circle class="ln" cx="160" cy="86" r="20"/><path class="ln" d="M140 180q4-44 20-52q16 8 20 52M24 40h80q6 0 6 6v28q0 6-6 6H58l-12 12v-12H24q-6 0-6-6V46q0-6 6-6zM34 58h50M230 60h44M230 76h34M230 92h46"/>`],
["Shot list","Prep","Every angle planned: texture, hands-on demo, lifestyle moments, b-roll and the closing frame.","texture · hands · lifestyle wide",wash('#b8f5dd','M60 40C20 120 80 210 160 200C250 190 280 110 240 50C200 -5 90 0 60 40Z')+`<rect class="ln" x="90" y="26" width="124" height="170" rx="10"/><rect class="ln" x="130" y="16" width="44" height="20" rx="6"/><path class="ln" d="M106 62l6 6 10-12M134 64h60M106 96l6 6 10-12M134 98h52M106 130l6 6 10-12M134 132h62M110 158h12v12h-12zM134 166h46M236 160h12l6-10h14l6 10h12v32h-50z"/><circle class="ln" cx="261" cy="176" r="8"/>`],
["Film","Shoot day","Real product, real hands, real rooms. I try it first, then film in natural window light so colors stay true.","window light, early morning",wash('#fff0a8','M40 50C10 140 90 220 180 210C270 200 290 110 240 50C190 -10 70 -10 40 50Z')+`<rect class="ln" x="40" y="30" width="110" height="130" rx="8"/><path class="ln" d="M95 30v130M40 95h110"/><rect class="ln" x="196" y="64" width="40" height="76" rx="8"/><path class="ln" d="M216 140v50M216 190l-22 14M216 190l22 14M60 190h70M70 54l10-10M112 60l14-14"/>`],
["Edit","Post","Clean cuts, captions where they help, licensed music and your three hook versions, sized for every platform.","captions · music · 3 hook cuts",wash('#a8dcff','M40 60C20 150 90 220 180 210C270 200 290 120 250 50C210 -10 70 -10 40 60Z')+`<rect class="ln" x="30" y="28" width="250" height="150" rx="12"/><path class="ln" d="M48 100h66M122 100h90M70 126h110M48 152h190M150 40v130"/><rect class="ln" x="206" y="44" width="58" height="38" rx="6"/><path class="ln" d="M218 72l8-18 8 18M221 66h10"/>`],
["Deliver & learn","5–7 days","Files arrive organized and ready to run. Then we look at what worked, and the next video gets smarter.","read the comments, write the next hooks",wash('#ffd9b8','M40 60C20 150 90 220 180 210C270 200 290 120 250 50C210 -10 70 -10 40 60Z')+`<rect class="ln" x="44" y="28" width="86" height="168" rx="14"/><path class="ln" d="M87 122c-18-12-24-22-18-30c6-8 16-6 18 2c2-8 12-10 18-2c6 8 0 18-18 30zM166 196h110M178 196v-34h18v34M208 196v-62h18v62M238 196v-100h18v100M176 120l34-24l22 8l42-46M260 58h15v15"/>`]];

document.getElementById('sb').innerHTML=steps.map((s,i)=>`<div class="panel reveal" style="--d:${(i%3)*.1}s"><div class="frame"><span class="num">${i+1}</span><span class="when">${s[1]}</span><svg viewBox="0 0 300 220" aria-hidden="true">${s[4]}</svg></div><h3>${s[0]}</h3><p>${s[2]}</p><span class="hand">${s[3]}</span></div>`).join('');
})();
(()=>{
const $=id=>document.getElementById(id);
const tk=["hair & easy beauty","skincare routines","body care","hands-on demos","voiceover stories","product stills","planning & apps","3 hooks every time"].map(x=>`<span>${x}</span><i>♡</i>`).join('');$('tk').innerHTML=tk+tk;
const jobs=[
 {k:"pin",v:"hair-pin-curls",len:"35s",name:"The takedown.",cat:"Hair · pin curls",proves:"I can carry a hair tutorial on camera, start to finish.",for:"TikTok · Reels · Shorts",fmt:"On camera, talk-through · 9:16",d:"Taking down my pin curls on camera, from the first pin to the finished style."},
 {k:"moist",v:"skincare-moisture-routine",len:"27s",name:"The routine.",cat:"Skincare · moisture",proves:"I can walk through a routine with my face front and center.",for:"Reels · Spark Ads",fmt:"On camera + voiceover · 9:16",d:"My routine for keeping my skin moisturized, step by step."},
 {k:"wash",v:"skincare-face-wash",len:"20s",name:"The face-wash test.",cat:"Skincare · cleanser",proves:"an affordable product can look worth stopping for.",for:"TikTok · Reels ads",fmt:"Demo + voiceover + honest verdict · 9:16",d:"Face-wash routine with texture close-ups, the real wash and an honest verdict.",q:["the texture is smooth and light","my skin felt clean and refreshed","I had no weird reactions"]},
 {k:"gel",v:"skincare-water-gel",len:"11s",name:"The texture shot.",cat:"Skincare · water gel",proves:"texture alone can sell. No words needed.",for:"Product pages · paid social",fmt:"Hands-only close-up · 9:16",d:"Open, dip, swipe: a quick close-up that shows exactly how the gel looks and feels."},
 {k:"butter",v:"body-butter-ritual",len:"53s",name:"The ritual.",cat:"Body care",proves:"a calm, sensory routine makes people want to reach through the screen.",for:"Paid social · product pages",fmt:"Hands-only sensory · 9:16",d:"A slow after-shower routine built around how the product looks and feels.",q:["the texture is so creamy and smooth","it leaves my skin soft and moisturized for hours","a staple in my after-shower routine"]},
 {k:"plan",v:"midday-planning",len:"11s",name:"The reset.",cat:"Lifestyle · planning",proves:"I can fit a product into a real day.",for:"Organic social · email",fmt:"Lifestyle voiceover · 9:16",d:"A calm weekly planning routine turned into three simple tips.",q:["start with planning once a week","keep your list small: 3–5 main goals","write it down first, keep it visible"]}];
$('workGrid').innerHTML=jobs.map((j,i)=>`<button class="job reveal" style="--d:${(i%3)*.08}s" data-i="${i}" type="button" aria-label="Play ${j.name.replace('.','')}"><div class="f" style="background-image:url(assets/images/${j.v}.jpg)"><span class="pill">${j.cat}</span><span class="len">${j.len}</span><span class="play">▶</span></div><h3>${j.name}</h3><p class="proves"><b>Proves:</b> ${j.proves}</p><span class="for">For: ${j.for}</span></button>`).join('');
const lb=$('lb');
document.addEventListener('click',e=>{const b=e.target.closest('button.job');if(!b)return;const j=jobs[+b.dataset.i];
 const v=$('lbV');v.poster=`assets/images/${j.v}.jpg`;v.src=`assets/videos/${j.v}.mp4`;v.muted=false;$('lbE').textContent=j.cat;$('lbT').textContent=j.name;$('lbD').textContent=j.d;
 $('lbDl').innerHTML=`<dt>proves</dt><dd>${j.proves}</dd><dt>format</dt><dd>${j.fmt}</dd><dt>length</dt><dd>${j.len}</dd><dt>made for</dt><dd>${j.for}</dd>`;
 $('lbQw').style.display=j.q?'':'none';$('lbQ').innerHTML=(j.q||[]).map(q=>`<li>“${q}”</li>`).join('');lb.classList.add('open');$('lbC').focus();const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})});
const close=()=>{lb.classList.remove('open');const v=$('lbV');v.pause();v.removeAttribute('src');v.load()};$('lbC').onclick=close;lb.addEventListener('click',e=>{if(e.target===lb)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* chips */
const groups={pkChips:["The Single · $150","The Long One · $250","The Trio · $400","The Five · $650","Not sure yet"],useChips:["Organic posts","Paid ads","Both","Not sure yet"],shipChips:["Yes","No","Not sure yet"]};
const sel={pkChips:-1,useChips:-1,shipChips:-1};
function draw(id){$(id).innerHTML=groups[id].map((g,i)=>`<button type="button" class="chip" aria-pressed="${sel[id]===i}" data-i="${i}">${g}</button>`).join('')}
Object.keys(groups).forEach(id=>{draw(id);$(id).addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){const i=+b.dataset.i;sel[id]=sel[id]===i?-1:i;draw(id)}})});
document.querySelectorAll('[data-pk]').forEach(a=>a.addEventListener('click',()=>{sel.pkChips=+a.dataset.pk;draw('pkChips')}));
$('form').addEventListener('submit',e=>{e.preventDefault();const v=id=>$(id).value.trim();
 if(!v('nm')||!v('br')||!v('em')){$('err').style.display='block';return}$('err').style.display='none';
 const g=id=>sel[id]<0?'—':groups[id][sel[id]];
 const body=`Name: ${v('nm')}\nBrand: ${v('br')}\nEmail: ${v('em')}\nWebsite/socials: ${v('ws')||'—'}\nPackage: ${g('pkChips')}\nUsage: ${g('useChips')}\nShipping product: ${g('shipChips')}\nNeed it by: ${v('dt')||'flexible'}\n\nThe product and what it should do:\n${v('pr')||'—'}`;
 location.href=`mailto:briaunarenee@outlook.com?subject=${encodeURIComponent('Brief – '+v('br'))}&body=${encodeURIComponent(body)}`});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('briaunarenee@outlook.com');$('copy').textContent='copied ♡'}catch(err){$('copy').textContent='select it'}setTimeout(()=>$('copy').textContent='copy email',2200)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
/* hero phones: play muted loops only while on screen */
const hv=[...document.querySelectorAll('.phone video')];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce&&'IntersectionObserver' in window){const vio=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target;if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;const p=v.play();if(p&&p.catch)p.catch(()=>{})}else v.pause()}),{threshold:.25});hv.forEach(v=>vio.observe(v))}

/* mobile "Send a brief" button: show after the hero, hide at the brief form */
const st=document.querySelector('.sticky'),heroEl=document.querySelector('.hero'),briefEl=document.getElementById('brief');
if(st&&'IntersectionObserver' in window){let pastHero=false,atBrief=false;const upd=()=>st.classList.toggle('show',pastHero&&!atBrief);
new IntersectionObserver(([e])=>{pastHero=!e.isIntersecting;upd()}).observe(heroEl);
new IntersectionObserver(([e])=>{atBrief=e.isIntersecting;upd()},{threshold:.15}).observe(briefEl)}
})();
