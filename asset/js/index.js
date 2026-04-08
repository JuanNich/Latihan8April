let age = 20

console.log("Umur saya")
console.log(age)

age = 25

console.log(age)

const nilaiUts = 0

console.log(nilaiUts);

// nilaiUts = 25

console.log(nilaiUts);

let nama = "Budi"
console.log(nama);
console.log(`nama ${nama} umur ${age}`)


const a = 10
const b = 2

console.log(`${a} +   ${b} = ${a + b}`)
console.log(`${a} -  ${b} = ${a - b}`)
console.log(`${a} *  ${b} = ${a * b}`)
console.log(`${a} /  ${b}= ${a / b}`)
console.log(`${a} %  ${b} = ${a % b}`)
console.log(`${a} **  ${b} = ${a ** b}`)

const nilai = [80, 90, 75];

const hobi = [1,2, "Gaming", "Reading", false];
console.log(hobi); // Output: "Coding" (Item pertama)
console.log(hobi[1]); // Output: "Gaming" (Item kedua)
console.log(hobi[2]); // Output: "Reading" (Item ketiga)
console.log(hobi[3]);

const laptop = {
  merk: "MacBook Pro",
  tahun: 2023,
  isBaru: true,
  warna: "Silver"
};

const hp = {
    merk: "Iphone",
    tahun: 2026,
    isBaru: true,
    warna: "brown"
};

console.log(hp);
console.log(hp.merk);
console.log(hp.tahun);

const data = [
    {
        id :1,
        name: "budi",
        hobi: ["ngocok","pedofil"],
        matakuliah : {
            kode_mk:"11223",
            nama_mk: "tidur"
        }
    },
    {
        id :2,
        name: "cinta",
        hobi: ["cdas","pedofil"],
        matakuliah : {
            kode_mk:"1223",
            nama_ml:"gabut"
        }
        }
    
]

console.log(data[1].name);
console.log(matakuliah[2].kode_mk);
data.map((item) => console.log(item.name))
