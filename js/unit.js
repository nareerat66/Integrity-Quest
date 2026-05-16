/* UNIT PAGE JS */
const UNIT_DATA = {
  1: {
    title:'บทที่ 1 — รู้จักความซื่อสัตย์', desc:'พื้นฐานคุณธรรมและจริยธรรม', icon:'🏛️',
    cards:[
      {type:'คำนิยาม',icon:'📖',title:'ความซื่อสัตย์คืออะไร?',back:'ความซื่อสัตย์ คือ การประพฤติตรงและจริงใจ ไม่คดโกงหรือหลอกลวงผู้อื่น ทั้งต่อหน้าและลับหลัง'},
      {type:'ตัวอย่าง',icon:'💡',title:'ซื่อสัตย์ในชีวิตประจำวัน',back:'การส่งการบ้านด้วยตัวเอง ไม่ลอกเพื่อน รายงานเงินทอนครบ หรือพบกระเป๋าตกแล้วส่งคืนเจ้าของ'},
      {type:'ประโยชน์',icon:'🌟',title:'ซื่อสัตย์แล้วได้อะไร?',back:'ได้รับความไว้วางใจ สร้างชื่อเสียงที่ดี มีเพื่อนแท้ และอยู่ในสังคมได้อย่างมีศักดิ์ศรี'},
    ],
    levels:[
      {key:'1',name:'ทดสอบความเข้าใจ',desc:'MCQ ความหมายและประเภทของความซื่อสัตย์',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่คำศัพท์',desc:'จับคู่คำกับความหมาย',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'สถานการณ์จำลอง — เลือกทำถูกหรือผิด?',icon:'⚔️',color:'purple',type:'swipe',xp:80},
      {key:'3',name:'เรียงลำดับเรื่อง',desc:'เรียงเหตุการณ์ที่ถูกต้อง',icon:'📋',color:'green',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  },
  2: {
    title:'บทที่ 2 — การทุจริตคืออะไร', desc:'ประเภทและผลกระทบของการทุจริต', icon:'🚫',
    cards:[
      {type:'คำนิยาม',icon:'🔍',title:'ทุจริตหมายความว่า?',back:'การทุจริต คือ การใช้อำนาจหน้าที่หรือตำแหน่งเพื่อประโยชน์ส่วนตัว ผิดกฎหมายหรือผิดจริยธรรม'},
      {type:'ประเภท',icon:'📂',title:'รูปแบบการทุจริต',back:'1. การรับสินบน 2. การยักยอกทรัพย์ 3. การฉ้อโกง 4. การเอื้อประโยชน์พวกพ้อง 5. การปลอมแปลงเอกสาร'},
      {type:'ผลกระทบ',icon:'💥',title:'ทุจริตส่งผลอะไร?',back:'ประเทศเสียหายทางเศรษฐกิจ สาธารณูปโภคด้อยคุณภาพ ประชาชนขาดความเชื่อมั่น และสังคมเสื่อมโทรม'},
    ],
    levels:[
      {key:'1',name:'ประเภทการทุจริต',desc:'MCQ จำแนกประเภทการทุจริต',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่ผลกระทบ',desc:'เชื่อมการทุจริตกับผลที่เกิด',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'แยกแยะพฤติกรรมทุจริต/ไม่ทุจริต',icon:'⚔️',color:'red',type:'swipe',xp:80},
      {key:'3',name:'เรียงเหตุการณ์',desc:'เรียงลำดับการเกิดทุจริต',icon:'📋',color:'green',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  },
  3: {
    title:'บทที่ 3 — กฎหมายป้องกันทุจริต', desc:'กฎหมาย ป.ป.ช. และหน่วยงาน', icon:'⚖️',
    cards:[
      {type:'กฎหมาย',icon:'📜',title:'พ.ร.บ.ป้องกันทุจริต',back:'พระราชบัญญัติประกอบรัฐธรรมนูญว่าด้วยการป้องกันและปราบปรามการทุจริต กำหนดบทลงโทษผู้ทุจริต'},
      {type:'หน่วยงาน',icon:'🏢',title:'ป.ป.ช. คือใคร?',back:'สำนักงานคณะกรรมการป้องกันและปราบปรามการทุจริตแห่งชาติ ทำหน้าที่สอบสวนและดำเนินคดีทุจริต'},
      {type:'สิทธิ',icon:'🤲',title:'ประชาชนแจ้งเบาะแสได้',back:'ประชาชนสามารถแจ้งเบาะแสการทุจริตได้ที่ ป.ป.ช. ผ่านสายด่วน 1205 โดยไม่ต้องเปิดเผยตัวตน'},
    ],
    levels:[
      {key:'1',name:'กฎหมายและบทลงโทษ',desc:'MCQ ความรู้กฎหมายต่อต้านทุจริต',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่หน่วยงาน',desc:'จับคู่หน่วยงานกับหน้าที่',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'ถูกหรือผิด? สถานการณ์กฎหมาย',icon:'⚔️',color:'purple',type:'swipe',xp:80},
      {key:'3',name:'ลำดับกระบวนการ',desc:'เรียงขั้นตอนการแจ้งเบาะแส',icon:'📋',color:'green',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  },
  4: {
    title:'บทที่ 4 — ผลประโยชน์ทับซ้อน', desc:'การระบุและหลีกเลี่ยงความขัดแย้งทางผลประโยชน์', icon:'💡',
    cards:[
      {type:'คำนิยาม',icon:'🔍',title:'ผลประโยชน์ทับซ้อน',back:'เกิดขึ้นเมื่อผลประโยชน์ส่วนตัวของบุคคลมีผลกระทบต่อการตัดสินใจในหน้าที่สาธารณะ'},
      {type:'ตัวอย่าง',icon:'💼',title:'ตัวอย่างในชีวิตจริง',back:'เจ้าหน้าที่จัดซื้อเลือกบริษัทของญาติ, อาจารย์ให้คะแนนพิเศษแก่ลูกตัวเอง, นักการเมืองออกนโยบายเอื้อธุรกิจตัวเอง'},
      {type:'แนวทาง',icon:'✅',title:'วิธีหลีกเลี่ยง',back:'เปิดเผยความสัมพันธ์ที่เกี่ยวข้อง, ถอนตัวออกจากการตัดสินใจ, ปรึกษาผู้บังคับบัญชา'},
    ],
    levels:[
      {key:'1',name:'ระบุความขัดแย้ง',desc:'MCQ ระบุสถานการณ์ผลประโยชน์ทับซ้อน',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่สถานการณ์',desc:'จับคู่สถานการณ์กับการแก้ไขที่ถูกต้อง',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'ทับซ้อน หรือไม่ทับซ้อน?',icon:'⚔️',color:'purple',type:'swipe',xp:80},
      {key:'3',name:'ขั้นตอนการแก้ไข',desc:'เรียงลำดับวิธีจัดการผลประโยชน์ทับซ้อน',icon:'📋',color:'green',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  },
  5: {
    title:'บทที่ 5 — การแจ้งเบาะแส', desc:'ช่องทางและความกล้าหาญในการรายงาน', icon:'📢',
    cards:[
      {type:'สิทธิ',icon:'📢',title:'สิทธิการแจ้งเบาะแส',back:'ประชาชนทุกคนมีสิทธิและหน้าที่แจ้งเบาะแสการทุจริต โดยมีกฎหมายคุ้มครองผู้แจ้งเบาะแส'},
      {type:'ช่องทาง',icon:'📞',title:'ช่องทางการแจ้ง',back:'สายด่วน ป.ป.ช. 1205, เว็บไซต์ nacc.go.th, ตู้รับเรื่องร้องเรียน, อีเมล์ไปยังหน่วยงาน'},
      {type:'ความกล้า',icon:'🦁',title:'Whistleblower คือใคร?',back:'ผู้แจ้งเบาะแส คือ บุคคลที่กล้าเปิดเผยการทุจริต ถือเป็นวีรบุรุษในสังคม แม้อาจเสี่ยงภัยส่วนตัว'},
    ],
    levels:[
      {key:'1',name:'รู้จักช่องทาง',desc:'MCQ ช่องทางการแจ้งเบาะแส',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่หน่วยงาน',desc:'จับคู่ประเภทเรื่องกับหน่วยงานที่รับแจ้ง',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'ควรแจ้งหรือไม่ควรแจ้ง?',icon:'⚔️',color:'green',type:'swipe',xp:80},
      {key:'3',name:'ขั้นตอนการแจ้ง',desc:'เรียงลำดับขั้นตอนการแจ้งเบาะแส',icon:'📋',color:'purple',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  },
};
// Fill units 6-10 with generic data
for(let i=6;i<=10;i++){
  const names=['ธรรมาภิบาลองค์กร','ทุจริตในระดับโลก','ความโปร่งใส','วัฒนธรรมคุณธรรม','ภารกิจสุดท้าย'];
  const icons=['🏢','🌐','📊','🤝','🎓'];
  const descs=['หลักบริหารจัดการที่ดี','มาตรฐานและอนุสัญญาสากล','การเปิดเผยข้อมูลและความรับผิดชอบ','สร้างสังคมซื่อสัตย์ยั่งยืน','ทดสอบความรู้ทั้งหมด'];
  UNIT_DATA[i]={
    title:`บทที่ ${i} — ${names[i-6]}`, desc:descs[i-6], icon:icons[i-6],
    cards:[
      {type:'ความรู้',icon:'📖',title:`แนวคิดหลัก — ${names[i-6]}`,back:`เนื้อหาสำคัญของบทที่ ${i}: ${descs[i-6]}`},
      {type:'ตัวอย่าง',icon:'💡',title:'ตัวอย่างและกรณีศึกษา',back:`กรณีศึกษาที่เกี่ยวข้องกับ${names[i-6]} ในบริบทของประเทศไทยและระดับสากล`},
      {type:'แนวทาง',icon:'✅',title:'แนวปฏิบัติที่ดี',back:`หลักการและแนวทางการนำ${names[i-6]}ไปใช้ในชีวิตประจำวันและการทำงาน`},
    ],
    levels:[
      {key:'1',name:'ทดสอบความเข้าใจ',desc:'MCQ ทดสอบความรู้',icon:'❓',color:'blue',type:'quiz',xp:50},
      {key:'2',name:'จับคู่คำศัพท์',desc:'จับคู่คำกับความหมาย',icon:'🔗',color:'orange',type:'matching',xp:60},
      {key:'mid',name:'⚔️ ภารกิจกลางบท',desc:'สถานการณ์จำลอง',icon:'⚔️',color:'purple',type:'swipe',xp:80},
      {key:'3',name:'เรียงลำดับ',desc:'เรียงลำดับเหตุการณ์',icon:'📋',color:'green',type:'sorting',xp:70},
      {key:'4',name:'🏆 ด่านสุดท้าย',desc:'True/False ความเร็ว!',icon:'⚡',color:'yellow',type:'tf',xp:100},
    ]
  };
}

let unitId=1, currentUser=null, unitData=null;

document.addEventListener('DOMContentLoaded',()=>{
  currentUser=Auth.requireAuth();
  if(!currentUser) return;
  const params=new URLSearchParams(location.search);
  unitId=parseInt(params.get('unit'))||1;
  unitData=UNIT_DATA[unitId];
  if(!unitData){location.href='map.html';return;}
  renderNav();
  renderHeader();
  renderCards();
  renderLevels();
});

function renderNav(){
  const u=currentUser;
  document.getElementById('user-initial').textContent=u.name.charAt(0);
  document.getElementById('user-name').textContent=u.name;
  document.getElementById('nav-streak').textContent=u.streak||0;
  document.getElementById('nav-coins').textContent=(u.coins||0).toLocaleString();
  document.getElementById('nav-xp').textContent=(u.xp||0).toLocaleString();
}

function renderHeader(){
  document.getElementById('unit-title').textContent=unitData.title;
  document.getElementById('unit-desc').textContent=unitData.desc;
  document.getElementById('unit-badge').textContent=unitData.icon+' บทเรียน';
  document.title='Integrity Quest — '+unitData.title;
  updateProgress();
}

function updateProgress(){
  const prog=Auth.getUnitProgress(unitId);
  const levels=prog?prog.levels:{};
  const total=unitData.levels.length;
  const done=unitData.levels.filter(l=>(levels[l.key]||0)>0).length;
  const pct=Math.round(done/total*100);
  document.getElementById('unit-pct').textContent=pct+'%';
  document.getElementById('unit-prog-bar').style.width=pct+'%';
}

function renderCards(){
  const container=document.getElementById('flip-cards');
  const prog=Auth.getUnitProgress(unitId);
  const read=prog?prog.cardsRead:[];
  container.innerHTML=unitData.cards.map((c,i)=>`
    <div class="flip-card ${read.includes(i)?'flipped':''}" onclick="flipCard(this,${i})">
      <div class="flip-card-inner">
        <div class="flip-card-front">
          <div class="card-type">${c.type}</div>
          <div class="card-icon">${c.icon}</div>
          <div class="card-title">${c.title}</div>
          <div class="tap-hint">👆 แตะเพื่อดูเนื้อหา</div>
        </div>
        <div class="flip-card-back">${c.back}</div>
      </div>
    </div>
  `).join('');
}

function flipCard(el,idx){
  el.classList.toggle('flipped');
  if(el.classList.contains('flipped')){
    Auth.markCardRead(unitId,idx);
    showToast('📖 อ่านการ์ดแล้ว +5 XP','success');
    Auth.addXP(5);
  }
}

const COLORS={blue:'#EBF4FF',orange:'#FFF0E0',green:'#F0FFF4',yellow:'#FFFFF0',purple:'#FAF5FF',red:'#FFF5F5'};

function renderLevels(){
  const container=document.getElementById('levels-list');
  const prog=Auth.getUnitProgress(unitId);
  const levels=prog?prog.levels:{};
  container.innerHTML=unitData.levels.map((lv,i)=>{
    const stars=levels[lv.key]||0;
    const isMid=lv.key==='mid';
    const isFinal=lv.key==='4';
    const isDone=stars>0;
    const isLocked=i>0&&!(levels[unitData.levels[i-1].key]>0);
    const cls=`level-row ${isDone?'complete':''} ${isLocked?'locked':''} ${isMid?'mid-mission':''} ${isFinal?'final-mission':''}`;
    const starsHtml=isDone?'⭐'.repeat(stars)+'☆'.repeat(3-stars):'☆☆☆';
    return `
      <div class="${cls}" onclick="${isLocked?'showToast(\"🔒 ทำด่านก่อนหน้าให้สำเร็จก่อน!\",\"warn\")':``startLevel('${lv.key}','${lv.type}')``}">
        <div class="level-icon-wrap ${lv.color}" style="background:${COLORS[lv.color]||'#EBF4FF'}">${lv.icon}</div>
        <div class="level-info">
          <div class="level-name">${lv.name}</div>
          <div class="level-desc">${lv.desc}</div>
          <div class="level-game-type">🎮 ${lv.type.toUpperCase()}</div>
        </div>
        <div class="level-status">
          <div class="level-stars">${starsHtml}</div>
          <div class="level-xp-reward">+${lv.xp} XP</div>
          ${isLocked?'<span class="level-lock-icon">🔒</span>':''}
        </div>
      </div>`;
  }).join('');
}

function startLevel(key,type){
  location.href=`game.html?unit=${unitId}&level=${key}&type=${type}`;
}

function showToast(msg,type='success'){
  const c=document.getElementById('toast-container');
  const t=document.createElement('div');
  const icons={success:'✅',error:'❌',info:'ℹ️',warn:'⚠️'};
  t.className=`toast toast-${type==='success'?'':type}`;
  t.innerHTML=`<span class="toast-icon">${icons[type]||'✅'}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(()=>t.remove(),3000);
}
