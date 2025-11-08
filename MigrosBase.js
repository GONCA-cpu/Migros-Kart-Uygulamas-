/*main ->  musteri ->  migrosBase
şeklinde veri alışverişi aktarımı sağlanır

burası örnek olarak verildi başka şekilde yazmaya örnektir =>
 hesapla() {
        return super.hesapla();
    }
}
*/ 

class MigrosBase {
    indirimOrani = 50;

    constructor(isim, soyisim, kartVarmi, urunler) {
        this.isim = isim;
        this.soyisim = soyisim;
        this.kartVarmi = kartVarmi;
        this.urunler = urunler;
    }

    hesapla() {
        let odenecekTutar = 0;

          if (this.urunleriKontrolEt(this.urunler)) {
            // sepet dolu
            if (this.kartVarmi) {
                // money kartı vardır.
                this.urunler.forEach((urun) => {
                    odenecekTutar += (urun.fiyat * (100 - this.indirimOrani)) / 100;
                });
            } else {
                // money kartı yoktur.
                this.urunler.forEach((urun) => {
                    odenecekTutar += urun.fiyat;
                });
            }
        } else {
            alert("En az bir tane ürün satın almalısınız");
        }
        return odenecekTutar;
    }



    urunleriKontrolEt(urunler){
        if(urunler != null && urunler.length > 0){
            return true;
        }
        return false;
    }
}