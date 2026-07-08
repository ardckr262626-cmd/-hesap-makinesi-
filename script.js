// 1. Tüm sayfada bir tuşa basılmasını dinliyoruz
document.addEventListener('keydown', function (event) {

  // event.key bize basılan karakteri verir (Örn: "8", "+", "Enter")
  const tus = event.key;

  // 2. Basılan tuş rakam veya işlem sembolü mü? (RegEx kontrolü)
  // Bu test, tuşun 0-9 arasında veya +, -, *, /, ., (, ) olup olmadığına bakar.
  if (/[0-9\+\-\*\/\.\(\)]/.test(tus)) {
    appendToDisplay(tus); // Eğer öyleyse direkt ekrana yazdır!
  }

  // 3. Özel tuşların mantığı
  if (tus === 'Enter' || tus === '=') {
    event.preventDefault(); // Enter'ın sayfayı yenilemesini veya başka iş yapmasını engelle
    calculateResult();      // Sonucu hesapla
  }

  if (tus === 'Escape' || tus === 'c' || tus === 'C') {
    clearDisplay();         // Ekranı temizle
  }

  if (tus === 'Backspace') {
    deleteLast();           // Son karakteri sil (Sen zaten bu fonksiyonu yazmışsın, cuk oturdu!)
  }
});


// Klavyeden basılan tuşun metnini içeren butonu HTML içinde buluyoruz
const butonlar = document.querySelectorAll('button');
butonlar.forEach(btn => {
  if (btn.innerText === tus) {
    btn.classList.add('button-active-keyboard'); // CSS sınıfını ekle
    setTimeout(() => {
      btn.classList.remove('button-active-keyboard'); // 100ms sonra geri sil
    }, 100);
  }
});

function appendToDisplay(value) {
  display.value += value;

  // Mühendislik Dokunuşu: Sayı girilince CSS animasyonunu tetikle
  display.classList.add('pulse-text');

  // Animasyon bittiğinde sınıfı kaldır ki bir sonraki tuşta tekrar çalışabilsin
  setTimeout(() => {
    display.classList.remove('pulse-text');
  }, 150); // 150 milisaniye sonra sınıfı siliyoruz
}