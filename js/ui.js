
import { currentUser } from './auth.js';
export function renderShell(title){
  const root = document.getElementById('app-root') || document.body;
  const user = currentUser();
  root.innerHTML = `
    <div class="header card">
      <div class="logo">${title}</div>
      <div class="nav">
        <button class="btn" id="navDash">🏠 Dashboard</button>
        <button class="btn" id="navPat">🧾 Patients</button>
        <button class="btn" id="navDoc">🩺 Doctors</button>
        <button class="btn" id="navAppt">📅 Appointments</button>
        <button class="btn" id="navBill">💳 Billing</button>
        <button class="btn" id="navReports">📄 Reports</button>
        <button class="btn" id="themeToggle">🌓 Theme</button>
        ${user ? '<button class="btn" id="profileBtn">👤 Profile</button><button class="btn" id="logoutBtn">Logout</button>' : ''}
      </div>
    </div>
    <div class="page"><main id="page-container"></main></div>
  `;
  document.getElementById('navDash').addEventListener('click', ()=> location.href='dashboard.html');
  document.getElementById('navPat').addEventListener('click', ()=> location.href='patients.html');
  document.getElementById('navDoc').addEventListener('click', ()=> location.href='doctors.html');
  document.getElementById('navAppt').addEventListener('click', ()=> location.href='appointments.html');
  document.getElementById('navBill').addEventListener('click', ()=> location.href='billing.html');
  document.getElementById('navReports').addEventListener('click', ()=> location.href='reports.html');
  const themeToggleBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('hms_theme') || '';
  if(saved) document.documentElement.setAttribute('data-theme', saved);
  themeToggleBtn.addEventListener('click', ()=>{
    const cur=document.documentElement.getAttribute('data-theme');
    const next = cur==='dark' ? '' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('hms_theme', next);
  });
  const profileBtn = document.getElementById('profileBtn'); if(profileBtn) profileBtn.addEventListener('click', ()=> location.href='profile.html');
  const logoutBtn = document.getElementById('logoutBtn'); if (logoutBtn) logoutBtn.addEventListener('click', ()=>{ localStorage.removeItem('hms_currentUser'); location.href='login.html'; });
}
export function showModal(html){ const bd=document.createElement('div'); bd.className='modal-backdrop'; bd.innerHTML=`<div class="modal">${html}</div>`; document.body.appendChild(bd); bd.addEventListener('click',(e)=>{ if(e.target===bd) bd.remove(); }); return bd.querySelector('.modal'); }
