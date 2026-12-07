// Display today's date in the header.
document.querySelector('#date').textContent = new Intl.DateTimeFormat('en-US',{weekday:'short',month:'short',day:'numeric'}).format(new Date());

// Toggle the sidebar on smaller screens.
document.querySelector('#menu').addEventListener('click',()=>document.querySelector('#sidebar').classList.toggle('open'));

// The Add Student form updates this page only. It does not save to a server or database.
const dialog=document.querySelector('#studentDialog');
const form=document.querySelector('#studentForm');
let added=0;
document.querySelector('#openForm').addEventListener('click',()=>dialog.showModal());
document.querySelector('#cancel').addEventListener('click',()=>dialog.close());

form.addEventListener('submit',(event)=>{
  event.preventDefault();
  const name=document.querySelector('#name').value.trim();
  const grade=document.querySelector('#grade').value;
  if(!name)return;
  added++;
  const initials=name.split(/\s+/).map(word=>word[0]).slice(0,2).join('').toUpperCase();
  const row=document.createElement('tr');
  const values=[name,`NS-2024-${String(81+added).padStart(3,'0')}`,grade,new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'}).format(new Date())];
  const first=document.createElement('td');const person=document.createElement('b');person.className='person';
  const badge=document.createElement('i');badge.textContent=initials;const label=document.createElement('span');label.textContent=name;person.append(badge,label);first.append(person);row.append(first);
  values.slice(1).forEach(value=>{const cell=document.createElement('td');cell.textContent=value;row.append(cell)});
  const statusCell=document.createElement('td');const status=document.createElement('em');status.textContent='Active';statusCell.append(status);row.append(statusCell);
  document.querySelector('#studentRows').prepend(row);
  document.querySelector('#count').textContent=(1248+added).toLocaleString('en-US');
  form.reset();dialog.close();
});