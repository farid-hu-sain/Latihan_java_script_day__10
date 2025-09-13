let menu = [];

function tambahBanyak(...makanan) {
  console.log("🚀 TESTING MENU MAKANAN");
  console.log(`Akan menambah ${makanan.length} makanan:`);

  makanan.forEach(item => {
    menu.push(item);
    console.log(`✅ "${item}" ditambahkan ke menu!`);
  });
}

tambahBanyak("Nasi Goreng", "Mie Ayam", "Es Teh", "Ayam Bakar");

console.log("\nData menu sekarang:", menu);

// soal 2
let restoran = {
  header: "🍽️ === MENU MAKANAN ===",
  menu: [
    { id: 1, nama: "Nasi Goreng", harga: 25000, tersedia: true },
    { id: 2, nama: "Mie Ayam", harga: 20000, tersedia: true },
    { id: 3, nama: "Es Teh", harga: 5000, tersedia: true },
    { id: 4, nama: "Ayam Bakar", harga: 35000, tersedia: true }
  ]
};

function menuMakanan(menuList, header) {
  console.log(header);

  menuList.forEach((item, index) => {
    const { id, nama, harga, tersedia } = item; 

    const hargaFormat = `Rp ${harga.toLocaleString("id-ID")}`;

    console.log(
      `${index + 1}. [ID ${id}] ${nama} - ${hargaFormat} ${tersedia ? "✅ Tersedia" : "❌ Habis"}`
    );
  });
}
menuMakanan(restoran.menu, restoran.header);

// Soal 3
function updateMenu(restoran) {

  let menu1 = restoran.menu.find(item => item.id === 1);
  if (menu1) {
    menu1.harga = 20000;
    console.log("✅ Harga menu ID 1 berhasil diupdate!");
  }

  let menu3 = restoran.menu.find(item => item.id === 3);
  if (menu3) {
    menu3.harga = 10000;
    console.log("✅ Harga menu ID 3 berhasil diupdate!");
  }

  let index2 = restoran.menu.findIndex(item => item.id === 2);
  if (index2 !== -1) {
    console.log(`✅ "${restoran.menu[index2].nama}" dihapus!`);
    restoran.menu.splice(index2, 1);
  }

  let index4 = restoran.menu.findIndex(item => item.id === 4);
  if (index4 !== -1) {
    console.log(`✅ "${restoran.menu[index4].nama}" dihapus!`);
    restoran.menu.splice(index4, 1);
  }

  return restoran;
}

updateMenu(restoran);

console.log(restoran);

// Soal 4

function isi(restoran) {
  let tersedia1 = restoran.menu.filter(item => item.tersedia);

  if (tersedia1.length > 0) {
    tersedia1.forEach((item, index) => {
      console.log(`${index + 1}. [ID ${item.id}] ${item.nama} - Rp ${item.harga} ✅ Tersedia`);
    });
  } else {
    console.log("Menu sudah tidak tersedia");
  }
}

isi(restoran);



