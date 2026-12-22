// [id, picture, name, aisle, stock up?, tip, tile colour]
const ITEMS=[
['chicken','🍗','Rotisserie chicken','Fresh',1,'Carve it while it is warm and put half away for tomorrow. Leftovers keep three to four days in the fridge, so have a soup, salad or taco night in mind.'],
['berries','🫐','Fresh berries','Fresh',0,'Tip the box and look for juice or fuzz underneath. If your house will not finish it in about three days, frozen berries give you more for the money.'],
['paper-towels','🧻','Paper towels','Household',1,'Go by total square feet, because every brand counts a “double roll” its own way. They never expire, so the only real limit is your closet.'],
['rice','🍚','Rice','Pantry',1,'White rice lasts for years when it is dry and sealed, so a big bag is a safe buy. Brown rice turns much sooner. Have a bin with a tight lid ready.'],
['avocados','🥑','Avocados','Fresh',0,'They tend to ripen all at once. Feel a few through the bag before you pick it up, and move the ripe ones to the fridge to gain a few extra days.'],
['laundry','🧺','Laundry detergent','Household',1,'The load count on the label usually assumes a small, lightly soiled wash. Work out the cost using the amount you really pour, then compare.'],
['coffee','☕','Coffee beans','Pantry',0,'Beans taste best in the first few weeks after opening. Unless several people at home drink coffee every day, the giant bag may go flat first.'],
['frozen-veg','🥦','Frozen vegetables','Frozen',1,'No washing, no chopping and nothing wilts in the drawer. Clear a freezer shelf before you leave, and look for loose pieces instead of a solid block.'],
['pizza','🍕','Frozen pizza','Frozen',0,'Those boxes are wide, so measure your freezer first. Then work out the price of one pizza and check it against your usual brand when it is on sale.'],
['tomatoes','🥫','Canned tomatoes','Pantry',1,'Easy to use up in sauce, soup and chili. Check that the cans are the size your recipes call for, skip any dents and put the newest at the back.'],
['dish-tabs','🧼','Dishwasher tabs','Household',0,'Damp air makes them stick together, so they need a dry cabinet. If you have never used the brand, test a small box before you buy the big tub.'],
['frozen-fruit','🍓','Frozen fruit','Frozen',1,'Ready for smoothies all year with nothing to peel or trim. Squeeze the bag first, since one big icy lump means it has thawed and frozen again.']
],TILES=['#fff1d4','#e2f4ea','#e6f1fe'];
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const KEY='wm-list';let list=new Set(),aisle='All';
try{const v=JSON.parse(localStorage.getItem(KEY)||'[]'),had=Array.isArray(v)?v:Object.keys(v||{});list=new Set(had.filter(id=>ITEMS.some(i=>i[0]===id)))}catch{}
function mark(b,i){const on=list.has(i[0]);b.textContent=on?'✓ On your list':'+ Add to list';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'On your list: ':'Add to list: ')+i[2])}
function save(){try{localStorage.setItem(KEY,JSON.stringify([...list]))}catch{$('#note').textContent='Your browser is blocking storage, so this list clears when you close the page.'}drawList()}
function drawCards(){const u=$('#cards');u.replaceChildren();ITEMS.forEach((i,n)=>{if(aisle!=='All'&&i[3]!==aisle)return;
  const li=el('li'),top=el('div','item'),art=el('div','art',i[1]),t=el('div'),b=el('button','btn');
  art.style.background=TILES[n%3];art.setAttribute('aria-hidden','true');
  t.append(el('div','verdict'+(i[4]?'':' check'),i[4]?'Stock up':'Check first'),el('h3','',i[2]));top.append(art,t);
  b.type='button';b.dataset.id=i[0];mark(b,i);b.onclick=()=>{list.has(i[0])?list.delete(i[0]):list.add(i[0]);mark(b,i);save()};
  li.append(top,el('p','',i[5]),b);u.append(li)})}
function drawList(){$('#count').textContent=list.size;$('#empty').hidden=list.size>0;const u=$('#saved');u.replaceChildren();
  for(const i of ITEMS){if(!list.has(i[0]))continue;const li=el('li','row'),r=el('button','btn','Remove');r.type='button';r.setAttribute('aria-label','Remove '+i[2]);
    r.onclick=()=>{list.delete(i[0]);save();drawCards()};li.append(el('strong','',i[2]),r);u.append(li)}}
for(const n of ['All','Fresh','Pantry','Frozen','Household']){const b=el('button','btn',n);b.type='button';b.setAttribute('aria-pressed',n===aisle);
  b.onclick=()=>{aisle=n;for(const x of $('.tabs').children)x.setAttribute('aria-pressed',x===b);drawCards()};$('.tabs').append(b)}
$('form').addEventListener('submit',e=>e.preventDefault());
$('form').addEventListener('input',()=>{const [a,x,b,y]=['#pa','#qa','#pb','#qb'].map(s=>$(s).valueAsNumber),o=$('#result');
  if(![a,x,b,y].every(v=>v>0)){o.textContent='Enter both prices and sizes to compare.';return}
  const p=a/x,q=b/y,m=v=>'$'+v.toFixed(v<1?3:2);
  if(Math.abs(p-q)/Math.max(p,q)<.005){o.textContent='About the same: '+m(p)+' and '+m(q)+' per unit.';return}
  o.textContent='Pack '+(p<q?'A':'B')+' costs less: '+m(Math.min(p,q))+' per unit, against '+m(Math.max(p,q))+'.'});
$('#open').onclick=()=>$('dialog').showModal();$('#close').onclick=()=>$('dialog').close();
drawCards();drawList();
