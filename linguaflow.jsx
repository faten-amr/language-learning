import { useState, useEffect, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const LANGUAGES = [
  { id: "spanish", name: "Spanish", flag: "🇪🇸", color: "#C8102E", learners: "580M speakers" },
  { id: "french", name: "French", flag: "🇫🇷", color: "#002395", learners: "280M speakers" },
  { id: "german", name: "German", flag: "🇩🇪", color: "#FFCE00", learners: "130M speakers" },
  { id: "japanese", name: "Japanese", flag: "🇯🇵", color: "#BC002D", learners: "125M speakers" },
  { id: "arabic", name: "Arabic", flag: "🇸🇦", color: "#006400", learners: "420M speakers" },
  { id: "mandarin", name: "Mandarin", flag: "🇨🇳", color: "#DE2910", learners: "1.1B speakers" },
];

const COURSES = {
  spanish: {
    beginner: [
      {
        id: "sp-b1", title: "Greetings & Basics", xp: 50,
        lessons: [
          { id: "l1", title: "Hello & Goodbye", type: "flashcard", content: [
            { front: "Hello", back: "Hola", example: "¡Hola! ¿Cómo estás?" },
            { front: "Goodbye", back: "Adiós", example: "¡Adiós! Hasta luego." },
            { front: "Please", back: "Por favor", example: "Un café, por favor." },
            { front: "Thank you", back: "Gracias", example: "Muchas gracias." },
            { front: "You're welcome", back: "De nada", example: "De nada, amigo." },
          ]},
          { id: "l2", title: "Basic Quiz", type: "quiz", questions: [
            { q: "How do you say 'Hello' in Spanish?", opts: ["Bonjour","Hola","Ciao","Hallo"], answer: 1 },
            { q: "What does 'Gracias' mean?", opts: ["Please","Sorry","Thank you","Hello"], answer: 2 },
            { q: "How do you say 'Goodbye'?", opts: ["Adiós","Hola","Sí","No"], answer: 0 },
            { q: "'Por favor' means?", opts: ["Thank you","Goodbye","You're welcome","Please"], answer: 3 },
          ]},
        ]
      },
      {
        id: "sp-b2", title: "Numbers 1–20", xp: 60,
        lessons: [
          { id: "l3", title: "Numbers Flashcards", type: "flashcard", content: [
            { front: "One", back: "Uno", example: "Tengo uno." },
            { front: "Two", back: "Dos", example: "Dos personas." },
            { front: "Three", back: "Tres", example: "Tres amigos." },
            { front: "Ten", back: "Diez", example: "Diez minutos." },
            { front: "Twenty", back: "Veinte", example: "Tengo veinte años." },
          ]},
          { id: "l4", title: "Numbers Quiz", type: "quiz", questions: [
            { q: "What is 'cinco'?", opts: ["3","4","5","6"], answer: 2 },
            { q: "How do you say '10' in Spanish?", opts: ["Ocho","Diez","Doce","Cero"], answer: 1 },
            { q: "'Veinte' means?", opts: ["12","15","18","20"], answer: 3 },
          ]},
        ]
      },
      {
        id: "sp-b3", title: "Colors", xp: 55,
        lessons: [
          { id: "l5", title: "Colors Flashcards", type: "flashcard", content: [
            { front: "Red", back: "Rojo", example: "El coche es rojo." },
            { front: "Blue", back: "Azul", example: "El cielo es azul." },
            { front: "Green", back: "Verde", example: "La planta es verde." },
            { front: "Yellow", back: "Amarillo", example: "El sol es amarillo." },
          ]},
        ]
      },
    ],
    intermediate: [
      {
        id: "sp-i1", title: "Present Tense Verbs", xp: 80,
        lessons: [
          { id: "l6", title: "Common Verbs", type: "flashcard", content: [
            { front: "To eat", back: "Comer", example: "Yo como arroz." },
            { front: "To drink", back: "Beber", example: "Ella bebe agua." },
            { front: "To speak", back: "Hablar", example: "Nosotros hablamos español." },
            { front: "To live", back: "Vivir", example: "Ellos viven en Madrid." },
          ]},
          { id: "l7", title: "Verb Quiz", type: "quiz", questions: [
            { q: "Complete: 'Yo ___ español.' (to speak)", opts: ["como","hablo","bebo","vivo"], answer: 1 },
            { q: "'Comer' means?", opts: ["To drink","To live","To eat","To sleep"], answer: 2 },
            { q: "She drinks = Ella ___", opts: ["come","vive","habla","bebe"], answer: 3 },
          ]},
        ]
      },
      {
        id: "sp-i2", title: "Family Vocabulary", xp: 70,
        lessons: [
          { id: "l8", title: "Family Members", type: "flashcard", content: [
            { front: "Mother", back: "Madre", example: "Mi madre es amable." },
            { front: "Father", back: "Padre", example: "Mi padre trabaja mucho." },
            { front: "Brother", back: "Hermano", example: "Tengo un hermano." },
            { front: "Sister", back: "Hermana", example: "Mi hermana es estudiante." },
          ]},
        ]
      },
    ],
    advanced: [
      {
        id: "sp-a1", title: "Subjunctive Mood", xp: 120,
        lessons: [
          { id: "l9", title: "Subjunctive Basics", type: "flashcard", content: [
            { front: "I want you to come", back: "Quiero que vengas", example: "Quiero que vengas a la fiesta." },
            { front: "It's important that", back: "Es importante que", example: "Es importante que estudies." },
            { front: "I hope that", back: "Espero que", example: "Espero que tengas suerte." },
          ]},
          { id: "l10", title: "Subjunctive Quiz", type: "quiz", questions: [
            { q: "'Quiero que vengas' means?", opts: ["I want to come","I want you to come","You want me to come","We want to come"], answer: 1 },
            { q: "Which triggers subjunctive?", opts: ["Yo sé que","Yo veo que","Es importante que","Yo creo que"], answer: 2 },
          ]},
        ]
      },
    ],
  },
  french: {
    beginner: [
      {
        id: "fr-b1", title: "Bonjour! Basics", xp: 50,
        lessons: [
          { id: "fl1", title: "Basic Greetings", type: "flashcard", content: [
            { front: "Hello", back: "Bonjour", example: "Bonjour, comment ça va?" },
            { front: "Good evening", back: "Bonsoir", example: "Bonsoir madame." },
            { front: "Thank you", back: "Merci", example: "Merci beaucoup!" },
            { front: "Please", back: "S'il vous plaît", example: "Un café, s'il vous plaît." },
          ]},
          { id: "fl2", title: "Basics Quiz", type: "quiz", questions: [
            { q: "How do you say 'Hello' in French?", opts: ["Ciao","Hola","Bonjour","Hallo"], answer: 2 },
            { q: "'Merci' means?", opts: ["Please","Thank you","Sorry","Hello"], answer: 1 },
          ]},
        ]
      },
    ],
    intermediate: [],
    advanced: [],
  },
  german: {
    beginner: [
      {
        id: "de-b1", title: "Guten Tag! Basics", xp: 50,
        lessons: [
          { id: "gl1", title: "German Greetings", type: "flashcard", content: [
            { front: "Hello", back: "Hallo", example: "Hallo! Wie geht's?" },
            { front: "Good day", back: "Guten Tag", example: "Guten Tag, Herr Müller." },
            { front: "Thank you", back: "Danke", example: "Danke schön!" },
            { front: "Please", back: "Bitte", example: "Ein Bier, bitte." },
          ]},
        ]
      },
    ],
    intermediate: [],
    advanced: [],
  },
  japanese: {
    beginner: [
      {
        id: "jp-b1", title: "Konnichiwa! Basics", xp: 50,
        lessons: [
          { id: "jl1", title: "Japanese Greetings", type: "flashcard", content: [
            { front: "Hello", back: "こんにちは (Konnichiwa)", example: "こんにちは！お元気ですか？" },
            { front: "Good morning", back: "おはよう (Ohayou)", example: "おはようございます！" },
            { front: "Thank you", back: "ありがとう (Arigatou)", example: "ありがとうございます！" },
            { front: "Please", back: "お願いします (Onegaishimasu)", example: "コーヒーをお願いします。" },
          ]},
        ]
      },
    ],
    intermediate: [],
    advanced: [],
  },
  arabic: {
    beginner: [
      {
        id: "ar-b1", title: "مرحبا! Basics", xp: 50,
        lessons: [
          { id: "al1", title: "Arabic Greetings", type: "flashcard", content: [
            { front: "Hello", back: "مرحبا (Marhaba)", example: "مرحبا! كيف حالك؟" },
            { front: "Good morning", back: "صباح الخير (Sabah al-khayr)", example: "صباح الخير يا صديقي!" },
            { front: "Thank you", back: "شكراً (Shukran)", example: "شكراً جزيلاً!" },
          ]},
        ]
      },
    ],
    intermediate: [],
    advanced: [],
  },
  mandarin: {
    beginner: [
      {
        id: "mn-b1", title: "你好! Basics", xp: 50,
        lessons: [
          { id: "ml1", title: "Mandarin Greetings", type: "flashcard", content: [
            { front: "Hello", back: "你好 (Nǐ hǎo)", example: "你好！你叫什么名字？" },
            { front: "Good morning", back: "早上好 (Zǎoshang hǎo)", example: "早上好！" },
            { front: "Thank you", back: "谢谢 (Xièxiè)", example: "非常谢谢！" },
            { front: "Please", back: "请 (Qǐng)", example: "请进！" },
          ]},
        ]
      },
    ],
    intermediate: [],
    advanced: [],
  },
};

const EXAMS = {
  spanish: [
    { id: "ex-sp-b", title: "Spanish Beginner Exam", level: "beginner", passMark: 70, xp: 200, questions: [
      { q: "What does 'Hola' mean?", opts: ["Goodbye","Hello","Please","Thanks"], answer: 1 },
      { q: "How do you say 'Thank you'?", opts: ["Por favor","De nada","Gracias","Adiós"], answer: 2 },
      { q: "'Rojo' is which color?", opts: ["Blue","Green","Red","Yellow"], answer: 2 },
      { q: "What number is 'cinco'?", opts: ["3","5","7","9"], answer: 1 },
      { q: "'Madre' means?", opts: ["Sister","Father","Mother","Brother"], answer: 2 },
      { q: "How do you say 'I eat'?", opts: ["Yo bebo","Yo hablo","Yo vivo","Yo como"], answer: 3 },
      { q: "What does 'Azul' mean?", opts: ["Red","Blue","Green","Yellow"], answer: 1 },
      { q: "'Dos' is?", opts: ["1","2","3","4"], answer: 1 },
      { q: "How do you say 'Brother'?", opts: ["Madre","Padre","Hermano","Hermana"], answer: 2 },
      { q: "'De nada' means?", opts: ["Please","Thank you","You're welcome","Sorry"], answer: 2 },
    ]},
    { id: "ex-sp-i", title: "Spanish Intermediate Exam", level: "intermediate", passMark: 70, xp: 350, questions: [
      { q: "Complete: 'Ella ___ agua' (to drink)", opts: ["come","habla","bebe","vive"], answer: 2 },
      { q: "'Hablar' means?", opts: ["To eat","To speak","To live","To drink"], answer: 1 },
      { q: "What triggers subjunctive?", opts: ["Yo sé que","Es importante que","Yo veo","Yo creo"], answer: 1 },
      { q: "'Mi hermana es estudiante' means?", opts: ["My brother is a student","My sister is a student","My mother is a student","My father is a student"], answer: 1 },
      { q: "How do you say 'We speak'?", opts: ["Yo hablo","Tú hablas","Ellos hablan","Nosotros hablamos"], answer: 3 },
    ]},
  ],
  french: [
    { id: "ex-fr-b", title: "French Beginner Exam", level: "beginner", passMark: 70, xp: 200, questions: [
      { q: "How do you say 'Hello' in French?", opts: ["Ciao","Hola","Bonjour","Hallo"], answer: 2 },
      { q: "'Merci' means?", opts: ["Please","Thank you","Sorry","Hello"], answer: 1 },
      { q: "Good evening in French?", opts: ["Bonjour","Bonsoir","Bonne nuit","Salut"], answer: 1 },
    ]},
  ],
};

const ACHIEVEMENTS = [
  { id: "first-lesson", icon: "🎯", title: "First Step", desc: "Complete your first lesson", condition: (p) => p.lessonsCompleted >= 1 },
  { id: "five-lessons", icon: "🔥", title: "On Fire", desc: "Complete 5 lessons", condition: (p) => p.lessonsCompleted >= 5 },
  { id: "ten-lessons", icon: "⚡", title: "Dedicated", desc: "Complete 10 lessons", condition: (p) => p.lessonsCompleted >= 10 },
  { id: "first-exam", icon: "🏆", title: "Test Taker", desc: "Pass your first exam", condition: (p) => p.examsPassed >= 1 },
  { id: "two-langs", icon: "🌍", title: "Multilingual", desc: "Study 2 languages", condition: (p) => p.languagesStudied >= 2 },
  { id: "500xp", icon: "💎", title: "XP Hunter", desc: "Earn 500 XP", condition: (p) => p.totalXP >= 500 },
  { id: "1000xp", icon: "👑", title: "Scholar", desc: "Earn 1000 XP", condition: (p) => p.totalXP >= 1000 },
  { id: "streak3", icon: "📅", title: "3-Day Streak", desc: "Study 3 days in a row", condition: (p) => p.streak >= 3 },
];

// ─── STORAGE HELPERS ────────────────────────────────────────────────────────

const getUsers = () => JSON.parse(localStorage.getItem("lf_users") || "{}");
const saveUsers = (u) => localStorage.setItem("lf_users", JSON.stringify(u));
const getSession = () => localStorage.getItem("lf_session");
const saveSession = (email) => localStorage.setItem("lf_session", email);
const clearSession = () => localStorage.removeItem("lf_session");

function getUser(email) { return getUsers()[email] || null; }
function saveUser(user) {
  const users = getUsers();
  users[user.email] = user;
  saveUsers(users);
}

function createUser(name, email, password) {
  const users = getUsers();
  if (users[email]) return { error: "Email already registered" };
  const user = {
    name, email, password,
    createdAt: new Date().toISOString(),
    totalXP: 0,
    streak: 0,
    lastStudied: null,
    lessonsCompleted: 0,
    examsPassed: 0,
    languagesStudied: 0,
    progress: {},
    examsResults: {},
    achievements: [],
  };
  users[email] = user;
  saveUsers(users);
  return { user };
}

// ─── STYLES ────────────────────────────────────────────────────────────────

const S = {
  app: { minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)", fontFamily: "'Inter', sans-serif", color: "#fff" },
  nav: { background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 100 },
  logo: { fontSize: 22, fontWeight: 800, background: "linear-gradient(135deg, #a78bfa, #60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  navBtn: { background: "rgba(167,139,250,0.2)", border: "1px solid rgba(167,139,250,0.4)", color: "#a78bfa", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500, transition: "all 0.2s" },
  page: { maxWidth: 1100, margin: "0 auto", padding: "2rem 1.5rem" },
  card: { background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 16, padding: "1.5rem", backdropFilter: "blur(10px)" },
  cardHover: { background: "rgba(255,255,255,0.1)", border: "1px solid rgba(167,139,250,0.4)", borderRadius: 16, padding: "1.5rem", cursor: "pointer", transition: "all 0.2s", backdropFilter: "blur(10px)" },
  input: { width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, padding: "12px 16px", color: "#fff", fontSize: 15, outline: "none", boxSizing: "border-box", transition: "border-color 0.2s" },
  btn: { background: "linear-gradient(135deg, #7c3aed, #2563eb)", border: "none", color: "#fff", padding: "12px 24px", borderRadius: 10, cursor: "pointer", fontSize: 15, fontWeight: 600, transition: "opacity 0.2s", width: "100%" },
  btnSm: { background: "linear-gradient(135deg, #7c3aed, #2563eb)", border: "none", color: "#fff", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 },
  btnGhost: { background: "transparent", border: "1px solid rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.7)", padding: "10px 20px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 500 },
  h1: { fontSize: 36, fontWeight: 800, margin: "0 0 0.5rem" },
  h2: { fontSize: 24, fontWeight: 700, margin: "0 0 1rem" },
  h3: { fontSize: 18, fontWeight: 600, margin: "0 0 0.5rem" },
  muted: { color: "rgba(255,255,255,0.55)", fontSize: 14 },
  badge: (color) => ({ background: color, borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 600 }),
  progressBar: (pct, color = "#7c3aed") => ({
    height: 8, borderRadius: 4, background: "rgba(255,255,255,0.1)", overflow: "hidden",
    position: "relative",
  }),
  tag: { background: "rgba(167,139,250,0.2)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 20, padding: "4px 12px", fontSize: 12, color: "#a78bfa" },
};

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function ProgressBar({ pct, color = "#7c3aed", height = 8 }) {
  return (
    <div style={{ height, borderRadius: height/2, background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
      <div style={{ width: `${Math.min(pct,100)}%`, height: "100%", background: `linear-gradient(90deg, ${color}, #60a5fa)`, transition: "width 0.5s ease", borderRadius: height/2 }} />
    </div>
  );
}

function XPBadge({ xp }) {
  return <span style={{ background: "rgba(96,165,250,0.2)", border: "1px solid rgba(96,165,250,0.4)", color: "#60a5fa", borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>+{xp} XP</span>;
}

// ─── AUTH PAGES ─────────────────────────────────────────────────────────────

function LandingPage({ onLogin, onSignup }) {
  return (
    <div style={{ ...S.app, display: "flex", flexDirection: "column" }}>
      <nav style={S.nav}>
        <div style={S.logo}>🌐 LinguaFlow</div>
        <div style={{ display: "flex", gap: 12 }}>
          <button style={S.btnGhost} onClick={onLogin}>Sign in</button>
          <button style={{ ...S.btnSm }} onClick={onSignup}>Start free</button>
        </div>
      </nav>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "4rem 2rem" }}>
        <div style={{ fontSize: 72, marginBottom: "1rem" }}>🌐</div>
        <h1 style={{ ...S.h1, fontSize: 56, background: "linear-gradient(135deg, #a78bfa, #60a5fa, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "1rem" }}>
          Speak the world's<br />languages fluently
        </h1>
        <p style={{ ...S.muted, fontSize: 20, maxWidth: 520, lineHeight: 1.7, marginBottom: "2.5rem" }}>
          Master Spanish, French, Japanese, and more through interactive lessons, smart flashcards, and real exams — all in one place.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{ ...S.btn, width: "auto", padding: "14px 36px", fontSize: 17 }} onClick={onSignup}>Start learning for free →</button>
          <button style={S.btnGhost} onClick={onLogin}>I already have an account</button>
        </div>
        <div style={{ display: "flex", gap: 48, marginTop: "4rem", flexWrap: "wrap", justifyContent: "center" }}>
          {[["6", "Languages"], ["100+", "Lessons"], ["50+", "Exam Questions"], ["Free", "Forever"]].map(([n,l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#a78bfa" }}>{n}</div>
              <div style={S.muted}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, maxWidth: 700, marginTop: "4rem", width: "100%" }}>
          {[
            { icon: "🃏", title: "Smart Flashcards", desc: "Flip-card system for vocabulary" },
            { icon: "📝", title: "Quizzes", desc: "Reinforce every lesson" },
            { icon: "🏆", title: "Exams & Certificates", desc: "Prove your proficiency" },
            { icon: "🎖️", title: "Achievements", desc: "Earn badges as you progress" },
          ].map(f => (
            <div key={f.title} style={S.card}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{f.icon}</div>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{f.title}</div>
              <div style={S.muted}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthPage({ mode, onAuth, onToggle }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setError("");
    if (!email || !pass || (mode === "signup" && !name)) { setError("Please fill in all fields."); return; }
    if (pass.length < 6) { setError("Password must be at least 6 characters."); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "signup") {
        const res = createUser(name.trim(), email.trim().toLowerCase(), pass);
        if (res.error) { setError(res.error); return; }
        onAuth(res.user);
      } else {
        const user = getUser(email.trim().toLowerCase());
        if (!user || user.password !== pass) { setError("Incorrect email or password."); return; }
        onAuth(user);
      }
    }, 600);
  };

  return (
    <div style={{ ...S.app, display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
      <div style={{ width: "100%", maxWidth: 420, margin: "2rem auto", padding: "0 1rem" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={S.logo}>🌐 LinguaFlow</div>
          <h2 style={{ ...S.h2, marginTop: "1rem" }}>{mode === "signup" ? "Create your account" : "Welcome back"}</h2>
          <p style={S.muted}>{mode === "signup" ? "Start your language journey today" : "Continue learning where you left off"}</p>
        </div>
        <div style={S.card}>
          {mode === "signup" && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ ...S.muted, display: "block", marginBottom: 6 }}>Full name</label>
              <input style={S.input} placeholder="Alex Johnson" value={name} onChange={e => setName(e.target.value)} />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label style={{ ...S.muted, display: "block", marginBottom: 6 }}>Email address</label>
            <input style={S.input} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && handle()} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ ...S.muted, display: "block", marginBottom: 6 }}>Password</label>
            <input style={S.input} type="password" placeholder="Min. 6 characters" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && handle()} />
          </div>
          {error && <div style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.4)", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 14, color: "#f87171" }}>{error}</div>}
          <button style={S.btn} onClick={handle} disabled={loading}>{loading ? "..." : mode === "signup" ? "Create account" : "Sign in"}</button>
          <p style={{ ...S.muted, textAlign: "center", marginTop: 16, fontSize: 13 }}>
            {mode === "signup" ? "Already have an account? " : "New to LinguaFlow? "}
            <span style={{ color: "#a78bfa", cursor: "pointer", textDecoration: "underline" }} onClick={onToggle}>{mode === "signup" ? "Sign in" : "Create account"}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ──────────────────────────────────────────────────────────────

function Dashboard({ user, onNavigate }) {
  const studiedLangs = Object.keys(user.progress || {});
  const newAchievements = ACHIEVEMENTS.filter(a => !user.achievements.includes(a.id) && a.condition(user));

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ ...S.h1, fontSize: 32 }}>Welcome back, {user.name.split(" ")[0]}! 👋</h1>
        <p style={S.muted}>Keep your streak going — you're doing great.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: "2rem" }}>
        {[
          { label: "Total XP", value: user.totalXP, icon: "⚡", color: "#a78bfa" },
          { label: "Lessons done", value: user.lessonsCompleted, icon: "📚", color: "#34d399" },
          { label: "Exams passed", value: user.examsPassed, icon: "🏆", color: "#fbbf24" },
          { label: "Day streak", value: `${user.streak}🔥`, icon: "📅", color: "#f87171" },
        ].map(s => (
          <div key={s.label} style={S.card}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={S.muted}>{s.label}</div>
          </div>
        ))}
      </div>

      {newAchievements.length > 0 && (
        <div style={{ ...S.card, marginBottom: "2rem", borderColor: "rgba(251,191,36,0.4)", background: "rgba(251,191,36,0.08)" }}>
          <h3 style={{ ...S.h3, color: "#fbbf24" }}>🎉 New achievements unlocked!</h3>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {newAchievements.map(a => (
              <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 8, background: "rgba(251,191,36,0.15)", borderRadius: 8, padding: "8px 14px" }}>
                <span style={{ fontSize: 20 }}>{a.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{a.title}</div>
                  <div style={{ ...S.muted, fontSize: 12 }}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: "2rem" }}>
        <div style={S.card}>
          <h3 style={S.h3}>Your languages</h3>
          {studiedLangs.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🌍</div>
              <p style={S.muted}>You haven't started any language yet.</p>
              <button style={{ ...S.btnSm, marginTop: 12 }} onClick={() => onNavigate("courses")}>Browse courses</button>
            </div>
          ) : (
            studiedLangs.map(langId => {
              const lang = LANGUAGES.find(l => l.id === langId);
              const prog = user.progress[langId] || {};
              const allLessons = Object.values(COURSES[langId] || {}).flat().flatMap(m => m.lessons || []);
              const done = Object.keys(prog).length;
              const pct = allLessons.length ? Math.round((done / allLessons.length) * 100) : 0;
              return (
                <div key={langId} style={{ marginBottom: 16, cursor: "pointer" }} onClick={() => onNavigate("language", langId)}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 24 }}>{lang?.flag}</span>
                      <span style={{ fontWeight: 600 }}>{lang?.name}</span>
                    </div>
                    <span style={S.muted}>{pct}%</span>
                  </div>
                  <ProgressBar pct={pct} />
                </div>
              );
            })
          )}
        </div>

        <div style={S.card}>
          <h3 style={S.h3}>Achievements</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {ACHIEVEMENTS.slice(0, 5).map(a => {
              const earned = user.achievements.includes(a.id);
              return (
                <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 10, opacity: earned ? 1 : 0.35 }}>
                  <span style={{ fontSize: 20 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{a.title}</div>
                    <div style={{ ...S.muted, fontSize: 11 }}>{a.desc}</div>
                  </div>
                  {earned && <span style={{ marginLeft: "auto", color: "#34d399", fontSize: 16 }}>✓</span>}
                </div>
              );
            })}
            <button style={{ ...S.btnGhost, marginTop: 8, fontSize: 13, padding: "8px" }} onClick={() => onNavigate("achievements")}>View all</button>
          </div>
        </div>
      </div>

      <div style={S.card}>
        <h3 style={S.h3}>Pick a new language</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12 }}>
          {LANGUAGES.map(lang => (
            <div key={lang.id} onClick={() => onNavigate("language", lang.id)}
              style={{ ...S.cardHover, padding: "1rem", textAlign: "center" }}>
              <div style={{ fontSize: 36 }}>{lang.flag}</div>
              <div style={{ fontWeight: 600, marginTop: 6 }}>{lang.name}</div>
              <div style={S.muted}>{lang.learners}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── LANGUAGE PAGE ──────────────────────────────────────────────────────────

function LanguagePage({ user, langId, onNavigate, onStartLesson, onStartExam }) {
  const lang = LANGUAGES.find(l => l.id === langId);
  const courses = COURSES[langId] || {};
  const exams = EXAMS[langId] || [];
  const userProgress = user.progress?.[langId] || {};

  function levelProgress(level) {
    const modules = courses[level] || [];
    const lessons = modules.flatMap(m => m.lessons || []);
    const done = lessons.filter(l => userProgress[l.id]).length;
    return lessons.length ? Math.round((done / lessons.length) * 100) : 0;
  }

  const levelColors = { beginner: "#34d399", intermediate: "#60a5fa", advanced: "#a78bfa" };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "2rem" }}>
        <button onClick={() => onNavigate("dashboard")} style={{ ...S.btnGhost, padding: "8px 14px" }}>← Back</button>
        <span style={{ fontSize: 48 }}>{lang?.flag}</span>
        <div>
          <h1 style={{ ...S.h1, fontSize: 30 }}>{lang?.name}</h1>
          <p style={S.muted}>{lang?.learners}</p>
        </div>
      </div>

      {["beginner", "intermediate", "advanced"].map(level => {
        const modules = courses[level] || [];
        if (modules.length === 0) return null;
        const pct = levelProgress(level);
        return (
          <div key={level} style={{ ...S.card, marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ ...S.badge(levelColors[level] + "33"), color: levelColors[level], textTransform: "capitalize" }}>{level}</span>
                <h3 style={{ ...S.h3, margin: 0 }}>{level.charAt(0).toUpperCase() + level.slice(1)} Level</h3>
              </div>
              <span style={{ ...S.muted, fontSize: 13 }}>{pct}% complete</span>
            </div>
            <ProgressBar pct={pct} color={levelColors[level]} />
            <div style={{ marginTop: "1.25rem", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
              {modules.map(mod => {
                const lessons = mod.lessons || [];
                const done = lessons.filter(l => userProgress[l.id]).length;
                const modPct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
                const complete = modPct === 100;
                return (
                  <div key={mod.id} style={{ ...S.cardHover, padding: "1rem", borderColor: complete ? "rgba(52,211,153,0.4)" : undefined }} onClick={() => onNavigate("module", langId, mod.id, level)}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{mod.title}</div>
                      {complete && <span style={{ fontSize: 16 }}>✅</span>}
                    </div>
                    <div style={{ ...S.muted, fontSize: 12, marginBottom: 8 }}>{lessons.length} lessons</div>
                    <ProgressBar pct={modPct} color={levelColors[level]} height={6} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                      <span style={S.muted}>{done}/{lessons.length}</span>
                      <XPBadge xp={mod.xp} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {exams.length > 0 && (
        <div style={S.card}>
          <h3 style={S.h3}>📋 Exams</h3>
          <p style={S.muted}>Test your knowledge and earn certificates</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16, marginTop: "1rem" }}>
            {exams.map(exam => {
              const result = user.examsResults?.[exam.id];
              const passed = result?.passed;
              return (
                <div key={exam.id} style={{ ...S.card, borderColor: passed ? "rgba(52,211,153,0.4)" : undefined }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <h4 style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{exam.title}</h4>
                    {passed && <span style={{ fontSize: 20 }}>🏆</span>}
                  </div>
                  <div style={{ ...S.muted, fontSize: 13, marginBottom: 4 }}>{exam.questions.length} questions • Pass: {exam.passMark}%</div>
                  {result && <div style={{ fontSize: 13, color: passed ? "#34d399" : "#f87171", marginBottom: 8 }}>Last score: {result.score}%</div>}
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button style={{ ...S.btnSm, flex: 1 }} onClick={() => onStartExam(exam)}>
                      {result ? "Retake exam" : "Take exam"}
                    </button>
                    <XPBadge xp={exam.xp} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── MODULE PAGE ─────────────────────────────────────────────────────────────

function ModulePage({ user, langId, moduleId, level, onNavigate, onStartLesson }) {
  const lang = LANGUAGES.find(l => l.id === langId);
  const modules = COURSES[langId]?.[level] || [];
  const mod = modules.find(m => m.id === moduleId);
  const userProgress = user.progress?.[langId] || {};

  if (!mod) return <div>Module not found.</div>;

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "2rem" }}>
        <button onClick={() => onNavigate("language", langId)} style={{ ...S.btnGhost, padding: "8px 14px" }}>← {lang?.name}</button>
        <span style={S.muted}>/</span>
        <span style={{ fontWeight: 600 }}>{mod.title}</span>
      </div>

      <div style={{ ...S.card, marginBottom: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={S.h2}>{mod.title}</h2>
            <p style={S.muted}>{mod.lessons.length} lessons in this module</p>
          </div>
          <XPBadge xp={mod.xp} />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {mod.lessons.map((lesson, i) => {
          const done = !!userProgress[lesson.id];
          return (
            <div key={lesson.id} style={{ ...S.cardHover, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1.25rem 1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: done ? "rgba(52,211,153,0.2)" : "rgba(167,139,250,0.2)", border: `2px solid ${done ? "#34d399" : "rgba(167,139,250,0.5)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                  {done ? "✓" : i + 1}
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>{lesson.title}</div>
                  <div style={S.muted}>{lesson.type === "flashcard" ? "🃏 Flashcards" : "📝 Quiz"} • {lesson.type === "flashcard" ? lesson.content.length : lesson.questions?.length} items</div>
                </div>
              </div>
              <button style={done ? { ...S.btnGhost, fontSize: 13, padding: "8px 16px" } : S.btnSm} onClick={() => onStartLesson(lesson, langId, mod.id)}>
                {done ? "Review" : "Start"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── FLASHCARD LESSON ───────────────────────────────────────────────────────

function FlashcardLesson({ lesson, langId, onComplete, onBack }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(false);
  const cards = lesson.content;

  function next() {
    if (idx + 1 >= cards.length) setDone(true);
    else { setIdx(idx + 1); setFlipped(false); }
  }
  function prev() { if (idx > 0) { setIdx(idx - 1); setFlipped(false); } }

  if (done) return (
    <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
      <div style={{ fontSize: 64, marginBottom: "1rem" }}>🎉</div>
      <h2 style={S.h2}>Lesson complete!</h2>
      <p style={S.muted}>You reviewed all {cards.length} flashcards.</p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: "2rem" }}>
        <button style={S.btnGhost} onClick={onBack}>Back to module</button>
        <button style={{ ...S.btnSm }} onClick={onComplete}>Mark as complete</button>
      </div>
    </div>
  );

  const card = cards[idx];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <button onClick={onBack} style={{ ...S.btnGhost, padding: "8px 14px" }}>← Exit</button>
        <span style={S.muted}>{idx + 1} / {cards.length}</span>
        <span style={S.tag}>{lesson.title}</span>
      </div>
      <ProgressBar pct={((idx) / cards.length) * 100} />
      <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div onClick={() => setFlipped(!flipped)} style={{ width: "100%", maxWidth: 480, minHeight: 240, background: flipped ? "linear-gradient(135deg, #4c1d95, #1e40af)" : "rgba(255,255,255,0.08)", border: `2px solid ${flipped ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.15)"}`, borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s", padding: "2rem", textAlign: "center" }}>
          <div style={{ ...S.muted, fontSize: 13, marginBottom: 8 }}>{flipped ? "Translation" : "Tap to reveal"}</div>
          <div style={{ fontSize: 36, fontWeight: 700, marginBottom: flipped ? 16 : 0 }}>{flipped ? card.back : card.front}</div>
          {flipped && card.example && <div style={{ ...S.muted, fontSize: 14, fontStyle: "italic", marginTop: 8 }}>"{card.example}"</div>}
        </div>
        <p style={{ ...S.muted, marginTop: "1rem", fontSize: 13 }}>Tap the card to {flipped ? "hide" : "see"} the translation</p>
        <div style={{ display: "flex", gap: 12, marginTop: "1.5rem" }}>
          <button style={S.btnGhost} onClick={prev} disabled={idx === 0}>← Prev</button>
          <button style={S.btnSm} onClick={next}>{idx + 1 < cards.length ? "Next →" : "Finish"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── QUIZ LESSON ─────────────────────────────────────────────────────────────

function QuizLesson({ lesson, onComplete, onBack }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const qs = lesson.questions;

  function confirm() {
    if (selected === null) return;
    if (selected === qs[idx].answer) setScore(s => s + 1);
    setConfirmed(true);
  }

  function next() {
    if (idx + 1 >= qs.length) setDone(true);
    else { setIdx(i => i + 1); setSelected(null); setConfirmed(false); }
  }

  if (done) {
    const pct = Math.round((score / qs.length) * 100);
    return (
      <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
        <div style={{ fontSize: 64, marginBottom: "1rem" }}>{pct >= 70 ? "🎯" : "📖"}</div>
        <h2 style={S.h2}>{pct >= 70 ? "Great job!" : "Keep practicing!"}</h2>
        <div style={{ fontSize: 48, fontWeight: 800, color: pct >= 70 ? "#34d399" : "#f87171", margin: "1rem 0" }}>{pct}%</div>
        <p style={S.muted}>{score} out of {qs.length} correct</p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: "2rem" }}>
          <button style={S.btnGhost} onClick={onBack}>Back</button>
          <button style={S.btnSm} onClick={onComplete}>Continue</button>
        </div>
      </div>
    );
  }

  const q = qs[idx];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <button onClick={onBack} style={{ ...S.btnGhost, padding: "8px 14px" }}>← Exit</button>
        <span style={S.muted}>Question {idx + 1} of {qs.length}</span>
        <span style={{ color: "#34d399", fontWeight: 600 }}>Score: {score}</span>
      </div>
      <ProgressBar pct={((idx) / qs.length) * 100} />
      <div style={{ maxWidth: 540, margin: "2rem auto" }}>
        <div style={{ ...S.card, marginBottom: "1.5rem", textAlign: "center" }}>
          <p style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.5 }}>{q.q}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.opts.map((opt, i) => {
            let bg = "rgba(255,255,255,0.06)";
            let border = "rgba(255,255,255,0.12)";
            if (confirmed) {
              if (i === q.answer) { bg = "rgba(52,211,153,0.2)"; border = "#34d399"; }
              else if (i === selected) { bg = "rgba(239,68,68,0.2)"; border = "#f87171"; }
            } else if (i === selected) { bg = "rgba(167,139,250,0.2)"; border = "rgba(167,139,250,0.6)"; }
            return (
              <div key={i} onClick={() => !confirmed && setSelected(i)} style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 12, padding: "14px 18px", cursor: confirmed ? "default" : "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, flexShrink: 0 }}>{["A","B","C","D"][i]}</span>
                <span style={{ fontWeight: 500 }}>{opt}</span>
                {confirmed && i === q.answer && <span style={{ marginLeft: "auto", color: "#34d399" }}>✓</span>}
                {confirmed && i === selected && i !== q.answer && <span style={{ marginLeft: "auto", color: "#f87171" }}>✗</span>}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1.5rem" }}>
          {!confirmed ? (
            <button style={{ ...S.btnSm, opacity: selected === null ? 0.4 : 1 }} onClick={confirm} disabled={selected === null}>Check answer</button>
          ) : (
            <button style={S.btnSm} onClick={next}>{idx + 1 < qs.length ? "Next →" : "See results"}</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── EXAM PAGE ───────────────────────────────────────────────────────────────

function ExamPage({ exam, user, onComplete, onBack }) {
  const [phase, setPhase] = useState("intro");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  function startExam() { setPhase("exam"); }

  function confirm() {
    if (selected === null) return;
    setAnswers(a => ({ ...a, [idx]: selected }));
    setConfirmed(true);
  }

  function next() {
    if (idx + 1 >= exam.questions.length) {
      const correct = exam.questions.filter((q, i) => (i === idx ? selected : answers[i]) === q.answer).length +
        (selected === exam.questions[idx].answer ? 1 : 0);
      const finalAnswers = { ...answers, [idx]: selected };
      const totalCorrect = exam.questions.filter((q, i) => finalAnswers[i] === q.answer).length;
      const score = Math.round((totalCorrect / exam.questions.length) * 100);
      onComplete(score, score >= exam.passMark);
    } else {
      setIdx(i => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  }

  if (phase === "intro") return (
    <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", padding: "3rem 1rem" }}>
      <div style={{ fontSize: 64, marginBottom: "1rem" }}>📋</div>
      <h2 style={S.h2}>{exam.title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, margin: "2rem 0" }}>
        {[
          { label: "Questions", value: exam.questions.length },
          { label: "Pass mark", value: `${exam.passMark}%` },
          { label: "Reward", value: `${exam.xp} XP` },
        ].map(s => (
          <div key={s.label} style={S.card}>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{s.value}</div>
            <div style={S.muted}>{s.label}</div>
          </div>
        ))}
      </div>
      <p style={S.muted}>Answer all questions. You need {exam.passMark}% to pass and earn your certificate.</p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: "2rem" }}>
        <button style={S.btnGhost} onClick={onBack}>Cancel</button>
        <button style={{ ...S.btnSm }} onClick={startExam}>Begin exam</button>
      </div>
    </div>
  );

  const q = exam.questions[idx];
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <span style={{ ...S.tag }}>📋 {exam.title}</span>
        <span style={S.muted}>{idx + 1} / {exam.questions.length}</span>
      </div>
      <ProgressBar pct={((idx) / exam.questions.length) * 100} color="#fbbf24" />
      <div style={{ maxWidth: 540, margin: "2rem auto" }}>
        <div style={{ ...S.card, marginBottom: "1.5rem", textAlign: "center" }}>
          <p style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.5 }}>{q.q}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.opts.map((opt, i) => {
            let bg = "rgba(255,255,255,0.06)";
            let border = "rgba(255,255,255,0.12)";
            if (confirmed) {
              if (i === q.answer) { bg = "rgba(52,211,153,0.2)"; border = "#34d399"; }
              else if (i === selected) { bg = "rgba(239,68,68,0.2)"; border = "#f87171"; }
            } else if (i === selected) { bg = "rgba(167,139,250,0.2)"; border = "rgba(167,139,250,0.6)"; }
            return (
              <div key={i} onClick={() => !confirmed && setSelected(i)}
                style={{ background: bg, border: `1.5px solid ${border}`, borderRadius: 12, padding: "14px 18px", cursor: confirmed ? "default" : "pointer", transition: "all 0.2s", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 26, height: 26, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 600, flexShrink: 0 }}>{["A","B","C","D"][i]}</span>
                <span style={{ fontWeight: 500 }}>{opt}</span>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: "1.5rem" }}>
          {!confirmed ? (
            <button style={{ ...S.btnSm, opacity: selected === null ? 0.4 : 1 }} onClick={confirm} disabled={selected === null}>Confirm answer</button>
          ) : (
            <button style={S.btnSm} onClick={next}>{idx + 1 < exam.questions.length ? "Next →" : "Finish exam"}</button>
          )}
        </div>
      </div>
    </div>
  );
}

function ExamResult({ exam, score, passed, onBack }) {
  return (
    <div style={{ textAlign: "center", padding: "4rem 2rem", maxWidth: 500, margin: "0 auto" }}>
      <div style={{ fontSize: 72, marginBottom: "1rem" }}>{passed ? "🏆" : "📖"}</div>
      <h2 style={{ ...S.h2, color: passed ? "#34d399" : "#f87171" }}>{passed ? "Exam Passed!" : "Not quite there"}</h2>
      <div style={{ fontSize: 64, fontWeight: 900, color: passed ? "#34d399" : "#f87171", margin: "1rem 0" }}>{score}%</div>
      <p style={S.muted}>{passed ? `Congratulations! You passed with ${score}%.` : `You scored ${score}%. You need ${exam.passMark}% to pass.`}</p>
      {passed && (
        <div style={{ ...S.card, margin: "2rem 0", borderColor: "rgba(251,191,36,0.4)", background: "rgba(251,191,36,0.08)" }}>
          <div style={{ fontSize: 36 }}>🎖️</div>
          <h3 style={{ color: "#fbbf24", margin: "0.5rem 0" }}>Certificate earned!</h3>
          <p style={S.muted}>{exam.title} — Passed with {score}%</p>
          <XPBadge xp={exam.xp} />
        </div>
      )}
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: "1.5rem" }}>
        <button style={S.btnGhost} onClick={onBack}>Back to language</button>
      </div>
    </div>
  );
}

// ─── ACHIEVEMENTS PAGE ───────────────────────────────────────────────────────

function AchievementsPage({ user }) {
  return (
    <div>
      <h2 style={S.h2}>Achievements</h2>
      <p style={S.muted}>Complete learning milestones to earn badges.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16, marginTop: "1.5rem" }}>
        {ACHIEVEMENTS.map(a => {
          const earned = user.achievements.includes(a.id);
          return (
            <div key={a.id} style={{ ...S.card, opacity: earned ? 1 : 0.45, borderColor: earned ? "rgba(251,191,36,0.5)" : undefined, background: earned ? "rgba(251,191,36,0.07)" : undefined, textAlign: "center" }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>{a.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{a.title}</div>
              <div style={{ ...S.muted, fontSize: 13 }}>{a.desc}</div>
              {earned && <div style={{ marginTop: 10, color: "#fbbf24", fontSize: 13, fontWeight: 600 }}>✓ Earned</div>}
              {!earned && <div style={{ marginTop: 10, ...S.muted, fontSize: 12 }}>Locked</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── PROFILE PAGE ─────────────────────────────────────────────────────────────

function ProfilePage({ user, onLogout }) {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2 style={S.h2}>Your profile</h2>
      <div style={{ ...S.card, marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 70, height: 70, borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #2563eb)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700 }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h3 style={{ ...S.h3, margin: 0 }}>{user.name}</h3>
          <p style={S.muted}>{user.email}</p>
          <p style={{ ...S.muted, fontSize: 12 }}>Member since {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: "1.5rem" }}>
        {[
          { label: "Total XP", value: user.totalXP, icon: "⚡" },
          { label: "Lessons done", value: user.lessonsCompleted, icon: "📚" },
          { label: "Exams passed", value: user.examsPassed, icon: "🏆" },
          { label: "Achievements", value: user.achievements.length, icon: "🎖️" },
        ].map(s => (
          <div key={s.label} style={S.card}>
            <div style={{ fontSize: 28 }}>{s.icon}</div>
            <div style={{ fontSize: 28, fontWeight: 800, margin: "4px 0" }}>{s.value}</div>
            <div style={S.muted}>{s.label}</div>
          </div>
        ))}
      </div>
      <button onClick={onLogout} style={{ ...S.btnGhost, color: "#f87171", borderColor: "rgba(248,113,113,0.4)" }}>Sign out</button>
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [authMode, setAuthMode] = useState(null); // null=landing, "login", "signup"
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [pageData, setPageData] = useState({});
  const [activeLesson, setActiveLesson] = useState(null);
  const [activeExam, setActiveExam] = useState(null);
  const [examResult, setExamResult] = useState(null);

  useEffect(() => {
    const session = getSession();
    if (session) {
      const u = getUser(session);
      if (u) setUser(u);
    }
  }, []);

  function handleAuth(u) {
    saveSession(u.email);
    // Update streak
    const today = new Date().toDateString();
    if (u.lastStudied !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      u.streak = u.lastStudied === yesterday ? (u.streak || 0) + 1 : 1;
      u.lastStudied = today;
      saveUser(u);
    }
    setUser(u);
    setPage("dashboard");
  }

  function handleLogout() {
    clearSession();
    setUser(null);
    setAuthMode(null);
  }

  function navigate(p, ...args) {
    setPage(p);
    if (p === "language") setPageData({ langId: args[0] });
    if (p === "module") setPageData({ langId: args[0], moduleId: args[1], level: args[2] });
    setActiveLesson(null);
    setActiveExam(null);
    setExamResult(null);
  }

  function startLesson(lesson, langId, moduleId) {
    setActiveLesson({ lesson, langId, moduleId });
  }

  function completeLesson(lesson, langId) {
    const u = { ...user };
    if (!u.progress) u.progress = {};
    if (!u.progress[langId]) u.progress[langId] = {};
    if (!u.progress[langId][lesson.id]) {
      u.progress[langId][lesson.id] = true;
      u.lessonsCompleted = (u.lessonsCompleted || 0) + 1;
      const langSet = new Set(Object.keys(u.progress).filter(k => Object.keys(u.progress[k]).length > 0));
      u.languagesStudied = langSet.size;
    }
    // Check achievements
    ACHIEVEMENTS.forEach(a => {
      if (!u.achievements.includes(a.id) && a.condition(u)) {
        u.achievements = [...(u.achievements || []), a.id];
      }
    });
    saveUser(u);
    setUser(u);
    setActiveLesson(null);
  }

  function startExam(exam) {
    setActiveExam(exam);
    setExamResult(null);
    setPage("exam");
  }

  function completeExam(score, passed) {
    const u = { ...user };
    if (!u.examsResults) u.examsResults = {};
    const prev = u.examsResults[activeExam.id];
    const isNewPass = passed && !prev?.passed;
    u.examsResults[activeExam.id] = { score, passed, date: new Date().toISOString() };
    if (isNewPass) {
      u.examsPassed = (u.examsPassed || 0) + 1;
      u.totalXP = (u.totalXP || 0) + activeExam.xp;
    }
    ACHIEVEMENTS.forEach(a => {
      if (!u.achievements.includes(a.id) && a.condition(u)) {
        u.achievements = [...(u.achievements || []), a.id];
      }
    });
    saveUser(u);
    setUser(u);
    setExamResult({ score, passed });
  }

  // ── Auth gate
  if (!user) {
    if (!authMode) return <LandingPage onLogin={() => setAuthMode("login")} onSignup={() => setAuthMode("signup")} />;
    return <AuthPage mode={authMode} onAuth={handleAuth} onToggle={() => setAuthMode(m => m === "login" ? "signup" : "login")} />;
  }

  // ── Active exam
  if (page === "exam" && activeExam) {
    if (examResult) return (
      <div style={S.app}>
        <nav style={S.nav}><div style={S.logo}>🌐 LinguaFlow</div></nav>
        <div style={S.page}><ExamResult exam={activeExam} score={examResult.score} passed={examResult.passed} onBack={() => { setActiveExam(null); setExamResult(null); navigate("language", pageData.langId); }} /></div>
      </div>
    );
    return (
      <div style={S.app}>
        <nav style={S.nav}><div style={S.logo}>🌐 LinguaFlow</div></nav>
        <div style={S.page}><ExamPage exam={activeExam} user={user} onComplete={completeExam} onBack={() => { setActiveExam(null); navigate("language", pageData.langId); }} /></div>
      </div>
    );
  }

  // ── Active lesson
  if (activeLesson) {
    const { lesson, langId } = activeLesson;
    return (
      <div style={S.app}>
        <nav style={S.nav}><div style={S.logo}>🌐 LinguaFlow</div></nav>
        <div style={S.page}>
          {lesson.type === "flashcard" ? (
            <FlashcardLesson lesson={lesson} langId={langId} onComplete={() => completeLesson(lesson, langId)} onBack={() => setActiveLesson(null)} />
          ) : (
            <QuizLesson lesson={lesson} onComplete={() => completeLesson(lesson, langId)} onBack={() => setActiveLesson(null)} />
          )}
        </div>
      </div>
    );
  }

  const navItems = [
    { id: "dashboard", label: "Home", icon: "🏠" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "achievements", label: "Awards", icon: "🎖️" },
    { id: "profile", label: "Profile", icon: "👤" },
  ];

  return (
    <div style={S.app}>
      <nav style={S.nav}>
        <div style={S.logo}>🌐 LinguaFlow</div>
        <div style={{ display: "flex", gap: 4 }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => navigate(n.id)}
              style={{ background: page === n.id ? "rgba(167,139,250,0.2)" : "transparent", border: page === n.id ? "1px solid rgba(167,139,250,0.4)" : "1px solid transparent", color: page === n.id ? "#a78bfa" : "rgba(255,255,255,0.65)", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 500 }}>
              {n.icon} {n.label}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: "#a78bfa", fontWeight: 700 }}>⚡ {user.totalXP} XP</span>
        </div>
      </nav>
      <div style={S.page}>
        {page === "dashboard" && <Dashboard user={user} onNavigate={navigate} />}
        {page === "courses" && (
          <div>
            <h2 style={S.h2}>All Courses</h2>
            <p style={S.muted}>Choose a language to start learning</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20, marginTop: "1.5rem" }}>
              {LANGUAGES.map(lang => (
                <div key={lang.id} onClick={() => navigate("language", lang.id)} style={{ ...S.cardHover, textAlign: "center", padding: "2rem 1rem" }}>
                  <div style={{ fontSize: 52, marginBottom: 12 }}>{lang.flag}</div>
                  <h3 style={{ ...S.h3, margin: "0 0 4px" }}>{lang.name}</h3>
                  <p style={S.muted}>{lang.learners}</p>
                  <div style={{ marginTop: 12, display: "flex", justifyContent: "center", gap: 6 }}>
                    {["beginner","intermediate","advanced"].map(l => (
                      <span key={l} style={{ ...S.tag, fontSize: 10, padding: "2px 8px" }}>{l.slice(0,3)}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {page === "language" && pageData.langId && (
          <LanguagePage user={user} langId={pageData.langId} onNavigate={navigate} onStartLesson={startLesson} onStartExam={startExam} />
        )}
        {page === "module" && pageData.langId && (
          <ModulePage user={user} langId={pageData.langId} moduleId={pageData.moduleId} level={pageData.level} onNavigate={navigate} onStartLesson={startLesson} />
        )}
        {page === "achievements" && <AchievementsPage user={user} />}
        {page === "profile" && <ProfilePage user={user} onLogout={handleLogout} />}
      </div>
    </div>
  );
}
