
import { Storage } from './storage.js';
export function signupUser(u){ const users = Storage.get('hms_users')||[]; users.push(u); Storage.set('hms_users', users); }
export function login({email,password,role}){ const users = Storage.get('hms_users')||[]; const u = users.find(x=> x.email && x.email.toLowerCase()===(email||'').toLowerCase() && x.password===password && x.role===role); if(u){ localStorage.setItem('hms_currentUser', JSON.stringify(u)); return u;} return null; }
export function currentUser(){ try{ return JSON.parse(localStorage.getItem('hms_currentUser')||'null') }catch(e){ localStorage.removeItem('hms_currentUser'); return null } }
export function logout(){ localStorage.removeItem('hms_currentUser'); location.href='login.html'; }
