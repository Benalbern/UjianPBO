
class Kendaraan {
  constructor(nama, hargaPerHari) {
    this.nama = nama;
    this.hargaPerHari = hargaPerHari;
  }

  totalHarga(hari) {
    const total = this.hargaPerHari * hari;
    return `Total sewa ${this.nama}: ${total}`;
  }
}

class Motor extends Kendaraan {
  constructor(nama, hargaPerHari) {
    super(nama, hargaPerHari);
  }
}

class Mobil extends Kendaraan {
  constructor(nama, hargaPerHari) {
    super(nama, hargaPerHari);
  }
}


const sewa1 = new Mobil("Innova", 500000);
console.log(sewa1.totalHarga(3)); 

const sewa2 = new Motor("Vario", 50000);
console.log(sewa2.totalHarga(2)); 

const sewa3 = new Mobil("Avanza", 300000);
console.log(sewa3.totalHarga(2)); 





// "Jika ada diskon khusus untuk member, di mana sebaiknya logika diskon tersebut diletakkan
// dalam Class?"

// Logika diskon diletakkan di dalam class Kendaraan pada metode totalHarga agar berlaku untuk semua jenis kendaraan. Namun, jika besaran diskon berbeda antara mobil dan motor, bisa menggunakan method overriding di masing-masing subclass (Mobil atau Motor) untuk menerapkan perhitungan yang lebih spesifik.
