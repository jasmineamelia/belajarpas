
import { useState, type FormEvent } from "react";
import "./App.css";

type Style = "visual" | "auditori" | "kinestetik";
type Screen = "home" | "quiz" | "form" | "result";

type Option = {
  text: string;
  style: Style;
  emoji: string;
};

type Question = {
  question: string;
  description: string;
  options: Option[];
};

const questions: Question[] = [
  {
    question: "Saat mempelajari materi baru, kamu lebih suka...",
    description: "Pilih cara yang paling nyaman buat kamu.",
    options: [
      { text: "Melihat gambar, diagram, atau video", style: "visual", emoji: "🎨" },
      { text: "Mendengarkan penjelasan seseorang", style: "auditori", emoji: "🎧" },
      { text: "Langsung mencoba dan mempraktikkannya", style: "kinestetik", emoji: "🧩" },
    ],
  },
  {
    question: "Ketika mengingat sesuatu, kamu biasanya...",
    description: "Pikirkan kebiasaanmu sehari-hari.",
    options: [
      { text: "Mengingat bentuk, warna, atau tampilannya", style: "visual", emoji: "🖼️" },
      { text: "Mengingat suara atau percakapan", style: "auditori", emoji: "💬" },
      { text: "Mengingat pengalaman saat melakukannya", style: "kinestetik", emoji: "🏃" },
    ],
  },
  {
    question: "Cara belajar yang paling menarik buatmu adalah...",
    description: "Bayangkan kamu sedang belajar untuk ujian.",
    options: [
      { text: "Membuat mind map dan catatan berwarna", style: "visual", emoji: "📝" },
      { text: "Diskusi atau mendengarkan podcast", style: "auditori", emoji: "🎙️" },
      { text: "Latihan soal dan simulasi langsung", style: "kinestetik", emoji: "✍️" },
    ],
  },
  {
    question: "Saat guru atau dosen menjelaskan materi, kamu lebih mudah memahami jika...",
    description: "Pilih situasi yang paling membantumu.",
    options: [
      { text: "Ada slide, ilustrasi, atau contoh visual", style: "visual", emoji: "📊" },
      { text: "Penjelasannya disampaikan dengan jelas", style: "auditori", emoji: "🗣️" },
      { text: "Ada praktik atau demonstrasi langsung", style: "kinestetik", emoji: "🔬" },
    ],
  },
  {
    question: "Ketika menghadapi materi yang sulit, kamu cenderung...",
    description: "Apa yang biasanya kamu lakukan?",
    options: [
      { text: "Mencari gambar atau video penjelasan", style: "visual", emoji: "🔎" },
      { text: "Bertanya atau berdiskusi dengan orang lain", style: "auditori", emoji: "🙋" },
      { text: "Mencoba sendiri sampai menemukan jawabannya", style: "kinestetik", emoji: "🛠️" },
    ],
  },
  {
    question: "Saat belajar bersama teman, kamu paling suka...",
    description: "Pilih aktivitas yang paling kamu nikmati.",
    options: [
      { text: "Membuat rangkuman atau poster materi", style: "visual", emoji: "🖍️" },
      { text: "Saling menjelaskan dan bertukar pendapat", style: "auditori", emoji: "👥" },
      { text: "Mengerjakan proyek atau praktik bersama", style: "kinestetik", emoji: "🤝" },
    ],
  },
  {
    question: "Jika harus mempelajari aplikasi baru, kamu akan...",
    description: "Bayangkan kamu baru pertama kali menggunakannya.",
    options: [
      { text: "Melihat tutorial gambar atau video", style: "visual", emoji: "📱" },
      { text: "Mendengarkan panduan langkah demi langkah", style: "auditori", emoji: "🎧" },
      { text: "Langsung membuka aplikasi dan mencoba", style: "kinestetik", emoji: "🚀" },
    ],
  },
  {
    question: "Aktivitas belajar yang paling membuatmu bersemangat adalah...",
    description: "Pilih yang paling menggambarkan dirimu.",
    options: [
      { text: "Membaca materi dengan ilustrasi menarik", style: "visual", emoji: "📚" },
      { text: "Mendengarkan cerita, diskusi, atau presentasi", style: "auditori", emoji: "🎤" },
      { text: "Eksperimen, permainan, atau praktik langsung", style: "kinestetik", emoji: "🧪" },
    ],
  },
];

const styleInfo: Record<
  Style,
  {
    name: string;
    subtitle: string;
    emoji: string;
    color: string;
    description: string;
    tips: string[];
  }
> = {
  visual: {
    name: "Visual",
    subtitle: "The Visual Explorer",
    emoji: "🎨",
    color: "#8b73f8",
    description:
      "Kamu cenderung lebih nyaman memahami informasi melalui hal-hal yang bisa dilihat. Gambar, warna, diagram, dan ilustrasi bisa menjadi teman belajarmu.",
    tips: [
      "Gunakan mind map untuk merangkum materi.",
      "Tambahkan warna untuk membedakan informasi penting.",
      "Manfaatkan video, diagram, dan infografis.",
      "Susun catatan agar lebih terstruktur dan mudah dibaca.",
    ],
  },
  auditori: {
    name: "Auditori",
    subtitle: "The Active Listener",
    emoji: "🎧",
    color: "#ff829e",
    description:
      "Kamu cenderung lebih nyaman memahami informasi melalui suara dan percakapan. Diskusi, penjelasan lisan, dan mendengarkan ulang materi bisa membantumu belajar.",
    tips: [
      "Coba jelaskan kembali materi dengan suaramu sendiri.",
      "Belajar melalui diskusi kelompok.",
      "Gunakan rekaman suara untuk mengulang materi.",
      "Coba membaca materi dengan suara lantang.",
    ],
  },
  kinestetik: {
    name: "Kinestetik",
    subtitle: "The Hands-on Learner",
    emoji: "🧩",
    color: "#35bfa0",
    description:
      "Kamu cenderung menikmati proses belajar yang melibatkan aktivitas dan pengalaman langsung. Praktik, eksperimen, serta mencoba sendiri bisa membuat materi lebih mudah dipahami.",
    tips: [
      "Perbanyak latihan dan praktik langsung.",
      "Gunakan simulasi atau proyek kecil.",
      "Bagi waktu belajar dengan jeda aktivitas.",
      "Coba belajar sambil membuat atau menyusun sesuatu.",
    ],
  },
};

const styleOrder: Style[] = ["visual", "auditori", "kinestetik"];

function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(Style | null)[]>(
    Array(questions.length).fill(null)
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<Style>("visual");
  const [isTie, setIsTie] = useState(false);

  const currentQuestion = questions[questionIndex];
  const selectedAnswer = answers[questionIndex];
  const progress = ((questionIndex + 1) / questions.length) * 100;

  const scores: Record<Style, number> = {
    visual: answers.filter((answer) => answer === "visual").length,
    auditori: answers.filter((answer) => answer === "auditori").length,
    kinestetik: answers.filter((answer) => answer === "kinestetik").length,
  };

  function startQuiz() {
    setScreen("quiz");
    setQuestionIndex(0);
    setAnswers(Array(questions.length).fill(null));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectAnswer(style: Style) {
    setAnswers((previous) => {
      const updated = [...previous];
      updated[questionIndex] = style;
      return updated;
    });
  }

  function calculateResult(): { style: Style; tie: boolean } {
    const highestScore = Math.max(...Object.values(scores));
    const tiedStyles = styleOrder.filter(
      (style) => scores[style] === highestScore
    );

    if (tiedStyles.length === 1) {
      return { style: tiedStyles[0], tie: false };
    }

    const firstMatchingAnswer = answers.find(
      (answer) => answer !== null && tiedStyles.includes(answer)
    );

    return {
      style: firstMatchingAnswer ?? tiedStyles[0],
      tie: true,
    };
  }

  function nextQuestion() {
    if (!selectedAnswer) return;

    if (questionIndex < questions.length - 1) {
      setQuestionIndex((previous) => previous + 1);
    } else {
      const outcome = calculateResult();
      setResult(outcome.style);
      setIsTie(outcome.tie);
      setScreen("form");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function previousQuestion() {
    if (questionIndex > 0) {
      setQuestionIndex((previous) => previous - 1);
    } else {
      setScreen("home");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim()) return;

    setName(name.trim());
    setEmail(email.trim());
    setScreen("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function restart() {
    setScreen("home");
    setQuestionIndex(0);
    setAnswers(Array(questions.length).fill(null));
    setName("");
    setEmail("");
    setResult("visual");
    setIsTie(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={restart} aria-label="BelajarPas beranda">
          <span className="brand-mark">✦</span>
          <span>belajar<span className="brand-highlight">pas.</span></span>
        </button>

        <nav className="nav-links">
  {screen === "home" && (
    <>
      <a href="#tentang">Tentang</a>
      <a href="#cara-kerja">Cara Kerja</a>
    </>
  )}
</nav>
      </header>

      <main>
        {screen === "home" && (
          <>
            <section className="hero">
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  TEMUKAN CARA BELAJAR TERBAIKMU
                </div>

                <h1>
                  Belajar lebih seru,
                  <br />
                  dengan cara <span>kamu.</span>
                </h1>

                <p className="hero-description">
                  Setiap orang punya cara belajar yang berbeda. Yuk, kenali
                  kecenderungan belajarmu dan temukan tips yang cocok untukmu!
                </p>

                <div className="hero-actions">
                  <button className="primary-button" onClick={startQuiz}>
                    Mulai Kuis Gratis <span>→</span>
                  </button>
                  <span className="duration">⏱ Hanya sekitar 3 menit</span>
                </div>

                <div className="hero-audience">
                  <span>🎓 Untuk pelajar SMA</span>
                  <span>📖 Untuk mahasiswa</span>
                </div>
              </div>

              <div className="hero-art">
                <div className="art-circle" />
                <div className="art-decoration decoration-star">✦</div>
                <div className="art-decoration decoration-sparkle">✧</div>
                <div className="art-decoration decoration-dot" />

                <div className="learning-card">
                  <div className="learning-card-top">
                    <span className="mini-label">YOUR LEARNING JOURNEY</span>
                    <span className="mini-sparkle">✦</span>
                  </div>

                  <div className="learning-illustration">📚</div>
                  <h3>Discover your style!</h3>
                  <p>Kenali cara belajar yang paling nyaman untukmu.</p>

                  <div className="mini-progress">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="floating-chip chip-yellow">
                  <span>🎨</span> Visual
                </div>
                <div className="floating-chip chip-blue">
                  <span>🎧</span> Auditori
                </div>
                <div className="floating-chip chip-pink">
                  <span>🧩</span> Kinestetik
                </div>
              </div>
            </section>

            <section className="feature-section" id="tentang">
              <div className="section-heading">
                <span className="section-label">KENAPA BELAJARPAS?</span>
                <h2>Belajar nggak harus <span>satu cara.</span></h2>
                <p>
                  Kenali kecenderunganmu supaya kamu bisa mencoba strategi
                  belajar yang lebih sesuai dengan kebutuhanmu.
                </p>
              </div>

              <div className="feature-grid">
                <article className="feature-card feature-purple">
                  <div className="feature-icon">🧠</div>
                  <h3>Kenali Dirimu</h3>
                  <p>
                    Jawab 8 pertanyaan sederhana untuk mengenali kecenderungan
                    cara belajarmu.
                  </p>
                </article>

                <article className="feature-card feature-yellow">
                  <div className="feature-icon">✨</div>
                  <h3>Hasil Personal</h3>
                  <p>
                    Dapatkan gambaran kecenderungan belajar berdasarkan
                    jawabanmu sendiri.
                  </p>
                </article>

                <article className="feature-card feature-mint">
                  <div className="feature-icon">🧑‍💻</div>
                  <h3>Tips Praktis</h3>
                  <p>
                    Temukan ide kegiatan belajar yang bisa langsung kamu
                    coba sehari-hari.
                  </p>
                </article>
              </div>
            </section>

            <section className="how-section" id="cara-kerja">
              <div className="section-heading">
                <span className="section-label">MUDAH BANGET!</span>
                <h2>Tiga langkah menuju <span>belajar lebih seru.</span></h2>
                <p>
                  Tidak perlu registrasi akun. Cukup ikuti langkah sederhana
                  berikut.
                </p>
              </div>

              <div className="how-grid">
                <article className="how-card">
                  <div className="step-number">01</div>
                  <div className="step-emoji">💭</div>
                  <h3>Jawab pertanyaan</h3>
                  <p>
                    Pilih jawaban yang paling menggambarkan kebiasaan
                    belajarmu.
                  </p>
                </article>

                <article className="how-card">
                  <div className="step-number">02</div>
                  <div className="step-emoji">🙋</div>
                  <h3>Isi identitas</h3>
                  <p>
                    Masukkan nama dan email untuk melanjutkan ke halaman
                    hasil.
                  </p>
                </article>

                <article className="how-card">
                  <div className="step-number">03</div>
                  <div className="step-emoji">⁉️</div>
                  <h3>Lihat hasilmu</h3>
                  <p>
                    Kenali kecenderungan belajar dan baca tips yang bisa
                    kamu terapkan.
                  </p>
                </article>
              </div>
            </section>

            <section className="bottom-cta">
              <div className="cta-decoration">✦</div>
              <span className="section-label">READY TO DISCOVER?</span>
              <h2>Sudah siap mengenal cara belajarmu?</h2>
              <p>Mulai perjalanan belajarmu sekarang. Gratis dan mudah!</p>
              <button className="primary-button cta-button" onClick={startQuiz}>
                Yuk, Mulai Kuis! <span>→</span>
              </button>
            </section>
          </>
        )}

        {screen === "quiz" && (
          <section className="quiz-page">
            <div className="quiz-heading">
              <span className="section-label">LET'S FIND YOUR STYLE</span>
              <h1>Kenali cara belajarmu!</h1>
              <p>Tidak ada jawaban benar atau salah. Pilih yang paling sesuai denganmu.</p>
            </div>

            <div className="quiz-card" key={questionIndex}>
              <div className="quiz-top">
                <span>Pertanyaan {questionIndex + 1} dari {questions.length}</span>
                <span className="progress-percent">{Math.round(progress)}%</span>
              </div>

              <div
                className="progress-track"
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="question-content">
                <span className="question-number">
                  QUESTION {String(questionIndex + 1).padStart(2, "0")}
                </span>
                <h2>{currentQuestion.question}</h2>
                <p>{currentQuestion.description}</p>
              </div>

              <div className="answer-list">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={option.style}
                    className={`answer-option ${
                      selectedAnswer === option.style ? "selected" : ""
                    }`}
                    onClick={() => selectAnswer(option.style)}
                    aria-pressed={selectedAnswer === option.style}
                  >
                    <span className="answer-emoji">{option.emoji}</span>
                    <span className="answer-text">{option.text}</span>
                    <span className="answer-letter">
                      {String.fromCharCode(65 + index)}
                    </span>
                  </button>
                ))}
              </div>

              <div className="quiz-actions">
                <button className="secondary-button" onClick={previousQuestion}>
                  ← Kembali
                </button>
                <button
                  className="primary-button"
                  onClick={nextQuestion}
                  disabled={!selectedAnswer}
                >
                  {questionIndex === questions.length - 1
                    ? "Selesai"
                    : "Lanjut"}{" "}
                  →
                </button>
              </div>
            </div>

            <p className="quiz-footer-note">
              ✨ Jawab sesuai kebiasaanmu, bukan jawaban yang menurutmu paling bagus.
            </p>
          </section>
        )}

        {screen === "form" && (
          <section className="form-page">
            <div className="form-card">
              <div className="form-emoji">🎁</div>
              <span className="section-label">ONE LAST STEP!</span>
              <h1>Hasilmu hampir siap!</h1>
              <p>
                Isi nama dan email terlebih dahulu untuk melihat hasil
                kecenderungan belajar kamu.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Nama lengkap</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Masukkan nama kamu"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Alamat email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>

                <button className="primary-button form-submit" type="submit">
                  Lihat Hasilku <span>→</span>
                </button>
              </form>

              <p className="privacy-note">
                🔒 Ini merupakan simulasi demo. Data tidak dikirim ke server
                atau disimpan dalam database.
              </p>

              <button
                className="text-button"
                onClick={() => {
                  setQuestionIndex(questions.length - 1);
                  setScreen("quiz");
                }}
              >
                ← Kembali ke kuis
              </button>
            </div>
          </section>
        )}

        {screen === "result" && (
          <section className="result-page">
            <div className="result-card">
              <div className="result-confetti" aria-hidden="true">
                <span>✦</span><span>✧</span><span>✦</span>
              </div>

              <span className="section-label">YOUR LEARNING PROFILE</span>
              <h1>Yeay, hasilmu sudah siap!</h1>
              <p className="result-greeting">Halo, {name}! 👋</p>

              <div
                className="result-icon"
                style={{ backgroundColor: `${styleInfo[result].color}18` }}
              >
                {styleInfo[result].emoji}
              </div>

              <span className="result-subtitle">
                {styleInfo[result].subtitle}
              </span>
              <h2 className="result-title">{styleInfo[result].name} Learner</h2>

              <p className="result-description">
                {styleInfo[result].description}
              </p>

              {isTie && (
                <p className="tie-note">
                  ✨ Beberapa kecenderunganmu memiliki skor yang sama tinggi.
                  Hasil ini menunjukkan salah satu kecenderungan utamamu.
                </p>
              )}

              <div className="score-panel">
                <div className="panel-heading">
                  <div>
                    <span className="section-label">YOUR SCORE</span>
                    <h3>Ringkasan jawabanmu</h3>
                  </div>
                  <span className="score-total">8 / 8</span>
                </div>

                {styleOrder.map((style) => (
                  <div className="score-row" key={style}>
                    <div className="score-label">
                      <span>
                        {styleInfo[style].emoji} {styleInfo[style].name}
                      </span>
                      <span>{scores[style]} jawaban</span>
                    </div>
                    <div className="score-track">
                      <div
                        className="score-fill"
                        style={{
                          width: `${(scores[style] / questions.length) * 100}%`,
                          backgroundColor: styleInfo[style].color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="tips-panel">
                <span className="section-label">TIPS FOR YOU</span>
                <h3>💡 Tips belajar yang bisa kamu coba</h3>
                <ul>
                  {styleInfo[result].tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>

              <p className="result-disclaimer">
                Catatan: hasil ini merupakan refleksi sederhana berdasarkan
                jawabanmu, bukan diagnosis atau label kemampuan. Kamu tetap
                bisa menggunakan berbagai cara belajar sesuai kebutuhan.
              </p>

              <div className="result-actions">
                <button className="primary-button" onClick={restart}>
                  ↻ Ulangi Kuis
                </button>
                <button
                  className="secondary-button"
                  onClick={() => window.print()}
                >
                  ↓ Cetak Hasil
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span className="brand-mark">✦</span>
          <strong>belajar<span className="brand-highlight">pas.</span></strong>
        </div>
        <p>Temukan cara belajar yang lebih menyenangkan bersama BelajarPas.</p>
        <span className="copyright">© 2026 BelajarPas · Learning made fun!</span>
      </footer>
    </div>
  );
}

export default App;
