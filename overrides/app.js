'use strict';
const iconPaths={sprout:'<path d="M12 22v-9M12 17C5 17 2 13 2 6c7 0 10 4 10 11ZM12 13C12 5 16 2 22 2c0 7-4 11-10 11Z"/>',leaf:'<path d="M20 3C10 1 3 7 4 14c1 7 11 8 15 2 2-3 2-8 1-13Z"/><path d="m4 21 11-12"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',home:'<path d="m3 10 9-8 9 8v11h-6v-7H9v7H3Z"/>',history:'<path d="M4 19v-5M10 19V9M16 19V5M22 19V2"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2Z"/>',drop:'<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/>',box:'<path d="m3 7 9-5 9 5v11l-9 4-9-4ZM3 7l9 5 9-5M12 12v10M8 4l9 5"/>',bluetooth:'<path d="M12 2v20l7-6L5 5M5 19 19 8l-7-6"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',check:'<path d="m5 12 4 4L19 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',signal:'<path d="M5 4a12 12 0 0 0 0 16M19 4a12 12 0 0 1 0 16M8 7a7 7 0 0 0 0 10M16 7a7 7 0 0 1 0 10"/><circle cx="12" cy="12" r="1"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'};
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]||iconPaths.leaf}</svg>`;
const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Curated common choices, not a popularity ranking or plant-care presets.
const plantCatalog = [
  ["cherry-tomato", "Cherry tomato", "Vegetables", "tomato", "tomato tomatoes"],
  ["bell-pepper", "Bell pepper", "Vegetables", "basil", "capsicum sweet pepper"],
  ["chilli-pepper", "Chilli pepper", "Vegetables", "basil", "chili hot pepper"],
  ["cucumber", "Cucumber", "Vegetables", "basil", ""],
  ["lettuce", "Lettuce", "Vegetables", "basil", ""],
  ["spinach", "Spinach", "Vegetables", "basil", ""],
  ["kale", "Kale", "Vegetables", "basil", ""],
  ["carrot", "Carrot", "Vegetables", "basil", ""],
  ["radish", "Radish", "Vegetables", "basil", ""],
  ["potato", "Potato", "Vegetables", "basil", ""],
  ["broccoli", "Broccoli", "Vegetables", "basil", ""],
  ["sweetcorn", "Sweetcorn", "Vegetables", "basil", "sweet corn maize"],
  ["cabbage", "Cabbage", "Vegetables", "basil", ""],
  ["pak-choi", "Pak choi", "Vegetables", "basil", "bok choy pak choy"],
  ["aubergine", "Aubergine", "Vegetables", "basil", "eggplant"],
  ["courgette", "Courgette", "Vegetables", "basil", "zucchini"],
  ["pumpkin", "Pumpkin", "Vegetables", "basil", ""],
  ["pea", "Pea", "Vegetables", "basil", ""],
  ["french-bean", "French bean", "Vegetables", "basil", "green bean bush bean"],
  ["spring-onion", "Spring onion", "Vegetables", "basil", "scallion green onion"],
  ["monstera", "Monstera", "Houseplants", "monstera", "swiss cheese plant deliciosa"],
  ["pothos", "Pothos", "Houseplants", "monstera", "devil's ivy epipremnum"],
  ["snake-plant", "Snake plant", "Houseplants", "monstera", "sansevieria dracaena trifasciata"],
  ["spider-plant", "Spider plant", "Houseplants", "monstera", ""],
  ["peace-lily", "Peace lily", "Houseplants", "lily", ""],
  ["zz-plant", "ZZ plant", "Houseplants", "monstera", "zamioculcas"],
  ["rubber-plant", "Rubber plant", "Houseplants", "monstera", ""],
  ["fiddle-leaf-fig", "Fiddle-leaf fig", "Houseplants", "monstera", ""],
  ["weeping-fig", "Weeping fig", "Houseplants", "monstera", ""],
  ["chinese-money-plant", "Chinese money plant", "Houseplants", "monstera", "pilea peperomioides pancake plant"],
  ["money-tree", "Money tree", "Houseplants", "monstera", "pachira"],
  ["boston-fern", "Boston fern", "Houseplants", "monstera", ""],
  ["maidenhair-fern", "Maidenhair fern", "Houseplants", "monstera", ""],
  ["bird-s-nest-fern", "Bird's nest fern", "Houseplants", "monstera", ""],
  ["areca-palm", "Areca palm", "Houseplants", "monstera", ""],
  ["parlour-palm", "Parlour palm", "Houseplants", "monstera", "parlor palm chamaedorea"],
  ["chinese-evergreen", "Chinese evergreen", "Houseplants", "monstera", "aglaonema"],
  ["dumb-cane", "Dumb cane", "Houseplants", "monstera", "dieffenbachia"],
  ["heartleaf-philodendron", "Heartleaf philodendron", "Houseplants", "monstera", "philodendron hederaceum"],
  ["calathea", "Calathea", "Houseplants", "monstera", "goeppertia"],
  ["prayer-plant", "Prayer plant", "Houseplants", "monstera", "maranta"],
  ["anthurium", "Anthurium", "Houseplants", "monstera", ""],
  ["moth-orchid", "Moth orchid", "Houseplants", "monstera", "phalaenopsis orchid"],
  ["dragon-tree", "Dragon tree", "Houseplants", "monstera", "dracaena marginata"],
  ["english-ivy", "English ivy", "Houseplants", "monstera", ""],
  ["basil", "Basil", "Herbs", "basil", ""],
  ["mint", "Mint", "Herbs", "basil", ""],
  ["rosemary", "Rosemary", "Herbs", "basil", ""],
  ["thyme", "Thyme", "Herbs", "basil", ""],
  ["parsley", "Parsley", "Herbs", "basil", ""],
  ["coriander", "Coriander", "Herbs", "basil", "cilantro"],
  ["chives", "Chives", "Herbs", "basil", ""],
  ["oregano", "Oregano", "Herbs", "basil", ""],
  ["sage", "Sage", "Herbs", "basil", ""],
  ["dill", "Dill", "Herbs", "basil", ""],
  ["lemongrass", "Lemongrass", "Herbs", "basil", ""],
  ["bay-laurel", "Bay laurel", "Herbs", "basil", "bay leaf"],
  ["tarragon", "Tarragon", "Herbs", "basil", ""],
  ["fennel", "Fennel", "Herbs", "basil", ""],
  ["lemon-balm", "Lemon balm", "Herbs", "basil", ""],
  ["rose", "Rose", "Flowers", "rose", ""],
  ["lavender", "Lavender", "Flowers", "rose", ""],
  ["sunflower", "Sunflower", "Flowers", "rose", ""],
  ["marigold", "Marigold", "Flowers", "rose", ""],
  ["petunia", "Petunia", "Flowers", "rose", ""],
  ["geranium", "Geranium", "Flowers", "rose", ""],
  ["begonia", "Begonia", "Flowers", "rose", ""],
  ["impatiens", "Impatiens", "Flowers", "rose", ""],
  ["chrysanthemum", "Chrysanthemum", "Flowers", "rose", ""],
  ["dahlia", "Dahlia", "Flowers", "rose", ""],
  ["zinnia", "Zinnia", "Flowers", "rose", ""],
  ["cosmos", "Cosmos", "Flowers", "rose", ""],
  ["hydrangea", "Hydrangea", "Flowers", "rose", ""],
  ["hibiscus", "Hibiscus", "Flowers", "rose", ""],
  ["gardenia", "Gardenia", "Flowers", "rose", ""],
  ["jasmine", "Jasmine", "Flowers", "rose", ""],
  ["tulip", "Tulip", "Flowers", "rose", ""],
  ["daffodil", "Daffodil", "Flowers", "rose", ""],
  ["pansy", "Pansy", "Flowers", "rose", ""],
  ["gerbera", "Gerbera", "Flowers", "rose", "gerbera daisy"],
  ["strawberry", "Strawberry", "Fruit", "basil", ""],
  ["blueberry", "Blueberry", "Fruit", "basil", ""],
  ["raspberry", "Raspberry", "Fruit", "basil", ""],
  ["blackberry", "Blackberry", "Fruit", "basil", ""],
  ["lemon", "Lemon", "Fruit", "basil", ""],
  ["lime", "Lime", "Fruit", "basil", ""],
  ["orange", "Orange", "Fruit", "basil", ""],
  ["fig", "Fig", "Fruit", "basil", ""],
  ["grape", "Grape", "Fruit", "basil", ""],
  ["passion-fruit", "Passion fruit", "Fruit", "basil", ""],
  ["aloe-vera", "Aloe vera", "Cacti and succulents", "basil", ""],
  ["jade-plant", "Jade plant", "Cacti and succulents", "basil", "crassula ovata money plant"],
  ["echeveria", "Echeveria", "Cacti and succulents", "basil", ""],
  ["haworthia", "Haworthia", "Cacti and succulents", "basil", ""],
  ["christmas-cactus", "Christmas cactus", "Cacti and succulents", "basil", ""],
  ["prickly-pear-cactus", "Prickly pear cactus", "Cacti and succulents", "basil", ""],
  ["barrel-cactus", "Barrel cactus", "Cacti and succulents", "basil", ""],
  ["string-of-pearls", "String of pearls", "Cacti and succulents", "basil", ""],
  ["burro-s-tail", "Burro's tail", "Cacti and succulents", "basil", "donkey tail sedum"],
  ["kalanchoe", "Kalanchoe", "Cacti and succulents", "basil", ""]
].map(([id,name,group,art,aliases])=>({id,name,group,art,aliases}));
const normalisePlantSearch=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function matchingPlants(query=''){
 const words=normalisePlantSearch(query).split(/\s+/).filter(Boolean);
 return plantCatalog.filter(p=>words.every(word=>normalisePlantSearch(p.name+' '+p.aliases+' '+p.group).includes(word)));
}
function plantTypeOptions(query='',selected='cherry-tomato'){
 const matches=matchingPlants(query),groups=[...new Set(matches.map(p=>p.group))];
 const valid=matches.some(p=>p.id===selected)||selected==='other';
 return `<option value="" disabled ${valid?'':'selected'}>${matches.length?'Choose a plant':'No matching plants'}</option>`+groups.map(group=>`<optgroup label="${escapeHTML(group)}">${matches.filter(p=>p.group===group).map(p=>`<option value="${p.id}" ${p.id===selected?'selected':''}>${escapeHTML(p.name)}</option>`).join('')}</optgroup>`).join('')+`<option value="other" ${selected==='other'?'selected':''}>Other plant</option>`;
}
function filterPlantTypes(query){
 const select=$('#plant-type'),matches=matchingPlants(query);
 select.innerHTML=plantTypeOptions(query,select.value);
 $('#plant-results').textContent=matches.length?`${matches.length} of ${plantCatalog.length} plants. You can also choose Other plant.`:'No matches. Try another name, or choose Other plant.';
}
const defaultState={plants:[{id:'tomato',name:'Cherry tomato',location:'Sunny windowsill',type:'tomato',moisture:42,threshold:30},{id:'basil',name:'Basil',location:'Kitchen windowsill',type:'basil',moisture:22,threshold:30},{id:'monstera',name:'Monstera',location:'Sunny corner',type:'monstera',moisture:55,threshold:30}],alerts:true,browserAlerts:false,history:[],box:false,lastScan:null};
let saved;try{saved=JSON.parse(localStorage.getItem('biogrow-v1'));}catch{}
const state=saved&&Array.isArray(saved.plants)&&saved.plants.length?saved:structuredClone(defaultState);
// Update the original demo plant for returning visitors, preserving their readings and garden.
const originalFeaturedPlant=state.plants[0];
const migratedFeaturedPlant=originalFeaturedPlant.id==='lily'&&originalFeaturedPlant.type==='lily'&&originalFeaturedPlant.name==='Peace lily';
if(migratedFeaturedPlant){originalFeaturedPlant.id='tomato';originalFeaturedPlant.type='tomato';originalFeaturedPlant.name='Cherry tomato';if(originalFeaturedPlant.location==='Living room')originalFeaturedPlant.location='Sunny windowsill';}
// A browser reload ends the simulated hardware session; never imply an active physical connection.
state.box=false;state.scanning=false;let view='home',modalTimer,toastTimer;
const $=s=>document.querySelector(s);
const save=()=>{try{localStorage.setItem('biogrow-v1',JSON.stringify(state));}catch{toast('Changes are available for this session only.');}};
if(migratedFeaturedPlant)save();
function toast(message){$('.toast').textContent=message;$('.toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('.toast').classList.remove('show'),3800);}
const needsWater=p=>p.moisture<p.threshold;
function badge(p){return `<span class="pill ${needsWater(p)?'warning':''}">${icon(needsWater(p)?'drop':'check')}${needsWater(p)?'Needs water':'Soil looks good'}</span>`;}
function plantArt(p){if(p.type==='tomato')return '<img src="assets/cherry-tomato.png" alt="A cherry tomato plant with ripe red tomatoes in a cream ceramic pot">';if(p.type==='lily')return '<img src="assets/peace-lily.png" alt="A flowering peace lily in a cream ceramic pot">';
 const leaf=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-43-5-50-52-20-68 8-82 28-48 0 0" fill="#4a7838"/><path d="M0-3-15-56" stroke="#86a25a" stroke-width="1.4" fill="none"/></g>`;
 const head=p.type==='rose'?`<g fill="#c98788"><circle cx="78" cy="48" r="18"/><circle cx="125" cy="34" r="16"/><circle cx="149" cy="65" r="17"/></g><g fill="#e3aeb0"><circle cx="78" cy="48" r="9"/><circle cx="125" cy="34" r="8"/><circle cx="149" cy="65" r="8"/></g>`:'';
 const leaves=p.type==='monstera'?`${leaf(103,120,-22,1.4)}${leaf(115,110,45,1.35)}${leaf(110,80,-65,.85)}${leaf(120,64,50,.85)}${leaf(105,140,-80,.85)}`:`${leaf(111,125,-55,.85)}${leaf(112,100,-15,.9)}${leaf(116,91,55,.95)}${leaf(127,135,60,.9)}${leaf(96,150,-75,.8)}${leaf(123,150,95,.85)}${leaf(110,72,15,.7)}`;
 return `<svg viewBox="0 0 220 220" role="img" aria-label="Decorative plant illustration"><ellipse cx="111" cy="205" rx="52" ry="7" fill="#71835a" opacity=".12"/><path d="M109 167 112 55M110 163 75 90M113 158l39-67" stroke="#50703a" stroke-width="3" fill="none"/>${leaves}${head}<path d="M70 151h82l-9 46q-30 16-64 0Z" fill="#e5d8bc"/><ellipse cx="111" cy="152" rx="41" ry="8" fill="#d4c4a4"/><ellipse cx="111" cy="152" rx="34" ry="5" fill="#5b4931"/><path d="M80 166h61M83 183h55" stroke="#d5c6a8" stroke-width="1"/></svg>`;
}
function plantCard(p){return `<button class="plant-card" data-action="plant" data-id="${escapeHTML(p.id)}"><div class="plant-art ${escapeHTML(p.type)}">${plantArt(p)}</div><div class="plant-card-body"><h3>${escapeHTML(p.name)}</h3><p class="plant-location">${escapeHTML(p.location)}</p><div class="plant-card-status">${badge(p)}<span class="plant-moisture">${icon('drop')}${p.moisture}%</span></div></div></button>`;}
function boxCard(){return `<article class="box-card"><div class="box-card-head"><div class="box-illustration">${icon('box')}<i></i></div><span class="tiny-status ${state.box?'connected':''}"><i></i>${state.box?'Demo connected':'Not connected'}</span></div><h2>Your BioGrow box</h2><p>${state.box?'Your demo box is ready. Start a soil check to refresh your garden.':'A little box. A closer connection.<br>Connect to start checking your soil.'}</p><button class="primary full" data-action="${state.box?'sense':'connect'}" ${state.scanning?'disabled':''}>${icon(state.box?'signal':'bluetooth')}${state.scanning?'Checking your soil…':state.box?'Start soil check':'Connect to box'}</button><p class="helper">${state.box?'Simulated connection & readings':'Try the connection with a demo box'}</p></article>`;}
function home(){const p=state.plants[0],dry=state.plants.filter(needsWater);return `<div class="garden-grid"><article class="hero-card"><div class="hero-visual">${plantArt(p)}<span class="hero-chip">${icon('sun')}YOUR GREEN SPOT</span><div class="plant-nameplate"><div><h2>${escapeHTML(p.name)}</h2><p>${escapeHTML(p.location)} · Your featured plant</p></div>${badge(p)}</div></div><div class="hero-readings"><div class="metric-heading"><span>Soil moisture</span><strong class="metric-number">${p.moisture}<small>%</small></strong></div><div class="meter ${needsWater(p)?'warning':''}" role="meter" aria-label="Example soil moisture" aria-valuenow="${p.moisture}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p.moisture}%"></span></div><p class="metric-caption">${icon(needsWater(p)?'drop':'check')}${needsWater(p)?'A little water would help.':'No watering needed right now.'}</p><p class="reading-footer">${icon('signal')}${state.lastScan?'Demo reading · '+new Date(state.lastScan).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'Example reading'} · ${state.box?'Demo box connected':'Box not connected'}</p></div></article><div class="right-column">${boxCard()}<article class="care-card"><div class="care-card-top">${icon(dry.length?'drop':'leaf')}A LITTLE HEADS-UP</div><h3>${dry.length?escapeHTML(dry[0].name)+' could use a drink.':'A happy little garden.'}</h3><p>${dry.length?'The example soil reading is low. Give it a check before watering.':'Your plants’ example soil readings are in their target range.'}</p><button class="text-button" data-action="${dry.length?'plant':'alerts'}" ${dry.length?'data-id="'+escapeHTML(dry[0].id)+'"':''}>${dry.length?'Take a look':'View alerts'}</button></article></div></div><div class="section-title"><h2>Your plants<small>${state.plants.length} growing friends</small></h2><button class="text-button" data-action="add">${icon('plus')}Add a plant</button></div><div class="plant-grid">${state.plants.slice(1).map(plantCard).join('')||'<p class="empty-state">Add another plant to grow your garden.</p>'}</div>`;}
function plants(){return `<div class="section-title" style="margin-top:0"><h2>A little green, everywhere</h2><button class="text-button" data-action="add">${icon('plus')}Add a plant</button></div><div class="plant-grid all-plants">${state.plants.map(plantCard).join('')}<button class="add-card" data-action="add">${icon('plus')}<strong>Make room for one more</strong><span>Add a plant to your garden</span></button></div>`;}
function history(){const events=state.history;return `<article class="wide-card"><h2>Your garden journal</h2><p>Soil checks and small acts of care, all in one place.</p>${events.length?`<ul class="history-list">${events.map(e=>`<li><span class="history-icon">${icon(e.icon)}</span><div><strong>${escapeHTML(e.title)}</strong><p>${escapeHTML(e.detail)}</p></div><time>${new Date(e.time).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time></li>`).join('')}</ul>`:`<div class="empty-state">${icon('history')}Your garden’s story starts here.<br>Connect the demo box and run your first soil check.<br><button class="primary" data-action="connect">${icon('bluetooth')}Connect to box</button></div>`}</article><article class="wide-card"><h2>A little context</h2><p>Readings in this prototype are examples. A production app will show your box’s measurements and trends here. Soil moisture can guide watering; it cannot confirm overall plant health.</p></article>`;}
function profile(){return `<article class="wide-card"><div class="profile-head"><div class="profile-avatar">${icon('sprout')}</div><div><h2 style="margin:0">My little garden</h2><p>${state.plants.length} plants · Stored on this device</p></div></div></article><article class="wide-card"><h2>Care, on your terms</h2><div class="settings-row"><div><h3>Watering alerts</h3><p>Show an in-app alert when a soil reading is below its plant’s threshold.</p></div><button class="toggle" role="switch" aria-label="Watering alerts" aria-checked="${state.alerts}" data-action="toggle-alerts"><span></span></button></div><div class="settings-row"><div><h3>Browser notifications</h3><p>Optional alerts while this prototype is open.<br>Background push needs the production service.</p></div><button class="secondary" data-action="browser-alerts">${state.browserAlerts?'Turn off':'Enable'}</button></div><div class="settings-row"><div><h3>Try a watering alert</h3><p>Preview what happens when the featured plant’s soil gets dry.</p></div><button class="secondary" data-action="test-alert">Preview</button></div></article><article class="wide-card"><h2>Your sensor box</h2><div class="settings-row"><div><h3>${state.box?'Demo box connected':'No box connected'}</h3><p>Real box pairing needs your hardware’s Bluetooth or Wi-Fi interface.</p></div><button class="secondary" data-action="${state.box?'disconnect':'connect'}">${state.box?'Disconnect':'Connect'}</button></div></article>`;}
function render(){const titles={home:['My garden','A little care makes a world of difference.'],plants:['Your plants','Growing friends, each with their own little needs.'],history:['Garden journal','Every little act of care counts.'],profile:['My garden settings','Make plant care feel like second nature.']};const selected=titles[view]||titles.home;$('#page-title').innerHTML=selected[0]+'<span>.</span>';$('#page-subtitle').textContent=selected[1];$('#page-content').innerHTML=({home,plants,history,profile}[view]||home)();
 const items=[['home','home','Home'],['plants','sprout','Plants'],['history','history','History'],['profile','user','Profile']];document.querySelectorAll('.desktop-nav,.bottom-nav').forEach(nav=>nav.innerHTML=items.map(([id,i,label])=>`<a href="#${id}" class="nav-item ${view===id?'active':''}" ${view===id?'aria-current="page"':''}>${icon(i)}${label}</a>`).join(''));document.querySelectorAll('.notification-dot').forEach(el=>el.hidden=!state.alerts||!state.plants.some(needsWater));hydrateIcons();}
function hydrateIcons(){document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
function openModal(html){clearTimeout(modalTimer);$('#modal-content').innerHTML=html;hydrateIcons();if(!$('#modal').open)$('#modal').showModal();}
function closeModal(){clearTimeout(modalTimer);$('#modal').close();}
function log(title,detail,i='leaf'){state.history.unshift({title,detail,icon:i,time:new Date().toISOString()});state.history=state.history.slice(0,50);save();}
function connection(){if(state.box){toast('Your demo box is already connected.');return;}openModal(`<div class="modal-icon">${icon('box')}</div><h2 id="modal-title">Meet your little helper.</h2><p>Connect your BioGrow box to see what’s happening beneath the leaves.</p><div class="modal-step"><span class="step-number">1</span>Place the soil probe into your plant’s soil.</div><div class="modal-step"><span class="step-number">2</span>Switch on your box and keep it nearby.</div><p class="demo-notice">This prototype uses a simulated box. It does not search for or connect to physical hardware.</p><button class="primary full" data-action="find-box">${icon('bluetooth')}Find demo box</button>`);}
function findBox(){openModal(`<div class="modal-icon">${icon('bluetooth')}</div><h2 id="modal-title">Finding your demo box…</h2><div class="spinner"></div><p class="scanning">Getting your garden connected.</p>`);modalTimer=setTimeout(()=>openModal(`<div class="modal-icon">${icon('check')}</div><h2 id="modal-title">A match made in green.</h2><p>Your simulated box is ready to pair.</p><div class="device-found">${icon('box')}<div><strong>BioGrow Box · Demo</strong><p>Simulated device · Ready to connect</p></div></div><button class="primary full" data-action="pair">Connect & start sensing</button><p class="demo-notice">No physical device will be paired. Readings are example values for this prototype.</p>`),900);}
function pair(){state.box=true;log('Demo box connected','Simulated BioGrow box paired with your garden.','box');closeModal();sense();}
function sense(){if(!state.box){connection();return;}if(state.scanning)return;state.scanning=true;render();toast('Demo box is checking your soil…');setTimeout(()=>{state.scanning=false;state.lastScan=new Date().toISOString();log('Soil check completed',state.plants.map(p=>p.name+': '+p.moisture+'%').join(' · ')+' · Demo values','signal');render();const dry=state.plants.filter(needsWater);if(dry.length&&state.alerts){toast(dry.map(p=>p.name).join(', ')+' may need watering.');notify(dry[0]);}else toast('Your demo soil readings are up to date.');},1500);}
function notify(p){if(state.browserAlerts&&'Notification'in window&&Notification.permission==='granted'){try{new Notification('A little care for '+p.name,{body:'Demo alert: soil moisture is '+p.moisture+'%. Check the soil before watering.',icon:'assets/icon.svg'});}catch{toast('Watering alert is available in the app.');}}}
function plantDetail(id){const p=state.plants.find(p=>p.id===id);if(!p)return;openModal(`<div class="detail-art">${plantArt(p)}</div><h2 id="modal-title">${escapeHTML(p.name)}</h2><p>${p.species?escapeHTML(p.species)+' · ':''}${escapeHTML(p.location)}</p><div class="detail-metrics"><div class="metric-heading"><span>Example soil moisture</span><strong class="metric-number">${p.moisture}<small>%</small></strong></div><div class="meter ${needsWater(p)?'warning':''}"><span style="width:${p.moisture}%"></span></div><p>${needsWater(p)?'Below your alert threshold. Check the soil before watering.':'Within your example target range. No water needed right now.'}</p></div><div class="button-stack"><button class="primary full" data-action="water" data-id="${escapeHTML(p.id)}">${icon('drop')}I watered this plant</button><button class="secondary full" data-action="threshold" data-id="${escapeHTML(p.id)}">Set watering alert · Below ${p.threshold}%</button></div><p class="detail-note">Example readings only. Soil moisture does not diagnose leaf or flower health. Recording watering adds a journal entry; run a soil check on your real box to confirm moisture.</p>`);}
function water(id){const p=state.plants.find(p=>p.id===id);if(!p)return;log(p.name+' was watered','Care recorded manually. Last example moisture: '+p.moisture+'%.','drop');closeModal();render();toast('A little love recorded for '+p.name+'.');}
function threshold(id){const p=state.plants.find(p=>p.id===id);if(!p)return;openModal(`<div class="modal-icon">${icon('drop')}</div><h2 id="modal-title">A timely little reminder.</h2><p>Choose when ${escapeHTML(p.name)} should appear in your watering alerts. The default is an example; calibrate thresholds for your plant and sensor.</p><form id="threshold-form" data-id="${escapeHTML(p.id)}"><label class="field">Alert when soil moisture falls below <output id="threshold-value">${p.threshold}%</output><input type="range" name="threshold" min="5" max="80" step="1" value="${p.threshold}"></label><button class="primary full" type="submit">Save watering alert</button></form>`);}
function addPlant(){openModal(`<div class="modal-icon">${icon('sprout')}</div><h2 id="modal-title">Room for one more.</h2><p>Find your plant among 100 common favourites.</p><form id="add-form"><label class="field">Plant name<input name="name" placeholder="e.g. My cherry tomato" maxlength="40" required></label><label class="field">Find a plant<input id="plant-search" type="search" placeholder="Search by name, e.g. basil" autocomplete="off" aria-controls="plant-type"></label><label class="field">Plant type<select id="plant-type" name="plantType" required aria-describedby="plant-results">${plantTypeOptions()}</select></label><p id="plant-results" class="detail-note" role="status" aria-live="polite">100 plants in 6 groups. You can also choose Other plant.</p><label class="field">Where it lives<input name="location" placeholder="e.g. Balcony" maxlength="50" required></label><p class="demo-notice">Your new plant starts with an example reading of 45%. Assigning a physical sensor will be part of real box setup.</p><button type="submit" class="primary full">${icon('plus')}Add to my garden</button></form>`);}
function alerts(){const dry=state.plants.filter(needsWater);openModal(`<div class="modal-icon">${icon('bell')}</div><h2 id="modal-title">A little heads-up.</h2><p>${state.alerts?'Your plants’ watering reminders, all in one place.':'Watering alerts are switched off in your profile.'}</p>${state.alerts&&dry.length?dry.map(p=>`<article class="alert-row"><h3>${escapeHTML(p.name)} may need watering</h3><p>Example soil moisture is ${p.moisture}%, below your ${p.threshold}% alert threshold. Check the soil first.</p><button class="primary" data-action="plant" data-id="${escapeHTML(p.id)}">Take a look</button></article>`).join(''):`<div class="empty-state">${icon('check')}${state.alerts?'All caught up. Your example readings are in range.':'Turn alerts on to see watering reminders.'}</div>`}<p class="demo-notice">Demo notifications based on example readings. Real alerts need sensor data from your box.</p>`);}
async function browserAlerts(){if(state.browserAlerts){state.browserAlerts=false;save();render();toast('Browser notifications turned off.');return;}if(!('Notification'in window)){toast('This browser does not support notifications. In-app alerts are available.');return;}try{const permission=await Notification.requestPermission();state.browserAlerts=permission==='granted';save();render();toast(state.browserAlerts?'Notifications enabled while the prototype is open.':'Browser permission was not granted. In-app alerts are still available.');}catch{toast('Use in-app alerts in this browser.');}}
document.addEventListener('click',e=>{const button=e.target.closest('[data-action]');if(!button)return;const id=button.dataset.id;switch(button.dataset.action){case'connect':connection();break;case'find-box':findBox();break;case'pair':pair();break;case'sense':sense();break;case'plant':plantDetail(id);break;case'water':water(id);break;case'threshold':threshold(id);break;case'add':addPlant();break;case'alerts':alerts();break;case'toggle-alerts':state.alerts=!state.alerts;save();render();break;case'browser-alerts':browserAlerts();break;case'disconnect':state.box=false;log('Demo box disconnected','Reconnect to run another demo soil check.','box');render();toast('Demo box disconnected.');break;case'test-alert':state.plants[0].moisture=18;log('Dry-soil alert previewed',state.plants[0].name+': 18% · Simulated reading','bell');render();if(state.alerts){alerts();notify(state.plants[0]);}else toast('Demo reading changed to 18%. Turn on watering alerts to preview the reminder.');break;}});
document.addEventListener('submit',e=>{if(e.target.id==='add-form'){e.preventDefault();const form=new FormData(e.target),name=String(form.get('name')).trim(),location=String(form.get('location')).trim();if(!name||!location){toast('Please enter a plant name and location.');return;}const plantType=String(form.get('plantType')),choice=plantCatalog.find(p=>p.id===plantType);if(!choice&&plantType!=='other'){toast('Please choose a plant type.');return;}const p={id:crypto.randomUUID(),name,location,type:choice?choice.art:'basil',speciesId:choice?choice.id:'other',species:choice?choice.name:'Other plant',moisture:45,threshold:30};state.plants.push(p);log(name+' joined your garden',location+' · Example starting reading: 45%.','sprout');closeModal();render();toast(name+' is part of your garden.');}if(e.target.id==='threshold-form'){e.preventDefault();const p=state.plants.find(p=>p.id===e.target.dataset.id);if(!p)return;p.threshold=Number(new FormData(e.target).get('threshold'));save();closeModal();render();toast('Watering reminder updated for '+p.name+'.');}});
document.addEventListener('input',e=>{if(e.target.name==='threshold')$('#threshold-value').textContent=e.target.value+'%';if(e.target.id==='plant-search')filterPlantTypes(e.target.value);});
$('#close-modal').addEventListener('click',closeModal);$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const r=$('#modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});$('#modal').addEventListener('cancel',()=>clearTimeout(modalTimer));document.querySelectorAll('.notifications-button').forEach(b=>b.addEventListener('click',alerts));
function route(){view=location.hash.slice(1)||'home';if(!['home','plants','history','profile'].includes(view))view='home';render();window.scrollTo(0,0);}window.addEventListener('hashchange',route);route();
