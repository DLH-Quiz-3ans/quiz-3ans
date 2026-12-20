# Quiz des 3 ans : mode d'emploi

## Les fichiers
| Fichier | À quoi il sert | Tu le modifies ? |
|---|---|---|
| `config.js` | Questions, textes, couleurs, polices, images | **Oui, c'est le seul** |
| `images/` | Ton fond (`fond.jpg`) et ton logo (`logo.png`) | Oui, dépose tes images ici |
| `google-apps-script.js` | Script à coller dans Google Sheets | Non, tu le copies-colles |
| `index.html`, `style.css`, `app.js`, `libs/` | Le fonctionnement du quiz | Non |

Pour tester en local, ouvre `index.html` dans ton navigateur. Tant que `scriptUrl` est vide, le quiz tourne en **mode test** : rien n'est enregistré.

---

## Étape 1 : créer le Google Sheet qui enregistre les participants (5 min)
1. Crée un nouveau Google Sheet, par exemple « Quiz 3 ans – Participants ».
2. Menu **Extensions > Apps Script**.
3. Efface le code présent, colle tout le contenu de `google-apps-script.js`, puis clique sur 💾 Enregistrer.
4. Clique sur **Déployer > Nouveau déploiement**.
   - Roue dentée ⚙️ > **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**. C'est indispensable pour que les téléphones puissent envoyer les réponses ; personne ne voit le Sheet pour autant.
5. Clique sur **Déployer**, puis autorise l'accès. Google affiche un avertissement : clique sur « Paramètres avancés », puis « Accéder à… ».
6. Copie l'**URL de l'application Web**, celle qui se termine par `/exec`.
7. Colle-la dans `config.js` : `scriptUrl: "https://script.google.com/macros/s/.../exec",`

> Si tu modifies le script plus tard : **Déployer > Gérer les déploiements > ✏️ > Version : Nouvelle version**. Sinon, l'ancienne version reste active.

## Étape 2 : personnaliser le quiz (`config.js`)
- **Questions :** remplace les exemples. `bonne` est la position de la bonne réponse, en commençant à **0** : 0 = 1re réponse, 1 = 2e, etc.
- **Polices :** choisis-les sur [fonts.google.com](https://fonts.google.com), copie le lien « embed » dans `lienGoogleFonts` et mets les noms exacts dans `titres` et `texte`.
- **Couleurs :** codes hexadécimaux, par exemple `#1d2a5b`.
- **Images :** dépose `fond.jpg` et `logo.png` dans le dossier `images/`. Utilise de préférence un logo PNG à fond transparent, et une image de fond de moins de 500 Ko pour que la page charge vite.
- **Date du tirage :** remplace `JJ/MM/AAAA`. Elle s'affiche sur le ticket.

⚠️ Pense à respecter la charte pour les logos, polices et visuels utilisés.

## Étape 3 : mettre en ligne (gratuit)
**Netlify Drop** (le plus simple) :
1. Va sur [app.netlify.com/drop](https://app.netlify.com/drop) et crée un compte gratuit.
2. Glisse **tout le dossier** `quiz-3ans` dans la page.
3. Tu obtiens une adresse du type `https://xxx.netlify.app`. Tu peux la renommer dans *Site configuration > Change site name*.
4. Pour une mise à jour : onglet *Deploys*, puis glisse à nouveau le dossier.

## Étape 4 : le QR code
- Ouvre l'adresse du quiz dans **Chrome**, fais clic droit sur la page, puis **« Créer un code QR pour cette page »**, et télécharge l'image.
- Imprime-le assez grand (au moins 4 × 4 cm) et **teste-le** avec 2 ou 3 téléphones différents avant le jour J.

## Étape 5 : le tirage au sort
Dans le Google Sheet, recharge la page. Un menu **🎟️ Tirage au sort** apparaît :
- **Tirer un gagnant :** tire au hasard un participant pas encore tiré, surligne sa ligne et affiche son numéro. Recommence pour chaque lot.
- **Remettre le tirage à zéro :** pour une répétition avant le vrai tirage.

## Bon à savoir
- **Un ticket par personne :** si quelqu'un rejoue avec le même prénom et le même nom, il récupère son ticket existant au lieu d'en obtenir un nouveau.
- **Retrouver son ticket :** le téléphone garde le ticket en mémoire. Si on rescanne le QR code, le ticket s'affiche directement.
- **Données personnelles :** seuls le prénom, le nom et le service sont collectés. Supprime le Sheet une fois le tirage terminé.
