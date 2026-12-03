# Smart Classroom, Sir MVIT demo edition (proof of concept)

A clickable, frontend-only proof of concept of a smart classroom and campus management platform, by METGABB.

Branded for Sir M. Visvesvaraya Institute of Technology, Bengaluru, with the institute's permission. Every person, course, number and chart is sample data for demonstration, not live usage. The footer says so on every page.

## Logo and blur

- Put the institute's official logo at `public/college-logo.png`. Until then a plain "MVIT" text badge shows.
- `src/data/brand.ts` holds the name, logo path and `blur` (true softens the institute name and logo in the sidebar and landing page).

## What is different from the Malaysian edition

- Indian engineering college: departments (CSE, ISE, ECE, EEE, Mechanical, Civil, AI & ML, MBA) instead of faculties.
- Classes are shown as **periods**: P1 08:00 to P8 16:00, lunch 1:00 to 2:00 pm. The timetable rows are periods.
- Indian names, roll numbers (for example AR24CS012), VTU-style course codes (22CS52), internal assessments (IA-2).
- Karnataka holiday calendar: Ganesh Chaturthi, Gandhi Jayanti, Ayudha Puja and Vijayadashami (Tue 20 Oct is shown as a holiday), Valmiki Jayanti, Kannada Rajyotsava, Deepavali.
- Captions and the study assistant in English and Hindi. Voice commands in English or Hindi ("light band karo", "pankha chalu karo").
- Its own storage keys (`mvit-smart-classroom:*`), so it never mixes demo data with the Malaysian edition in the same browser.

## Portals

| Portal | Persona (sample) |
| --- | --- |
| Student | Ananya Rao, B.E. CSE, 5th semester |
| Lecturer | Dr. Arjun Hegde, Associate Professor, CSE |
| Management | Dr. Lakshmi Narayan, Principal |

Switch with the Student / Lecturer / Management switch in the top bar. The demo clock is Wednesday 21 October 2026, 10:12 (Period 3).

## Frontend only

- No backend, no database, no API. Everything runs in the browser.
- Actions are saved in the browser's local storage. Use **Reset demo data** in the sidebar to start again.
- Face recognition runs in the browser; photos and templates stay in that browser only.

## Run locally

```powershell
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Deploy

`.github/workflows/deploy-pages.yml` builds and publishes to GitHub Pages on every push to `main`. It reads the repository name, so it works in any repo:
`https://<owner>.github.io/<repo-name>/`. In the repo, set Settings → Pages → Source to **GitHub Actions** once.
