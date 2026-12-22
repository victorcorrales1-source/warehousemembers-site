// [id, name, aisle, buy big?, tip, how to compare]
const ITEMS=[
['paper-towels','Paper towels','Household',1,'They never go bad, so the only limit is closet space. Ignore the roll count, since a "double roll" means something different on every brand.','per square foot'],
['laundry','Laundry detergent','Household',1,'Work out the cost of the loads you really run. The number on the front usually assumes the smallest dose.','per load'],
['trash-bags','Trash bags','Household',1,'One box can last most of a year. Check the gallon size against your can before you commit to that many.','per bag'],
['batteries','AA and AAA batteries','Household',1,'Alkaline batteries keep for years in a drawer. Check the date on the pack and store them at room temperature.','per battery'],
['diapers','Diapers','Household',0,'A great price until your baby moves up a size. Buy one box at a time when the current size is getting snug.','per diaper'],
['chicken','Rotisserie chicken','Fresh',1,'Pull the meat off while it is warm. It keeps three to four days in the fridge, so freeze what you will not eat by then.','per pound'],
['eggs','Eggs','Fresh',1,'They keep three to five weeks in the fridge. Open the carton and look for cracks before it goes in the cart.','per egg'],
['salad','Bagged salad greens','Fresh',0,'The big tub is only cheaper if you finish it. If you usually throw out the last third, the small bag wins.','per ounce eaten'],
['berries','Fresh berries','Fresh',0,'Turn the box over and look for juice or mold. Buy what you will eat in two or three days and get the rest frozen.','per ounce'],
['rice','White rice','Pantry',1,'Kept dry and sealed, it lasts for years. Brown rice has more oil in it and turns much sooner, so buy that in smaller bags.','per pound'],
['olive-oil','Olive oil','Pantry',0,'It slowly goes stale once it is open. Buy the size you can finish in a couple of months and keep it away from the stove.','per ounce'],
['spices','Ground spices','Pantry',0,'They fade long before most people reach the bottom of a giant jar. Go big only on the one or two you use every week.','per ounce'],
['nuts','Nuts','Pantry',1,'Split the bag when you get home. Keep a jar on the counter and the rest in the freezer so they stay fresh.','per pound'],
['coffee','Whole bean coffee','Pantry',0,'Count how many weeks the bag will last you. If it is more than a month, a smaller bag will taste better to the end.','per ounce'],
['frozen-veg','Frozen vegetables','Frozen',1,'No peeling, no waste, and you pour out only what you need. Clear the freezer shelf before you shop.','per ounce'],
['frozen-fish','Frozen fish fillets','Frozen',1,'Look for fillets wrapped one by one, so you can thaw dinner for two without thawing the whole bag.','per pound']
];
const $=s=>document.querySelector(s),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const KEY='wm-list';let list={},aisle='All';
try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');for(const i of ITEMS)if(v&&i[0] in v)list[i[0]]=!!v[i[0]]}catch{}
function save(){try{localStorage.setItem(KEY,JSON.stringify(list))}catch{$('#note').textContent='Your browser is blocking storage, so this list will clear when you close the page.'}
  $('#count').textContent=Object.keys(list).length;drawList()}
function mark(b,i){const on=i[0] in list;b.textContent=on?'On your list':'Add to list';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'On your list: ':'Add to list: ')+i[1])}
function drawCards(){const u=$('#cards');u.replaceChildren();
  for(const i of ITEMS){if(aisle!=='All'&&i[2]!==aisle)continue;
    const li=el('li'),d=el('div','body'),b=el('button','add');b.type='button';b.dataset.id=i[0];mark(b,i);
    b.onclick=()=>{i[0] in list?delete list[i[0]]:list[i[0]]=false;mark(b,i);save()};
    d.append(el('h3','',i[1]),el('p','',i[4]),el('div','by','Compare the price '+i[5]),b);
    li.append(el('div','verdict'+(i[3]?'':' small'),i[3]?'Buy big':'Buy small'),d);u.append(li)}}
function drawList(){const u=$('#saved');u.replaceChildren();const on=ITEMS.filter(i=>i[0] in list);
  $('#empty').hidden=on.length>0;$('#clear').hidden=!on.length;
  for(const i of on){const li=el('li',list[i[0]]?'got':''),l=el('label'),c=el('input'),r=el('button','plain','Remove');
    c.type='checkbox';c.checked=list[i[0]];c.onchange=()=>{list[i[0]]=c.checked;li.className=c.checked?'got':'';try{localStorage.setItem(KEY,JSON.stringify(list))}catch{}};
    r.type='button';r.setAttribute('aria-label','Remove '+i[1]);r.onclick=()=>{delete list[i[0]];save();drawCards()};
    l.append(c,el('span','',i[1]));li.append(l,r);u.append(li)}}
for(const n of ['All','Fresh','Pantry','Frozen','Household']){const b=el('button','',n);b.type='button';b.setAttribute('aria-pressed',n===aisle);
  b.onclick=()=>{aisle=n;document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawCards()};$('.filters').append(b)}
// unit -> [family, size in base unit, name of base unit]
const U={oz:['w',1,'ounce'],lb:['w',16,'ounce'],g:['w',1/28.349523,'ounce'],kg:['w',35.273962,'ounce'],floz:['v',1,'fluid ounce'],gal:['v',128,'fluid ounce'],l:['v',33.814023,'fluid ounce'],ct:['c',1,'item'],sqft:['a',1,'square foot']};
function compare(){const n=id=>$(id).valueAsNumber,o=$('#result'),a=n('#pa'),x=n('#qa'),b=n('#pb'),y=n('#qb'),s=U[$('#ua').value],t=U[$('#ub').value];
  if(![a,x,b,y].every(Number.isFinite)){o.textContent='Fill in both tags to see which one costs less.';return}
  if(a<=0||b<=0||x<=0||y<=0){o.textContent='Prices and sizes need to be more than zero.';return}
  if(s[0]!==t[0]){o.textContent='Those units can’t be compared. Pick the same kind for both, such as ounces and pounds.';return}
  const p=a/(x*s[1]),q=b/(y*t[1]),m=v=>'$'+v.toFixed(v<.1?4:v<1?3:2),both=m(p)+' vs '+m(q)+' per '+s[2]+'.';
  if(Math.abs(p-q)/Math.max(p,q)<.005){o.textContent='They cost about the same: '+both;return}
  const w=p<q?'big':'small',off=Math.round((1-Math.min(p,q)/Math.max(p,q))*100);
  o.textContent='The '+w+' pack costs '+(off<1?'slightly':off+'%')+' less: '+both+(w==='big'?' Worth it if you will use it all.':'')}
$('#calc').addEventListener('input',compare);$('#calc').addEventListener('submit',e=>e.preventDefault());
$('#open').onclick=()=>$('dialog').showModal();$('#close').onclick=()=>$('dialog').close();
$('#clear').onclick=()=>{list={};save();drawCards()};
drawCards();save();
