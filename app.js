let riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];
let totalUpload = Number(localStorage.getItem("upload")) || 0;
let kategoriStat = JSON.parse(localStorage.getItem("kategori")) || {};

function login() {
  const user = document.getElementById("username").value;
  if (!user) return alert("Masukkan nama usaha!");
  localStorage.setItem("user", user);
  showApp();
}

function showApp() {
  document.getElementById("login").classList.add("hidden");
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
  tampilRiwayat();
}

function buatCaption(){
  const produk = document.getElementById("produk").value;
  const deskripsi = document.getElementById("deskripsi").value;
  const kategori = document.getElementById("kategori").value;
  const gaya = document.getElementById("gaya").value;

  if (!produk || !deskripsi) {
    alert("Lengkapi data produk!");
    return;
  }

  const hook = {
    santai: [
      "Lagi pengen yang enak tapi nggak ribet?",
      "Sekali coba, dijamin pengen lagi 😍",
      "Produk lokal tapi kualitas nggak kaleng-kaleng!"
    ],
    jualan: [
      "🔥 LAGI VIRAL HARI INI 🔥",
      "Banyak yang cari, stok terbatas!",
      "Best seller pilihan pelanggan!"
    ],
    edukasi: [
      "Kenapa produk lokal patut kamu pilih?",
      "Tau nggak sih keunggulan produk ini?",
      "Produk ini punya nilai lebih lho 👇"
    ]
  };

  const manfaat = [
    "Dibuat dengan bahan pilihan",
    "Cocok untuk kebutuhan harian",
    "Harga ramah, kualitas mantap",
    "Praktis dan bikin puas"
  ];

  const cta = [
    "Yuk DM sekarang sebelum kehabisan!",
    "Klik DM dan amankan stok hari ini!",
    "Buruan order, jangan sampai kehabisan 😉",
    "Pesan sekarang, kami siap kirim!"
  ];

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  let caption = `
${pick(hook[gaya])}

✨ ${produk} ✨  
${pick(manfaat)} dan cocok untuk kamu yang suka ${kategori}.

${pick(cta)}

${buatHashtag(kategori)}
`;

function buatHashtag(kategori) {
  const hashtag = {
    kuliner: [
      "#kulinerindonesia", "#jajananlokal", "#makananenak",
      "#kulinerhits", "#jajanmurah"
    ],
    fashion: [
      "#fashionlokal", "#outfitkekinian", "#brandlokal",
      "#fashionindonesia", "#ootd"
    ],
    kerajinan: [
      "#kerajinanlokal", "#produkhandmade", "#karyaanakbangsa",
      "#umkmkreatif", "#produkunik"
    ]
  };

  const umum = [
    "#UMKMSmart", "#UMKMIndonesia", "#ProdukLokal",
    "#DukungUMKM", "#JualanOnline"
  ];

  const pilih = arr => arr.sort(() => 0.5 - Math.random()).slice(0, 3);

  return [...pilih(hashtag[kategori]), ...pilih(umum)].join(" ");
}

  document.getElementById("hasil").innerText = caption.trim();

  riwayat.unshift(caption.trim());
  localStorage.setItem("riwayat", JSON.stringify(riwayat));
  tampilRiwayat();}

  function uploadIG() {
  if (!document.getElementById("hasil").innerText) {
    alert("Buat caption dulu!");
    return;
  }

  totalUpload++;
  localStorage.setItem("upload", totalUpload);
  alert("✅ Caption berhasil diupload ke Instagram (simulasi)");
}

function bukaDashboard() {
  document.getElementById("app").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  document.getElementById("totalCaption").innerText = riwayat.length;
  document.getElementById("totalUpload").innerText = totalUpload;

  const populer = Object.keys(kategoriStat).reduce(
    (a, b) => kategoriStat[a] > kategoriStat[b] ? a : b,
    "-"
  );

  document.getElementById("kategoriPopuler").innerText = populer;
}

function kembali() {
  document.getElementById("dashboard").classList.add("hidden");
  document.getElementById("app").classList.remove("hidden");
}