# Aurskog-Høland Jentefotball – nettside

Klubbens nettside, laget med [Astro](https://astro.build) og [TinaCMS](https://tina.io) (Tina Cloud).
Sidene bygges til statisk HTML og ligger på [Netlify](https://www.netlify.com). Innloggede redaktører
kan endre tekst og bilder ved å klikke direkte på siden.

- **Sider:** Forside, Om klubben, Lag, Treningstider (banedagboken bygd inn), Bli med, Nyheter (liste og enkeltsaker), Kontakt, Samarbeidspartnere
- **Redigerbart:** overskrifter, ingresser, brødtekst, bilder (med alt-tekst), lag med kontaktpersoner, lenke til banedagboken, kontaktinfo og nyheter
- **Låst:** meny, rekkefølge på seksjoner, farger og layout. Redaktører fyller bare ut faste felt, så de kan ikke ødelegge designet.
- **Universell utforming:** fargene oppfyller WCAG 2.1 AA, med «hopp til innhold»-lenke, synlig fokus,
  tastaturstyrt meny, tabeller med overskrifter og påkrevd alt-tekst-felt for bilder. Siden respekterer
  «redusert bevegelse». Alle sider er sjekket med axe, uten funn.

> **For redaktører:** se [REDAKTORVEILEDNING.md](REDAKTORVEILEDNING.md).

---

## Innhold i mappa

| Sti | Hva |
| --- | --- |
| `src/content/` | Alt innhold (JSON og Markdown). Det er disse filene Tina endrer. |
| `public/bilder/` | Opplastede bilder (Tinas mediebibliotek). |
| `tina/collections/` | Skjemaet: hvilke felt som kan redigeres på hver side. |
| `src/components/islands/` | Det redigerbare innholdet på hver side. |
| `src/styles/global.css` | Farger, skrift og felles stil. |
| `src/lib/meny.ts` | Hovedmenyen (fast i koden). |
| `../netlify.toml` | Byggeoppsett for Netlify (ligger i roten av repoet). |

**Farger** (mørkt design i draktens farger): marineblå `#101334` (drakten), mørk bakgrunn `#0A0C24`,
draktrosa `#FF2D95` (knapper og aksenter), lys rosa `#FF6BB5` (lenker) og gull `#E6AC4B` fra logoen.
Du endrer dem øverst i `src/styles/global.css`.

---

## Kjøre lokalt

Du trenger Node.js 22.

```sh
cd klubbside
npm install
npm run dev
```

- Nettsiden: <http://localhost:4321>
- Redigering: <http://localhost:4321/admin/index.html>. Lokalt lagres endringer rett i filene, uten innlogging.

`npm run build:local` bygger uten Tina Cloud, til test. `npm run build` er det Netlify kjører, og det krever
Tina Cloud-nøklene (se under).

---

## 1. Sett opp Tina Cloud

Tina Cloud tar seg av innlogging for redaktører og lagrer endringene deres som commits i GitHub-repoet.

1. Gå til <https://app.tina.io> og logg inn med GitHub-kontoen som eier repoet.
2. Velg **Create Project** → **Import your site** og velg repoet **`tmaamodt/banedagbok`**.
   Gi Tina tilgang til repoet hvis du blir spurt.
3. Under prosjektets **Configuration**:
   - **Path to Tina Config:** `klubbside`. Nettsiden ligger i en undermappe, så dette er nødvendig.
   - **Production branch:** `main`.
   - **Site URLs:** legg til `http://localhost:4321` og Netlify-adressen (f.eks. `https://ahjentefotball.netlify.app`).
     Når du har eget domene, legger du det til her også (f.eks. `https://www.ahjentefotball.no`).
4. Under **Overview**, kopier **Client ID**.
5. Under **Tokens**, lag en ny token av typen **Content (read-only)** og kopier den.
6. Under **Collaborators**, inviter redaktørene med e-postadressen deres. De får en e-post og lager sitt eget
   passord. Ingen trenger GitHub-konto.

> Tina indekserer innholdet fra `main`. Koden må altså være slått sammen til `main` før Tina Cloud virker.
> Fila `tina/tina-lock.json` skal ligge i git. Den oppdateres automatisk når du kjører `npm run dev` eller
> `npm run build` etter endringer i skjemaet.

## 2. Publiser på Netlify

1. Logg inn på <https://app.netlify.com> → **Add new site** → **Import an existing project** → **GitHub** →
   velg `tmaamodt/banedagbok`.
2. Netlify leser `netlify.toml` i roten av repoet: base `klubbside`, kommando `npm run build`,
   publiseringsmappe `dist`. Du trenger ikke fylle ut noe her. Kontroller bare at grenen er `main`.
3. Under **Site configuration → Environment variables** legger du inn:

   | Navn | Verdi |
   | --- | --- |
   | `PUBLIC_TINA_CLIENT_ID` | Client ID fra Tina Cloud |
   | `TINA_TOKEN` | Read-only-token fra Tina Cloud |
   | `SITE_URL` | Full adresse, f.eks. `https://www.ahjentefotball.no` (valgfri til du har domene) |

4. Klikk **Deploy**. Etter et par minutter ligger siden på `https://<navn>.netlify.app`.
   Under **Site configuration → Site details → Change site name** kan du endre navnet.
5. Legg Netlify-adressen inn under **Site URLs** i Tina Cloud (steg 1.3) hvis du ikke har gjort det.

**Slik henger det sammen:** En redaktør lagrer i Tina. Tina lager en commit på `main` i GitHub, Netlify
bygger siden på nytt (bare når noe i `klubbside/` er endret), og etter 1–2 minutter er endringen ute.

Sidene er statiske. Det eneste som kjører på serveren er en liten Netlify Function (`/tina-island/…`), som
bare brukes mens en redaktør redigerer. Den er godt innenfor gratisnivået til Netlify. Banedagboken i samme
repo publiseres fortsatt med GitHub Pages og påvirkes ikke.

## 3. Eget domene

1. Kjøp domenet hos en norsk registrar, f.eks. Domeneshop eller Uniweb. `.no`-domener kan registreres av
   organisasjoner med organisasjonsnummer.
2. I Netlify: **Domain management → Add a domain** → skriv inn `ahjentefotball.no` (eksempel).
   Netlify foreslår også `www.ahjentefotball.no`. Velg hvilken som skal være hovedadresse (anbefalt: `www`).
3. Legg inn DNS hos registraren din:

   | Type | Navn / vert | Verdi |
   | --- | --- | --- |
   | `A` | `@` (selve domenet) | `75.2.60.5` |
   | `CNAME` | `www` | `<navn>.netlify.app` |

   Du kan også flytte hele DNS-en til Netlify («Netlify DNS») og bytte navnetjenere hos registraren.
   Følg veiviseren i Netlify.
4. Vent til DNS er oppdatert (vanligvis minutter, opptil et døgn). Netlify lager HTTPS-sertifikat automatisk
   under **Domain management → HTTPS**.
5. Oppdater `SITE_URL` i Netlify til den nye adressen og bygg på nytt (**Deploys → Trigger deploy**).
6. Legg den nye adressen inn under **Site URLs** i Tina Cloud.
7. Oppdater klubbens e-postadresse under **Klubbinfo og kontakt** i Tina hvis den er endret.

---

## Før lansering: bytt ut eksempelinnhold

Teksten bygger på klubbens slagord og omtalen av kick off-møtet i lokalavisen. Dette **må** fortsatt
fylles inn eller kontrolleres i Tina før siden lanseres:

- Kontaktinfo under **Klubbinfo og kontakt**: e-post, telefon, adresse, organisasjonsnummer og lenker til
  sosiale medier. Det som står der nå, er eksempler.
- E-post og telefon til interimsstyret under **Kontakt** (feltene er tomme og vises ikke før de fylles ut)
- Kontaktpersoner for J13, J15, J17 og kvinner senior (under **Lag**)
- Adressen til banedagboken under **Treningstider**, hvis den ikke er `https://tmaamodt.github.io/banedagbok/`
- Lenke til påmeldings- eller interesseskjema under **Bli med** (tom lenke går til kontaktsiden)
- Datoene på de to nyhetene
- Riktige navn og logoer for samarbeidspartnerne (nå står nettadressene som midlertidige navn), og hvilket nivå hver av dem har

## Treningstider og banedagboken

Treningstidene vedlikeholdes i banedagboken (mappa `banedagbok/` i samme repo), ikke i Tina. Siden
`/treningstider` viser banedagboken innebygd (iframe) og har alltid en vanlig lenke i tillegg. GitHub Pages
tillater innbygging. Hvis banedagboken flyttes til et sted som ikke tillater det, slår du av
**«Vis banedagboken direkte på siden»** i Tina, så står bare informasjonen og knappen igjen.
Innlogging i banedagboken (Google/Facebook) virker ikke inne i en innebygd ramme. Trenere og admin
bruker knappen for å åpne den i eget vindu.

Den gamle adressen `/lag-og-treningstider` sender videre til `/lag`.

## Vanlige endringer for utviklere

- **Nytt felt:** legg det til i `tina/collections/*.ts` og vis det i komponenten i `src/components/islands/`
  med `data-tina-field={tinaField(objekt, 'feltnavn')}`, slik at klikk-for-å-redigere virker.
- **Ny side:** lag en ny samling i `tina/collections/sider.ts`, en side i `src/pages/`, en komponent i
  `src/components/islands/`, og registrer den i `src/lib/islands.ts`. Legg den i menyen i `src/lib/meny.ts`.
