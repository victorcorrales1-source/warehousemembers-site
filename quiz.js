const OFFER='https://giftclick.org/?offer_id=941&aff_id=217189';
const I={cal:'<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',list:'<path d="M5 6l1.500 1.500L9 5M5 13l1.500 1.500L9 12M12 7h8M12 14h8M12 19h8"/>',tag:'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1"/>',star:'<path d="M12 4l2.400 5 5.600.7-4.100 3.800 1 5.500L12 16.300 7.100 19l1-5.500L4 9.700 9.600 9z"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>',next:'<path d="M9 5l7 7-7 7"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const Q=[['How often do you shop at a warehouse club?',[['cal','Every week'],['cal','A few times a month'],['cal','Every month or two'],['clock','Hardly ever']]],
['What usually ends up in your cart?',[['list','Only what is on my list'],['tag','Whatever is the best deal'],['star','Something I did not come for'],['box','Enough to last for months']]]];
const STYLE=["List Keeper","Deal Spotter","Treasure Hunter","Stock-Up Pro"];
const box=document.getElementById('step'),ans=[];
function focusHead(){const h=box.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
function ask(n,move){const [q,opts]=Q[n];
  box.innerHTML=`<div class="prog">Question ${n+1} of 2<div class="track"><i style="width:${(n+1)*50}%"></i></div></div><h2>${q}</h2>`+opts.map((o,i)=>`<button class="opt" type="button" data-i="${i}"><b>${svg(o[0])}</b><span>${o[1]}</span>${svg('next')}</button>`).join('')+(n?'<button class="link" type="button">Back</button>':'');
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ans[n]=+b.dataset.i;n?result():ask(1,true)});
  if(n)box.querySelector('.link').onclick=()=>ask(0,true);if(move)focusHead()}
function result(){
  box.innerHTML=`<div class="done"><p class="res">You’re a</p><h2>${STYLE[ans[1]]}</h2>
<div class="offer"><a class="btn" rel="sponsored nofollow noopener" href="${OFFER.replace(/&/g,'&amp;')}">See how to earn a $750 reward</a><p>Ad. Takes 20 deals, and some cost money. Not from Costco.</p></div><button class="link" type="button">Start over</button></div>`;
  box.querySelector('.link').onclick=()=>ask(0,true);focusHead();document.querySelector('.card').scrollIntoView({block:'start'})}
ask(0);
