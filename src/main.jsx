import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Atom, Beaker, BrainCircuit, Dna, FlaskConical, Rocket, Sparkles, Telescope, Zap } from 'lucide-react';
import './styles.css';

const missions = [
  {
    icon: <Rocket />,
    title: 'משימת חלל: לברוח ממאדים',
    field: 'אסטרופיזיקה',
    color: '#ff7a59',
    fact: 'מהירות הבריחה ממאדים היא בערך 5 ק״מ לשנייה — פחות מחצי מזו של כדור הארץ.',
    challenge: 'תכננו חללית שמנצלת כבידה, דלק ותזמון כדי להגיע למסלול בטוח.',
  },
  {
    icon: <Dna />,
    title: 'מעבדת DNA: קוד החיים',
    field: 'ביולוגיה מולקולרית',
    color: '#55f0c4',
    fact: 'אם נמתח את כל ה-DNA בתא אנושי אחד, הוא יגיע לאורך של כשני מטרים.',
    challenge: 'פענחו רצף גנטי ובחרו מוטציה שתעניק ליצור דמיוני כוח חדש.',
  },
  {
    icon: <Zap />,
    title: 'סערת ברקים בבקבוק',
    field: 'חשמל ומגנטיות',
    color: '#ffe66d',
    fact: 'ברק יכול לחמם את האוויר סביבו לכ-30,000 מעלות צלזיוס בזמן זעיר.',
    challenge: 'בנו רשת אנרגיה לעיר עתידנית בלי לגרום לעומס יתר.',
  },
  {
    icon: <BrainCircuit />,
    title: 'נוירונים נגד הזמן',
    field: 'מדעי המוח',
    color: '#b388ff',
    fact: 'המוח האנושי מכיל בערך 86 מיליארד נוירונים שמתקשרים בפולסים חשמליים.',
    challenge: 'חברו מסלול עצבי שמזהה תבנית, לומד מטעות ומשפר תגובה.',
  },
];

const labStats = [
  { label: 'ניסויים חיים', value: '42', icon: <FlaskConical /> },
  { label: 'כוכבים לסריקה', value: '1.8M', icon: <Telescope /> },
  { label: 'חלקיקים במאיץ', value: '99.9%', icon: <Atom /> },
];

function App() {
  const [activeMission, setActiveMission] = useState(0);
  const [energy, setEnergy] = useState(68);

  const selected = missions[activeMission];
  const particles = useMemo(() => Array.from({ length: 30 }, (_, index) => ({
    id: index,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    delay: `${Math.random() * 7}s`,
    size: `${4 + Math.random() * 9}px`,
  })), []);

  return (
    <main className="app-shell">
      <div className="cosmic-background" aria-hidden="true">
        {particles.map((particle) => (
          <span key={particle.id} style={{ left: particle.x, top: particle.y, animationDelay: particle.delay, width: particle.size, height: particle.size }} />
        ))}
      </div>

      <section className="hero-card">
        <nav className="topbar" aria-label="ניווט ראשי">
          <div className="brand"><Atom /> Science Is Cool</div>
          <a href="#missions">משימות</a>
          <a href="#lab">מעבדה</a>
          <a href="#simulator">סימולטור</a>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles /> האקדמיה הבין-גלקטית למדעים</p>
            <h1>אפליקציית מדעים שמרגישה כמו מסע בתוך יקום חי.</h1>
            <p className="subtitle">בחרתי רקע קוסמי־ניאוני: כוכבים, ערפיליות, חלקיקים זזים וכרטיסי משימות אינטראקטיביים שמכניסים אותך למעבדה עתידנית.</p>
            <div className="actions">
              <a className="primary" href="#missions">התחל משימה</a>
              <a className="secondary" href="#lab">פתח מעבדה</a>
            </div>
          </div>

          <aside className="orbital-panel" aria-label="תצוגת ניסוי נבחר">
            <div className="planet"><div className="ring" /><Beaker /></div>
            <h2>{selected.title}</h2>
            <p>{selected.fact}</p>
            <div className="energy-meter"><span style={{ width: `${energy}%`, background: selected.color }} /></div>
            <button onClick={() => setEnergy((energy + 13) % 101)}>הפעל מאיץ חלקיקים</button>
          </aside>
        </div>
      </section>

      <section id="missions" className="mission-section">
        <div className="section-heading">
          <p>בחרו תחום</p>
          <h2>משימות מדעיות עם אקשן</h2>
        </div>
        <div className="mission-grid">
          {missions.map((mission, index) => (
            <button className={`mission-card ${index === activeMission ? 'active' : ''}`} key={mission.title} onClick={() => setActiveMission(index)} style={{ '--accent': mission.color }}>
              <span className="mission-icon">{mission.icon}</span>
              <small>{mission.field}</small>
              <h3>{mission.title}</h3>
              <p>{mission.challenge}</p>
            </button>
          ))}
        </div>
      </section>

      <section id="lab" className="lab-section">
        {labStats.map((stat) => (
          <article key={stat.label} className="stat-card">
            {stat.icon}
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </section>

      <section id="simulator" className="simulator">
        <div>
          <p className="eyebrow">סימולטור מהיר</p>
          <h2>מה קורה כשמעלים אנרגיה?</h2>
          <p>הזיזו את הסליידר וראו איך המעבדה עוברת ממצב רגוע לפיצוץ ניאון מדעי.</p>
        </div>
        <input type="range" min="0" max="100" value={energy} onChange={(event) => setEnergy(Number(event.target.value))} aria-label="עוצמת אנרגיה" />
        <div className="reaction" style={{ boxShadow: `0 0 ${20 + energy}px ${selected.color}` }}>
          <span>{energy}%</span>
          <p>{energy > 80 ? 'תגובה קריטית!' : energy > 45 ? 'פלזמה יציבה' : 'כיול עדין'}</p>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
