# Vroom — Site vitrine

Site vitrine de **Vroom**, l'assistance auto nouvelle génération (particuliers & pros / Vroom Pro).
Design : kit designer de déc. 2026 (`design/maquettes/`, 5 pages) — fond noir, accent jaune `#FFD60A`, titres en Montserrat.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS 3.4**
- Images : photos des maquettes du kit (`design/maquettes/`) extraites et upscalées (Real-ESRGAN) par `scripts/extract-photos.py` → `public/images/photos/*.jpg`
- Aucune base de données, 100 % statique (SSG)

## Pages

| Route             | Contenu                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `/`               | Accueil : hero « La liberté de rouler, en toute confiance », cartes Particuliers / Vroom Pro, réassurance |
| `/particuliers`   | Parcours (demande → devis → intervention), services, application, zones, FAQ                |
| `/professionnels` | Vroom Pro : atouts (sans abonnement, 15 % de commission), étapes, app Pro, engagements, FAQ  |
| `/mission`        | Histoire, valeurs, ambition, **développé par Riviera Flow (Sophia Antipolis — rivieraflow.com)** |
| `/contact`        | Choix particulier / pro, formulaire (`?sujet=pro` pré-remplit le sujet), coordonnées, FAQ    |

Anciennes routes redirigées (301, `next.config.mjs`) : `/pro` → `/professionnels`, `/a-propos` → `/mission`, `/entreprises` → `/contact`.

## Lancer en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm start        # sert le build
```

## Déployer sur GCP (Cloud Run — prod)

Le site est déployé sur **Cloud Run** dans le projet GCP **`vroom-1776153394` (Vroom - Prod)**, région `europe-west1` (même région que `vroom-api`) :

- URL de prod : https://vroom-website-981436003035.europe-west1.run.app
- Service : `vroom-website` (public, 512Mi / 1 CPU, 0–10 instances)

### Déploiement automatique (GitHub Actions)

`.github/workflows/ci-deploy.yml` : chaque PR et chaque push lance type-check + build ; chaque merge/push sur `main`
construit l'image, la pousse sur Artifact Registry et déploie `vroom-website` sur Cloud Run (smoke test des pages ensuite).
Auth GCP sans clé (Workload Identity Federation). Configuration unique : `bash scripts/setup-ci.sh`
(compte de service dédié, provider WIF limité au repo, variables GitHub `WIF_PROVIDER` / `WIF_SERVICE_ACCOUNT`,
auto-merge des PR et CI obligatoire sur `main`). Tant que ces variables n'existent pas, le job de déploiement est ignoré.

### Déploiement manuel

Redéployer depuis la source (Cloud Build construit l'image Docker via le `Dockerfile`, `output: "standalone"`) :

```bash
gcloud run deploy vroom-website \
  --source . \
  --region europe-west1 \
  --allow-unauthenticated \
  --memory 512Mi --cpu 1 --min-instances 0 --max-instances 10 \
  --port 8080
```

Le `Dockerfile` produit une image autonome (`.next/standalone` + `public` + `.next/static`, user non-root `nextjs`, port 8080). Les photos sont des JPEG statiques dans `public/images/photos`, aucune dépendance externe au build.

## Structure

```
app/            # pages (App Router) + layout + globals.css + icon.svg
components/     # Header, Footer, PageHero, Blocks (réassurance, étapes, bandeau jaune), icônes SVG, FAQ, formulaire
lib/img.ts      # chemins des photos (public/images/photos)
design/maquettes/  # maquettes du kit designer (source des photos)
scripts/extract-photos.py  # découpe + nettoyage + upscale des photos depuis les maquettes
                   # (voir l'en-tête du script : opencv, torch CPU, spandrel, modèle RealESRGAN_x4plus)
app/icon.svg    # favicon (V jaune)
```
