const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputEvent = document.querySelector("#event");
const formReservasi = document.querySelector("#formReservasi");


const peserta = [];

const namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
];

const daftarPeserta = document.querySelector("#daftarPeserta");
const jumlahPeserta = document.querySelector("#jumlahPeserta");

formReservasi.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = inputNama.value.trim();
    const email = inputEmail.value.trim();
    const event = inputEvent.value.trim();

    const tanggal = new Date();

const tanggalDaftar = `${tanggal.getDate()} ${namaBulan[tanggal.getMonth()]} ${tanggal.getFullYear()}`;

    const dataPeserta = {
        nama: nama,
        email: email,
        event: event,
        tanggal: tanggalDaftar
    };

    if (nama === "" || email === "" || event === "") {
        alert("Silakan isi semua form.");
        return;
    }

    peserta.push(dataPeserta);

    jumlahPeserta.textContent = peserta.length;
    daftarPeserta.innerHTML = "";

    for (let i = 0; i < peserta.length; i++) {
        const data = peserta[i];
        const nomor = i + 1;
        const listItem = document.createElement("li");
        listItem.innerHTML = `${nomor}. ${data.nama} - ${data.email} - ${data.event} - ${data.tanggal}`;
        
        daftarPeserta.appendChild(listItem);
        console.log(data);
}

});
