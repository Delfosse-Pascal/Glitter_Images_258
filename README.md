# Coffre aux trésors — site statique hors-ligne

<!-- bloc-github:debut -->
> 📦 **Dépôt GitHub de la collection « Glitter_Images_258 »** — fichiers texte uniquement ; les médias restent sur le site.

- 🌐 **Site en ligne** : <https://filedn.eu/llN3kr5vmyEBPIWCwFj3O6h/Glitter_Images_258/index.html>
- 💾 **En local** : copiez le dossier complet (avec les médias) et double-cliquez sur `index.html`.

## 📁 Contenu du dossier

| Dossier | Contenu (premier niveau) |
|---|---|
| racine | HTML : 1 · sous-dossiers (non versionnés) : 3 |
| `assets/` | code : 2 |
| `image/` | HTML : 1 · sous-dossiers (non versionnés) : 3 |
| `musique/` | HTML : 2 · audio : 7 |

## 🚫 Ce que ce dépôt GitHub contient (et ne contient pas)

- Seuls les **fichiers texte** (HTML, CSS, JS, JSON, Markdown, TXT, scripts) de la racine et des sous-dossiers directs sont versionnés, 10 Mo maximum par fichier.
- **Ne sont pas versionnés** : images, audio, vidéos, polices, curseurs, PDF et ebooks, archives, exécutables, ainsi que tous les sous-dossiers de 2e niveau et plus.
- Un clone du dépôt ne contient donc pas les médias : la consultation complète se fait en ligne ou avec une copie locale du dossier.
<!-- bloc-github:fin -->


Site web entièrement statique (HTML + CSS + JS vanille) généré pour explorer le contenu de `F:\Public_Folder\Glitter_Images_258`. Aucune dépendance à un serveur ni à Internet : le site se charge directement par double-clic ou via un petit serveur HTTP local.

## Structure

```
/
├── index.html               ← page d'accueil
├── README.md                ← ce fichier
├── assets/
│   ├── styles.css           ← feuille de style locale
│   └── app.js               ← logique JS (toolbar, lightbox, thème)
├── image/
│   ├── index.html           ← landing : 3 collections
│   ├── 100/
│   │   ├── index.html       ← série 100 — page 1 (50 GIFs)
│   │   ├── page-2.html      ← série 100 — page 2 (50 GIFs)
│   │   └── 01.gif … 100.gif
│   ├── 200/
│   │   ├── index.html       ← série 200 — page 1 (50 GIFs)
│   │   ├── page-2.html      ← série 200 — page 2 (50 GIFs)
│   │   └── 01.gif … 100.gif
│   └── 300/
│       ├── index.html       ← série 300 — page 1 (50 GIFs)
│       ├── page-2.html      ← série 300 — page 2 (7 GIFs)
│       └── 01.gif … 57.gif
└── musique/
    ├── index.html           ← liste des 7 morceaux (lecteurs HTML5)
    ├── player.html          ← lecteur popup persistant
    └── Musique (1).mp3 … Musique (7).mp3
```

## Comment ouvrir le site

### Option 1 — Double-clic
Ouvrir `index.html` à la racine dans un navigateur (Chrome, Firefox, Edge récents). Les liens internes fonctionnent en `file://`.

### Option 2 — Serveur HTTP local (recommandé pour la popup musique)
```powershell
cd F:\Public_Folder\Glitter_Images_258
python -m http.server 8000
```
Puis ouvrir <http://localhost:8000/> dans le navigateur. Cette méthode garantit le bon fonctionnement de `window.open` pour le lecteur musique persistant.

## Fonctionnalités

- **Galeries paginées** : 50 images par page. Navigation Précédent / Suivant + numéros.
- **Lightbox plein écran** : clic sur une vignette → overlay. `Échap` ferme, flèches `◀ ▶` ou touches clavier pour naviguer, clic hors image ferme.
- **Lecteur musique popup** : bouton « Musique » de la toolbar → ouvre `musique/player.html` dans une fenêtre indépendante nommée `bb_music_player`. La lecture continue pendant la navigation entre les pages.
- **Mode clair / sombre** : bouton « Mode ». Préférence mémorisée dans `localStorage` (clé `bb_theme`).
- **Sélecteur de police** : bouton « Police » → cycle entre 5 polices (Cinzel calligraphique par défaut, Georgia, Trebuchet, Courier, Palatino). Préférence mémorisée (`bb_font`).
- **Bouton Accueil** : retour à `/index.html` depuis n'importe quelle profondeur (chemin relatif calculé via `<meta name="bb-depth">`).
- **Variations visuelles** : chaque page a une palette / gradient propre (émeraude, améthyste, or, runes…).
- **Dimensions images** : affichées au survol des cartes, lues sur `naturalWidth / naturalHeight` après chargement.

## Curseurs

Aucun fichier `.cur` / `.ani` détecté dans ce dossier. Si vous en ajoutez plus tard, créez un sous-dossier dédié et régénérez la page correspondante via `_gen.py` (le générateur supporte ce type via extension).

Rappel Windows pour installer un curseur : *Paramètres → Périphériques → Souris → Options souris supplémentaires → onglet Pointeurs → Parcourir*. Pour télécharger un fichier depuis une page web : clic droit → *Enregistrer la cible sous*.

## Ressources externes (CDN `filedn.eu`)

Chaque page tente de charger :

| Ressource | Rôle |
|---|---|
| `style.css` | Styles partagés (multi-sites) |
| `basedusite.css` | Styles communs (peut imposer `float`, `display:inline`…) |
| `script.js` | Script partagé |
| `menu.js` | **Injecte `<nav class="menu">` dans le premier `<header>` de la page** |
| `favicondepascal.png` / `.ico` | Icônes |

### Effets de bord et contre-mesures

Le fichier `menu.js` exécute :
```js
header.innerHTML = menuContent + header.innerHTML;
```
ce qui détruit tout `addEventListener` directement attaché aux boutons enfants du `<header>`. **Solutions appliquées dans `assets/app.js`** :

- **§A — Délégation `document`** : tous les écouteurs des boutons toolbar sont attachés à `document`, jamais directement aux boutons. Ils survivent à toute réécriture `innerHTML`.
- **§B — Override CSS** : `body > header.bb-header { display: flex !important; flex-direction: column !important; }` empêche le chevauchement avec la nav injectée. Tous les sélecteurs utilisent `!important` pour battre la spécificité de `basedusite.css`.
- **§C — Ordre `defer`** : `menu.js` est chargé avant `app.js` mais sans dépendance d'ordre — la délégation rend l'ordre indifférent.
- **§D — Restauration thème en `<head>`** : un script synchrone tout en haut du `<head>` applique `data-theme` depuis `localStorage` avant le premier rendu, pour éviter le flash de thème clair.

Si le CDN est indisponible (mode hors-ligne complet), les requêtes échouent silencieusement et le site reste pleinement navigable grâce aux fichiers locaux dans `/assets/`.

## Tests effectués

- Démarrage `python -m http.server 8000` puis chargement de chaque page produite.
- Vérification DOM : `header.bb-header`, `.toolbar`, 4 boutons (`#btn-music`, `#btn-font`, `#btn-home`, `#btn-theme`).
- Clic sur chaque bouton de la toolbar → action attendue (cycle police, bascule thème, ouverture popup `bb_music_player`, retour accueil).
- Persistance `localStorage` (`bb_theme`, `bb_font`) confirmée entre rechargements.
- Lightbox : ouverture/fermeture, navigation flèches, Échap.
- Popup musique : `bb_music_player` reste actif après navigation entre pages.

## Régénération

Si vous ajoutez ou supprimez des fichiers dans `image/` ou `musique/`, supprimez les `index.html` / `page-N.html` correspondants puis relancez le générateur :
```powershell
python _gen.py
```
*(Le fichier `_gen.py` a été retiré après la livraison initiale. Conservez-en une copie si vous comptez régénérer.)*
