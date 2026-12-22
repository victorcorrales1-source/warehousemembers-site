const OFFER='https://giftclick.org/?offer_id=941&aff_id=217189';
const I={cal:'<rect x="4" y="5" width="16" height="15" rx="1.5"/><path d="M4 10h16M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',list:'<path d="M5 6l1.500 1.500L9 5M5 13l1.500 1.500L9 12M12 7h8M12 14h8M12 19h8"/>',tag:'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.500" cy="8.500" r="1"/>',star:'<path d="M12 4l2.400 5 5.600.7-4.100 3.800 1 5.500L12 16.300 7.100 19l1-5.500L4 9.700 9.600 9z"/>',box:'<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>',next:'<path d="M9 5l7 7-7 7"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const Q=[['How often do you shop at a warehouse club?',[['cal','Every week'],['cal','A few times a month'],['cal','Every month or two'],['clock','Hardly ever']]],
['What usually ends up in your cart?',[['list','Only what is on my list'],['tag','Whatever is the best deal'],['star','Something I did not come for'],['box','Enough to last for months']]]];
const STYLE=[['The List Keeper','You know what you need and you leave with it. That is the easiest way to keep a bulk trip from getting expensive.'],['The Deal Spotter','You look for the lowest price first. Check the price per unit as well, because the biggest pack is not always the cheapest.'],['The Treasure Hunter','Half the fun is finding something new. Try giving yourself one surprise item per trip and sticking to the list for the rest.'],['The Stock-Up Pro','Your shelves are ready for anything. Put the newest packs at the back so the older ones get used first.']];
const OFTEN=['Since you go every week, buy fresh food in amounts you will finish before the next trip.','A few trips a month suits fresh food for the week and pantry basics once.','With a month or more between trips, frozen and dry goods will serve you best.','If you hardly ever go, compare what you would save in a year with the cost of a membership.'];
const box=document.getElementById('step'),ans=[];
function focusHead(){const h=box.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})}
function ask(n,move){const [q,opts]=Q[n];
  box.innerHTML=`<div class="prog">Question ${n+1} of 2<div class="track"><i style="width:${(n+1)*50}%"></i></div></div><h2>${q}</h2>`+opts.map((o,i)=>`<button class="opt" type="button" data-i="${i}"><b>${svg(o[0])}</b><span>${o[1]}</span>${svg('next')}</button>`).join('')+(n?'<button class="link" type="button">Back</button>':'');
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ans[n]=+b.dataset.i;n?result():ask(1,true)});
  if(n)box.querySelector('.link').onclick=()=>ask(0,true);if(move)focusHead()}
function result(){const [name,text]=STYLE[ans[1]];
  box.innerHTML=`<p class="res">Your shopping style</p><h2>${name}</h2><p>${text}</p><p>${OFTEN[ans[0]]}</p><p><a href="guide/">See what is worth buying in bulk</a></p>
<section class="offer"><p class="paid">Paid link: we may earn a commission if you sign up</p><h3>A rewards program you can look at</h3><p>RewardZone USA gives rewards to people who complete its partners’ deals. It is separate from this quiz, and it is not run by Costco or any other store. Before you start:</p>
<ul><li>You have to finish 20 deals to claim the $750 reward it advertises.</li><li>Many deals cost money, such as subscriptions and purchases.</li><li>Some deals take up to 60 days, and you must verify your ID to be paid.</li><li>They will ask for your personal details.</li></ul>
<a class="btn" rel="sponsored nofollow noopener" href="${OFFER.replace(/&/g,'&amp;')}">Go to the RewardZone offer</a></section><button class="link" type="button">Take the quiz again</button>`;
  box.querySelector('.link').onclick=()=>ask(0,true);focusHead();document.querySelector('.card').scrollIntoView({block:'start'})}
ask(0);
