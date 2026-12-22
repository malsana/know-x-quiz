import { accounts } from '../data/accounts';

export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Ken je deze X? 🐦</h1>
      <p>Quiz met de meest gevolgde accounts op X. Raak het goed en leer iets nieuws!</p>
      <Quiz />
    </div>
  );
}

function Quiz() {
  return (
    <div>
      <p>Prototype gestart. Interactieve quiz volgt.</p>
      <ul>
        {accounts.slice(0, 5).map(a => (
          <li key={a.id}>{a.name} (@{a.handle}) – {a.followers}</li>
        ))}
      </ul>
    </div>
  );
}