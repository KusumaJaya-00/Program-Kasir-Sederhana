function hitungHarga(){
    const namaBarang = document.getElementById("nama-barang").value;
    const hargaBarang = parseFloat(document.getElementById("harga-barang").value);
    const jumlahBarang = parseInt(document.getElementById("jumlah-barang").value);

    const subtotalValue = document.getElementById("subtotal-value");
    const diskonValue = document.getElementById("diskon-value");
    const totalValue = document.getElementById("total-value");

    const subtotalHarga = hargaBarang * jumlahBarang;

    document.querySelector("#subtotal-output .subtotal-text").textContent = `${namaBarang} (${jumlahBarang}x)`;
    subtotalValue.textContent = `Rp.${subtotalHarga}`;

    let diskon = 0;
    if (subtotalHarga > 100000) {
        diskon = subtotalHarga * 0.1;
        diskonValue.textContent = `- Rp.${diskon}`;
    }else{
        diskonValue.textContent = "Tidak Berlaku";
    }
    const totalHarga = subtotalHarga - diskon;
    totalValue.textContent = `Rp. ${totalHarga}`;
}