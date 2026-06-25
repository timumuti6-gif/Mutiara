const form=document.getElementById('formData');
const riwayat=document.getElementById('riwayat');

function tampilkan(){
const data=JSON.parse(localStorage.getItem('sawah')||'[]');
riwayat.innerHTML='';
data.forEach(item=>{
const li=document.createElement('li');
li.textContent=`${item.tanggal} - ${item.tanaman} - ${item.lahan} m²`;
riwayat.appendChild(li);
});
}

if(form){
form.addEventListener('submit',e=>{
e.preventDefault();
const data=JSON.parse(localStorage.getItem('sawah')||'[]');
data.push({
tanggal:tanggal.value,
tanaman:tanaman.value,
lahan:lahan.value
});
localStorage.setItem('sawah',JSON.stringify(data));
form.reset();
tampilkan();
});
tampilkan();
}