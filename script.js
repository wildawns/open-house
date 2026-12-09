// 1. Mengisi input tanggal pendaftaran secara otomatis dengan tanggal hari ini
document.getElementById('tanggal').valueAsDate = new Date();

// 2. Menangani kejadian (event) saat tombol "Daftar & Cetak Tiket" diklik
document.getElementById('registrationForm').addEventListener('submit', function(event) {
    // Mencegah browser me-refresh halaman saat form dikirim
    event.preventDefault();

    // Mengambil data yang diketik pengguna dari masing-masing ID input
    const nama = document.getElementById('nama').value;
    const hari = document.getElementById('kegiatan').value;
    const email = document.getElementById('email').value;
    const telepon = document.getElementById('telepon').value;

    // Membuat nomor kursi acak 4 digit (contoh: 0001 sampai 0150)
    const randomSeat = String(Math.floor(1 + Math.random() * 150)).padStart(4, '0');

    // Menampilkan data peserta ke dalam elemen-elemen pada desain tiket
    document.getElementById('out-nama').textContent = nama.toUpperCase();
    document.getElementById('out-hari').textContent = hari;
    document.getElementById('out-kontak').textContent = telepon + " / " + email;
    document.getElementById('out-seat').textContent = randomSeat;

    // Mengubah display tiket dari 'none' menjadi 'block' agar muncul di layar
    const ticketArea = document.getElementById('ticket-output-area');
    ticketArea.style.display = 'block';

    // Menggulirkan layar (scroll) secara halus menuju tiket yang baru muncul
    ticketArea.scrollIntoView({ behavior: 'smooth' });
});

// 3. Fungsi untuk menyembunyikan kembali tiket saat tombol "Reset Form" diklik
function resetTiket() {
    document.getElementById('ticket-output-area').style.display = 'none';
}

// 4. Fungsi untuk menampilkan pop-up konfirmasi saat tombol Pre-Order Merchandise diklik
function pesanMerch(namaItem) {
    alert(
        "Terima kasih! '" + namaItem + "' telah ditambahkan ke daftar Pre-Order.\n" +
        "Kamu bisa mengambil & membayarnya di booth Merchandise saat acara Open House berlangsung."
    );
}