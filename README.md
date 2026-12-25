# Examen Firma de exercițiu

Aplicație de învățare: teorie, teste, calcule, facturi și probă de examen, cu conturi și progres salvat.

## Configurare Firebase
1. Creează un proiect pe console.firebase.google.com.
2. Authentication → Sign-in method → activează Email/Password.
3. Firestore Database → Create database (production mode).
4. Firestore → Rules → lipește conținutul din `firestore.rules` → Publish.
5. Project settings → Your apps → Web → copiază valorile în `firebase-config.js`.

## Publicare
Settings → Pages → Deploy from a branch → `main`, folderul `/ (root)`.
Apoi în Firebase: Authentication → Settings → Authorized domains → adaugă `NUMELE.github.io`.
