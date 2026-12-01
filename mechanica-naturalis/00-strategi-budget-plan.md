# MECHANICA NATURALIS – Strategi, budget og plan (v0.1, 2026-12-01)

> Status: UDKAST til godkendelse. Intet er købt, sendt eller indgået endnu.
> Tal markeret (est.) er mine skøn og skal verificeres mod leverandørernes aktuelle priser, før noget besluttes.

## 1. Koncept og niche
**Idé:** Kunstplakater, hvor biologi møder mekanik – botaniske og zoologiske studier
bygget af tandhjul, fjedre, nitter og urværk (æstetik: victoriansk naturhistorisk
tavle × teknisk patenttegning). Navnet (latin: "naturens mekanik") signalerer det direkte.

**Hvorfor nichen:**
- Tydelig visuel signatur → genkendeligt brand og let at gentage som serier.
- Rammer tre købergrupper: naturhistorie-/botanik-elskere, steampunk/retro-teknik, "dark academia"/kontor- og hjemmeindretning.
- Mindre konkurrence end generiske "minimalist print"-nicher; stadig stor søgevolumen på "botanical print", "vintage anatomy poster", "steampunk wall art".

**Konkurrenceforhold:** Etsy/Redbubble/Society6 er mættede med generisk kunst, men svage på brand, kuraterede serier og kvalitet. Vi differentierer på *sammenhængende serier, museumskvalitet papir, ramme-muligheder og stærk SEO*.

**Risici der skal afklares før produktion:** (1) Ophavsret ved AI-genereret kunst – i EU/DK er rent AI-genereret materiale typisk ikke beskyttet, og platforme/trykkerier kan have regler. Anbefaling: kunstværker udarbejdes med menneskelig kreativ indsats (din/en kunstners tegning som grundlag, eller egne vektorillustrationer) og dokumenteret proces. Skal afgøres af dig (se beslutning B2).

## 2. Produktkollektion (lancering: 12 motiver, 3 serier à 4)
| Serie | Motiver | Palette |
|---|---|---|
| I. *Insecta Automata* | Skarnbasse, guldsmed, møl, bi – med urværk | Sepia, messing, creme |
| II. *Flora Machinalis* | Valmue, tidsel, bregne, orkidé – med tandhjul/stempler | Salvie, kobber, off-white |
| III. *Aves Mechanicae* | Ugle, kolibri, krage, hejre | Indigo, guld, papirhvid |

**Formater:** 21×30, 30×40, 50×70 cm (+ 18×24 og 40×50 i US). Med/uden ramme (sort, eg, hvid).
**Prisniveau (est.):** 21×30: 14–19 €, 30×40: 24–29 €, 50×70: 39–49 €; ramme +25–45 €.

## 3. Produktion (print-on-demand) – kandidater
| Leverandør | Fordele | Overvejelser |
|---|---|---|
| **Prodigi** | Museumskvalitet, indrammede prints, produktion i EU/UK/US, API | Vurder fragt til DK/US |
| **Gelato** | Lokal produktion i 30+ lande, stærk API, plakater+rammer | Kvalitet varierer pr. partner |
| **Printful / Printify** | Let integration | Typisk dyrere/mere varierende kvalitet på plakater |

**Plan:** Bestil prøvetryk fra 2 leverandører (Prodigi + Gelato) til kvalitetssammenligning (~60–120 € total, **kræver din godkendelse**), vælg én primær.

## 4. Teknisk løsning (lavt fast omkostningsniveau)
To realistiske veje:
- **A. Shopify Basic** (~€27–32/md. est. + transaktionsgebyr) + Prodigi/Gelato-app. Hurtigst, mindst vedligehold, mest automatiseret. *Min anbefaling til lancering.*
- **B. Selvbygget** (Next.js på Cloudflare/Vercel + Stripe + leverandør-API via webhooks). Faste omkostninger ≈ 0 €/md., fuld kontrol, men mere udvikling/vedligehold og selv ansvar for moms/OSS, checkout-sikkerhed, ordrefejl.

Jeg anbefaler **B kun hvis lave faste omkostninger vægtes højere end tid-til-marked**. Mit forslag: start med B som kodet i dette repo-lignende setup? – nej: *start med A for at validere efterspørgsel, migrér senere hvis volumen retfærdiggør det.* (Beslutning B3.)

Automatisering: ordre → betaling (Stripe/Shopify Payments) → webhook → POD-ordre → tracking-mail til kunde. Kundeservice: skabeloner + e-mail-flow; alle væsentlige beskeder vises til dig før afsendelse.

## 5. Økonomi (første skøn)
**Enhedsøkonomi (eksempel 30×40, uden ramme, DK-kunde, est.):**
Pris 27 € inkl. moms (25 %) → 21,6 € ekskl. moms. Produktion ~9 €, fragt ~5 €, betalingsgebyr ~1 € → dækningsbidrag ≈ 6 € (≈ 28 %). Indrammede varer: højere kroner-margin, lavere procent. *Priser/fragt skal verificeres – marginen er stram og afgør, om vi skal prissætte højere (brand-positionering) eller lave bundles.*

**Opstartsbudget (est., ekskl. din tid):**
| Post | Engang | Månedlig |
|---|---|---|
| Domæne (.com/.dk) | 10–15 € / år | – |
| Shopify Basic (spor A) | – | ~30 € |
| Prøvetryk (2 leverandører) | 60–120 € | – |
| Virksomhedsform (enkeltmandsvirksomhed gratis; ApS ~40 € + kapital 4.000 kr) | 0–600 € | – |
| Mockups/billedværktøjer | 0–30 € | 0–25 € |
| Annoncer (test, Meta/Pinterest) | 300 € | 150–300 € |
| **Total første 3 mdr.** | | **≈ 750–1.200 €** |

**Break-even (est.):** Faste ~60 € + annoncer 200 € = ~260 €/md. → ca. 45 ordrer/md. ved ~6 € dækningsbidrag. Realistisk mål: organisk (SEO/Pinterest) først for at holde annonceforbrug lavt.

## 6. Markedsføring
1. **SEO:** Produkt-/kategorisider på engelsk (+ dansk), blog om serierne, structured data.
2. **Pinterest** (kerne-kanal for plakater): daglig pin-pipeline, interiør-mockups.
3. **Instagram/TikTok:** proces-videoer (tegning → plakat), rum-mockups.
4. **E-mail:** velkomstrabat 10 %, nye serier, abandoned-cart.
5. **Betalt:** Først efter 20+ organiske ordrer – Meta/Pinterest Ads med lille testbudget (kræver din godkendelse pr. kampagne).

## 7. Juridisk (Danmark/EU) – skal være på plads før lancering
- CVR/virksomhedsform; momsregistrering (frivillig under 50.000 kr omsætning, men OSS/EU-salg kræver overvejelse).
- Handelsbetingelser, privatlivspolitik, cookie-samtykke, kontaktoplysninger, returret (14 dages fortrydelsesret – plakater i standardmotiver er normalt *ikke* undtaget som "specialfremstillet"), reklamationsret (2 år), klageadgang (EU ODR/Center for Klageløsning).
- Told/moms ved US/UK-salg (lokal produktion via POD mindsker problemet).
- Jeg udarbejder udkast; **du/rådgiver bør validere** – jeg er ikke juridisk rådgiver.

## 8. Køreplan med godkendelsesporte
| Fase | Indhold | Din godkendelse |
|---|---|---|
| 0 (nu) | Strategi, budget, valg af leverandør | Denne plan + B1–B4 |
| 1 | Brandguide, 3 pilotmotiver, prøvetryk | Køb af prøvetryk, udkast til leverandørmail |
| 2 | Webshop (valgt spor), produkter, betaling i testmode | Domænekøb, abonnementer |
| 3 | QA: køb, betaling, POD-test-ordre, tracking, mobil, e-mails, jura | Fuld testrapport |
| 4 | Soft launch, organisk markedsføring | Go-live |
| 5 | Måling, optimering, annoncetest | Annoncebudget |

**Jeg erklærer ikke butikken klar, før hele QA-listen fra opgaven er gennemført og dokumenteret i `qa-checkliste.md`.**

## 9. Beslutninger jeg har brug for (korte svar er nok)
- **B1.** Godkender du konceptet *Mechanica Naturalis* (biologi × mekanik, 12 motiver, 3 serier)?
- **B2.** Kunstkilde: (a) du tegner/leverer skitser, (b) jeg laver egne vektorillustrationer i kode/værktøjer, (c) AI-assisteret med din redigering – med risiko for manglende ophavsret. Anbefaling: (b) eller (a).
- **B3.** Platform: Shopify (A, anbefalet) eller selvbygget (B)?
- **B4.** Maksimalt budget de første 3 måneder (forslag: 1.000 €) og virksomhedsform/CVR (har du en eksisterende?).
- **B5.** Hvilken e-mail-adresse/domæne skal bruges til kundekommunikation? (Foreslået: `mechanica-naturalis.com`, tjekkes for ledighed.)
