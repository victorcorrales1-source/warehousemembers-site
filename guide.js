// [id, picture, name, aisle, stock up?, tip, tile colour]
const ITEMS=[
['chicken','🍗','Rotisserie chicken','Fresh',1,'Pull the meat off while it is still warm. It keeps three to four days in the fridge, and the bones make a pot of stock.'],
['berries','🫐','Fresh berries','Fresh',0,'Tip the box and look for juice or fuzz. If your house will not finish it in three days, go to the freezer aisle instead.'],
['paper-towels','🧻','Paper towels','Household',1,'They never expire, so closet space is the only limit. Go by total square feet, because every brand counts a “double roll” its own way.'],
['rice','🍚','White rice','Pantry',1,'Dry and sealed, white rice lasts for years. Brown rice turns much sooner, so get that in a smaller bag.'],
['avocados','🥑','Avocados','Fresh',0,'They tend to ripen together. Move the ripe ones to the fridge to buy a few extra days, or pick up two singles.'],
['laundry','🧺','Laundry detergent','Household',1,'The load count usually assumes a small, lightly soiled wash. Work out the cost using the amount you really pour.'],
['coffee','☕','Coffee beans','Pantry',0,'Beans taste best in the first few weeks after opening. Skip the giant bag unless there are several coffee drinkers at home.'],
['frozen-veg','🥦','Frozen vegetables','Frozen',1,'No washing, no chopping and nothing wilts. Clear a shelf in the freezer before you leave for the store.'],
['pizza','🍕','Frozen pizza','Frozen',0,'Those boxes are wide. Measure your freezer first, then work out the price of one pizza against your usual brand on sale.'],
['tomatoes','🥫','Canned tomatoes','Pantry',1,'An easy one to keep on hand for sauce, soup and chili. Skip dented cans and put the newest ones at the back.'],
['dish-tabs','🧼','Dishwasher tabs','Household',0,'Moisture makes them stick together. Buy the tub only if you have a dry cabinet and already like that brand.'],
['frozen-fruit','🍓','Frozen fruit','Frozen',1,'Picked ripe and ready for smoothies all year. Check the bag for one big icy lump, which means it has thawed before.']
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
  if(![a,x,b,y].every(v=>v>0)){o.textContent='Fill in both packs to see which one costs less.';return}
  const p=a/x,q=b/y,m=v=>'$'+v.toFixed(v<1?3:2);
  if(Math.abs(p-q)/Math.max(p,q)<.005){o.textContent='About the same: '+m(p)+' and '+m(q)+' per unit.';return}
  o.textContent='Pack '+(p<q?'A':'B')+' costs less: '+m(Math.min(p,q))+' per unit, against '+m(Math.max(p,q))+'.'});
$('#open').onclick=()=>$('dialog').showModal();$('#close').onclick=()=>$('dialog').close();
drawCards();drawList();
