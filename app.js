
{
  const $=id=>document.getElementById(id);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  const links=[...document.querySelectorAll('#stops a')];
  const secs=links.map(a=>document.querySelector(a.getAttribute('href')));
  const names=links.map(a=>a.textContent.trim());
  const onScroll=()=>{
    const h=document.documentElement.scrollHeight-innerHeight;
    $('fill').style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';
    let cur=-1;
    secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<innerHeight*.4)cur=i});
    links.forEach((a,i)=>{a.classList.toggle('on',i===cur);a.classList.toggle('done',i<cur)});
    $('here').textContent=cur<0?'Overview':names[cur];
  };
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  const card=$('tcard');
  const flip=()=>{const on=!card.classList.contains('on');card.classList.toggle('on',on);card.setAttribute('aria-pressed',on)};
  card.addEventListener('click',flip);
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}});

  const tf=$('tflip');
  const flip2=()=>{const on=!tf.classList.contains('on');tf.classList.toggle('on',on);tf.setAttribute('aria-pressed',on)};
  tf.addEventListener('click',flip2);
  tf.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip2()}});
  const D={
    search:[0,'STEP 1 · SEARCH','Book the waitlisted ticket','Sadgi needs to reach Pune for Diwali. Every confirmed seat is gone. Tap the <b>SL · WL 21</b> tile to book it anyway.','Risk is shown upfront: a % chance on the tile, so the user knows what they\'re buying.'],
    booked:[1,'STEP 2 · POPUP','The moment of peak worry','Booking done, but WL 21. ixigo offers a backup right now, while buses still have seats. Choose: lock a backup, or skip it.','The popup appears only for high-risk trips. On a normal week, ixigo stays quiet.'],
    pick:[2,'STEP 3 · PICK A BUS','Choose a backup bus','Pick any bus. You pay ₹29 now; the bus fare is charged only if the train stays waitlisted.','Seats come from a pooled hold with AbhiBus operators, sized to expected failures, not one per user.'],
    trip:[3,'STEP 4 · TRIP PAGE','Train and bus on one screen','No more PNR refreshing. Now skip ahead to chart night and choose what the railways decide.','If odds cross 95% before chart, ixigo releases the bus early so the operator can resell it.'],
    cnf:[4,'OUTCOME · PATH A','Train confirmed, bus released','Sadgi travels by train. The backup cost her ₹29: the price of a calm week.','Operators keep the hold fee even on release, which is why they agree to hold seats.'],
    wlbus:[4,'OUTCOME · PATH A','Train failed. Trip didn\'t.','The chart cancelled her ticket, but the locked bus seat turned into a real booking at the old price.','North star = trip completion. This is the outcome the whole product is built for.'],
    nob:[2,'PATH B · NO BACKUP','She skips the backup','Today\'s reality: Sadgi waits and hopes. Skip ahead to chart night.','Many users will say "not now". The decision engine re-offers only if odds drop sharply.'],
    cancel:[3,'PATH B · CHART NIGHT','Auto-cancelled at 8 PM','The ticket is gone. Refund minus ₹60. Now she has to find a bus, at night, in Diwali week.','This is the moment every other product shows up: too late, with money instead of a trip.'],
    sold:[4,'PATH B · OUTCOME','Sold out, or 64% more','The cheap buses are gone. One expensive seat left, or no trip. Compare this with Path A.','Bus prices here are illustrative. Validating them on 3 real routes is step one of the roadmap.']
  };
  const dscr=$('dscr'),dv=[...dscr.querySelectorAll('.dv')],pr=[...$('dprog').children];
  let bus='AC Sleeper · 22:30',fare='1,350';
  const goD=s=>{
    dv.forEach(v=>v.classList.toggle('on',v.dataset.s===s));
    const d=D[s];pr.forEach((p,i)=>p.classList.toggle('on',i<=d[0]));
    $('dstep').textContent=d[1];$('dtitle').textContent=d[2];$('dtext').innerHTML=d[3];$('dpm').textContent=d[4];
    $('dhint').textContent=(s==='cnf'||s==='wlbus'||s==='sold')?'now try the other path':'tap the glowing button on the phone';
    dscr.querySelectorAll('.dbus').forEach(e=>e.textContent=bus);dscr.querySelectorAll('.dfare').forEach(e=>e.textContent=fare);
    if(s==='cnf'||s==='wlbus'){$('pathA').classList.add('done');$('pathA').lastChild.textContent=s==='cnf'?'train confirmed · ₹29 spent':'train failed · still reached Pune'}
    if(s==='sold'){$('pathB').classList.add('done');$('pathB').lastChild.textContent='cancelled · no affordable bus'}
  };
  dscr.addEventListener('click',e=>{
    const r=e.target.closest('.busr[role=radio]');
    if(r){dscr.querySelectorAll('.busr[role=radio]').forEach(b=>b.setAttribute('aria-checked',b===r));bus=r.dataset.bus;fare=(+r.dataset.fare).toLocaleString('en-IN');return}
    const g=e.target.closest('[data-go]');if(g)goD(g.dataset.go);
  });
  $('drst').addEventListener('click',()=>{goD('search');['pathA','pathB'].forEach(i=>{$(i).classList.remove('done');$(i).lastChild.textContent='not tried yet'})});
  const seq=['WL 21','WL 19','WL 17','CHARTING','CANCELLED'];
  const stat=['AWAITING CHART','AWAITING CHART','AWAITING CHART','CHART PREPARING…','AUTO-CANCELLED · REFUND −₹60'];
  const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ';
  const flap=$('flap');let k=0;
  const show=(txt,done)=>{
    const n=Math.max(txt.length,flap.textContent.length);let step=0;
    const t=setInterval(()=>{
      step++;let out='';
      for(let i=0;i<n;i++){const c=txt[i]||' ';out+=`<span class="ch f">${step>i+3?c:AB[(Math.random()*AB.length)|0]}</span>`}
      flap.innerHTML=out;
      if(step>n+3){clearInterval(t);flap.textContent=txt;done&&done()}
    },55);
  };
  const cycle=()=>{
    k=(k+1)%seq.length;
    show(seq[k],()=>{
      $('bstat').textContent=stat[k];
      flap.style.color=k===4?'#FF6A5E':'';
      setTimeout(cycle,k===4?3200:1600);
    });
  };
  if(!reduce)setTimeout(cycle,1400);

  const t0=performance.now();
  setInterval(()=>{$('cnt').textContent=Math.floor((performance.now()-t0)/1000*1.075).toLocaleString('en-IN')},500);

  const rail=$('rail'),cards=[...rail.querySelectorAll('.st5')],pbtn=[...document.querySelectorAll('#pline button')];
  const goS=i=>{i=Math.max(0,Math.min(cards.length-1,i));rail.scrollTo({left:cards[i].offsetLeft-rail.offsetLeft-4,behavior:reduce?'auto':'smooth'})};
  const curS=()=>{let best=0,d=1e9;cards.forEach((c,i)=>{const x=Math.abs(c.offsetLeft-rail.offsetLeft-rail.scrollLeft);if(x<d){d=x;best=i}});return best};
  pbtn.forEach(b=>b.addEventListener('click',()=>goS(+b.dataset.i)));
  $('pv').addEventListener('click',()=>goS(curS()-1));$('nx').addEventListener('click',()=>goS(curS()+1));
  rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();goS(curS()+1)}if(e.key==='ArrowLeft'){e.preventDefault();goS(curS()-1)}});
  rail.addEventListener('scroll',()=>{const c=curS();pbtn.forEach((b,i)=>b.classList.toggle('on',i===c))},{passive:true});

  let peak=true;
  const svgF=$('fare');
  const odds=(wl,d)=>{const cap=peak?(1.6*d+12):(2.6*d+18);const p=1/(1+Math.exp((wl-cap)/(peak?4:5)));return Math.max(.02,Math.min(.98,p))};
  const fareAt=d=>{const base=peak?780:620;return Math.round(base*(1+(peak?1.1:.25)*Math.exp(-(d-1)/4))/10)*10};
  const drawFare=d=>{
    const W=svgF.clientWidth||500,H=170,p=28;
    const xs=Array.from({length:30},(_,i)=>30-i);
    const mx=fareAt(1)*1.08,mn=fareAt(30)*.85;
    const X=v=>p+(30-v)/29*(W-2*p),Y=f=>H-p-(f-mn)/(mx-mn)*(H-2*p);
    const pts=xs.map(v=>X(v)+','+Y(fareAt(v))).join(' ');
    const cx=X(d),cy=Y(fareAt(d));
    svgF.setAttribute('viewBox',`0 0 ${W} ${H}`);
    svgF.innerHTML=`<line x1="${p}" x2="${W-p}" y1="${H-p}" y2="${H-p}" stroke="#DEDCD5"/>
      <polyline points="${pts}" fill="none" stroke="#121212" stroke-width="3"/>
      <line x1="${cx}" x2="${cx}" y1="${p-6}" y2="${H-p}" stroke="#FC790D" stroke-dasharray="4 4" stroke-width="2"/>
      <circle cx="${cx}" cy="${cy}" r="7" fill="#FC790D" stroke="#fff" stroke-width="3"/>
      <text x="${p}" y="${H-8}" font-size="12" fill="#55585E">30 days out</text>
      <text x="${W-p}" y="${H-8}" font-size="12" fill="#55585E" text-anchor="end">chart night</text>
      <text x="${W-p}" y="${Y(fareAt(1))-10}" font-size="12.5" font-weight="700" fill="#D3261C" text-anchor="end">₹${fareAt(1).toLocaleString('en-IN')}</text>`;
  };
  const sim=()=>{
    const wl=+$('wl').value,d=+$('dy').value;
    $('wlo').textContent=wl;$('dyo').textContent=d;
    const p=odds(wl,d),pc=Math.round(p*100);
    $('pct').textContent=pc+'%';$('gi').style.left=pc+'%';
    const f=fareAt(d);$('fnow').textContent='₹'+f.toLocaleString('en-IN')+' today';
    const rec=$('rec');
    if(p>=.8){rec.className='rec w';$('rt').textContent='No popup. Just wait.';$('rp').textContent="Strong odds. ixigo stays quiet and alerts only if they drop sharply.";}
    else if(p>=.3&&peak){rec.className='rec l';$('rt').textContent='Show the Backup Lock popup';$('rp').textContent=`It's a toss-up, and backup fares climb to about ₹${fareAt(1).toLocaleString('en-IN')} by chart night.`;}
    else if(p>=.3){rec.className='rec w';$('rt').textContent='Offer a free price lock only';$('rp').textContent='Normal week: buses stay available and cheap, so a seat hold isn\'t worth paying for.';}
    else{rec.className='rec n';$('rt').textContent='Suggest booking the bus now';$('rp').textContent=`Low odds. Today's fare (₹${f.toLocaleString('en-IN')}) is the cheapest it'll be; the WL ticket can be cancelled for ₹60.`;}
    drawFare(d);
  };
  ['wl','dy'].forEach(i=>$(i).addEventListener('input',sim));
  const setS=v=>{peak=v;$('pk').setAttribute('aria-pressed',v);$('op').setAttribute('aria-pressed',!v);sim()};
  $('pk').addEventListener('click',()=>setS(true));$('op').addEventListener('click',()=>setS(false));
  const roF=new ResizeObserver(()=>drawFare(+$('dy').value));roF.observe(svgF);
  sim();

  const emo=$('emo');
  const lbl=['Booking','T-7','T-3','Deadline','T-1','Chart night','Departure'];
  const today=[3,5,6.5,7.5,8.5,10,9];
  const withx=[3,4,3.5,2.5,2,2.5,1];
  const drawEmo=()=>{
    const W=emo.clientWidth||600,H=260,pl=12,pr=12,pt=26,pb=44;
    const X=i=>pl+i/(lbl.length-1)*(W-pl-pr),Y=v=>pt+(10-v)/10*(H-pt-pb);
    const path=a=>a.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join(' ');
    const narrow=W<520;
    emo.setAttribute('viewBox',`0 0 ${W} ${H}`);
    emo.innerHTML=lbl.map((l,i)=>`<line x1="${X(i)}" x2="${X(i)}" y1="${pt}" y2="${H-pb}" stroke="#EDEBE4"/>`+((!narrow||i===0||i===3||i===5)?`<text x="${X(i)}" y="${H-16}" font-size="12" fill="#55585E" text-anchor="${i===0?'start':i===lbl.length-1?'end':(narrow&&i===5?'end':'middle')}">${l}</text>`:'')).join('')+
      `<path d="${path(today)}" fill="none" stroke="#D3261C" stroke-width="3.5" stroke-linejoin="round"/>
       <path d="${path(withx)}" fill="none" stroke="#FC790D" stroke-width="3.5" stroke-linejoin="round"/>
       <circle cx="${X(5)}" cy="${Y(10)}" r="6" fill="#D3261C"/><text x="${X(5)-10}" y="${Y(10)-10}" font-size="12.5" font-weight="700" fill="#D3261C" text-anchor="end">Cancelled, no bus</text>
       <circle cx="${X(3)}" cy="${Y(2.5)}" r="6" fill="#FC790D"/><text x="${X(3)}" y="${Y(2.5)+24}" font-size="12.5" font-weight="700" fill="#C85A00" text-anchor="middle">Backup locked</text>`;
  };
  const roE=new ResizeObserver(drawEmo);roE.observe(emo);drawEmo();

  const cr=v=>'₹'+(v/1e7).toFixed(1)+' cr';
  const calc=()=>{
    const N=3.39e7,a=(+$('at').value||0)/100,f=+$('fe').value||0,c=(+$('cv').value||0)/100,b=+$('bf').value||0;
    $('r1').textContent=cr(N*a*f);$('r2').textContent=cr(N*a*c*b);
  };
  ['at','fe','cv','bf'].forEach(i=>$(i).addEventListener('input',calc));calc();
}
