import React, { useState } from "react";

// -------------------- Question DB --------------------
const questionsDB = {
  beginner: {
    en: [
      { question: "What is the chemical symbol for water?", options: ["H2O", "CO2", "NaCl", "O2"], correct: 0 },
      { question: "Which planet is closest to the Sun?", options: ["Venus", "Earth", "Mercury", "Mars"], correct: 2 },
      { question: "What gas do plants absorb from the atmosphere during photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
      { question: "How many bones are there in an adult human body?", options: ["206", "208", "210", "204"], correct: 0 },
      { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Silver"], correct: 2 }
    ],
    ta: [
      { question: "நீரின் வேதியியல் குறியீடு என்ன?", options: ["H2O", "CO2", "NaCl", "O2"], correct: 0 },
      { question: "சூரியனுக்கு மிக அருகில் உள்ள கிரகம் எது?", options: ["வெள்ளி", "பூமி", "புதன்", "செவ்வாய்"], correct: 2 },
      { question: "ஒளிச்சேர்க்கையின் போது தாவரங்கள் வளிமண்டலத்திலிருந்து எந்த வாயுவை உறிஞ்சுகின்றன?", options: ["ஆக்ஸிஜன்", "நைட்ரஜன்", "கார்பன் டை ஆக்சைடு", "ஹைட்ரஜன்"], correct: 2 },
      { question: "வயது வந்த மனித உடலில் எத்தனை எலும்புகள் உள்ளன?", options: ["206", "208", "210", "204"], correct: 0 },
      { question: "பூமியில் உள்ள கடினமான இயற்கை பொருள் எது?", options: ["தங்கம்", "இரும்பு", "வைரம்", "வெள்ளி"], correct: 2 }
    ]
  },
  intermediate: {
    en: [
      { question: "What is the pH value of pure water?", options: ["6", "7", "8", "9"], correct: 1 },
      { question: "Which organelle is known as the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"], correct: 2 },
      { question: "What is the speed of light in vacuum?", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁷ m/s", "3×10⁹ m/s"], correct: 0 },
      { question: "Which element has the atomic number 6?", options: ["Oxygen", "Carbon", "Nitrogen", "Boron"], correct: 1 },
      { question: "What type of bond holds water molecules together?", options: ["Ionic bond", "Covalent bond", "Hydrogen bond", "Metallic bond"], correct: 2 }
    ],
    ta: [
      { question: "தூய நீரின் pH மதிப்பு என்ன?", options: ["6", "7", "8", "9"], correct: 1 },
      { question: "எந்த உறுப்பு செல்லின் சக்தி மையம் என்று அழைக்கப்படுகிறது?", options: ["கருவம்", "ரைபோசோம்", "மைட்டோகாண்ட்ரியா", "கோல்கி உறுப்பு"], correct: 2 },
      { question: "வெற்றிடத்தில் ஒளியின் வேகம் என்ன?", options: ["3×10⁸ m/s", "3×10⁶ m/s", "3×10⁷ m/s", "3×10⁹ m/s"], correct: 0 },
      { question: "எந்த தனிமத்தின் அணு எண் 6?", options: ["ஆக்ஸிஜன்", "கார்பன்", "நைட்ரஜன்", "போரான்"], correct: 1 },
      { question: "நீர் மூலக்கூறுகளை ஒன்றாக வைத்திருக்கும் பிணைப்பு எது?", options: ["அயனி பிணைப்பு", "கோவலன்ட் பிணைப்பு", "ஹைட்ரஜன் பிணைப்பு", "உலோக பிணைப்பு"], correct: 2 }
    ]
  },
  advanced: {
    en: [
      { question: "What is the Heisenberg Uncertainty Principle?", options: ["Energy cannot be created or destroyed", "Position and momentum cannot be precisely determined simultaneously", "Matter and energy are interchangeable", "Time is relative to the observer"], correct: 1 },
      { question: "Which enzyme is responsible for DNA replication?", options: ["RNA polymerase", "DNA polymerase", "Helicase", "Ligase"], correct: 1 },
      { question: "What is the molecular formula of glucose?", options: ["C6H12O6", "C12H22O11", "C6H6", "C2H6O"], correct: 0 },
      { question: "Which particle mediates the electromagnetic force?", options: ["Gluon", "W boson", "Photon", "Higgs boson"], correct: 2 },
      { question: "What is the half-life of Carbon-14?", options: ["5,730 years", "1,600 years", "10,000 years", "2,400 years"], correct: 0 }
    ],
    ta: [
      { question: "ஹைசன்பர்க் நிச்சயமின்மை கொள்கை என்ன?", options: ["ஆற்றலை உருவாக்கவோ அழிக்கவோ முடியாது", "நிலை மற்றும் உந்தம் ஒரே நேரத்தில் துல்லியமாக தீர்மானிக்க முடியாது", "பொருள் மற்றும் ஆற்றல் பரிமாற்றம் செய்யக்கூடியவை", "நேரம் பார்வையாளருக்கு ஒப்பீட்டளவில் உள்ளது"], correct: 1 },
      { question: "DNA நகலெடுப்பிற்கு பொறுப்பான நொதி எது?", options: ["RNA பாலிமரேஸ்", "DNA பாலிமரேஸ்", "ஹெலிகேஸ்", "லிகேஸ்"], correct: 1 },
      { question: "குளுக்கோஸின் மூலக்கூறு சூத்திரம் என்ன?", options: ["C6H12O6", "C12H22O11", "C6H6", "C2H6O"], correct: 0 },
      { question: "மின்காந்த விசையை மத்தியஸ்தம் செய்யும் துகள் எது?", options: ["க்ளூவான்", "W போசான்", "ஃபோட்டான்", "ஹிக்ஸ் போசான்"], correct: 2 },
      { question: "கார்பன்-14 இன் அரை ஆயுள் என்ன?", options: ["5,730 ஆண்டுகள்", "1,600 ஆண்டுகள்", "10,000 ஆண்டுகள்", "2,400 ஆண்டுகள்"], correct: 0 }
    ]
  }
};

// -------------------- Translations --------------------
const translations = {
  en: {
    welcomeTitle: "🧪 Interactive Science Quiz Board",
    welcomeSubtitle: "Test your scientific knowledge with instant feedback and bilingual support!",
    languageTitle: "Choose Your Language",
    levelTitle: "Select Difficulty Level",
    beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced",
    startBtn: "🚀 Start Quiz", scoreLabel: "Score", streakLabel: "Streak", totalLabel: "Total",
    questionPrefix: "Question", nextQuestion: "Next Question",
    congratsTitle: "Excellent Work!", congratsMessage: "You've answered 3 questions correctly in a row! Keep up the great work!"
  },
  ta: {
    welcomeTitle: "🧪 ஊடாடும் அறிவியல் வினாடி வினா பலகை",
    welcomeSubtitle: "உடனடி கருத்துகள் மற்றும் இருமொழி ஆதரவுடன் உங்கள் அறிவியல் அறிவை சோதிக்கவும்!",
    languageTitle: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    levelTitle: "சிரமத்தின் அளவைத் தேர்ந்தெடுக்கவும்",
    beginner: "ஆரம்பநிலை", intermediate: "இடைநிலை", advanced: "மேம்பட்ட",
    startBtn: "🚀 வினாடி வினா தொடங்கு", scoreLabel: "மதிப்பெண்", streakLabel: "தொடர்ச்சி", totalLabel: "மொத்தம்",
    questionPrefix: "கேள்வி", nextQuestion: "அடுத்த கேள்வி",
    congratsTitle: "சிறப்பான வேலை!", congratsMessage: "நீங்கள் தொடர்ச்சியாக 3 கேள்விகளுக்கு சரியாக பதிலளித்துள்ளீர்கள்! இந்த சிறந்த வேலையைத் தொடருங்கள்!"
  }
};

// -------------------- Main Component --------------------
export default function QuizApp() {
  const [started, setStarted] = useState(false);
  const [language, setLanguage] = useState("en");
  const [level, setLevel] = useState("beginner");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showCongrats, setShowCongrats] = useState(false);

  const t = translations[language];
  const questions = questionsDB[level][language];

  const handleAnswer = (i) => {
    if (selected !== null) return;
    setSelected(i);
    setTotal(total + 1);

    if (i === questions[currentQuestion].correct) {
      setScore(score + 1);
      setStreak(streak + 1);
      if (streak + 1 === 3) setShowCongrats(true);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion((prev) => (prev + 1) % questions.length);
    setSelected(null);
  };

  return (
    <div className="quiz-container">
      {!started ? (
        // ---------- Front Page ----------
        <div className="front-page">
          <div className="header">
            <h1>{t.welcomeTitle}</h1>
            <p>{t.welcomeSubtitle}</p>
          </div>
          <div className="front-content">
            <div className="setup-section">
              <h2>{t.languageTitle}</h2>
              <div className="language-selection">
                <div className={`lang-card ${language==="en"?"selected":""}`} onClick={()=>setLanguage("en")}>English</div>
                <div className={`lang-card ${language==="ta"?"selected":""}`} onClick={()=>setLanguage("ta")}>தமிழ்</div>
              </div>
            </div>

            <div className="setup-section">
              <h2>{t.levelTitle}</h2>
              <div className="level-selection">
                {["beginner","intermediate","advanced"].map(l=>(
                  <div key={l} className={`level-card ${l} ${level===l?"selected":""}`} onClick={()=>setLevel(l)}>
                    <div className="level-icon">{l==="beginner"?"🌱":l==="intermediate"?"🔬":"🚀"}</div>
                    <div className="level-name">{t[l]}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-preview">
              <div className="stat-preview"><div className="stat-preview-number">{score}</div><div>{t.scoreLabel}</div></div>
              <div className="stat-preview"><div className="stat-preview-number">{streak}</div><div>{t.streakLabel}</div></div>
              <div className="stat-preview"><div className="stat-preview-number">{total}</div><div>{t.totalLabel}</div></div>
            </div>

            <button className="start-btn" onClick={()=>setStarted(true)}>{t.startBtn}</button>
          </div>
        </div>
      ) : (
        // ---------- Quiz Page ----------
        <div className="quiz-page active">
          <div className="header">
            <h1>{t.welcomeTitle}</h1>
            <p>{t.subtitle}</p>
          </div>
          <div className="controls">
            <div className="language-toggle">
              <button className={`lang-btn ${language==="en"?"active":""}`} onClick={()=>setLanguage("en")}>English</button>
              <button className={`lang-btn ${language==="ta"?"active":""}`} onClick={()=>setLanguage("ta")}>தமிழ்</button>
            </div>
            <div className="level-selector">
              {["beginner","intermediate","advanced"].map(l=>(
                <button key={l} className={`level-btn ${level===l?"active":""}`} onClick={()=>setLevel(l)}>{t[l]}</button>
              ))}
            </div>
            <div className="stats">
              <div className="stat-item"><div className="stat-number">{score}</div><div>{t.scoreLabel}</div></div>
              <div className="stat-item"><div className="stat-number">{streak}</div><div>{t.streakLabel}</div></div>
              <div className="stat-item"><div className="stat-number">{total}</div><div>{t.totalLabel}</div></div>
            </div>
          </div>

          <div className="quiz-content">
            <div className="question-card">
              <div className="question-number">{t.questionPrefix} {currentQuestion+1}</div>
              <div className="question-text">{questions[currentQuestion].question}</div>
              <div className="options">
                {questions[currentQuestion].options.map((opt,i)=>(
                  <div key={i}
                    className={`option ${selected!==null ? (i===questions[currentQuestion].correct?"correct":i===selected?"incorrect":""):""}`}
                    onClick={()=>handleAnswer(i)}>
                    {opt}
                  </div>
                ))}
              </div>
            </div>
            {selected!==null && <button className="next-btn show" onClick={nextQuestion}>{t.nextQuestion}</button>}
          </div>
        </div>
      )}

      {showCongrats && (
        <div className="congratulations show">
          <div className="congrats-content">
            <div className="congrats-emoji">🎉</div>
            <div className="congrats-title">{t.congratsTitle}</div>
            <div className="congrats-message">{t.congratsMessage}</div>
            <button className="continue-btn" onClick={()=>setShowCongrats(false)}>Continue</button>
          </div>
        </div>
      )}
    </div>
  );
}
