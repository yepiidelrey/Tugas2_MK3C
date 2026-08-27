// ==========================================
// 1. VALIDASI FORM LOGIN (index.html)
// ==========================================
function cekLogin() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if (username === "" || password === "") {
    alert("Username dan password wajib diisi!");
  } else {
    alert("Data login sudah lengkap!");
  }
}

// ==========================================
// 2. VALIDASI FORM REGISTRASI (register.html)
// ==========================================
function cekRegister() {
  // Mengambil ID yang sesuai dengan register.html milikmu
  let nama = document.getElementById("nama_lengkap").value;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let konfirmasiPassword = document.getElementById("confirm-password").value;
  let kelas = document.getElementById("kelas").value;

  // Cek isian data penting
  if (nama === "" || username === "" || password === "") {
    alert("Data penting harus diisi!");
  } 
  // Evaluasi Tugas 2: Validasi Pilihan Kelas
  else if (kelas === "") {
    alert("Silakan pilih kelas!");
  } 
  // Evaluasi Tugas 1: Validasi Minimal 8 Karakter Password
  else if (password.length < 8) {
    alert("Password minimal 8 karakter!");
  } 
  // Validasi Kesesuaian Password
  else if (password !== konfirmasiPassword) {
    alert("Password dan konfirmasi password tidak sama!");
  } 
  // Berhasil
  else {
    alert("Data registrasi valid!");
  }
}

// ==========================================
// 3. EVALUASI TUGAS 3: FUNCTION BARU
// ==========================================
function tampilkanPesan() {
  alert("Selamat belajar JavaScript!");
}

// ==========================================
// 4. EVALUASI TUGAS 4: LOGIKA NILAI
// ==========================================
let nilai = 75;
if (nilai >= 75) {
  console.log("Lulus");
} else {
  console.log("Belum Lulus");
}

// ==========================================
// 5. CHALLENGE: LOGIKA GAME
// ==========================================
let nyawa = 3;
if (nyawa > 0) {
  console.log("Game masih berjalan");
} else {
  console.log("Game Over");
}