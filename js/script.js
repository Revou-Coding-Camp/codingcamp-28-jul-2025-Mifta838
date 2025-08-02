// script.js

// Event listener yang memastikan kode dijalankan setelah seluruh halaman HTML dimuat.
document.addEventListener("DOMContentLoaded", () => {
  // Memanggil fungsi untuk menampilkan pesan sambutan saat halaman pertama kali dibuka.
  welcomeMessage();

  // Memastikan input nama kosong saat halaman dimuat ulang.
  const nameInput = document.getElementById("name-input");
  if (nameInput) {
    nameInput.value = "";
  }
});

/**
 * welcomeMessage()
 *
 * Fungsi ini meminta nama pengguna melalui popup `prompt()` dan menampilkannya di bagian Hero Section.
 * Jika pengguna membatalkan atau tidak memasukkan nama, nama default "Guest" akan digunakan.
 */
function welcomeMessage() {
  // Menampilkan popup prompt dan menyimpan input pengguna.
  const name = prompt("Please enter your name:");

  // Mengambil elemen HTML tempat nama akan ditampilkan.
  const welcomeElement = document.getElementById("welcome-speach");

  // Memeriksa apakah pengguna memasukkan nama dan elemen HTML ada.
  if (name && name.trim() !== "" && welcomeElement) {
    // Menampilkan nama pengguna.
    welcomeElement.textContent = name;

    // Memberikan efek animasi transisi warna yang menarik.
    welcomeElement.style.transition = "color 0.6s";
    welcomeElement.style.color = "#3b82f6"; // Warna awal

    // Mengubah warna setelah jeda 1.2 detik untuk efek visual.
    setTimeout(() => {
      welcomeElement.style.color = "#a21caf"; // Warna akhir
    }, 1200);
  } else if (welcomeElement) {
    // Jika tidak ada nama yang dimasukkan, gunakan nama default.
    welcomeElement.textContent = "Guest";
  }
}

/**
 * validateForm()
 *
 * Fungsi ini memvalidasi input formulir nama, email, dan pesan di bagian "Message Us".
 * Jika ada input yang kosong, akan menampilkan alert dan fokus ke input yang bermasalah.
 * Jika semua valid, akan menampilkan pesan sukses.
 */
function validateForm() {
  const nameInput = document.getElementById("name-input");
  const emailInput = document.getElementById("email-input");
  const messageInput = document.getElementById("message-input");
  const result = document.getElementById("result-form");

  if (!nameInput || !emailInput || !messageInput || !result) {
    return;
  }

  // Validasi input nama
  if (nameInput.value.trim() === "") {
    alert("Name cannot be empty!");
    nameInput.focus();
    result.textContent = "";
    return;
  }

  // Validasi input email (hanya cek kekosongan)
  if (emailInput.value.trim() === "") {
    alert("Email cannot be empty!");
    emailInput.focus();
    result.textContent = "";
    return;
  }

  // Validasi input pesan
  if (messageInput.value.trim() === "") {
    alert("Message cannot be empty!");
    messageInput.focus();
    result.textContent = "";
    return;
  }

  // Jika semua valid, tampilkan pesan sukses.
  result.textContent = `Hello, ${nameInput.value}! Your message has been sent successfully.`;

  // Memberikan efek animasi fade-in pada pesan hasil.
  result.style.opacity = 0;
  setTimeout(() => {
    result.style.transition = "opacity 0.6s";
    result.style.opacity = 1;
  }, 100);

  // Mengosongkan semua input setelah pesan terkirim.
  nameInput.value = "";
  emailInput.value = "";
  document.getElementById("phone-input").value = "";
  messageInput.value = "";
}
