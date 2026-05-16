/* ADMIN DASHBOARD JS */
let currentUser, allUsers, activeSection='overview';

document.addEventListener('DOMContentLoaded',()=>{
  currentUser=Auth.requireAuth();
  if(!currentUser||(currentUser.role!=='admin'&&currentUser.role!=='teacher')){
    alert('คุณไม่มีสิทธิ์เข้าถึงหน้านี้'); location.href='map.html'; return;
  }
  allUsers=Auth.getUsers();
  document.getElementById('admin-avatar').textContent=currentUser.name.charAt(0);
  document.getElementById('admin-name').textContent=currentUser.name;
  showSection('overview');
});

function showSection(sec){
  activeSection=sec;
  document.querySelectorAll('.sidebar-nav-item').forEach(b=>b.classList.remove('active'));
  const btn=document.getElementById('nav-'+sec);
  if(btn) btn.classList.add('active');
  allUsers=Auth.getUsers();
  const main=document.getElementById('admin-main');
  if(sec==='overview')    main.innerHTML=renderOverview();
  else if(sec==='users')  main.innerHTML=renderUsers();
  else if(sec==='progress') main.innerHTML=renderProgress();
  else if(sec==='leaderboard') main.innerHTML=renderLeaderboard();
  drawCharts(sec);
}

// ── OVERVIEW ──────────────────────────────────────────────────
function renderOverview(){
  const students=allUsers.filter(u=>u.role==='student');
  const active=students.filter(u=>(u.xp||0)>0);
  const totalXP=students.reduce((s,u)=>s+(u.xp||0),0);
  const avgXP=students.length?Math.round(totalXP/students.length):0;
  return `
  <div class="admin-page-title">📊 ภาพรวมระบบ</div>
  <div class="admin-page-sub">ข้อมูล ณ วันที่ ${new Date().toLocaleDateString('th-TH')}</div>

  <div class="quick-stats-grid">
    ${statCard('👥','นักเรียนทั้งหมด',students.length,'blue','ผู้ใช้งานในระบบ')}
    ${statCard('🎮','นักเรียนที่ active',active.length,'green','เล่นอย่างน้อย 1 ด่าน')}
    ${statCard('⭐','XP เฉลี่ย',avgXP,'orange','ต่อนักเรียน')}
    ${statCard('👤','ผู้ดูแล/ครู',allUsers.filter(u=>u.role!=='student').length,'purple','admin+teacher')}
    ${statCard('🏆','XP รวมทั้งหมด',totalXP.toLocaleString(),'blue','ทุก unit')}
    ${statCard('📅','บัญชีใหม่วันนี้',students.filter(u=>u.joinDate===new Date().toISOString().split('T')[0]).length,'green','สมัครวันนี้')}
  </div>

  <div class="charts-row">
    <div class="chart-card">
      <div class="chart-card-header">
        <div>
          <div class="chart-card-title">📈 การกระจาย XP ของนักเรียน</div>
          <div class="chart-card-sub">จัดกลุ่มตามช่วง XP</div>
        </div>
      </div>
      <canvas id="engagementChart"></canvas>
    </div>
    <div class="chart-card">
      <div class="chart-card-header">
        <div>
          <div class="chart-card-title">🎯 บทที่นิยมเล่น</div>
          <div class="chart-card-sub">จำนวนผู้เล่นต่อบท</div>
        </div>
      </div>
      <canvas id="unitDonut"></canvas>
    </div>
  </div>

  <div class="tables-row">
    <div class="table-card">
      <div class="table-card-header">
        <div class="table-card-title">🔝 Top 5 นักเรียน</div>
      </div>
      <table class="admin-table">
        <thead><tr><th>#</th><th>ชื่อ</th><th>XP</th><th>Streak</th></tr></thead>
        <tbody>${Auth.getLeaderboard().slice(0,5).map((u,i)=>`
          <tr>
            <td>${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1}</td>
            <td>${u.name}</td>
            <td><strong style="color:var(--orange)">${u.xp.toLocaleString()}</strong></td>
            <td>${allUsers.find(x=>x.id===u.id)?.streak||0} 🔥</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="table-card">
      <div class="table-card-header">
        <div class="table-card-title">📋 กิจกรรมล่าสุด</div>
      </div>
      <div class="activity-list">
        ${students.slice(0,5).map((u,i)=>{
          const colors=['#F6893A','#4A90D9','#38A169','#805AD5','#ED64A6'];
          return `<div class="activity-item">
            <div class="activity-avatar" style="background:${colors[i%5]}">${u.name.charAt(0)}</div>
            <div class="activity-info">
              <div class="activity-name">${u.name}</div>
              <div class="activity-action">XP: ${u.xp||0} · เหรียญ: ${u.coins||0} · Streak: ${u.streak||0}</div>
            </div>
            <div class="activity-time">${u.joinDate||'-'}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function statCard(icon,label,val,color,sub){
  return `<div class="stat-card">
    <div class="stat-card-icon ${color}">${icon}</div>
    <div class="stat-card-info">
      <div class="stat-card-label">${label}</div>
      <div class="stat-card-value">${val}</div>
      <div class="stat-card-change up">${sub}</div>
    </div>
  </div>`;
}

// ── USERS ─────────────────────────────────────────────────────
function renderUsers(){
  return `
  <div class="admin-page-title">👥 จัดการผู้ใช้</div>
  <div class="admin-page-sub">รายชื่อผู้ใช้ทั้งหมดในระบบ (${allUsers.length} คน)</div>
  <div class="table-card" style="margin-top:1rem">
    <div class="table-card-header">
      <div class="table-card-title">รายชื่อผู้ใช้ทั้งหมด</div>
      <button class="btn btn-primary btn-sm" onclick="showAddUserForm()">+ เพิ่มผู้ใช้</button>
    </div>
    <div id="add-user-form"></div>
    <table class="admin-table">
      <thead><tr><th>ชื่อผู้ใช้</th><th>ชื่อแสดง</th><th>บทบาท</th><th>XP</th><th>Streak</th><th>เหรียญ</th><th>สมัคร</th><th>จัดการ</th></tr></thead>
      <tbody id="user-tbody">
        ${allUsers.map(u=>`
          <tr id="row-${u.id}">
            <td><strong>${u.username}</strong></td>
            <td>${u.name}</td>
            <td><span class="role-badge ${u.role}">${u.role}</span></td>
            <td style="color:var(--orange);font-weight:700">${(u.xp||0).toLocaleString()}</td>
            <td>${u.streak||0} 🔥</td>
            <td>${u.coins||0} 🪙</td>
            <td>${u.joinDate||'-'}</td>
            <td><div class="action-btns">
              <button class="action-btn edit" onclick="giveXP('${u.id}')" title="ให้ XP">⭐</button>
              <button class="action-btn delete" onclick="deleteUser('${u.id}','${u.username}')" title="ลบ">🗑️</button>
            </div></td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

function showAddUserForm(){
  const f=document.getElementById('add-user-form');
  f.innerHTML=`
    <div style="background:var(--cream);border-radius:var(--r-lg);padding:1.25rem;margin-bottom:1rem;border:2px solid var(--border)">
      <div style="font-weight:700;margin-bottom:.75rem">➕ เพิ่มผู้ใช้ใหม่</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:.75rem;align-items:end">
        <div><label style="font-size:.8rem;color:var(--text-secondary)">ชื่อแสดง</label>
          <input id="new-name" class="form-input" style="border-radius:var(--r-md);padding:.5rem .75rem" placeholder="ชื่อ"></div>
        <div><label style="font-size:.8rem;color:var(--text-secondary)">ชื่อผู้ใช้</label>
          <input id="new-user" class="form-input" style="border-radius:var(--r-md);padding:.5rem .75rem" placeholder="username"></div>
        <div><label style="font-size:.8rem;color:var(--text-secondary)">รหัสผ่าน</label>
          <input id="new-pass" class="form-input" style="border-radius:var(--r-md);padding:.5rem .75rem" type="password" placeholder="password"></div>
        <div><button class="btn btn-green btn-sm" onclick="addUserAdmin()">✅ เพิ่ม</button>
          <button class="btn btn-ghost btn-sm" style="margin-left:.5rem" onclick="document.getElementById('add-user-form').innerHTML=''">ยกเลิก</button></div>
      </div>
    </div>`;
}

function addUserAdmin(){
  const name=document.getElementById('new-name').value.trim();
  const user=document.getElementById('new-user').value.trim();
  const pass=document.getElementById('new-pass').value;
  if(!name||!user||!pass){showToast('กรอกข้อมูลให้ครบ','warn');return;}
  const r=Auth.register(user,pass,name);
  if(!r.ok){showToast(r.msg,'error');return;}
  showToast('✅ เพิ่มผู้ใช้สำเร็จ','success');
  showSection('users');
}

function giveXP(uid){
  const amt=parseInt(prompt('ให้ XP เท่าไหร่?','50'))||0;
  if(!amt) return;
  const users=Auth.getUsers();
  const u=users.find(x=>x.id===uid);
  if(!u) return;
  u.xp=(u.xp||0)+amt;
  u.coins=(u.coins||0)+Math.floor(amt/5);
  Auth.saveUsers(users);
  showToast(`✅ ให้ ${amt} XP แก่ ${u.name} แล้ว`,'success');
  showSection('users');
}

function deleteUser(uid,uname){
  if(!confirm(`ลบผู้ใช้ "${uname}" ออกจากระบบ?`)) return;
  if(uid===currentUser.id){showToast('ไม่สามารถลบบัญชีตัวเองได้','error');return;}
  const users=Auth.getUsers().filter(u=>u.id!==uid);
  Auth.saveUsers(users);
  showToast(`🗑️ ลบ ${uname} แล้ว`,'success');
  showSection('users');
}

// ── PROGRESS ─────────────────────────────────────────────────
function renderProgress(){
  const students=allUsers.filter(u=>u.role==='student');
  const unitNames=['รู้จักความซื่อสัตย์','การทุจริตคืออะไร','กฎหมายป้องกันทุจริต','ผลประโยชน์ทับซ้อน','การแจ้งเบาะแส','ธรรมาภิบาลองค์กร','ทุจริตในระดับโลก','ความโปร่งใส','วัฒนธรรมคุณธรรม','ภารกิจสุดท้าย'];
  return `
  <div class="admin-page-title">📈 ความคืบหน้าการเรียน</div>
  <div class="admin-page-sub">ติดตามความก้าวหน้าของนักเรียนแต่ละคน</div>
  <div class="table-card" style="margin-top:1rem">
    <div class="table-card-header"><div class="table-card-title">ความคืบหน้าต่อบท</div></div>
    <table class="admin-table">
      <thead><tr><th>นักเรียน</th>${unitNames.map((_,i)=>`<th style="font-size:.7rem">บท ${i+1}</th>`).join('')}<th>XP</th></tr></thead>
      <tbody>${students.map(u=>`
        <tr>
          <td><strong>${u.name}</strong><br><small style="color:var(--text-light)">${u.username}</small></td>
          ${Array.from({length:10},(_,i)=>{
            const p=u.progress&&u.progress[i+1];
            const done=p&&p.complete;
            const inProg=p&&Object.keys(p.levels||{}).length>0;
            return `<td style="text-align:center">${done?'✅':inProg?'🔄':'⬜'}</td>`;
          }).join('')}
          <td style="color:var(--orange);font-weight:700">${(u.xp||0).toLocaleString()}</td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

// ── LEADERBOARD ───────────────────────────────────────────────
function renderLeaderboard(){
  const lb=Auth.getLeaderboard();
  const colors=['#F6893A','#4A90D9','#38A169','#805AD5','#ED64A6'];
  const medals=['🥇','🥈','🥉'];
  return `
  <div class="admin-page-title">🏆 อันดับผู้เล่น</div>
  <div class="admin-page-sub">จัดอันดับตาม XP สูงสุด</div>
  <div class="table-card" style="margin-top:1rem">
    <table class="admin-table">
      <thead><tr><th>อันดับ</th><th>ผู้เล่น</th><th>XP</th><th>เหรียญ</th><th>Streak</th><th>บทสำเร็จ</th></tr></thead>
      <tbody>${lb.map((p,i)=>{
        const u=allUsers.find(x=>x.id===p.id)||{};
        const done=Object.values(u.progress||{}).filter(x=>x.complete).length;
        return `<tr ${i<3?'style="background:'+['#FFFFF0','#F7F7F7','#FFF8F0'][i]+'"':''}>
          <td><strong>${medals[i]||p.rank}</strong></td>
          <td><div style="display:flex;align-items:center;gap:.5rem">
            <div style="width:32px;height:32px;border-radius:50%;background:${colors[i%5]};display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:.8rem">${p.name.charAt(0)}</div>
            ${p.name}
          </div></td>
          <td><strong style="color:var(--orange)">${p.xp.toLocaleString()}</strong></td>
          <td>${(u.coins||0).toLocaleString()} 🪙</td>
          <td>${u.streak||0} 🔥</td>
          <td>${done}/10 ✅</td>
        </tr>`;
      }).join('')}</tbody>
    </table>
  </div>`;
}

// ── CHARTS ────────────────────────────────────────────────────
function drawCharts(sec){
  if(sec!=='overview') return;
  setTimeout(()=>{
    drawEngagement();
    drawUnitDonut();
  },100);
}

function drawEngagement(){
  const canvas=document.getElementById('engagementChart');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  canvas.width=canvas.offsetWidth||400;
  canvas.height=200;
  const students=allUsers.filter(u=>u.role==='student');
  const buckets=[0,0,0,0,0];
  students.forEach(u=>{
    const xp=u.xp||0;
    if(xp===0) buckets[0]++;
    else if(xp<500) buckets[1]++;
    else if(xp<1500) buckets[2]++;
    else if(xp<3000) buckets[3]++;
    else buckets[4]++;
  });
  const labels=['0 XP','1-499','500-1499','1500-2999','3000+'];
  const colors=['#CBD5E0','#90CDF4','#4A90D9','#2B6CB0','#1A4F8A'];
  const max=Math.max(...buckets,1);
  const W=canvas.width,H=canvas.height,pad=40,bw=Math.floor((W-pad*2)/5)-10;
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#718096';ctx.font='11px Kanit,sans-serif';ctx.textAlign='center';
  buckets.forEach((v,i)=>{
    const x=pad+i*(bw+10),bh=Math.max((v/max)*(H-60),4),y=H-pad-bh;
    ctx.fillStyle=colors[i];
    const r=6;
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+bw-r,y);ctx.quadraticCurveTo(x+bw,y,x+bw,y+r);
    ctx.lineTo(x+bw,y+bh);ctx.lineTo(x,y+bh);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);
    ctx.fill();
    ctx.fillStyle='#2D3748';ctx.fillText(v,x+bw/2,y-5);
    ctx.fillStyle='#718096';ctx.fillText(labels[i],x+bw/2,H-pad+15);
  });
}

function drawUnitDonut(){
  const canvas=document.getElementById('unitDonut');
  if(!canvas) return;
  const ctx=canvas.getContext('2d');
  const size=Math.min(canvas.offsetWidth||200,200);
  canvas.width=size;canvas.height=size;
  const students=allUsers.filter(u=>u.role==='student');
  const counts=Array.from({length:10},(_,i)=>students.filter(u=>u.progress&&u.progress[i+1]&&Object.keys(u.progress[i+1].levels||{}).length>0).length);
  const colors=['#4A90D9','#F6893A','#38A169','#805AD5','#ED64A6','#F6D860','#FC8181','#68D391','#B794F4','#1A4F8A'];
  const cx=size/2,cy=size/2,r=size/2-20,ir=r*0.55;
  let start=0;
  const total=counts.reduce((a,b)=>a+b,0)||1;
  counts.forEach((v,i)=>{
    const slice=(v/total)*Math.PI*2;
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,start,start+slice);ctx.closePath();
    ctx.fillStyle=colors[i];ctx.fill();
    start+=slice;
  });
  ctx.beginPath();ctx.arc(cx,cy,ir,0,Math.PI*2);ctx.fillStyle='white';ctx.fill();
  ctx.fillStyle='#2D3748';ctx.font=`bold 13px Kanit,sans-serif`;ctx.textAlign='center';
  ctx.fillText(total+' ผู้เล่น',cx,cy+5);
}

// ── UTILS ─────────────────────────────────────────────────────
function resetAllData(){
  if(!confirm('⚠️ รีเซ็ตข้อมูลทั้งหมด? ไม่สามารถย้อนกลับได้!')) return;
  localStorage.clear();
  Auth.init();
  showToast('🔄 รีเซ็ตข้อมูลแล้ว','warn');
  setTimeout(()=>location.reload(),1000);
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
