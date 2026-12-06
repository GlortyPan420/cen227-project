// Sitede kullanılacak örnek hizmet verileri
const hizmetler = [
  {
    id: 1,
    ad: "Saç Kesimi ve Şekillendirme",
    kategori: "Saç Bakımı",
    aciklama: "Yüz şeklinize ve tarzınıza uygun profesyonel saç kesimi.",
    sure: "45 dakika",
    fiyat: 450,
    uzman: "Elif Yılmaz",
    uzmanlik: "Saç Tasarımı Uzmanı",
    deneyim: "8 yıl",
    uzmanAciklama: "Elif, saç kesimi ve kişiye özel saç tasarımı alanında deneyimlidir. Her müşterinin tarzına uygun bir görünüm oluşturmayı hedefler.",
    ikon: "✂️"
  },
  {
    id: 2,
    ad: "Saç Boyama",
    kategori: "Saç Bakımı",
    aciklama: "Saçınıza uygun renk, tonlama ve boya uygulamaları.",
    sure: "120 dakika",
    fiyat: 1800,
    uzman: "Elif Yılmaz",
    uzmanlik: "Renk Uzmanı",
    deneyim: "8 yıl",
    uzmanAciklama: "Elif, renk seçimi ve saç boyama uygulamalarında müşterinin beklentisini ve saç yapısını dikkate alır.",
    ikon: "🎨"
  },
  {
    id: 3,
    ad: "Manikür ve Pedikür",
    kategori: "El ve Ayak Bakımı",
    aciklama: "El ve ayak tırnakları için düzenli bakım uygulaması.",
    sure: "60 dakika",
    fiyat: 650,
    uzman: "Zeynep Demir",
    uzmanlik: "El ve Ayak Bakım Uzmanı",
    deneyim: "5 yıl",
    uzmanAciklama: "Zeynep, el ve ayak bakımı alanında hijyen ve müşteri memnuniyetini ön planda tutar.",
    ikon: "💅"
  },
  {
    id: 4,
    ad: "Cilt Bakımı",
    kategori: "Cilt Bakımı",
    aciklama: "Cilt tipine uygun temel temizlik ve bakım uygulaması.",
    sure: "60 dakika",
    fiyat: 950,
    uzman: "Merve Kaya",
    uzmanlik: "Cilt Bakım Uzmanı",
    deneyim: "6 yıl",
    uzmanAciklama: "Merve, cilt tipine uygun bakım uygulamaları konusunda eğitimli bir güzellik uzmanıdır.",
    ikon: "✨"
  },
  {
    id: 5,
    ad: "Kaş Tasarımı",
    kategori: "Yüz Bakımı",
    aciklama: "Yüz hatlarınıza uygun kaş şekillendirme hizmeti.",
    sure: "30 dakika",
    fiyat: 350,
    uzman: "Derya Aydın",
    uzmanlik: "Kaş ve Kirpik Uzmanı",
    deneyim: "4 yıl",
    uzmanAciklama: "Derya, yüz şekline uygun kaş tasarımı ve şekillendirme alanında hizmet verir.",
    ikon: "🌸"
  },
  {
    id: 6,
    ad: "Kirpik Lifting",
    kategori: "Yüz Bakımı",
    aciklama: "Kirpiklerin daha belirgin görünmesine yardımcı olan uygulama.",
    sure: "50 dakika",
    fiyat: 800,
    uzman: "Derya Aydın",
    uzmanlik: "Kaş ve Kirpik Uzmanı",
    deneyim: "4 yıl",
    uzmanAciklama: "Derya, kaş ve kirpik uygulamalarında doğal görünümü ön planda tutar.",
    ikon: "👁️"
  }
];

const hizmetListesi = document.getElementById("hizmetListesi");

if (hizmetListesi) {
  hizmetler.forEach(function(hizmet) {
    const kart = document.createElement("article");
    kart.className = "service-card";

    kart.innerHTML = `
      <div class="service-icon">${hizmet.ikon}</div>
      <h3>${hizmet.ad}</h3>
      <p>${hizmet.aciklama}</p>
      <a class="small-button" href="uzman.html?id=${hizmet.id}">Uzmanı Gör →</a>
    `;

    hizmetListesi.appendChild(kart);
  });
}


const uzmanListesi = document.getElementById("uzmanListesi");

if (uzmanListesi) {
  const uzmanlar = [];

  hizmetler.forEach(function(hizmet) {
    let uzman = uzmanlar.find(function(item) {
      return item.ad === hizmet.uzman;
    });

    if (!uzman) {
      uzman = {
        ad: hizmet.uzman,
        uzmanlik: hizmet.uzmanlik,
        deneyim: hizmet.deneyim,
        aciklama: hizmet.uzmanAciklama,
        hizmetler: []
      };
      uzmanlar.push(uzman);
    }
    uzman.hizmetler.push(hizmet);
  });

  uzmanlar.forEach(function(uzman) {
    const kart = document.createElement("section");
    kart.className = "expert-card";
    const hizmetAdlari = uzman.hizmetler.map(function(hizmet) {
      return hizmet.ad;
    }).join(", ");
    const ilkHizmetId = uzman.hizmetler[0].id;

    kart.innerHTML = `
      <div class="profile-avatar">👩🏻‍💼</div>
      <div class="expert-info">
        <h2>${uzman.ad}</h2>
        <p class="role">${uzman.uzmanlik}</p>
        <p><strong>Deneyim:</strong> ${uzman.deneyim}</p>
        <p>${uzman.aciklama}</p>
        <p><strong>Verdiği hizmetler:</strong> ${hizmetAdlari}</p>
        <a class="small-button" href="randevu.html?hizmet=${ilkHizmetId}">Randevu al →</a>
      </div>
    `;
    uzmanListesi.appendChild(kart);
  });
}

const fiyatTablosu = document.getElementById("fiyatTablosu");

if (fiyatTablosu) {
  hizmetler.forEach(function(hizmet) {
    const satir = document.createElement("tr");
    satir.innerHTML = `
      <td>${hizmet.ad}</td>
      <td>${hizmet.kategori}</td>
      <td>${hizmet.sure}</td>
      <td>${hizmet.fiyat.toLocaleString("tr-TR")} TL</td>
    `;
    fiyatTablosu.appendChild(satir);
  });
}

const hizmetSecimi = document.getElementById("hizmet");

if (hizmetSecimi) {
  hizmetler.forEach(function(hizmet) {
    const secenek = document.createElement("option");
    secenek.value = hizmet.id;
    secenek.textContent = hizmet.ad;
    hizmetSecimi.appendChild(secenek);
  });

  const parametreler = new URLSearchParams(window.location.search);
  const gelenHizmet = parametreler.get("hizmet");
  if (gelenHizmet) {
    hizmetSecimi.value = gelenHizmet;
  }
}


const randevuForm = document.getElementById("randevuForm");

if (randevuForm) {
  const tarihAlani = document.getElementById("tarih");
  const bugun = new Date();
  const yerelBugun = new Date(bugun.getTime() - bugun.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  tarihAlani.min = yerelBugun;

  randevuForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.querySelectorAll(".error").forEach(function(hata) {
      hata.textContent = "";
    });

    const adSoyad = document.getElementById("adSoyad").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const hizmet = document.getElementById("hizmet").value;
    const tarih = document.getElementById("tarih").value;
    const saat = document.getElementById("saat").value;
    const onay = document.getElementById("onay").checked;
    let gecerli = true;

    if (adSoyad.length < 3) {
      document.getElementById("adSoyadError").textContent =
        "Lütfen geçerli bir ad ve soyad giriniz.";
      gecerli = false;
    }

    const telefonDeseni = /^0?5\d{9}$/;
    const temizTelefon = telefon.replace(/\s|-/g, "");

    if (!telefonDeseni.test(temizTelefon)) {
      document.getElementById("telefonError").textContent =
        "Telefon 05XXXXXXXXX biçiminde olmalıdır.";
      gecerli = false;
    }

    if (hizmet === "") {
      document.getElementById("hizmetError").textContent =
        "Lütfen bir hizmet seçiniz.";
      gecerli = false;
    }

    if (tarih === "" || tarih < yerelBugun) {
      document.getElementById("tarihError").textContent =
        "Bugün veya ileri bir tarih seçiniz.";
      gecerli = false;
    }

    if (saat === "") {
      document.getElementById("saatError").textContent =
        "Lütfen randevu saati seçiniz.";
      gecerli = false;
    }

    if (!onay) {
      document.getElementById("onayError").textContent =
        "Devam etmek için onay vermelisiniz.";
      gecerli = false;
    }

    const sonuc = document.getElementById("formSonuc");

    if (gecerli) {
      const secilen = hizmetler.find(function(item) {
        return item.id === Number(hizmet);
      });

      sonuc.className = "form-result success";
      sonuc.textContent =
        "Teşekkürler " + adSoyad + "! " + secilen.ad +
        " için randevu talebiniz alındı. (Demo)";
      randevuForm.reset();
    } else {
      sonuc.className = "form-result fail";
      sonuc.textContent = "Lütfen hatalı veya eksik alanları kontrol edin.";
    }
  });
}
