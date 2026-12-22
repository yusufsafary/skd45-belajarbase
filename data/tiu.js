/* Generator TIU deterministik per paket: 35 soal unik tiap paket, kunci terverifikasi rumus. */
(function(){
function rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function pick(r,a){return a[Math.floor(r()*a.length)]}
function shuffle(r,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function opts(r,ans,deltas,fmt){fmt=fmt||(v=>String(v));const set=new Set([ans]);let i=0;
 while(set.size<5){const d=deltas[i%deltas.length]*(1+Math.floor(i/deltas.length));set.add(ans+d);i++}
 const arr=shuffle(r,[...set]);return{options:arr.map(fmt),answer:arr.indexOf(ans)}}
const ANALOGY=[
 ['DOKTER','PASIEN','GURU','MURID','profesi dan pihak yang dilayani'],
 ['BUKU','MEMBACA','PENA','MENULIS','alat dan kegiatan penggunaannya'],
 ['API','PANAS','ES','DINGIN','benda dan sifat khasnya'],
 ['KAPAL','LAUT','PESAWAT','UDARA','kendaraan dan medium geraknya'],
 ['MATA','MELIHAT','TELINGA','MENDENGAR','indra dan fungsinya'],
 ['PETANI','SAWAH','NELAYAN','LAUT','profesi dan tempat bekerja'],
 ['HUTAN','POHON','GURUN','PASIR','wilayah dan unsur dominannya'],
 ['KUNCI','PINTU','KATA SANDI','AKUN','alat pembuka dan yang dibuka'],
 ['BENIH','TANAMAN','TELUR','AYAM','awal dan hasil perkembangannya'],
 ['RODA','MOBIL','SAYAP','PESAWAT','bagian dan keseluruhan'],
 ['JAM','WAKTU','TERMOMETER','SUHU','alat ukur dan yang diukur'],
 ['SUNGAI','MUARA','JALAN','UJUNG','alur dan titik akhirnya'],
 ['GARAM','ASIN','GULA','MANIS','bahan dan rasa khasnya'],
 ['HAKIM','PENGADILAN','DOKTER','RUMAH SAKIT','profesi dan tempat bertugas'],
 ['AWAN','HUJAN','API','ASAP','penyebab dan hasil yang tampak']];
const SYN=[['cermat','teliti',['ceroboh','ragu','lambat','cepat']],['gigih','tekun',['malas','lemah','ragu','pasrah']],
 ['jernih','bening',['keruh','gelap','kotor','pekat']],['ringkas','singkat',['panjang','lebar','rumit','lambat']],
 ['tangguh','kuat',['rapuh','lembut','ringan','kecil']],['waspada','siaga',['lalai','tenang','acuh','berani']],
 ['hemat','irit',['boros','mewah','kaya','cukup']],['lantang','nyaring',['pelan','lembut','sunyi','serak']],
 ['sabar','tabah',['gelisah','marah','tergesa','putus asa']],['cendekia','pandai',['bodoh','malas','ragu','sombong']],
 ['abadi','kekal',['sementara','rapuh','baru','hilang']],['fana','tidak kekal',['abadi','kuat','tetap','jelas']],
 ['giat','rajin',['malas','lambat','enggan','lelah']],['pantas','layak',['aneh','salah','jauh','berat']],
 ['saksama','teliti',['asal','cepat','ragu','kasar']]];
const ANT=[['hemat','boros',['irit','cukup','kaya','sederhana']],['berani','pengecut',['kuat','cepat','tegas','yakin']],
 ['terang','gelap',['jelas','bersih','hangat','luas']],['tinggi','rendah',['besar','panjang','jauh','lebar']],
 ['cepat','lambat',['tepat','gesit','ringan','singkat']],['rajin','malas',['tekun','gigih','sabar','hemat']],
 ['jujur','dusta',['tulus','adil','tegas','ramah']],['luas','sempit',['lebar','panjang','besar','jauh']],
 ['panas','dingin',['hangat','kering','terik','lembap']],['awal','akhir',['mula','dasar','pangkal','sumber']],
 ['naik','turun',['tambah','maju','tumbuh','berangkat']],['penuh','kosong',['padat','sesak','berat','cukup']],
 ['mudah','sulit',['ringan','sederhana','jelas','cepat']],['kuat','lemah',['tangguh','kokoh','sehat','besar']],
 ['datang','pergi',['tiba','hadir','masuk','kembali']]];
function verbal(r,kind,idx){
 if(kind==='analogi'){const a=ANALOGY[idx%ANALOGY.length];
  const wrong=shuffle(r,ANALOGY.filter(x=>x[3]!==a[3]).map(x=>x[3])).slice(0,4);
  const arr=shuffle(r,[a[3],...wrong]);
  return{topic:'Verbal · Analogi',q:a[0]+' : '+a[1]+' = '+a[2]+' : …',options:arr,answer:arr.indexOf(a[3]),
   explain:'Hubungannya '+a[4]+', jadi pasangan tepat adalah <b>'+a[3]+'</b>.'}}
 const bank=kind==='sinonim'?SYN:ANT;const a=bank[idx%bank.length];
 const arr=shuffle(r,[a[1],...a[2]]);
 return{topic:'Verbal · '+(kind==='sinonim'?'Sinonim':'Antonim'),
  q:(kind==='sinonim'?'Sinonim':'Antonim')+' kata “'+a[0]+'” adalah …',options:arr,answer:arr.indexOf(a[1]),
  explain:'Kata “'+a[0]+'” '+(kind==='sinonim'?'bermakna sama dengan':'berlawanan makna dengan')+' <b>'+a[1]+'</b>.'}}
function numeric(r,type,pkg,i){
 const n=(min,max)=>min+Math.floor(r()*(max-min+1));
 let q,ans,ex,fmt;
 if(type===0){const a=n(2,15),d=n(3,14),seq=[0,1,2,3,4].map(k=>a+d*k+k*k);ans=a+d*5+25;
  q='Deret: '+seq.join(', ')+', … Bilangan berikutnya adalah …';
  ex='Selisih naik beraturan, suku berikutnya <b>'+ans+'</b>.'}
 else if(type===1){const a=n(3,20),m=n(2,4),seq=[0,1,2,3].map(k=>a*Math.pow(m,k));ans=a*Math.pow(m,4);
  q='Deret: '+seq.join(', ')+', … Bilangan berikutnya adalah …';ex='Tiap suku dikali '+m+', hasil <b>'+ans+'</b>.'}
 else if(type===2){const x=n(2,9),y=n(3,12),tot=(x+y)*n(20,90);ans=tot*y/(x+y);
  q='Perbandingan uang A dan B adalah '+x+' : '+y+'. Jumlah uang mereka Rp'+tot.toLocaleString('id-ID')+'.000. Uang B adalah …';
  fmt=v=>'Rp'+v.toLocaleString('id-ID')+'.000';ex='Total '+(x+y)+' bagian, uang B = '+y+'/'+(x+y)+' × total = <b>'+fmt(ans)+'</b>.'}
 else if(type===3){const base=n(10,60)*10000,p1=pick(r,[10,20,25,30,40,50]),p2=pick(r,[5,10,20,25]);
  ans=Math.round(base*(1-p1/100)*(1-p2/100));fmt=v=>'Rp'+v.toLocaleString('id-ID');
  q='Harga barang '+fmt(base)+' didiskon '+p1+'%, lalu didiskon lagi '+p2+'%. Harga akhirnya …';
  ex='Diskon bertingkat dihitung berurutan, harga akhir <b>'+fmt(ans)+'</b>.'}
 else if(type===4){const v=pick(r,[36,45,54,60,72,80,90]),t=n(2,6);ans=v*t;
  q='Sebuah kendaraan bergerak '+v+' km/jam selama '+t+' jam. Jarak yang ditempuh …';
  fmt=x=>x+' km';ex='Jarak = kecepatan × waktu = '+v+' × '+t+' = <b>'+ans+' km</b>.'}
 else if(type===5){const w=n(4,12),d=n(6,20),w2=w*2;ans=d/2;
  q='Pekerjaan selesai oleh '+w+' pekerja dalam '+d+' hari. Bila pekerja menjadi '+w2+' orang, pekerjaan selesai dalam …';
  fmt=x=>x+' hari';ex='Perbandingan berbalik nilai, waktu menjadi separuh: <b>'+ans+' hari</b>.'}
 else if(type===6){const a=n(12,48),b=n(3,9);ans=a*b+a;
  q='Hasil dari '+a+' × '+b+' + '+a+' adalah …';ex='Kerjakan perkalian dulu: '+(a*b)+' + '+a+' = <b>'+ans+'</b>.'}
 else if(type===7){const pct=pick(r,[15,20,25,30,40,45,60,75]),base=n(4,40)*20;ans=base*pct/100;
  q=pct+'% dari '+base+' adalah …';ex=pct+'/100 × '+base+' = <b>'+ans+'</b>.'}
 else if(type===8){let a=n(5,30),b=n(4,25),c=n(3,20);c+=((3-(a+b+c)%3)%3);ans=c;
  q='Nilai rata-rata tiga bilangan adalah '+((a+b+c)/3)+'. Dua bilangan adalah '+a+' dan '+b+'. Bilangan ketiga adalah …';
  ans=c;ex='Jumlah tiga bilangan = '+(a+b+c)+', dikurangi '+a+' dan '+b+' menghasilkan <b>'+c+'</b>.'}
 else if(type===9){const x=n(3,18),k=n(2,7),c=n(2,20);ans=x;
  q='Bila '+k+'x + '+c+' = '+(k*x+c)+', nilai x adalah …';ex='Kurangkan '+c+', lalu bagi '+k+', diperoleh x = <b>'+x+'</b>.'}
 else if(type===10){const a=n(6,30),b=n(6,30);const g=(x,y)=>y?g(y,x%y):x;ans=a*b/g(a,b);
  q='KPK dari '+a+' dan '+b+' adalah …';ex='KPK adalah kelipatan persekutuan terkecil: <b>'+ans+'</b>.'}
 else if(type===11){const p=n(6,30),l=n(4,20);ans=2*(p+l);
  q='Keliling persegi panjang berukuran '+p+' cm × '+l+' cm adalah …';
  fmt=x=>x+' cm';ex='Keliling = 2 × ('+p+' + '+l+') = <b>'+ans+' cm</b>.'}
 else if(type===12){const buy=n(20,90)*1000,profit=pick(r,[10,20,25,50]);ans=buy*(1+profit/100);
  fmt=v=>'Rp'+v.toLocaleString('id-ID');
  q='Barang dibeli '+fmt(buy)+' lalu dijual dengan untung '+profit+'%. Harga jualnya …';
  ex='Harga jual = modal × '+(1+profit/100)+' = <b>'+fmt(ans)+'</b>.'}
 else{const a=n(20,90),b=n(5,40);ans=a-b;
  q='Selisih dua bilangan adalah '+ans+'. Bilangan terbesar adalah '+a+'. Bilangan terkecil adalah …';
  ex=a+' − '+ans+' = <b>'+b+'</b>.';ans=b}
 const o=opts(r,ans,[2,-2,5,-5,10,-10,1,-1],fmt);
 return{topic:'Numerik',q,options:o.options,answer:o.answer,explain:ex}}
function logic(r,idx){
 const sets=[
  ['Semua pegawai disiplin. Sebagian pegawai adalah atlet.','Sebagian atlet adalah pegawai','Semua atlet disiplin','Semua pegawai atlet','Tidak ada atlet disiplin'],
  ['Semua dokter memakai jas putih saat bertugas. Rina adalah dokter.','Rina memakai jas putih saat bertugas','Rina selalu memakai jas putih','Semua pemakai jas putih dokter','Rina bukan dokter'],
  ['Tidak ada ikan yang bernapas dengan paru-paru. Paus bernapas dengan paru-paru.','Paus bukan ikan','Paus adalah ikan','Semua hewan laut ikan','Paus bernapas dengan insang'],
  ['Semua peserta lulus administrasi. Budi peserta.','Budi lulus administrasi','Budi pasti lulus SKD','Semua yang lulus administrasi peserta','Budi tidak ikut SKD'],
  ['Sebagian guru adalah penulis. Semua penulis rajin membaca.','Sebagian guru rajin membaca','Semua guru penulis','Semua pembaca guru','Tidak ada guru membaca']];
 const s=sets[idx%sets.length];const arr=shuffle(r,[s[1],s[2],s[3],s[4],'Tidak dapat disimpulkan']);
 return{topic:'Logika · Silogisme',q:s[0]+' Kesimpulan yang pasti benar …',options:arr,answer:arr.indexOf(s[1]),
  explain:'Kesimpulan sah hanya yang mengikuti premis tanpa melampaui isi premis: <b>'+s[1]+'</b>.'}}
window.makeTIU=function(pkg){
 const r=rng(1000+pkg*7919);const out=[];
 for(let i=0;i<35;i++){
  let item;
  if(i<8)item=verbal(r,'analogi',pkg*3+i);
  else if(i<12)item=verbal(r,'sinonim',pkg*2+i);
  else if(i<15)item=verbal(r,'antonim',pkg*2+i);
  else if(i<18)item=logic(r,pkg+i);
  else item=numeric(r,(i+pkg)%14,pkg,i);
  out.push({sub:'TIU',topic:item.topic,q:item.q,options:item.options,answer:item.answer,explain:item.explain});
 }
 return out;
};
})();
