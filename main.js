
let mesaj = `
Migrosa hoşgeldiniz.
Money kartınız var mı ?
1-evet
2-hayır`;

const urunler = [
    { urunIsmi: "Süt", fiyat: 15 },
    { urunIsmi: "Bebek bezi", fiyat: 100 },
    { urunIsmi: "Kuşbaşı", fiyat: 220 }
];

let sonuc = confirm(mesaj);
let odenecekTutar;

if (sonuc) {
    let isim = prompt("Adınızı giriniz:");
    let soyisim = prompt("Soyisminizi giriniz:");
    const musteri = new Musteri(isim, soyisim, sonuc, urunler);
    odenecekTutar = musteri.hesapla();

    alert(`Müşteri bilgileri: ${isim} ${soyisim}
Ödenecek tutar: ${odenecekTutar} TL`);
} else {
    const musteri = new Musteri(null, null, sonuc, urunler);
    odenecekTutar = musteri.hesapla();
    alert(`Ödenecek tutar: ${odenecekTutar} TL`);
}