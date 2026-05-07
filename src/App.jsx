import { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Loader2, TrendingUp, AlertTriangle, CheckCircle, XCircle, Rocket } from 'lucide-react';

function App() {
  const [idea, setIdea] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const analyzeIdea = async () => {
    if (!idea.trim()) {
      setError('Lütfen bir fikir girin.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("VITE_GEMINI_API_KEY bulunamadı. Lütfen .env dosyasını kontrol edin.");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

      const prompt = `Sen bir Yatırım Değerlendirme Motorusun. 
Kullanıcının girdiği startup/proje fikrini pazar büyüklüğü ve teknik zorluk dengesine göre analiz edeceksin.
Girişimleri "pazar büyüklüğü" ve "teknik zorluk" bazında 1 ile 100 arasında puanla.
Kararı mantıklı gerekçelerle (pazar dinamikleri, rekabet, uygulanabilirlik, maliyet-zaman analizi) destekle.
Risk-getiri dengesi açısından değerlendir.

SADECE VE SADECE aşağıdaki formatta geçerli bir JSON objesi döndür, markdown formatı vb kullanma, doğrudan JSON formatında başla ve bitir:
{
  "pazarBuyukluguPuani": number,
  "teknikZorlukPuani": number,
  "artilar": ["...", "..."],
  "eksiler": ["...", "..."],
  "analiz": "Pazar dinamikleri, rekabet vb analizi metni",
  "yatirimOnerisi": "Yatırım Yapılabilir | Riskli | Önerilmez",
  "gerekce": "Maliyet-zaman analizi ile desteklenen nihai gerekçe"
}

İşte analiz edilecek fikir:
"${idea}"`;

      const aiResult = await model.generateContent(prompt);
      const responseText = aiResult.response.text();

      let jsonStr = responseText;
      if (jsonStr.includes('```json')) {
        jsonStr = jsonStr.split('```json')[1].split('```')[0].trim();
      } else if (jsonStr.includes('```')) {
        jsonStr = jsonStr.split('```')[1].split('```')[0].trim();
      }

      const parsedData = JSON.parse(jsonStr);
      setResult(parsedData);
    } catch (err) {
      console.error(err);
      setError('Analiz sırasında bir hata oluştu: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score, isDifficulty = false) => {
    if (isDifficulty) {
      if (score > 70) return 'low';
      if (score > 40) return 'medium';
      return 'high';
    } else {
      if (score > 70) return 'high';
      if (score > 40) return 'medium';
      return 'low';
    }
  };

  const getRecommendationBadge = (rec) => {
    if (!rec) return 'danger';
    if (rec.toLowerCase().includes('yapılabilir') || rec.toLowerCase().includes('olumlu')) return 'success';
    if (rec.toLowerCase().includes('riskli')) return 'warning';
    return 'danger';
  };

  return (
    <div className="container">
      <div className="glass-panel fade-in text-center mb-2">
        <h1 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <Rocket /> Yatırım Değerlendirme Motoru
        </h1>
        <p>Startup veya proje fikrinizi yazın, yapay zeka risk-getiri analizi yapsın.</p>
      </div>

      <div className="glass-panel fade-in mb-2">
        <div className="mb-1">
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
            Girişim Fikriniz:
          </label>
          <textarea
            rows="4"
            placeholder="Örn: Yerel işletmelerin envanter yönetimini yapay zeka ile optimize eden bir SaaS platformu..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          ></textarea>
        </div>

        {error && (
          <div className="mb-1" style={{ padding: '1rem', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.5)', color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle size={18} />
            {error}
          </div>
        )}

        <button onClick={analyzeIdea} disabled={loading || !idea.trim()}>
          {loading ? (
            <><Loader2 className="animate-spin" /> Analiz Ediliyor...</>
          ) : (
            <><TrendingUp /> Fikri Analiz Et</>
          )}
        </button>
      </div>

      {result && (
        <div className="glass-panel fade-in">
          <h2 className="text-center mb-2">Değerlendirme Sonucu</h2>

          <div className="grid-2 mb-2">
            <div className="card text-center">
              <h3 style={{ color: 'var(--text-secondary)' }}>Pazar Büyüklüğü</h3>
              <div className="flex-center mt-1">
                <div className={`score-circle ${getScoreColor(result.pazarBuyukluguPuani)}`}>
                  {result.pazarBuyukluguPuani}
                </div>
              </div>
            </div>

            <div className="card text-center">
              <h3 style={{ color: 'var(--text-secondary)' }}>Teknik Zorluk</h3>
              <div className="flex-center mt-1">
                <div className={`score-circle ${getScoreColor(result.teknikZorlukPuani, true)}`}>
                  {result.teknikZorlukPuani}
                </div>
              </div>
            </div>
          </div>

          <div className="grid-2 mb-2">
            <div className="card" style={{ borderColor: 'rgba(16, 185, 129, 0.3)' }}>
              <h3 style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={20} /> Artılar
              </h3>
              <ul>
                {result.artilar.map((art, i) => (
                  <li key={i}>
                    <CheckCircle size={16} style={{ color: '#10b981', marginTop: '0.25rem', flexShrink: 0 }} />
                    <span>{art}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
              <h3 style={{ color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <XCircle size={20} /> Eksiler
              </h3>
              <ul>
                {result.eksiler.map((eks, i) => (
                  <li key={i}>
                    <XCircle size={16} style={{ color: '#ef4444', marginTop: '0.25rem', flexShrink: 0 }} />
                    <span>{eks}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card mb-2">
            <h3 style={{ color: 'var(--text-secondary)' }}>Pazar & Rekabet Analizi</h3>
            <p>{result.analiz}</p>
          </div>

          <div className="card text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <h3 style={{ color: 'var(--text-secondary)' }}>Nihai Karar</h3>
            <div className={`badge mt-1 mb-1 ${getRecommendationBadge(result.yatirimOnerisi)}`} style={{ fontSize: '1.25rem', padding: '0.5rem 1.5rem' }}>
              {result.yatirimOnerisi}
            </div>
            <p className="mt-1">{result.gerekce}</p>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;
