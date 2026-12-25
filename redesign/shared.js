// THROWAWAY MOCKUP — not the real site
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EVENTS = [
  ['Nov 22, 1963','The assassination','President John F. Kennedy is shot in Dealey Plaza. Oswald is arrested hours later at the Texas Theatre.',false],
  ['Nov 24, 1963','Oswald is shot','Jack Ruby shoots Oswald on live television during a jail transfer.',false],
  ['Nov 24, 1963','He survives','After ten hours of surgery at Parkland Hospital, Oswald lives.',true],
  ['Sep 24, 1964','The Warren Report','The Commission concludes Oswald acted alone. With the defendant alive, it reads like a prosecution roadmap.',false],
  ['Jan 12, 1965','Indicted','A Dallas County grand jury returns a true bill for the murder of the President.',true],
  ['May 17, 1965','Jury selection','Over 400 citizens are summoned to Courtroom 102. Twelve are chosen.',true],
  ['Jun 1, 1965','Opening statements','The trial begins.',true]
];
const kind = f => f ? 'Our story' : 'Historical record';

/* countdown: each digit flips when it changes */
function clock(el){
  const units=['Days','Hours','Minutes','Seconds'];
  el.innerHTML=units.map(u=>`<div class="unit"><div class="digits"></div><small>${u}</small></div>`).join('');
  const boxes=[...el.querySelectorAll('.digits')];
  const tick=()=>{
    let s=Math.max(0,Math.floor((new Date('2027-06-01T00:00:00-05:00')-Date.now())/1000));
    const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
    v.forEach((n,i)=>{const str=String(n).padStart(2,'0');
      while(boxes[i].children.length<str.length) boxes[i].appendChild(document.createElement('b'));
      [...str].forEach((c,j)=>{const b=boxes[i].children[j];
        if(b.textContent!==c){b.textContent=c;if(!REDUCED&&b.animate)b.animate([{transform:'rotateX(-90deg)'},{transform:'rotateX(0)'}],{duration:280,easing:'ease-out'});}});});
  };
  tick();setInterval(tick,1000);
}
/* split-flap station board */
function board(el){
  const rows=['DEFENDANT  OSWALD L H','DEPARTS    JUN 01 1965','COURTROOM  102','STATUS     ON TIME'];
  const set=' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', W=22;
  el.setAttribute('aria-label',rows.join('. '));
  const cells=rows.map(r=>{const d=document.createElement('div');d.className='row';d.setAttribute('aria-hidden','true');el.appendChild(d);
    return [...r.padEnd(W)].map(c=>{const s=document.createElement('span');s.textContent=REDUCED?c:' ';s.dataset.t=c;d.appendChild(s);return s;});}).flat();
  const run=()=>cells.forEach((s,i)=>{let n=0;const stop=6+(i%W)+Math.floor(Math.random()*6);
    const t=setInterval(()=>{s.textContent=++n>=stop?s.dataset.t:set[Math.floor(Math.random()*set.length)];
      if(n>=stop)clearInterval(t);},55);});
  if(!REDUCED){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){run();o.disconnect();}}).observe(el);
    el.addEventListener('click',run);}
}
