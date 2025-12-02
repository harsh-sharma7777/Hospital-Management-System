
import { login } from './auth.js';
import { seedIfEmpty } from './storage.js';
seedIfEmpty();
const form = document.getElementById('loginForm');
document.getElementById('demoFill').addEventListener('click', ()=>{
  const role = document.getElementById('role').value;
  const map = { admin:['admin@hms.test','admin123'], receptionist:['reception@hms.test','recept123'], patient:['patient1@hms.test','patient123'], doctor:['dr.demo@hms.test','doc123'] };
  const v = map[role] || map.admin;
  document.getElementById('email').value = v[0]; document.getElementById('password').value = v[1];
});
form.addEventListener('submit',(e)=>{ e.preventDefault(); const email=document.getElementById('email').value.trim(); const password=document.getElementById('password').value.trim(); const role=document.getElementById('role').value; const u = login({email,password,role}); if(!u) return alert('Invalid credentials'); location.href='dashboard.html'; });
