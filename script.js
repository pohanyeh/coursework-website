const menu=document.querySelector('#menu');const links=document.querySelector('#navlinks');menu.addEventListener('click',()=>links.classList.toggle('open'));links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

const minutes=document.querySelector('#minutes');
if(minutes) minutes.addEventListener('change',()=>{
document.querySelector('#example').textContent=[
'5 of 15 activities qualify. Growing plants ranks first (69.5/100). The nature field guide needs a full hour.',
'9 of 15 activities qualify. The nature field guide ranks first (74/100). The child can sketch and label leaves from a houseplant.',
'9 of 15 activities qualify. The nature field guide still ranks first (74/100). The score depends on the activity’s planned duration, so extra free time adds no points.'
][minutes.selectedIndex];});

