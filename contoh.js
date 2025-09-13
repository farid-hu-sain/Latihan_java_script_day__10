// let perpus = {};
let perpus = [];
// let listPengunjung = {};
let listPengunjung = [];
let infoData = []


const manageData = {
    perpus: function (key, value) {
        // perpus[key] = value;
        perpus.push({[key]: value});
    },
    pengunjung:
        function (key, value) {
            // listPengunjung[key] = value;
               listPengunjung.push({[key]: value});
        },
    infoData: function () {
        // let info = {...listPengunjung,...perpus};
        return [[...perpus], [...listPengunjung]];
    }
}

manageData.pengunjung("Nama", "Bambang Pengunjung");
manageData.pengunjung("Alamat", "Bekasi");
manageData.pengunjung("Phone", "089502433722");

manageData.perpus("Nama", "Bambang Perpus");
manageData.perpus("Alamat", "Bekasi");
manageData.perpus("Phone", "089502433722");

let data1 = [];
data1["d1"] = "ISI";
data1["d2"] = "ISI 2";

let data2 = ["data3",...data1];

let data4 = [...data1,...data2];

console.log(data1.length);


console.table(perpus);
console.table(listPengunjung);

console.table(manageData.infoData().length);

const manageData1 = {
    dataPengunjung : [],

    dataPerpus : [],

    add: function (key,value,data) {
        if (!data) {
            console.error('Masukan Data Nya kemana ?');
        }
        else if (data == "perpus") {
            this.dataPerpus.push({[key]: value});
        } else if (data == "pengunjung"){
            this.dataPengunjung.push({[key]: value});
        } else {
            console.error('Data nya ngk ada?');
        }
    },
    infoData: function () {
        return [[...this.dataPengunjung], [...this.dataPerpus]];
    }
}

manageData1.add("Nama", "Bambang Pengunjung","pengunjung");
manageData1.add("Alamat", "Bekasi","pengunjung");
manageData1.add("Phone", "089502433722","pengunjung");

manageData1.add("Nama", "Bambang perpus","perpus");
manageData1.add("Alamat", "Bekasi","perpus");
manageData1.add("Phone", "089502433722","perpus");

console.table(manageData1.infoData());


const manageData3 = {

    dataPengunjung_1 : [],

    dataPerpus_2 : [],

    add:function (key,value,data) {
        if (!data) {
            console.error('Masukan Data Nya kemana ?');
        }
        else if (data == "1") {
            this.dataPerpus_2.push({[key]: value});
        } else if (data == "2"){
            this.dataPengunjung_1.push({[key]: value});
        } else {
            console.error('Data nya ngk ada?');
        }
    },

    delete: function(){},
    infoData: function (data) {
         if (!data) {
            console.error('Masukan Data Nya kemana ?');
        } else if(data == "1") {
            return [[...this.dataPengunjung_1]];
        } else if (data == "2") {
            return [[...this.dataPerpus_2]];
        } else if (data == "all") {
            return [[...this.dataPengunjung_1],[...this.dataPerpus_2]];
        }
    }
}

manageData3.add("Nama", "Bambang Pengunjung","1");
manageData3.add("Alamat", "Bekasi","1");
manageData3.add("Phone", "089502433722","1");
manageData3.add("Nama", "Bambang perpus","2");
manageData3.add("Alamat", "Bekasi","2");
manageData3.add("Phone", "089502433722","2");

console.table(manageData3.infoData('all'));

let user = {
    nama : "Dina",
    umur : 22
}
let { nama, umur} = user
console.log(nama);

let angka = [10, 20, 30]
let [a, b, c] = angka
console.log(a);

let angka1 = [1,2,3,4]
let [d,e,f, g] = angka1
console.log(d);

let mobil = {
    merek : "Lambo",
    tahun : "2020",
    warna : "Hitam"
}
let {merek, tahun, warna} = mobil
console.log(merek);

let gabung = {...user, ...mobil}
console.log(gabung);

function jumlahkan (...angka) {
    let total = 0;
    for (let i of angka) {
        total += i;
    }
    return total;
}

console.log(jumlahkan(1,2,3,4,5));

let toko = {
  data: [],

  // Method tambahBanyak pakai rest operator
  tambahBanyak: function(...makanan) {
    makanan.forEach((item, index) => {
      let objMakanan = {
        id: this.data.length + 1, // auto increment id
        nama: item.nama,
        harga: item.harga,
        tersedia: true
      };

      this.data.push(objMakanan);
      console.log(`Ditambahkan: ${objMakanan.nama} (Rp${objMakanan.harga})`);
    });
  }
};

// Contoh penggunaan
toko.tambahBanyak(
  { nama: "Nasi Goreng", harga: 15000 },
  { nama: "Mie Ayam", harga: 12000 },
  { nama: "Sate Ayam", harga: 20000 }
);

console.log(toko.data);
