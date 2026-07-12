const d=[
['Yetişkin bir Başak (Patron olan) bunu çok sever?','NARGILE',8],
['Kızılcık Şerbeti hangi kanalda yayınlanır?','SHOWTV',7],
['Jazz müzik türü hangi şehirde doğmuştur?','NEWORLEANS',11],
['Villacım merkez ofisi nerededir?','FETHIYE',7],
['Tunaboylu\'nun demir atının adı nedir?','MARTA',5],
['Ünlü Kova burcu patroniçenin İstanbulda yaşadığı ilçe neresidir?','BEYKOZ',7]];
const g=document.getElementById('game');
let h='';
d.forEach((x,i)=>{h+=`<div class="q"><b>${i+1}. ${x[0]}</b><div class="boxes">${'□ '.repeat(x[2])}</div><input id="a${i}"></div>`;});
h+='<button onclick="c()">Bulmacayı Bitir</button>';g.innerHTML=h;
window.c=()=>{for(let i=0;i<d.length;i++){let v=document.getElementById('a'+i).value.toUpperCase().replace(/ /g,'');if(v!=d[i][1]){alert((i+1)+'. soruyu kontrol et 😊');return;}}
g.innerHTML='<h2>🎉 Tebrikler!</h2><p>Şans çarkını çevirmeye hak kazandın.</p><div class="wheel"></div><button onclick="s()">Çevir</button>';};
window.s=()=>{g.innerHTML='<h1>☕ Tebrikler Patroniçem!</h1><h2>Kazandığın ödül: Kahve ☕</h2><p>Ödülünü dilediğin zaman kullanabilirsin. 😊</p>';};
