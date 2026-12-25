import config from './firebase-config.js';

const V = 'https://www.gstatic.com/firebasejs/10.12.2/';
const $ = id => document.getElementById(id);
const startApp = () => {
  $('auth').hidden = true;
  $('main').hidden = false;
  const s = document.createElement('script');
  s.src = 'app.js';
  document.body.append(s);
};
const message = (text) => {
  $('auth').hidden = false;
  $('auth').textContent = text;
};

function localMode() {
  try { window.DATA = JSON.parse(localStorage.getItem('fe-data')) || {}; } catch (e) { window.DATA = {}; }
  window.saveData = () => { try { localStorage.setItem('fe-data', JSON.stringify(window.DATA)); } catch (e) {} };
  startApp();
}

const ERRORS = {
  'auth/invalid-email': 'Adresa de email nu este corectă.',
  'auth/invalid-credential': 'Email sau parolă greșită.',
  'auth/email-already-in-use': 'Există deja un cont cu acest email.',
  'auth/weak-password': 'Parola trebuie să aibă cel puțin 6 caractere.',
  'auth/missing-password': 'Scrie parola.',
  'auth/too-many-requests': 'Prea multe încercări. Așteaptă câteva minute.',
  'auth/network-request-failed': 'Nu există conexiune la internet.'
};

async function cloudMode() {
  message('Se încarcă…');
  const [{ initializeApp }, A, F] = await Promise.all(
    ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(f => import(V + f))
  );
  const app = initializeApp(config);
  const auth = A.getAuth(app);
  const db = F.getFirestore(app);
  let started = false;

  A.onAuthStateChanged(auth, async user => {
    // La orice schimbare de cont pagina se reîncarcă, ca datele să nu se amestece.
    if (started) return location.reload();
    if (!user) return form(A, auth);
    started = true;
    message('Se încarcă progresul…');
    const ref = F.doc(db, 'users', user.uid);
    try {
      window.DATA = (await F.getDoc(ref)).data() || {};
    } catch (e) {
      return message('Progresul nu a putut fi încărcat. Verifică internetul și reîncarcă pagina.');
    }
    window.saveData = (key, value) => {
      F.setDoc(ref, { [key]: value }, { merge: true }).catch(e => console.warn('Nesalvat:', e.code));
    };
    const out = document.createElement('button');
    out.className = 'out';
    out.textContent = 'Ieși din cont';
    out.onclick = () => A.signOut(auth);
    document.querySelector('#main .wrap').append(out);
    startApp();
  });
}

function form(A, auth) {
  const box = $('auth');
  box.hidden = false;
  box.innerHTML = `
    <header><div><p class="mut">Firma de exercițiu</p><h1>Contul tău</h1></div></header>
    <form class="card auth" novalidate>
      <label for="email">Email<input id="email" type="email" autocomplete="email" required></label>
      <label for="pass">Parolă (minimum 6 caractere)<input id="pass" type="password" autocomplete="current-password" required></label>
      <button class="cta" type="submit">Intră în cont</button>
      <button type="button" id="register">Creează cont nou</button>
      <button type="button" class="link" id="reset">Am uitat parola</button>
      <p class="mut" id="msg" role="alert"></p>
    </form>`;
  const msg = text => { const m = $('msg'); if (m) m.textContent = text; };
  const run = async (action, done) => {
    msg('Un moment…');
    try { await action(); msg(done || ''); }
    catch (e) { msg(ERRORS[e.code] || 'A apărut o eroare. Încearcă din nou.'); }
  };
  const email = () => $('email').value.trim();
  box.querySelector('form').onsubmit = e => {
    e.preventDefault();
    run(() => A.signInWithEmailAndPassword(auth, email(), $('pass').value));
  };
  $('register').onclick = () => run(() => A.createUserWithEmailAndPassword(auth, email(), $('pass').value));
  $('reset').onclick = () => run(() => A.sendPasswordResetEmail(auth, email()),
    'Dacă există un cont cu acest email, primești un link de resetare.');
}

if (config.apiKey) cloudMode().catch(() => message('Nu s-a putut conecta la server. Reîncarcă pagina.'));
else localMode();
