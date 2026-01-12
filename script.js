let simpanan = null;

// Update Unit dropdown ikut kategori
function updateUnit(){
  const unitSelect = document.getElementById("unit");
  const kategori = document.getElementById("kategori").value;

  unitSelect.innerHTML = ""; // Kosongkan dropdown dulu

  let options = [];

  if(kategori === "BADAN BERUNIFORM"){
    options = ["PENGAKAP","PUTERI ISLAM","TKRS"];
  }
  else if(kategori === "PERSATUAN"){
    options = ["KELESTARIAN","STEM","KELAB SIMPANAN PENDIDIKAN","KELAB DOKTOR MUDA","KELAB PENCEGAHAN JENAYAH"];
  }
  else if(kategori === "SUKAN"){
    options = ["HOKI","BOLA BALING","OLAHRAGA","PETANQUE"];
  }
  else if(kategori === "AKTIVITI TAHUNAN"){
    options = ["PERKHEMAHAN","SUKAN TAHUNAN","MERENTAS DESA"];
  }

  options.forEach(opt => {
    const option = document.createElement("option");
    option.value = opt;
    option.text = opt;
    unitSelect.appendChild(option);
  });
}

// Auto kira peratus
function kiraPeratus(){
  if(hadir.value && sepatutnya.value){
    peratus.value=((hadir.value/sepatutnya.value)*100).toFixed(2)+" %";
  }
}

// Simpan data ke LocalStorage
function simpanData(){
  simpanan={
    login: login.value,
    tajuk:tajuk.value,
    kategori:kategori.value,
    unit:unit.value,
    tarikh:tarikh.value,
    masa:masa.value,
    tempat:tempat.value,
    hadir:hadir.value,
    sepatutnya:sepatutnya.value,
    peratus:peratus.value,
    guru:guru.value,
    objektif:objektif.value,
    laporan:laporan.value,
    gambar:[]
  };

  const files=gambar.files;
  for(let i=0;i<Math.min(files.length,3);i++){
    const r=new FileReader();
    r.onload=e=>{
      simpanan.gambar.push(e.target.result);
      localStorage.setItem("laporanKoko",JSON.stringify(simpanan));
    };
    r.readAsDataURL(files[i]);
  }

  if(files.length===0){
    localStorage.setItem("laporanKoko",JSON.stringify(simpanan));
  }

  alert("LAPORAN BERJAYA DISIMPAN");
}

// Jana PDF profesional
function janaPDF(){
  const data = JSON.parse(localStorage.getItem("laporanKoko"));
  if(!data){ alert("SIMPAN DULU"); return; }

  const {jsPDF} = window.jspdf;
  const pdf = new jsPDF();

  let y = 20;
  pdf.rect(10,10,190,277);

  // HEADER BOLD
  pdf.setFont("helvetica","bold");
  pdf.setFontSize(16);
  pdf.text("LAPORAN AKTIVITI KOKURIKULUM".toUpperCase(),105,y,{align:"center"});
  y+=8;
  pdf.setFontSize(12);
  pdf.text("SK MORNI POK".toUpperCase(),105,y,{align:"center"});
  y+=12;

  // MAKLUMAT AKTIVITI - normal
  pdf.setFont("helvetica","normal");
  pdf.setFontSize(11);
  const info = [
    `LOGIN : ${data.login.toUpperCase()}`,
    `TARIKH : ${data.tarikh.toUpperCase()}`,
    `MASA : ${data.masa.toUpperCase()}`,
    `TEMPAT : ${data.tempat.toUpperCase()}`,
    `KATEGORI : ${data.kategori.toUpperCase()}`,
    `UNIT : ${data.unit.toUpperCase()}`,
    `KEHADIRAN : ${data.hadir}/${data.sepatutnya} (${data.peratus.toUpperCase()})`,
    `GURU : ${data.guru.toUpperCase()}`
  ];
  info.forEach(i => { pdf.text(i,20,y); y+=6; });
  y+=6;

  // TAJUK AKTIVITI - header bold
  pdf.setFont("helvetica","bold");
  pdf.setFontSize(12);
  pdf.text("TAJUK AKTIVITI",20,y);
  y+=6;
  pdf.setFont("helvetica","normal");
  pdf.text(data.tajuk.toUpperCase(),20,y);
  y+=10;

  // OBJEKTIF - header bold
  pdf.setFont("helvetica","bold");
  pdf.text("OBJEKTIF",20,y);
  y+=6;
  pdf.setFont("helvetica","normal");
  pdf.text(pdf.splitTextToSize(data.objektif.toUpperCase(),170),20,y);
  y+=12;

  // LAPORAN AKTIVITI - header bold
  pdf.setFont("helvetica","bold");
  pdf.text("LAPORAN AKTIVITI",20,y);
  y+=6;
  pdf.setFont("helvetica","normal");
  pdf.text(pdf.splitTextToSize(data.laporan.toUpperCase(),170),20,y);
  y+=20;

  // GAMBAR - max 3
  let x = 20;
  let gambarCount = 0;
  data.gambar.forEach(img => {
    if(gambarCount >= 3) return;
    pdf.addImage(img,"JPEG",x,y,50,50);
    x+=60;
    gambarCount++;
  });
  y+=60;

  // TANDATANGAN - header bold
  y+=20;
  pdf.setFont("helvetica","bold");
  pdf.line(20,y,80,y);
  pdf.line(120,y,180,y);
  y+=6;
  pdf.text("TANDATANGAN GURU",30,y);
  pdf.text("TANDATANGAN GPK KOKO",125,y);

  // Save PDF
  pdf.save("LAPORAN_KOKURIKULUM_SK_MORNI_POK.pdf");
}
