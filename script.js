let hargaTiket = 0;

// Menampilkan harga sesuai tiket yang dipilih
function updateHarga() {

    const jenis = document.getElementById("jenis").value;
    const harga = document.getElementById("harga");

    switch (jenis) {
        case "Bioskop":
            hargaTiket = 50000;
            break;

        case "Bus":
            hargaTiket = 120000;
            break;

        case "Kereta":
            hargaTiket = 180000;
            break;

        case "Pesawat":
            hargaTiket = 850000;
            break;

        default:
            hargaTiket = 0;
    }

    if (hargaTiket > 0) {
        harga.value = "Rp " + hargaTiket.toLocaleString("id-ID");
    } else {
        harga.value = "";
    }
}

// Menghitung total pembayaran
function hitungTotal() {

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const jenis = document.getElementById("jenis").value;
    const jumlah = parseInt(document.getElementById("jumlah").value);
    const tanggal = document.getElementById("tanggal").value;

    if (nama == "" || email == "" || telepon == "" || jenis == "" || !jumlah || tanggal == "") {
        alert("Silakan lengkapi semua data!");
        return;
    }

    const total = hargaTiket * jumlah;

    document.getElementById("outputNama").innerHTML =
        "<strong>Nama :</strong> " + nama;

    document.getElementById("outputTiket").innerHTML =
        "<strong>Jenis Tiket :</strong> " + jenis;

    document.getElementById("outputJumlah").innerHTML =
        "<strong>Jumlah Tiket :</strong> " + jumlah;

    document.getElementById("outputTotal").innerHTML =
        "<strong>Total Pembayaran :</strong> Rp " +
        total.toLocaleString("id-ID");

    alert("Pemesanan berhasil!");
}

// Reset Form
function resetForm() {

    document.querySelector("form").reset();

    document.getElementById("harga").value = "";

    document.getElementById("outputNama").innerHTML = "";
    document.getElementById("outputTiket").innerHTML = "";
    document.getElementById("outputJumlah").innerHTML = "";
    document.getElementById("outputTotal").innerHTML = "";

    hargaTiket = 0;
}