# 🚀 Startup Yatırım Değerlendirme Motoru (Build With AI Türkiye - Google Developer Communities Turkey)

Yapay zeka destekli, modern ve kullanıcı dostu bir yatırım değerlendirme aracıdır. Kullanıcıların sunduğu startup veya proje fikirlerini **pazar büyüklüğü** ve **teknik zorluk** dengesine göre analiz ederek detaylı bir risk-getiri raporu oluşturur.

## 🎯 Projenin Amacı

Bu proje, yatırımcıların veya girişimcilerin fikirlerini hızlı, objektif ve veri odaklı bir şekilde değerlendirmelerini sağlamayı amaçlar. Kullanıcı tarafından girilen fikir;
- Pazar dinamikleri,
- Rekabet koşulları,
- Uygulanabilirlik (teknik zorluk),
- Maliyet-zaman analizi 

gibi metrikler üzerinden Gemini yapay zeka modeli kullanılarak analiz edilir ve yapılandırılmış bir yatırım tavsiyesi sunar.

## 🛠️ Kullanılan Teknolojiler

- **React (Vite):** Hızlı, modern ve bileşen tabanlı kullanıcı arayüzü geliştirme altyapısı.
- **Google Generative AI (Gemini API):** Doğal dil işleme ve fikri analiz etme (projede `gemini-flash-latest` modeli tercih edilmiştir).
- **Vanilla CSS (Glassmorphism):** Premium, şık, cam efektli ve modern bir arayüz deneyimi sunmak için özel CSS tasarımı.
- **Lucide React:** Arayüzü zenginleştiren minimalist, modern vektörel ikonlar.

## ✨ Özellikler

- **AI Destekli Analiz:** Fikirlerinizi Gemini API'nin gücüyle saniyeler içinde analiz edin.
- **Dinamik Skorlama:** Pazar Büyüklüğü ve Teknik Zorluk için algoritmik olarak 1-100 arası otomatik puanlama.
- **Artı ve Eksi Analizi:** Projenin zayıf ve güçlü yönlerini net bir liste halinde görün.
- **Nihai Karar Motoru:** Analizler sonucunda "Yatırım Yapılabilir", "Riskli" veya "Önerilmez" şeklinde net tavsiyeler ve mantıklı gerekçeler.
- **Responsive & Modern UI:** Kullanıcı deneyimini merkeze alan karanlık (dark) tema ve yumuşak animasyonlar.

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları izleyin:

1. **Bağımlılıkları Yükleyin**
   Proje dizininde terminali açın ve gerekli paketleri kurun:
   ```bash
   npm install
   ```

2. **API Anahtarını Ayarlayın**
   Proje ana dizininde bulunan `.env` dosyasını açın ve Gemini API anahtarınızı ekleyin:
   ```env
   VITE_GEMINI_API_KEY=sizin_api_anahtariniz_buraya
   ```

3. **Geliştirme Sunucusunu Başlatın**
   Uygulamayı ayağa kaldırmak için aşağıdaki komutu çalıştırın:
   ```bash
   npm run dev
   ```
   *Terminalde beliren yerel bağlantıya (genellikle `http://localhost:5173`) tıklayarak uygulamaya erişebilirsiniz.*

## 🔒 Güvenlik Notu

API anahtarınız güvenliğiniz için yalnızca yerel `.env` ortam değişkeninizden çekilir. `.env` dosyasını public repository'lere pushlamadığınızdan emin olun (`.gitignore` dosyasında standart olarak engellenmiştir).
