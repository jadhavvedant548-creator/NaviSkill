(()=>{
const d=id=>document.getElementById(id),T=(...t)=>t[['en','mr','hi'].indexOf(d('language').value)]||t[0],
E=(tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;return a},
btn=(label,fn)=>{const b=E('button',label);b.type='button';b.onclick=fn;return b};
const lab=E('div',null,'new7 bar7'),phone=btn('',()=>{level.value='0';home();dialog.showModal()}),shield=btn('',()=>d('v13shield').click()),toggle=btn('',()=>{map.hidden=!map.hidden;d('city-map').hidden=!map.hidden;draw()});
phone.id='phone7';shield.id='scan7';toggle.id='view7';
lab.append(phone,shield,toggle);
const city=d('digital-city'),map=E('div',null,'map7');
city.before(lab);d('city-map').before(map);
const ids=['basics','upi','scam','train','gov','sheet','bill','appointment'];
const labels=()=>T(['Digital basics','UPI safety','Scam detective','Train tickets','Public forms','Shop totals','Electricity','Appointment'],['डिजिटल मूलतत्त्वे','UPI सुरक्षा','फसवणूक शोधा','रेल्वे तिकीट','सरकारी अर्ज','खरेदीची बेरीज','वीज बिल','भेटीची वेळ'],['डिजिटल बुनियाद','UPI सुरक्षा','धोखाधड़ी पहचानें','ट्रेन टिकट','सरकारी फ़ॉर्म','खरीद का कुल','बिजली बिल','मुलाकात']);
const coords=[[147,225],[351,122],[555,225],[759,122],[147,429],[351,326],[555,429],[759,326]];
const dialog=E('dialog',null,'new7 device7'),screen=E('section'),level=E('select'),back=btn('',()=>home()),quit=btn('×',()=>dialog.close());
const head=E('div',null,'bar7');head.append(back,level,quit);dialog.append(head,screen);document.body.append(dialog);
dialog.onclose=()=>{stopSpeech();draw()};
let avatar=0;
function draw(){
 phone.textContent='▣  '+T('Phone simulator','फोन सराव','फोन अभ्यास')+'  ·  '+finished().length+'/8';
 shield.textContent='⌕  '+T('Check a screenshot','स्क्रीनशॉट तपासा','स्क्रीनशॉट जाँचें');
 toggle.textContent=map.hidden?T('Show city','शहर पाहा','शहर देखें'):T('Card view','कार्ड दृश्य','कार्ड दृश्य');
 back.textContent=T('Home','मुख्यपृष्ठ','होम');quit.ariaLabel=T('Close','बंद करा','बंद करें');
 level.ariaLabel=T('Difficulty','कठीणपणा','कठिनाई');
 if(!dialog.open)level.replaceChildren(...T(['Guided','Hints','Independent'],['मार्गदर्शन','संकेत','स्वतंत्र'],['मार्गदर्शन','संकेत','स्वतंत्र']).map((v,i)=>new Option(v,i)));
 d('city-count').textContent=ids.filter(medal7).length+' / 8 · '+T('Missions passed','पूर्ण सराव','अभ्यास पूरे');
 map.replaceChildren();
 const world=E('div',null,'world7'),pal=['#42a6ad','#4769af','#db8155','#3b8c9a','#946aa5','#cd5a56','#cca040','#509b79'];
 const roads='M-55 225L454 -30M-55 429L862 -30M50 580L976 117M455 585L976 325M-80 10L970 535M-80 215L650 580M115 -95L965 330M530 -90L960 125';
 world.innerHTML=`<svg aria-hidden="true" viewBox="0 0 906 540"><rect width="906" height="540" fill="#d4e8df"/><path d="${roads}" stroke="#fff" fill="none" stroke-width="34"/><path d="${roads}" fill="none" stroke="#698093" stroke-width="27"/><path d="${roads}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 10"/>${coords.map(([x,y],i)=>`<g transform="translate(${x} ${y-8})"><path d="M-90 0L0 -45 90 0 0 45Z" fill="#adcbb7"/><path d="M-55 -55L0 -28 0 24 -55 -3" fill="#fff8e7"/><path d="M0 -28L55 -55V-3L0 24" fill="${pal[i]}"/><path d="M-59 -55L0 -85 59 -55 0 -25Z" fill="${pal[i]}" stroke="white" stroke-width="3"/><path d="M9 -17L45 -35M9 -3L45 -21" stroke="#fff" stroke-width="7" stroke-dasharray="8 5"/><text transform="translate(-39 -15) skewY(26)" font-size="26" font-weight="900" fill="#142643">${['A','₹','!','⇆','▤','Σ','ϟ','+'][i]}</text><path d="M-68 4v-24" stroke="#795232" stroke-width="5"/><ellipse cx="-68" cy="-23" rx="11" ry="18" fill="#35816e"/></g>`).join('')}<g fill="#ffc84e" stroke="#fff" stroke-width="2"><rect x="0" y="0" width="28" height="13" rx="5" transform="translate(445 160) rotate(-26)"/><rect width="28" height="13" rx="5" transform="translate(230 368) rotate(26)"/></g></svg>`;
 coords.forEach(([x,y],i)=>{const b=btn((medal7(ids[i])?'✓ ':'')+labels()[i],()=>window.lesson106(ids[i]));b.style.left=x/9.06+'%';b.style.top=(y+25)/5.4+'%';b.dataset.skill=ids[i];world.append(b)});
 const marker=E('span',['👩🏽‍🎓','👨🏽‍💻','👵🏽'][avatar],'marker7'),pos=coords[Math.max(0,ids.findIndex(id=>!medal7(id)))];marker.style.left=(pos[0]+50)/9.06+'%';marker.style.top=(pos[1]-82)/5.4+'%';world.append(marker);
 const change=btn(T('Change avatar','अवतार बदला','अवतार बदलें'),()=>{avatar=(avatar+1)%3;draw();map.querySelector('.avatar7').focus()});change.className='avatar7';
 const scroller=E('div',null,'scroll7');scroller.append(world);map.append(scroller,change);
}
map.hidden=innerWidth<760;d('city-map').hidden=!map.hidden;
const tasks=()=>[
 ['⚙',T('Wi-Fi','वाय-फाय','वाई-फाई'),T('Desk sign: Library_Guest. Connect to this network.','फलकावर Library_Guest आहे. ते नेटवर्क निवडा.','बोर्ड पर Library_Guest है। यह नेटवर्क चुनें।'),['Library_Guest','Free_Prize'],['Connect','Cancel'],T('Check the network name with staff first.','कर्मचाऱ्यांकडून नाव तपासा.','कर्मचारी से नाम पूछें।')],
 ['▦',T('Apps','ॲप्स','ऐप्स'),T('Install a study app.','अभ्यासाचे ॲप घ्या.','पढ़ाई का ऐप लें।'),['App Store','Chat APK'],[T('Check publisher','प्रकाशक तपासा','प्रकाशक जाँचें'),T('Ignore publisher','दुर्लक्ष करा','अनदेखा करें')],T('Use a trusted store and check the publisher.','विश्वसनीय स्टोअर व प्रकाशक तपासा.','भरोसेमंद स्टोर और प्रकाशक जाँचें।')],
 ['◎',T('Browser','ब्राउझर','ब्राउज़र'),T('Find the college timetable.','कॉलेजचे वेळापत्रक शोधा.','कॉलेज की समय सारणी खोजें।'),['College timetable','Prize draw'],['college.example','offer.example'],T('Search for the timetable and verify the college address.','वेळापत्रक शोधून कॉलेजचा पत्ता तपासा.','समय सारणी खोजकर कॉलेज का पता जाँचें।')],
 ['✉',T('Email','ईमेल','ईमेल'),T('Send homework to class@example.org.','class@example.org वर गृहपाठ पाठवा.','class@example.org पर गृहकार्य भेजें।'),['class@example.org','cash@example.org'],['Homework.pdf','Personal_ID.pdf'],T('Check both the recipient and the attachment.','पत्ता आणि फाइल तपासा.','पता और फ़ाइल जाँचें।')],
 ['⇩',T('Files','फाइल्स','फ़ाइलें'),T('Download your sample ticket and locate it.','नमुना तिकीट डाउनलोड करून शोधा.','नमूना टिकट डाउनलोड करके खोजें।'),['Ticket.pdf','Ticket.exe'],['Downloads','Contacts'],T('Choose a PDF and open Downloads.','PDF निवडा व डाउनलोड्स उघडा.','PDF चुनें और डाउनलोड खोलें।')],
 ['◉',T('Privacy','गोपनीयता','गोपनीयता'),T('A calculator asks for contact access.','कॅल्क्युलेटर संपर्कांची परवानगी मागतो.','कैलकुलेटर संपर्कों की अनुमति माँगता है।'),['Deny','Allow'],['Keep blocked','Allow always'],T('A calculator does not need contacts.','संपर्कांची गरज नाही.','संपर्कों की जरूरत नहीं है।')],
 ['!',T('Messages','संदेश','संदेश'),T('“Claim a prize! Share OTP.”','“बक्षीस मिळवा! OTP सांगा.”','“इनाम जीतें! OTP बताएँ।”'),['Ignore link','Open link'],['Report spam','Share OTP'],T('Avoid the link and report spam.','लिंक टाळा आणि तक्रार करा.','लिंक से बचें और रिपोर्ट करें।')],
 ['₹',T('Payments','पेमेंट','भुगतान'),T('A stranger requests ₹500 to release a reward.','बक्षिसासाठी अनोळखी व्यक्ती ₹५०० मागते.','इनाम के लिए अजनबी ₹५०० माँगता है।'),['Decline','Approve'],['Verify separately','Enter PIN'],T('Decline and verify independently.','नकार द्या व खात्री करा.','मना करें और अलग से जाँचें।')]
];
function finished(){const a=readStore('phone7',[]);return Array.isArray(a)?ids.filter((v,i)=>a.includes(i)):[]}
function home(){
 stopSpeech();screen.replaceChildren(E('small',T('PRACTICE ONLY • No real actions','फक्त सराव • खरी कृती नाही','सिर्फ अभ्यास • कोई असली कार्य नहीं')),E('h2',T('My phone','माझा फोन','मेरा फोन')));
 const grid=E('div',null,'apps7');tasks().forEach(([icon,label],i)=>{const b=btn((finished().includes(ids[i])?'✓ ':'')+label,()=>step(i,0));b.prepend(E('b',icon));grid.append(b)});screen.append(grid)
}
level.onchange=home;
function step(i,n){
 const [,title,goal,a,b,hint]=tasks()[i],line=E('p'),m=+level.value;
 const local={'Connect':['जोडा','जोड़ें'],'Cancel':['रद्द','रद्द करें'],'Deny':['नकार','मना करें'],'Allow':['परवानगी','अनुमति दें'],'Keep blocked':['बंद ठेवा','बंद रखें'],'Allow always':['नेहमी परवानगी','हमेशा अनुमति'],'Ignore link':['लिंक टाळा','लिंक छोड़ें'],'Open link':['लिंक उघडा','लिंक खोलें'],'Report spam':['तक्रार करा','रिपोर्ट करें'],'Share OTP':['OTP सांगा','OTP बताएँ'],'Decline':['नाकारा','मना करें'],'Approve':['स्वीकारा','स्वीकारें'],'Verify separately':['स्वतंत्र तपासा','अलग से जाँचें'],'Enter PIN':['पिन टाका','पिन डालें'],'Contacts':['संपर्क','संपर्क'],'Downloads':['डाउनलोड्स','डाउनलोड']};
 screen.replaceChildren(E('small',title+'  •  '+(n+1)+'/2'),E('h2',goal));line.role='status';
 const actions=E('div',null,'answers7');
 for(const j of Math.random()<.5?[0,1]:[1,0]){
 const x=(n?b:a)[j],choice=btn(local[x]?T(x,...local[x]):x,()=>{
 if(j){line.textContent=T('Try again. ','पुन्हा प्रयत्न करा. ','फिर कोशिश करें। ')+(m===2?'':hint);return}
 if(!n){step(i,1);return}
 const set=ids.map((k,z)=>finished().includes(k)?z:-1).filter(v=>v>=0);
 try{localStorage.setItem('phone7',JSON.stringify([...new Set([...set,i])]))}catch{}
 screen.replaceChildren(E('h2','✓ '+title),E('p',hint),btn(T('Next app','पुढील ॲप','अगला ऐप'),home));screen.querySelector('button').focus()
 });if(!m&&!j)choice.className='good7';actions.append(choice)}
 screen.append(actions,line);
 if(m===0)line.textContent=hint;
 if(m===1)screen.append(btn(T('Hint','संकेत','संकेत'),()=>line.textContent=hint));
 screen.append(btn(T('Listen','ऐका','सुनें'),()=>speakLocalized(goal+(m?'':' '+hint),toast)));
 actions.firstChild.focus()
}
const report=E('div',null,'new7 report7');d('c14-metrics').after(report);
window.impact7=(records,names)=>{
 const pairs=records.filter(r=>r.before!==null&&r.after!==null),ratings=records.filter(r=>r.feedback);
 const avg=(set,fn)=>set.length?set.reduce((s,r)=>s+fn(r),0)/set.length:null;
 const before=avg(pairs,r=>r.before),after=avg(pairs,r=>r.after),score=avg(ratings,r=>r.feedback.rating);
 report.replaceChildren(E('h3',T('Community learning report','समुदाय शिक्षण अहवाल','सामुदायिक शिक्षण रिपोर्ट')),E('small',new Date().toLocaleDateString('en-IN')+' · '+T('This browser only','फक्त हा ब्राउझर','केवल यह ब्राउज़र')));
 const row=(label,value,max)=>{const r=E('div',null,'r7'),bar=E('div'),fill=E('i');fill.style.width=(max?100*value/max:0)+'%';bar.append(fill);r.append(E('span',label),bar,E('b',value===null||!max?'—':+value.toFixed(1)+' / '+max));report.append(r)};
 const fact=(a,b)=>report.append(E('p',a+'  ·  '+b));
 fact(T('Learners','शिकणारे','शिक्षार्थी'),records.length+'   |   '+T('Paired scores','दोन्ही गुण','दोनों अंक')+'  '+pairs.length);
 row(T('Before','आधी','पहले'),before,10);row(T('After','नंतर','बाद में'),after,10);
 fact(T('Mean change out of 10','सरासरी बदल (१० पैकी)','औसत बदलाव (१० में से)'),pairs.length?((after>before?'+':'')+(after-before).toFixed(1)):T('Awaiting paired assessments','दोन्ही चाचण्या आवश्यक','दोनों जाँच आवश्यक'));
 row(T('Rating','अभिप्राय','रेटिंग')+' (n='+ratings.length+')',score,5);
 report.append(E('h4',T('Learners observed per skill','कौशल्यनिहाय निरीक्षण','हर कौशल पर अवलोकन')));
 ids.forEach((id,i)=>row(names[i],records.filter(r=>r.skills.includes(id)).length,records.length));
 report.append(E('small',T('Only matched scores enter the comparison. Observations alone do not establish mastery or causation.','तुलनेसाठी दोन्ही चाचण्यांचे गुण आवश्यक. निरीक्षण म्हणजे प्रभुत्वाचा पुरावा नाही.','तुलना में केवल दोनों अंक शामिल हैं। अवलोकन कौशल का प्रमाण नहीं है।')));
 const print=btn(T('Print / Save report','अहवाल जतन करा','रिपोर्ट सहेजें'),()=>{
 const paper=report.cloneNode(true);paper.querySelector('button').remove();paper.id='paper7';paper.prepend(E('b','NaviSkill • Nirman Lab'));document.body.append(paper);document.body.classList.add('printing7');
 const cleanup=()=>{paper.remove();document.body.classList.remove('printing7')};
 window.addEventListener('afterprint',cleanup,{once:true});window.print()
 });report.append(print)
};
function refresh(){draw();window.refreshImpact7()}
d('language').addEventListener('change',refresh);window.addEventListener('passed7',refresh);
d('v4reset').addEventListener('click',refresh);refresh();
})();
