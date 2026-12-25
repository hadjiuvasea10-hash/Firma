const $=id=>document.getElementById(id);
const el=(t,a={},...k)=>{const e=document.createElement(t);for(const[n,v]of Object.entries(a)){if(n.startsWith('on'))e[n]=v;else if(n==='class')e.className=v;else e.setAttribute(n,v)}e.append(...k.filter(x=>x!=null));return e};
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const r2=x=>Math.round((x+Number.EPSILON)*100)/100;
const fmt=x=>r2(x).toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2});
const num=s=>{s=String(s).replace(/\s|lei/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return s===''?NaN:Number(s)};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[„”"'.,]/g,'').replace(/\s+/g,' ').trim();
/* datele vin din cont (window.DATA), pus de auth.js înainte de a încărca app.js */
const store={get:k=>window.DATA[k],set(k,v){window.DATA[k]=String(v);window.saveData(k,String(v))}};
const card=(...k)=>el('section',{class:'card'},...k);
const h2=t=>el('h2',{},t),h3=t=>el('h3',{},t),p=(t,c)=>el('p',c?{class:c}:{},t);
const list=a=>el('ul',{},...a.map(x=>el('li',{},x)));
const table=(head,rows)=>el('div',{class:'scroll'},el('table',{},el('thead',{},el('tr',{},...head.map(h=>el('th',{},h)))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{},String(c))))))));
const fold=(t,...k)=>el('details',{class:'card'},el('summary',{},t),...k);
let uid=0;
const field=(label,node)=>{node.id=node.id||'f'+(++uid);return el('label',{},label,node)};

/* grilă: primul răspuns este corect */
const MC=[
['Ce este firma de exercițiu?','O firmă simulată, cu bani și mărfuri virtuale','O firmă reală condusă de elevi','Un magazin al colegiului','Un program de contabilitate'],
['Cine coordonează rețeaua firmelor de exercițiu?','Centrala Firmelor de Exercițiu','Serviciul Fiscal de Stat','Camera de Comerț','Banca Națională'],
['Care departament recrutează și angajează personalul?','Resurse umane','Marketing','Financiar-contabil','Aprovizionare și desfacere'],
['Care departament face studii de piață și promovare?','Marketing','Resurse umane','Financiar-contabil','Secretariatul'],
['Care departament calculează salariile și impozitele?','Financiar-contabil','Marketing','Aprovizionare și desfacere','Juridic'],
['Care departament caută furnizori și negociază?','Aprovizionare și desfacere (Comercial)','Resurse umane','Financiar-contabil','Marketing'],
['Cine răspunde de contracte și legislație?','Consilierul juridic','Marketerul','Casierul','Agentul comercial'],
['Ce document confirmă vânzarea mărfii?','Factura fiscală','Dispoziția de plată','CV-ul','Pontajul'],
['Cu ce document se primește numerar în casierie?','Dispoziție de încasare','Dispoziție de plată','Act de achiziție','Ordin de angajare'],
['Cu ce document se eliberează numerar din casierie?','Dispoziție de plată','Dispoziție de încasare','Factură fiscală','Scrisoare de ofertă'],
['Cu ce document cumperi de la o persoană fizică?','Act de achiziție','Factură de ofertă','Ordin de plată','Fișa postului'],
['Ce document arată atribuțiile unui angajat?','Fișa postului','Statul de plată','Tabelul de pontaj','Organigrama'],
['Ce arată organigrama?','Structura organizatorică','Veniturile lunare','Stocul de marfă','Lista clienților'],
['Ce document ține evidența timpului lucrat?','Tabelul de pontaj','Fișa postului','Regulamentul intern','Catalogul'],
['Ce analizează SWOT?','Puncte forte, puncte slabe, oportunități, amenințări','Venituri, cheltuieli, profit, pierdere','Produs, preț, plasare, promovare','Stoc, vânzări, achiziții, plăți'],
['Care sunt cei 4 P din mixul de marketing?','Produs, preț, plasare, promovare','Plan, personal, profit, piață','Produs, profit, publicitate, plată','Preț, personal, proces, producție'],
['Ce parte din planul de afaceri arată sursele de finanțare?','Planul financiar','Planul de marketing','Descrierea produsului','Pagina de titlu'],
['Care este cota standard a TVA?','20%','12%','8%','9%'],
['Ce înseamnă B2B?','Vânzare între firme','Vânzare către persoane fizice','Vânzare de la bancă la client','Vânzare doar online']];
const GAP=[
['Firma de exercițiu este o firmă ……, care imită activitatea uneia reale.',['simulata','virtuala']],
['Rețeaua firmelor de exercițiu este condusă de …… Firmelor de Exercițiu.',['centrala']],
['Structura firmei se reprezintă grafic prin …….',['organigrama']],
['Atribuțiile unui post sunt descrise în fișa …….',['postului']],
['Vânzarea mărfii se documentează prin …… fiscală.',['factura']],
['Numerarul primit în casierie se înregistrează prin dispoziția de …….',['incasare']],
['Numerarul eliberat din casierie se înregistrează prin dispoziția de …….',['plata']],
['Cumpărarea de la o persoană fizică se face prin act de …….',['achizitie']],
['Cota standard a TVA este de …… %.',['20']],
['Contribuția medicală reținută din salariu este de …… %.',['9']],
['Impozitul pe venit din salariu este de …… %.',['12']],
['Candidatul la un post depune un …… și o scrisoare de intenție.',['cv']],
['Mixul de marketing include produsul, prețul, plasarea și …….',['promovarea','promovare']],
['Analiza punctelor forte și slabe se numește analiza …….',['swot']]];
const PAIRS=[
[['Dispoziție de încasare','numerar primit în casierie'],['Dispoziție de plată','numerar eliberat din casierie'],['Factură fiscală','vânzarea mărfii'],['Act de achiziție','cumpărare de la persoană fizică'],['Fișa postului','atribuțiile angajatului']],
[['Resurse umane','recrutare și angajare'],['Marketing','studii de piață și promovare'],['Financiar-contabil','salarii și impozite'],['Aprovizionare și desfacere','furnizori și vânzări'],['Secretariat','corespondență și arhivă']],
[['CV','parcursul candidatului'],['Organigramă','structura firmei'],['Pontaj','timpul lucrat'],['Regulament intern','regulile din firmă'],['Catalog','produsele oferite']],
[['B2B','vânzare către firme'],['B2C','vânzare către persoane'],['TVA','taxă pe valoarea adăugată'],['Profit','venituri minus cheltuieli'],['SWOT','analiza situației firmei']]];
const FUNC={'Aprovizionare și desfacere (Comercial)':'Studiază cererea și oferta, caută furnizori, cumpără și vinde, negociază, stabilește prețuri, ține evidența stocului, scrie oferte și comenzi.',
'Resurse umane':'Planifică personalul, recrutează, selectează și angajează, întocmește fișe de post și pontaj, motivează și instruiește.','Marketing':'Face studii de piață, stabilește produsul, prețul, plasarea și promovarea, pregătește materiale publicitare și catalogul.',
'Financiar-contabil':'Înregistrează operațiunile, face încasări și plăți, calculează salarii, impozite și taxe, întocmește dări de seamă.','Secretariat și juridic':'Corespondență, arhivă și protocol; contracte și respectarea legislației.'};
const SOL=[
['Vânzările au scăzut în ultima lună. Propune soluții.',['Cercetare a cererii și a concurenței.','Promoții și reduceri în limita marjei.','Promovare pe rețele sociale.','Contactarea clienților vechi și a altor firme de exercițiu.']],
['Marfa cerută nu mai este în stoc. Propune soluții.',['Comandă urgentă la furnizor.','Furnizor de rezervă.','Anunțarea clientului și termen nou.','Stabilirea unui stoc minim.']],
['Un client nu achită factura la timp. Propune soluții.',['Reamintire scrisă cu numărul facturii.','Stabilirea unui termen sau a eșalonării.','Avans la comenzile următoare.','Penalități prevăzute în contract.']],
['Firma este nouă și puțin cunoscută. Propune soluții.',['Eveniment de lansare și ofertă de lansare.','Catalog trimis altor firme de exercițiu.','Pagini pe rețele sociale.','Participare la târguri.']],
['Angajații întârzie cu sarcinile. Propune soluții.',['Sarcini clare, cu responsabil și termen.','Ședințe scurte de control.','Instruire.','Motivare și recunoașterea rezultatelor.']]];
const AD=[
['Firma de exercițiu ca metodă de învățare',['Leagă teoria de practică','Dezvoltă lucrul în echipă','Greșelile nu au urmări reale','Competențe de contabilitate și IT'],['Banii și mărfurile sunt virtuale','Riscul real nu se simte','Depinde de implicarea fiecăruia']],
['Societatea cu răspundere limitată (SRL)',['Răspundere limitată la aport','Administrare simplă','Pot intra asociați noi'],['Formalități de înregistrare','Obligații contabile','Credit mai greu la început']],
['Vânzarea online',['Ajunge la mulți clienți','Comenzi la orice oră','Promovare ieftină'],['Clientul nu vede produsul','Costuri de livrare','Concurență mare']],
['Lucrul în echipă',['Sarcinile se împart','Idei mai multe','Învățare reciprocă'],['Conflicte','Muncă inegală','Decizii mai lente']],
['Creditul bancar',['Bani disponibili imediat','Permite dezvoltarea'],['Dobândă','Garanții cerute','Risc de neplată']]];
const PQ=[
['Ce părți are un plan de afaceri?','Pagina de titlu, rezumatul, scopul și obiectivele, analiza SWOT, produsul, planul de marketing, planul operațional și de resurse umane, planul financiar, riscurile.'],
['Ce conține planul de marketing?','Piața țintă, concurența, produsul, prețul, plasarea, promovarea și bugetul.'],
['Ce conține planul financiar?','Capitalul de pornire, sursele de finanțare (proprii și împrumutate), veniturile, cheltuielile, profitul.'],
['Ce contribuție are departamentul Comercial la planul de afaceri?','Furnizorii, sortimentul, prețurile, clienții, canalele de vânzare și prognoza vânzărilor.'],
['Ce sunt obiectivele unei firme?','Rezultate concrete, măsurabile și cu termen, de exemplu 50 de comenzi în 6 luni.'],
['Care sunt etapele înființării firmei de exercițiu?','Ideea de afaceri, forma de organizare și organigrama, actele și înregistrarea la Centrală, denumirea, sloganul și logo-ul, regulamentul intern, planul de afaceri, lansarea.']];
const LQ=[
['Cine înregistrează firma de exercițiu? (Centrala …)',['Centrala Firmelor de Exercițiu','firmelor de exercitiu','cfem']],
['Ce reprezintă grafic structura firmei?',['organigrama']],
['Ce frază scurtă de promovare are firma?',['slogan','sloganul']],
['Ce semn grafic identifică firma?',['logo','logoul','logo-ul']]];

/* componente */
function quiz(q,done){const [t,...o]=q;const fb=p('','mut');const box=card(h3(t));let used=false;
shuffle(o).forEach(x=>box.append(el('button',{class:'opt',onclick:e=>{if(used)return;used=true;const good=x===o[0];e.currentTarget.classList.add(good?'ok':'bad');if(!good)[...box.querySelectorAll('.opt')].find(b=>b.textContent===o[0]).classList.add('ok');fb.textContent=good?'Corect.':'Corect era: '+o[0];done&&done(good)}},x)));box.append(fb);return box}
function textCheck(label,accept,done){const i=el('input',{type:'text',autocomplete:'off'}),fb=p('','mut');
const check=()=>{const good=accept.some(a=>norm(a)===norm(i.value));i.className=good?'ok':'bad';fb.textContent=good?'Corect.':'Răspuns: '+accept[0];done&&done(good)};
return card(field(label,i),el('button',{onclick:check},'Verifică'),fb)}
function matching(set,done){const vals=shuffle(set.map(x=>x[1])),fb=p('','mut');const sels=set.map(()=>el('select',{},el('option',{value:''},'Alege…'),...vals.map(v=>el('option',{},v))));
return card(h3('Potrivește coloana A cu coloana B'),...set.map((x,i)=>field(x[0],sels[i])),el('button',{onclick:()=>{let n=0;sels.forEach((s,i)=>{const g=s.value===set[i][1];s.className=g?'ok':'bad';if(g)n++});fb.textContent=n+' din '+set.length+(n<set.length?'. Perechi corecte: '+set.map(x=>x.join(' – ')).join('; '):' corecte.');done&&done(n===set.length)}},'Verifică'),fb)}
function open(q,model,done){const t=el('textarea',{rows:'4'});const ans=el('div',{},...model);ans.hidden=true;
const self=el('div',{class:'row'},el('button',{onclick:e=>{e.currentTarget.classList.add('ok');done&&done(true)}},'Am știut'),el('button',{onclick:e=>{e.currentTarget.classList.add('bad');done&&done(false)}},'Mai repet'));self.hidden=true;
return card(h3(q),field('Scrie răspunsul tău',t),el('button',{class:'cta',onclick:()=>{ans.hidden=false;self.hidden=!done}},'Arată răspunsul model'),ans,self)}
const solQ=(x,d)=>open(x[0],[list(x[1])],d);
const adQ=(x,d)=>open(x[0]+': avantaje și dezavantaje',[h3('Avantaje'),list(x[1]),h3('Dezavantaje'),list(x[2])],d);
const funQ=(k,d)=>open('Ce funcție are departamentul '+k+'? Dă exemple din semestrul 1.',[p(FUNC[k]),p('Adaugă 2–3 activități pe care le-ai făcut tu în semestrul 1.')].filter(Boolean),d);

function sales(done){const rows=pick(GOODS,3).map(x=>({n:x[1],q:rnd(2,15),u:x[2]}));
const total=r2(rows.reduce((s,r)=>s+r.q*r.u,0)),net=r2(total/1.2),tva=r2(total-net);
return calc('Calculează vânzările',table(['Produs','Cant.','Preț cu TVA'],rows.map(r=>[r.n,r.q,r.u])),[['Vânzări cu TVA',total],['Vânzări fără TVA',net],['TVA 20%',tva]],['Total cu TVA = '+rows.map(r=>r.q+' × '+r.u).join(' + ')+' = '+fmt(total),'Fără TVA = '+fmt(total)+' ÷ 1,2 = '+fmt(net),'TVA = '+fmt(total)+' − '+fmt(net)+' = '+fmt(tva)],done)}
function salary(brut,done){const cam=r2(brut*.09),base=r2(Math.max(0,brut-cam-2475)),ipv=r2(base*.12),net=r2(brut-cam-ipv);
return calc('Salariu brut: '+fmt(brut)+' lei (scutire 2.475 lei pe lună)',null,[['CAM 9%',cam],['Venit impozabil',base],['Impozit pe venit 12%',ipv],['Salariu net',net]],['CAM = '+fmt(brut)+' × 9% = '+fmt(cam),'Venit impozabil = '+fmt(brut)+' − '+fmt(cam)+' − 2.475 = '+fmt(base),'Impozit = '+fmt(base)+' × 12% = '+fmt(ipv),'Net = '+fmt(brut)+' − '+fmt(cam)+' − '+fmt(ipv)+' = '+fmt(net),'Separat, angajatorul plătește CAS 24% = '+fmt(brut*.24)+' (nu se reține din salariu).'],done)}
function calc(title,extra,fields,steps,done){const inp=fields.map(()=>el('input',{inputmode:'decimal',autocomplete:'off'})),sol=el('div',{},el('ol',{},...steps.map(s=>el('li',{},s))));sol.hidden=true;
return card(h3(title),extra,...fields.map((f,i)=>field(f[0],inp[i])),el('button',{class:'cta',onclick:()=>{let all=true;inp.forEach((x,i)=>{const g=Math.abs(num(x.value)-fields[i][1])<=.02;x.className=g?'ok':'bad';all=all&&g});sol.hidden=false;done&&done(all)}},'Verifică'),sol)}

function own(done){const box=el('div'),i=el('input',{inputmode:'decimal',value:store.get('brut')||'16000'});const go=()=>{const b=num(i.value);if(b>0){store.set('brut',i.value);box.replaceChildren(salary(b,done))}};i.onchange=go;go();return el('div',{class:'stack'},field('Salariul tău brut din firmă (lei)',i),box)}
const CL=['FE „Alfa Office” SRL','FE „Verde Market” SRL','FE „Nord Tech” SRL','FE „Dulce Casă” SRL','FE „Sport Plus” SRL'];
const GOODS=[['A01','Hârtie A4, top',96],['A02','Scaun de birou',1440],['A03','Ceai, cutie',60],['A04','Mouse',180],['A05','Tricou',240],['A06','Cafea, kg',300],['A07','Agendă',72]];
function invoice(done){const[se,cl]=pick(CL,2),cf=String(rnd(1000000,9999999))+String(rnd(100000,999999)),ser=pick(['AA','BX','FE','MD'],1)[0],nr=rnd(17,600),data=String(rnd(1,23)).padStart(2,'0')+'.12.2026';
const lines=pick(GOODS,2).map(x=>({c:x[0],n:x[1],q:rnd(2,12),u:x[2]}));lines.forEach(l=>{l.t=r2(l.q*l.u);l.net=r2(l.t/1.2);l.v=r2(l.t-l.net)});
const T=r2(lines.reduce((s,l)=>s+l.t,0)),N=r2(lines.reduce((s,l)=>s+l.net,0)),V=r2(T-N);
const items=[];const txt=(lab,acc)=>{const i=el('input',{autocomplete:'off'});items.push({i,test:()=>acc.some(a=>norm(i.value).includes(norm(a))),sol:lab+': '+acc[0]});return field(lab,i)};
const nb=(lab,val)=>{const i=el('input',{inputmode:'decimal',autocomplete:'off'});items.push({i,test:()=>Math.abs(num(i.value)-val)<=.02,sol:lab+': '+fmt(val)});return field(lab,i)};
const short=x=>x.replace(/FE |SRL|[„”]/g,'').trim();const head=[txt('Furnizor',[short(se)]),txt('Cod fiscal furnizor',[cf]),txt('Cumpărător',[short(cl)]),txt('Seria facturii',[ser]),txt('Numărul facturii',[String(nr)]),txt('Data',[data])];
const body=lines.map((l,k)=>el('div',{class:'card'},h3((k+1)+'. '+l.n+' ('+l.c+') · '+l.q+' buc × '+l.u+' lei cu TVA'),nb('Rând '+(k+1)+': valoare fără TVA',l.net),nb('Rând '+(k+1)+': TVA',l.v),nb('Rând '+(k+1)+': total cu TVA',l.t)));
const foot=[nb('Total fără TVA',N),nb('Total TVA',V),nb('Total de plată',T)];const fb=el('div');
return card(h3('Completează factura fiscală'),p('Date: factura seria '+ser+' nr. '+nr+' din '+data+'. Vânzător: '+se+', cod fiscal '+cf+'. Cumpărător: '+cl+'.'),...head,...body,...foot,el('button',{class:'cta',onclick:()=>{const wrong=items.filter(x=>{const g=x.test();x.i.className=g?'ok':'bad';return!g});fb.replaceChildren(wrong.length?list(wrong.map(x=>x.sol)):p('Factura este corectă.'));done&&done(!wrong.length)}},'Verifică factura'),fb)}

function lesson(){const box=el('div',{class:'stack'});
const start=()=>{const qs=pick(MC,8);let k=0,good=0;const step=()=>{if(k===qs.length){confetti();box.replaceChildren(card(el('div',{class:'score'},good+' / 8'),p(good>5?'Foarte bine!':'Mai încearcă o dată.','mut')),el('button',{class:'cta',onclick:start},'Lecție nouă'));return}
const next=el('button',{class:'cta',onclick:()=>{k++;step()}},'Continuă'),fill=el('div',{style:'width:'+k/8*100+'%'});next.disabled=true;
box.replaceChildren(el('div',{class:'bar'},fill),quiz(qs[k],ok=>{if(ok)good++;next.disabled=false;fill.style.width=(k+1)/8*100+'%'}),next)};step()};start();return box}
/* pagini */
const again=(label,make)=>{const box=el('div');const go=()=>box.replaceChildren(make());go();return el('div',{class:'stack'},box,el('button',{onclick:go},label))};
const V={
'Teorie':()=>{const i=el('input',{type:'text',value:store.get('lansare')||'',placeholder:'ex. 15.10.2026',oninput:e=>store.set('lansare',e.target.value)});
const hero=el('div',{class:'hero'},el('div',{},el('b',{},'Hai la învățat!'),p('Fiecare răspuns corect îți aduce 10 XP.','mut')));
hero.insertAdjacentHTML('afterbegin','<svg class="buddy" viewBox="0 0 100 120" aria-hidden="true"><rect x="10" y="6" width="80" height="108" rx="24" fill="#fff"/><rect x="20" y="18" width="60" height="44" rx="13" fill="#dff1ff"/><g class="eye" fill="#3c3c46"><circle cx="39" cy="35" r="6"/><circle cx="61" cy="35" r="6"/></g><path d="M40 47q10 10 20 0" fill="none" stroke="#3c3c46" stroke-width="3.5" stroke-linecap="round"/><g fill="#ffb800"><circle cx="32" cy="79" r="7"/><circle cx="50" cy="79" r="7"/><circle cx="68" cy="79" r="7"/></g><g fill="#1c8ee0"><circle cx="32" cy="98" r="7"/><rect x="43" y="91" width="32" height="14" rx="7"/></g></svg>');
const path=el('div',{class:'path'},...[['Teste','Teste rapide','--teal','--deep',0],['Deschise','Răspunsuri deschise','--plum','--plum-d',60],['Calcule','Calcule și facturi','--gold','--gold-d',0],['Examen','Proba de examen','--teal','--deep',-60]].map(x=>{const n=el('button',{class:'node',style:'transform:translateX('+x[4]+'px)',onclick:()=>{show(x[0]);window.scrollTo(0,0)}});n.innerHTML='<i style="--c:var('+x[2]+');--d:var('+x[3]+')"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[x[0]]+'"/></svg></i>';n.append(el('b',{},x[1]));return n}));
return[hero,path,card(h3('Firma de exercițiu'),p('O firmă simulată care funcționează ca una reală, cu bani și mărfuri virtuale. Rețeaua este condusă de Centrala Firmelor de Exercițiu.')),
card(h3('Etapele înființării'),el('ol',{},...['Ideea de afaceri','Forma de organizare și organigrama','Actele și înregistrarea la Centrală','Denumire, slogan, logo','Regulament intern','Plan de afaceri','Lansarea firmei'].map(x=>el('li',{},x)))),
card(h3('Lansarea firmei tale'),field('Data lansării (noteaz-o și memoreaz-o)',i)),
h2('Departamente'),el('div',{class:'group'},...Object.entries(FUNC).map(([k,v])=>fold(k,p(v)))),
fold('Documente',table(['Domeniu','Documente'],[['Resurse umane','CV, scrisoare de intenție, fișa postului, ordin de angajare, pontaj'],['Contabilitate','Factură fiscală, ordin de plată, dispoziție de încasare și de plată'],['Comercial','Act de achiziție, scrisoare de ofertă și de comandă'],['Generale','Plan de afaceri, regulament intern, catalog, lista de prețuri']])),
fold('Formule',list(['TVA = preț fără TVA × 20%','Preț fără TVA = preț cu TVA ÷ 1,2','CAM = brut × 9%','Impozit = (brut − CAM − 2.475) × 12%','Net = brut − CAM − impozit']))]},
'Teste':()=>{const box=el('div',{class:'stack'});
const sub={'Grilă':()=>[p('Alege un singur răspuns.','mut'),lesson()],
'Exerciții':()=>[h2('5 spații libere'),again('Alte enunțuri',()=>el('div',{class:'stack'},...pick(GAP,5).map(g=>textCheck(g[0],g[1])))),h2('Potrivire A – B'),again('Alt set',()=>matching(pick(PAIRS,1)[0])),h2('Lansare'),...LQ.map(q=>textCheck(q[0],q[1]))]};
const seg=el('div',{class:'seg'},...Object.keys(sub).map(n=>el('button',{onclick:()=>go(n)},n)));
const go=n=>{[...seg.children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));box.replaceChildren(...sub[n]())};go('Grilă');return[seg,box]},
'Examen':()=>[exam||(exam=makeExam())],
'Deschise':()=>[h2('Funcția departamentului'),...Object.keys(FUNC).map(k=>funQ(k)),h2('Propune soluții'),...SOL.map(x=>solQ(x)),h2('Avantaje și dezavantaje'),...AD.map(x=>adQ(x)),h2('Din planul de afaceri'),...PQ.map(x=>open(x[0],[p(x[1])]))],
'Calcule':()=>[h2('Vânzări'),again('Alte date',()=>sales()),h2('Salariul tău'),own(),h2('Alt salariu'),again('Alt salariu',()=>salary(rnd(14,23)*1000)),h2('Factură'),again('Altă factură',()=>invoice())]
};
const SUBJ=['Alegere multiplă','Funcția departamentului','Spații libere','Potrivire A – B','Propune soluții','Avantaje și dezavantaje','Planul de afaceri','Lansarea firmei','Calculul vânzărilor','Impozitul din salariu','Completarea facturii'];
let exam=null;
function history(){try{return JSON.parse(store.get('exams'))||[]}catch(e){return[]}}
function makeExam(){const box=el('div',{class:'stack'});
const intro=()=>box.replaceChildren(card(h3('Ce este la examen'),el('div',{},...SUBJ.map((t,i)=>el('div',{class:'num'},el('i',{},String(i+1)),el('span',{},t))))),card(h3('Ia cu tine'),p('Calculator, pixuri și maculator.')),el('button',{class:'cta',onclick:run},'Începe examenul'),...(history().length?[card(h3('Rezultatele tale'),table(['Data','Punctaj','Minute'],history().map(x=>[x.d,x.n+' / 11',x.min])))]:[]));
function run(){const res={},got={},d=n=>g=>{res[n]=g};
const q7=pick(PQ,1)[0],q8=pick(LQ,1)[0];
const parts=[quiz(pick(MC,1)[0],d(0)),funQ(pick(Object.keys(FUNC),1)[0],d(1)),
el('div',{class:'stack'},...pick(GAP,5).map((g,i)=>textCheck(g[0],g[1],ok=>{got[i]=ok;if(Object.keys(got).length===5)res[2]=Object.values(got).every(Boolean)}))),
matching(pick(PAIRS,1)[0],d(3)),solQ(pick(SOL,1)[0],d(4)),adQ(pick(AD,1)[0],d(5)),open(q7[0],[p(q7[1])],d(6)),textCheck(q8[0],q8[1],d(7)),sales(d(8)),own(d(9)),invoice(d(10))];
let k=0,t0=Date.now();
const lab=el('p',{class:'mut'}),fill=el('div'),body=el('div',{class:'stack'},...parts),name=h2('');
const prev=el('button',{onclick:()=>go(k-1)},'Înapoi'),next=el('button',{class:'cta',onclick:()=>k<10?go(k+1):end()},'Următorul');
const go=i=>{k=i;parts.forEach((x,j)=>x.hidden=j!==k);lab.textContent='Subiectul '+(k+1)+' din 11';name.textContent=SUBJ[k];fill.style.width=(k+1)/11*100+'%';prev.disabled=!k;next.textContent=k<10?'Următorul':'Finalizează';window.scrollTo(0,0)};
const end=()=>{const n=Object.values(res).filter(Boolean).length,min=Math.max(1,Math.round((Date.now()-t0)/60000));
store.set('exams',JSON.stringify([{d:new Date().toLocaleDateString('ro-RO'),n,min},...history()].slice(0,20)));
box.replaceChildren(card(el('div',{class:'score'},n+' / 11'),p('Timp: '+min+' min. La întrebările deschise te-ai apreciat singur.','mut')),card(el('div',{},...SUBJ.map((t,i)=>el('div',{class:'num'},el('i',{},String(i+1)),el('span',{},t),el('b',{},res[i]===undefined?'—':res[i]?'✓':'✗'))))),el('button',{onclick:()=>{box.replaceChildren(lab,el('div',{class:'bar'},fill),name,body,el('div',{class:'row'},prev,next));go(0)}},'Revezi răspunsurile'),el('button',{class:'cta',onclick:run},'Examen nou'));window.scrollTo(0,0);confetti()};
box.replaceChildren(lab,el('div',{class:'bar'},fill),name,body,el('div',{class:'row'},prev,next));go(0)}
intro();return box}
const ICON={'Teorie':'M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2zM4 20a1 1 0 0 0 1 1h14','Teste':'M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2','Examen':'M12 4 2 9l10 5 10-5zM6 11v5c3 3 9 3 12 0v-5M22 9v6','Deschise':'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3','Calcule':'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 7h8M8 12h1M12 12h0M16 12h0M8 16h1M12 16h0M16 16h0'};
function show(n){$('title').textContent=n;$('app').replaceChildren(...V[n]());[...$('nav').children].forEach(b=>b.setAttribute('aria-current',b.dataset.n===n));store.set('tab',n)}
Object.keys(V).forEach(n=>{const b=el('button',{'data-n':n,onclick:()=>{show(n);window.scrollTo(0,0)}});b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICON[n]+'"/></svg>';b.append(n);$('nav').append(b)});
show(V[store.get('tab')]?store.get('tab'):'Teorie');

function confetti(){for(let i=0;i<60;i++){const c=el('i',{class:'conf',style:'left:'+rnd(0,97)+'%;background:'+['#7c3aed','#1c8ee0','#ffb800','#ff5c9d'][i%4]+';animation-delay:'+rnd(0,700)/1000+'s'});document.body.append(c);setTimeout(()=>c.remove(),3400)}}
let xp=Number(store.get('xp'))||0;const scored=new WeakSet();$('xp').textContent=xp+' XP';
new MutationObserver(m=>{let good=0,bad=0;m.forEach(x=>{const t=x.target,old=(x.oldValue||'').split(' ');if(t.classList.contains('bad')&&!old.includes('bad'))bad++;if(t.classList.contains('ok')&&!old.includes('ok')&&!scored.has(t)){scored.add(t);good++}});
if(!good&&!bad)return;document.querySelectorAll('.toast').forEach(x=>x.remove());
if(!bad){xp+=10;store.set('xp',xp);const b=$('xp');b.textContent=xp+' XP';b.classList.remove('up');void b.offsetWidth;b.classList.add('up')}
const t=el('div',{class:'toast'+(bad?' no':''),role:'status'},bad?'Aproape! Mai încearcă.':'Super! +10 XP');document.body.append(t);setTimeout(()=>t.remove(),1600)}).observe($('app'),{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
