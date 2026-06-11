let kategoriAktif = "Semua";

function renderProduk(data) {

    const container =
        document.getElementById("produk-container");

    container.innerHTML = "";

    data.forEach(item => {

        container.innerHTML += `
        <div class="bg-white shadow rounded p-4">

            <h2 class="font-bold text-lg">
                ${item.nama_furnitur}
            </h2>

            <p>Bahan: ${item.bahan_kayu}</p>

            <p>
                Harga:
                Rp ${item.harga.toLocaleString('id-ID')}
            </p>

            <p>
                Stok:
                ${item.stok > 0 ? item.stok : 'Habis'}
            </p>

            <button
                onclick="pesan(${item.id})"
                class="bg-amber-700 text-white px-3 py-2 mt-3 rounded"
            >
                Pesan Sekarang
            </button>

        </div>
        `;
    });
}

function filterKategori(kategori){

    kategoriAktif = kategori;

    let hasil = mebelData;

    if(kategori !== "Semua"){
        hasil = mebelData.filter(
            item => item.kategori_ruangan === kategori
        );
    }

    renderProduk(hasil);
}

renderProduk(mebelData);

document
.getElementById("search")
.addEventListener("keyup", function(){

    const keyword =
        this.value.toLowerCase();

    const hasil = mebelData.filter(item => {

        return (
            item.nama_furnitur
            .toLowerCase()
            .includes(keyword)

            ||

            item.bahan_kayu
            .toLowerCase()
            .includes(keyword)
        );
    });

    renderProduk(hasil);

});

function pesan(id) {
    const produk =
    mebelData.find(item => item.id === id        
    );

    if(produk.stok > 0 ) {
        produk.stok--;
        alert("pesanan berhasil! \nSisa stok: " + produk.stok);
    } else {
        alert ("Produk pre-order / stok sudah habis");
    }
    filterKategori(kategoriAktif);
}