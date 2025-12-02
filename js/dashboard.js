
import { currentUser } from './auth.js';
import { renderShell } from './ui.js';
import { Storage } from './storage.js';
renderShell('Dashboard');
const user = currentUser();
const c = document.getElementById('page-container');
if(!user){ c.innerHTML = '<div class="card"><h3>Please login</h3></div>'; }
const doctors=Storage.get('hms_doctors')||[];
const patients=Storage.get('hms_patients')||[];
const appts=Storage.get('hms_appointments')||[];
if(user.role==='admin'){ c.innerHTML=`<div class="card"><h2>Admin</h2><p>Doctors: ${doctors.length}</p><p>Patients: ${patients.length}</p><p>Appointments: ${appts.length}</p></div>`; }
else if(user.role==='doctor'){ const doc = doctors.find(d=>d.userId===user.id)||doctors.find(d=>d.id===user.id); const myAppts = appts.filter(a=>a.doctorId=== (doc?doc.id:user.id)); const myPatients = patients.filter(p=>p.assignedDoctorId=== (doc?doc.id:'')); c.innerHTML=`<div class="card"><h2>Doctor ${user.name}</h2><p>Upcoming appts: ${myAppts.length}</p><p>Assigned patients: ${myPatients.length}</p></div>`; }
else if(user.role==='receptionist'){ const today=new Date().toISOString().slice(0,10); const todayAppts = appts.filter(a=>a.datetimeISO && a.datetimeISO.slice(0,10)===today); c.innerHTML=`<div class="card"><h2>Reception</h2><p>Today's appts: ${todayAppts.length}</p></div>`; }
else if(user.role==='patient'){ const me = patients.find(p=>p.userId===user.id); const myAppts = appts.filter(a=>a.patientId=== (me?me.id:'')); const doc = doctors.find(d=>d.id=== (me?me.assignedDoctorId:'')); c.innerHTML=`<div class="card"><h2>Welcome ${user.name}</h2><p>Assigned doctor: ${doc?doc.name:'None'}</p><p>Upcoming appts: ${myAppts.length}</p></div>`; }
