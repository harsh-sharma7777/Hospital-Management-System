
export const Storage = {
  get(key){ try{ return JSON.parse(localStorage.getItem(key)||'null')||null }catch(e){console.error(e); return null} },
  set(key,val){ try{ localStorage.setItem(key, JSON.stringify(val)) }catch(e){console.error(e)} },
  remove(key){ localStorage.removeItem(key) }
};
export function seedIfEmpty(){
  if(localStorage.getItem('hms_seeded')) return;
  const users=[
    {id:'u_admin',role:'admin',name:'Admin',email:'admin@hms.test',password:'admin123'},
    {id:'u_recep',role:'receptionist',name:'Reception',email:'reception@hms.test',password:'recept123'}
  ];
  const doctors=[ {id:'d_demo',name:'Dr. Demo',specialization:'General',contact:'555-1000',availability:[{day:'Mon',startTime:'09:00',endTime:'17:00'}],active:true,userId:null} ];
  const patients=[ {id:'p_demo',name:'Patient Demo',age:30,gender:'female',contact:'9990001111',address:'123 Main St',assignedDoctorId:'d_demo',userId:null} ];
  localStorage.setItem('hms_users', JSON.stringify(users));
  localStorage.setItem('hms_doctors', JSON.stringify(doctors));
  localStorage.setItem('hms_patients', JSON.stringify(patients));
  localStorage.setItem('hms_appointments', JSON.stringify([]));
  localStorage.setItem('hms_bills', JSON.stringify([]));
  localStorage.setItem('hms_reports', JSON.stringify([]));
  localStorage.setItem('hms_notifications', JSON.stringify([]));
  localStorage.setItem('hms_seeded','1');
  console.log('[seed] demo data created');
}
