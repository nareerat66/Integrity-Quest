/* ============================================================
   INTEGRITY QUEST — GAMES ENGINE
   ============================================================ */

const GAME_DATA = {
  quiz: {
    questions: [
      { q:'ข้อใดคือนิยามของ "ความซื่อสัตย์"?', opts:['การหลอกลวงเพื่อประโยชน์ตัวเอง','การประพฤติตรงและจริงใจ ไม่คดโกง','การเชื่อฟังผู้บังคับบัญชาทุกอย่าง','การรักษาความลับขององค์กร'], ans:1, emoji:'🏛️' },
      { q:'พฤติกรรมใดต่อไปนี้ถือเป็นการทุจริต?', opts:['รายงานข้อผิดพลาดให้หัวหน้า','เบิกค่าใช้จ่ายเกินจริงโดยเจตนา','ลาพักร้อนตามสิทธิ์','ทำงานล่วงเวลาโดยสมัครใจ'], ans:1, emoji:'🚫' },
      { q:'สายด่วน ป.ป.ช. คือหมายเลขใด?', opts:['1111','1300','1205','1677'], ans:2, emoji:'📞' },
      { q:'"ผลประโยชน์ทับซ้อน" เกิดขึ้นเมื่อใด?', opts:['มีงานทำสองที่พร้อมกัน','ผลประโยชน์ส่วนตัวขัดแย้งกับหน้าที่','รับเงินเดือนสูงเกินไป','ทำงานมากกว่า 1 โครงการ'], ans:1, emoji:'💡' },
      { q:'ธรรมาภิบาล (Good Governance) หมายถึงอะไร?', opts:['การบริหารงานโดยผู้มีอำนาจสูงสุด','การบริหารจัดการที่ดี โปร่งใส ตรวจสอบได้','การออกกฎหมายใหม่บ่อยๆ','การลดจำนวนข้าราชการ'], ans:1, emoji:'🏢' },
      { q:'ข้อใดคือประโยชน์ของความโปร่งใส?', opts:['ลดประสิทธิภาพการทำงาน','เพิ่มความเชื่อมั่นและลดการทุจริต','ทำให้งานช้าลง','เปิดเผยความลับทางราชการ'], ans:1, emoji:'📊' },
      { q:'Whistleblower คือใคร?', opts:['นักดนตรีในวง','ผู้แจ้งเบาะแสการทุจริต','นักกีฬาที่ถูกแบน','ผู้ตรวจสอบบัญชี'], ans:1, emoji:'📢' },
      { q:'การรับสินบนผิดกฎหมายในระดับใด?', opts:['ผิดแค่จริยธรรมภายในองค์กร','ผิดทั้งกฎหมายและจริยธรรม','ไม่ผิดถ้าจำนวนน้อย','ผิดเฉพาะข้าราชการเท่านั้น'], ans:1, emoji:'⚖️' },
    ]
  },
  matching: {
    pairs: [
      { left:'ป.ป.ช.',         right:'ปราบปรามทุจริต' },
      { left:'ความซื่อสัตย์',  right:'ไม่คดโกงผู้อื่น' },
      { left:'สินบน',          right:'เงินที่จ่ายเพื่อแลกอำนาจ' },
      { left:'โปร่งใส',        right:'ตรวจสอบได้ทุกขั้นตอน' },
      { left:'Whistleblower',  right:'ผู้แจ้งเบาะแส' },
    ]
  },
  swipe: {
    cards: [
      { icon:'💼', text:'เจ้าหน้าที่เลือกบริษัทญาติในการประมูลงาน', good:false },
      { icon:'📋', text:'รายงานข้อผิดพลาดในโครงการต่อหัวหน้าทันที', good:true },
      { icon:'💰', text:'รับเงินเพิ่มพิเศษแลกกับการออกใบอนุญาต', good:false },
      { icon:'🤝', text:'แจ้งความขัดแย้งทางผลประโยชน์ก่อนประชุม', good:true },
      { icon:'📁', text:'ปลอมแปลงเอกสารเพื่อขอเบิกเงิน', good:false },
      { icon:'🔍', text:'ตรวจสอบราคากลางก่อนทำสัญญาจัดซื้อ', good:true },
      { icon:'🎁', text:'รับของขวัญราคาแพงจากคู่ค้าก่อนตัดสินใจ', good:false },
      { icon:'📢', text:'แจ้งเบาะแสพฤติกรรมทุจริตที่พบเห็น', good:true },
    ]
  },
  sorting: {
    items: [
      { text:'พบเห็นพฤติกรรมต้องสงสัย',    order:1 },
      { text:'รวบรวมหลักฐานและข้อมูล',      order:2 },
      { text:'แจ้งผู้บังคับบัญชาหรือ ป.ป.ช.',order:3 },
      { text:'ติดตามผลการดำเนินการ',         order:4 },
      { text:'ให้ความร่วมมือในการสอบสวน',    order:5 },
    ]
  },
  tf: {
    statements: [
      { text:'การรับของขวัญเล็กน้อยจากคู่ค้าถือเป็นการทุจริตเสมอ', ans:false },
      { text:'ป.ป.ช. มีอำนาจตรวจสอบทรัพย์สินของนักการเมือง', ans:true },
      { text:'ผลประโยชน์ทับซ้อนเกิดได้เฉพาะในภาคราชการเท่านั้น', ans:false },
      { text:'ผู้แจ้งเบาะแสได้รับความคุ้มครองตามกฎหมาย', ans:true },
      { text:'ความโปร่งใสทำให้ประชาชนตรวจสอบการทำงานภาครัฐได้', ans:true },
      { text:'การฮั้วประมูลไม่ถือเป็นการทุจริต', ans:false },
    ]
  }
};

let currentUser, unitId, levelKey, gameType;
let score=0, maxScore=0, questionIdx=0, lives=3, timeLeft=30, timer=null;
let selectedLeft=null, matchedPairs=0;
let swipeIdx=0, swipeCorrect=0;
let sortItems=[], dragSrc=null;
let tfIdx=0, tfCorrect=0;

// ─── Init ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  currentUser = Auth.requireAuth();
  if (!currentUser) return;
  const p = new URLSearchParams(location.search);
  unitId   = parseInt(p.get('unit'))  || 1;
  levelKey = p.get('level') || '1';
  gameType = p.get('type')  || 'quiz';
  renderNav();
  document.getElementById('game-nav-sub').textContent = `บทที่ ${unitId} • ด่าน ${levelKey.toUpperCase()}`;
  renderGame();
});

function renderNav() {
  document.getElementById('nav-streak').textContent = currentUser.streak || 0;
  document.getElementById('nav-coins').textContent  = (currentUser.coins||0).toLocaleString();
  document.getElementById('nav-xp').textContent     = (currentUser.xp||0).toLocaleString();
}

function renderGame() {
  const c = document.getElementById('game-container');
  c.innerHTML = '';
  if (gameType==='quiz')     renderQuiz(c);
  else if (gameType==='matching') renderMatching(c);
  else if (gameType==='swipe')    renderSwipe(c);
  else if (gameType==='sorting')  renderSorting(c);
  else if (gameType==='tf')       renderTF(c);
  else renderQuiz(c);
}

// ─── HEADER ────────────────────────────────────────────────
function gameHeader(title, sub, stats='') {
  return `<div class="game-view"><div class="game-header">
    <div class="game-title-block">
      <div class="game-title">${title}</div>
      <div class="game-subtitle">${sub}</div>
    </div>
  </div>
  ${stats ? `<div class="game-stats-row">${stats}</div>` : ''}`;
}

// ─── QUIZ ──────────────────────────────────────────────────
function renderQuiz(c) {
  const qs = shuffle([...GAME_DATA.quiz.questions]).slice(0,5);
  window._quizQs = qs; questionIdx=0; score=0; maxScore=qs.length*3;
  showQuizQ(c, qs);
}

function showQuizQ(c, qs) {
  if (questionIdx >= qs.length) { endGame(c, score, maxScore); return; }
  const q = qs[questionIdx];
  const letters = ['A','B','C','D'];
  c.innerHTML = gameHeader('🧠 ทดสอบความรู้','เลือกคำตอบที่ถูกต้อง',
    `<span class="game-stat"><span class="game-stat-icon">❓</span><span class="game-stat-val blue">${questionIdx+1}/${qs.length}</span></span>
     <span class="game-stat"><span class="game-stat-icon">⭐</span><span class="game-stat-val orange">${score} คะแนน</span></span>
     <span class="game-stat"><span class="game-stat-icon">❤️</span><span class="game-stat-val">${'❤️'.repeat(lives)}</span></span>`) +
    `<div class="game-arena">
      <div class="quiz-progress">${qs.map((_,i)=>`<div class="quiz-dot ${i<questionIdx?'done':i===questionIdx?'current':''}"></div>`).join('')}</div>
      <div class="quiz-question"><span class="quiz-emoji">${q.emoji}</span>${q.q}</div>
      <div class="quiz-options">${q.opts.map((o,i)=>`
        <div class="quiz-option" id="opt${i}" onclick="pickQuizOpt(${i},${q.ans},event)">
          <div class="quiz-option-letter">${letters[i]}</div>${o}
        </div>`).join('')}
      </div>
      <div class="quiz-feedback" id="qfeedback" style="display:none"></div>
    </div></div>`;
}

function pickQuizOpt(idx, ans, e) {
  document.querySelectorAll('.quiz-option').forEach(o=>o.classList.add('disabled'));
  const fb = document.getElementById('qfeedback');
  fb.style.display='block';
  if (idx===ans) {
    document.getElementById('opt'+idx).classList.add('correct');
    fb.className='quiz-feedback correct'; fb.textContent='✅ ถูกต้อง! +3 คะแนน';
    score+=3;
  } else {
    document.getElementById('opt'+idx).classList.add('wrong');
    document.getElementById('opt'+ans).classList.add('correct');
    fb.className='quiz-feedback wrong'; fb.textContent='❌ ผิด! คำตอบที่ถูกต้องคือตัวเลือกที่ไฮไลต์';
    lives--; if(lives<0)lives=0;
  }
  questionIdx++;
  setTimeout(()=>showQuizQ(document.getElementById('game-container'), window._quizQs), 1500);
}

// ─── MATCHING ────────────────────────────────────────────────
function renderMatching(c) {
  const pairs = GAME_DATA.matching.pairs;
  matchedPairs=0; score=0; maxScore=pairs.length*10;
  const rights = shuffle(pairs.map(p=>p.right));
  c.innerHTML = gameHeader('🔗 จับคู่คำศัพท์','จับคู่คอลัมน์ซ้ายกับคอลัมน์ขวา',
    `<span class="game-stat"><span class="game-stat-icon">🎯</span><span class="game-stat-val blue">${matchedPairs}/${pairs.length} คู่</span></span>
     <span class="game-stat"><span class="game-stat-icon">⭐</span><span class="game-stat-val orange">${score} คะแนน</span></span>`) +
    `<div class="game-arena">
      <div class="matching-container">
        <div>
          <div class="matching-col-label left">คำศัพท์</div>
          <div class="matching-items">${pairs.map((p,i)=>`
            <div class="matching-item" id="left${i}" onclick="selectLeft(${i},'${p.right}')">${p.left}</div>`).join('')}
          </div>
        </div>
        <div>
          <div class="matching-col-label right">ความหมาย</div>
          <div class="matching-items">${rights.map((r,i)=>`
            <div class="matching-item" id="right${i}" onclick="selectRight('${r}',${i})">${r}</div>`).join('')}
          </div>
        </div>
      </div>
    </div></div>`;
}

let _leftIdx=null, _leftAns=null;
function selectLeft(idx, ans) {
  document.querySelectorAll('.matching-item').forEach(m=>{ if(!m.classList.contains('correct')&&!m.classList.contains('used')) m.classList.remove('selected'); });
  _leftIdx=idx; _leftAns=ans;
  document.getElementById('left'+idx).classList.add('selected');
}
function selectRight(val, idx) {
  if (_leftIdx===null) return;
  const lEl = document.getElementById('left'+_leftIdx);
  const rEl = document.getElementById('right'+idx);
  if (val===_leftAns) {
    lEl.classList.replace('selected','correct'); rEl.classList.add('correct');
    lEl.classList.add('used'); rEl.classList.add('used');
    matchedPairs++; score+=10;
    showToast('✅ จับคู่ถูก! +10 คะแนน','success');
    if(matchedPairs===GAME_DATA.matching.pairs.length)
      setTimeout(()=>endGame(document.getElementById('game-container'),score,maxScore),800);
  } else {
    lEl.classList.replace('selected','wrong'); rEl.classList.add('wrong');
    showToast('❌ ลองใหม่อีกครั้ง','error');
    setTimeout(()=>{ lEl.classList.remove('wrong'); rEl.classList.remove('wrong'); },600);
  }
  _leftIdx=null; _leftAns=null;
}

// ─── SWIPE ───────────────────────────────────────────────────
function renderSwipe(c) {
  const cards = shuffle([...GAME_DATA.swipe.cards]);
  window._swipeCards=cards; swipeIdx=0; swipeCorrect=0; maxScore=cards.length*10;
  showSwipeCard(c, cards);
}
function showSwipeCard(c, cards) {
  if (swipeIdx>=cards.length) { endGame(c, swipeCorrect*10, maxScore); return; }
  const card=cards[swipeIdx];
  c.innerHTML = gameHeader('👈👉 แยกแยะพฤติกรรม','ถูก→ เขียว | ผิด→ แดง',
    `<span class="game-stat"><span class="game-stat-icon">🃏</span><span class="game-stat-val blue">${swipeIdx+1}/${cards.length}</span></span>
     <span class="game-stat"><span class="game-stat-icon">✅</span><span class="game-stat-val green">${swipeCorrect} ถูก</span></span>`) +
    `<div class="game-arena"><div class="swipe-arena">
      <div class="swipe-labels">
        <span class="swipe-label-left">👎 ผิด</span>
        <span class="swipe-label-right">👍 ถูก</span>
      </div>
      <div class="swipe-card-stack">
        <div class="swipe-card top" id="sc">
          <div class="swipe-card-icon">${card.icon}</div>
          <div class="swipe-card-text">${card.text}</div>
        </div>
      </div>
      <div class="swipe-btns">
        <button class="swipe-btn bad"  onclick="doSwipe(false)">👎</button>
        <button class="swipe-btn good" onclick="doSwipe(true)">👍</button>
      </div>
      <div class="swipe-counter">${swipeIdx+1} / ${cards.length}</div>
    </div></div></div>`;
}
function doSwipe(good) {
  const cards=window._swipeCards;
  const card=cards[swipeIdx];
  const el=document.getElementById('sc');
  if(el){ el.classList.add(good?'fly-right':'fly-left'); }
  const correct=(good===card.good);
  if(correct){ swipeCorrect++; showToast('✅ ถูกต้อง!','success'); }
  else        { showToast('❌ ผิด!','error'); }
  swipeIdx++;
  setTimeout(()=>showSwipeCard(document.getElementById('game-container'),cards),500);
}

// ─── SORTING ─────────────────────────────────────────────────
function renderSorting(c) {
  sortItems = shuffle([...GAME_DATA.sorting.items]);
  maxScore=50; score=0;
  c.innerHTML = gameHeader('📋 เรียงลำดับเหตุการณ์','ลากและวางให้ถูกลำดับ','')+
    `<div class="game-arena">
      <div class="game-prompt">ลากรายการด้านล่างให้เรียงลำดับที่ถูกต้อง (1→5)</div>
      <div class="sorting-items" id="sort-list">
        ${sortItems.map((it,i)=>`
          <div class="sorting-item" draggable="true" data-i="${i}"
            ondragstart="dragStart(event,${i})" ondragover="dragOver(event)" ondrop="dropItem(event,${i})">
            <span class="sorting-drag-handle">☰</span>
            <span class="sorting-num">${i+1}</span>
            <span class="sorting-text">${it.text}</span>
          </div>`).join('')}
      </div>
      <button class="btn btn-primary" style="margin-top:1rem" onclick="checkSort()">✅ ตรวจคำตอบ</button>
    </div></div>`;
}
function dragStart(e,i){ dragSrc=i; e.currentTarget.classList.add('dragging'); }
function dragOver(e){ e.preventDefault(); }
function dropItem(e,i){
  e.preventDefault();
  if(dragSrc===null||dragSrc===i) return;
  [sortItems[dragSrc],sortItems[i]]=[sortItems[i],sortItems[dragSrc]];
  renderSortList();
  dragSrc=null;
}
function renderSortList(){
  const list=document.getElementById('sort-list');
  if(!list) return;
  list.innerHTML=sortItems.map((it,i)=>`
    <div class="sorting-item" draggable="true" data-i="${i}"
      ondragstart="dragStart(event,${i})" ondragover="dragOver(event)" ondrop="dropItem(event,${i})">
      <span class="sorting-drag-handle">☰</span>
      <span class="sorting-num">${i+1}</span>
      <span class="sorting-text">${it.text}</span>
    </div>`).join('');
}
function checkSort(){
  const correct=sortItems.every((it,i)=>it.order===i+1);
  if(correct){ score=50; endGame(document.getElementById('game-container'),score,maxScore); }
  else {
    showToast('❌ ยังไม่ถูกต้อง ลองใหม่!','error');
    document.querySelectorAll('.sorting-item').forEach(el=>{ el.classList.add('wrong'); setTimeout(()=>el.classList.remove('wrong'),600); });
  }
}

// ─── TRUE/FALSE ───────────────────────────────────────────────
function renderTF(c) {
  const stmts=shuffle([...GAME_DATA.tf.statements]);
  window._tfStmts=stmts; tfIdx=0; tfCorrect=0; maxScore=stmts.length*10;
  showTFQ(c,stmts);
}
function showTFQ(c,stmts){
  if(tfIdx>=stmts.length){ endGame(c,tfCorrect*10,maxScore); return; }
  const s=stmts[tfIdx];
  c.innerHTML=gameHeader('⚡ True/False ความเร็ว','ตอบให้เร็วที่สุด!',
    `<span class="game-stat"><span class="game-stat-icon">❓</span><span class="game-stat-val blue">${tfIdx+1}/${stmts.length}</span></span>
     <span class="game-stat"><span class="game-stat-icon">✅</span><span class="game-stat-val green">${tfCorrect} ถูก</span></span>`)+
    `<div class="game-arena"><div class="tf-arena">
      <div class="tf-statement">${s.text}</div>
      <div class="tf-buttons">
        <button class="tf-btn true-btn"  onclick="pickTF(true)">✅ จริง</button>
        <button class="tf-btn false-btn" onclick="pickTF(false)">❌ เท็จ</button>
      </div>
    </div></div></div>`;
}
function pickTF(ans){
  const stmts=window._tfStmts;
  const correct=(ans===stmts[tfIdx].ans);
  if(correct){ tfCorrect++; showToast('✅ ถูกต้อง! +10','success'); }
  else        { showToast('❌ ผิด!','error'); }
  tfIdx++;
  setTimeout(()=>showTFQ(document.getElementById('game-container'),stmts),600);
}

// ─── END GAME ────────────────────────────────────────────────
function endGame(c, sc, mx) {
  const pct  = Math.round(sc/mx*100);
  const stars = pct>=90?3:pct>=60?2:pct>=30?1:0;
  const xpEarned = stars*30 + sc;
  Auth.addXP(xpEarned);
  Auth.saveProgress(unitId, levelKey, stars);
  currentUser = Auth.getSession();
  renderNav();
  c.innerHTML = `<div class="game-view"><div class="game-arena">
    <div class="game-result">
      <div class="result-icon">${stars===3?'🏆':stars===2?'🥈':stars===1?'🥉':'😔'}</div>
      <div class="result-title">${stars===3?'ยอดเยี่ยม!':stars===2?'ดีมาก!':stars===1?'พยายามดี!':'ลองใหม่นะ!'}</div>
      <div class="result-sub">คะแนน ${sc}/${mx} (${pct}%)</div>
      <div class="result-stars">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</div>
      <div class="result-xp">✨ ได้รับ ${xpEarned} XP</div>
      <div class="result-actions">
        <button class="btn btn-ghost" onclick="renderGame()">🔄 เล่นใหม่</button>
        <button class="btn btn-primary" onclick="location.href='unit.html?unit=${unitId}'">← กลับบทเรียน</button>
        <button class="btn btn-blue" onclick="location.href='map.html'">🗺️ แผนที่</button>
      </div>
    </div>
  </div></div>`;
  if(stars>0) launchConfetti();
}

// ─── UTILS ───────────────────────────────────────────────────
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]; } return a; }

function launchConfetti(){
  const colors=['#F6D860','#F6893A','#38A169','#4A90D9','#805AD5','#ED64A6'];
  for(let i=0;i<60;i++){
    const el=document.createElement('div');
    el.className='confetti-piece';
    el.style.cssText=`left:${Math.random()*100}vw;width:${6+Math.random()*8}px;height:${6+Math.random()*8}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.5}s`;
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),4000);
  }
}

function confirmExit(){
  if(confirm('ออกจากเกม? ความคืบหน้าจะไม่ถูกบันทึก')) location.href=`unit.html?unit=${unitId}`;
}

function showToast(msg,type='success'){
  const c=document.getElementById('toast-container');
  const t=document.createElement('div');
  const icons={success:'✅',error:'❌',info:'ℹ️',warn:'⚠️'};
  t.className=`toast toast-${type==='success'?'':type}`;
  t.innerHTML=`<span class="toast-icon">${icons[type]||'✅'}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(()=>t.remove(),2500);
}
