
import { currentUser } from './auth.js';
import { renderShell, showModal } from './ui.js';
import { Storage } from './storage.js';
renderShell('Profile');
const user = currentUser();
const c = document.getElementById('page-container');
if(!user){ c.innerHTML = '<div class="card"><h3>Please login</h3></div>'; }
const users = Storage.get('hms_users')||[];
const my = users.find(u=> u.id===user.id) || user;
c.innerHTML = `<div class="card"><h2>Profile</h2><div><strong>Name:</strong> ${my.name}</div><div><strong>Email:</strong> ${my.email}</div><div><strong>Role:</strong> ${my.role}</div><div class="actions"><button id="edit" class="btn">Edit</button></div></div>`;
document.getElementById('edit').addEventListener('click', ()=>{
  const html = `<h3>Edit Profile</h3><form id="f" class="stack"><label>Name<input name="name" value="${my.name}"></label><label>Password<input name="password" value="${my.password||''}"></label><div class="actions"><button class="btn primary" type="submit">Save</button><button id="c" type="button" class="btn">Cancel</button></div></form>`;
  const modal = showModal(html);
  modal.querySelector('#c').addEventListener('click', ()=> modal.remove());
  modal.querySelector('#f').addEventListener('submit', (e)=>{ e.preventDefault(); const fd = new FormData(e.target); const users = Storage.get('hms_users')||[]; const updated = users.map(u=> u.id===my.id? {...u, name: fd.get('name'), password: fd.get('password')} : u); Storage.set('hms_users', updated); localStorage.setItem('hms_currentUser', JSON.stringify(updated.find(u=>u.id===my.id))); alert('Saved'); modal.remove(); location.reload(); });
});
