# Capacity Orbit — VS Code Frontend

Connecting Resources. Creating Opportunities.

SDG 17 partnership-matching demo for SMEs, startups, universities, NGOs and content creators. All organisations and data are simulated/fictional.

## Run in VS Code

1. Unzip this project and open the `capacity-orbit` folder in VS Code (**File > Open Folder**).
2. Install the **Live Server** extension (by Ritwick Dey) if you do not have it.
3. Open `index.html`, then click **Go Live** in the bottom-right status bar (port 5500 is preset in `.vscode/settings.json`).
4. The site also opens by double-clicking `index.html` — all pages are inlined in that one file, so no `fetch()`/blank-page problem.

## Project structure

```text
capacity-orbit/
  index.html        All pages (home, partners, have/need, circle finder,
                    impact, login, dashboard, docs) in one file
  css/style.css     Single stylesheet (duplicate rules removed)
  js/main.js        All JavaScript: routing, filters, match score, circle finder
  assets/images/    Logo and illustrative demo photos
  .vscode/          Live Server settings
```

## Editing guide

- Text/content: edit `index.html` (search for the section heading).
- Colours/design: edit `css/style.css` (`:root` variables at the top).
- Demo partners/data and behaviour: edit `js/main.js` (`ORGS` list at the top).
- Problem statement: Docs page, "Problem & Solution" — all 7 problem-solution
  pairs plus the Core Innovation (Three-Way Partnership Circle Finder).

## Team

Rohit (Leader), Khairun, Sanjida — SEU CS Spark 2026, Domain C, SDG 17.16.

## Demo data notes

- 8 fictional demo organisations: 3 SME, 1 Startup, 1 Content Creator,
  1 University, 2 NGO (Dhaka 5, Sylhet 2, Chattogram 1).
- 7 resource categories: Internship slot, Computer lab / facility,
  Staff training, Promotion & content, Mentor, Equipment sharing,
  Digital skills training.
- Match scores are out of 100. Directory scores are example matches
  against the Demo Softworks profile.
- Demo login accepts only demo@capacityorbit.example / demo1234;
  use Register to create your own organisation in the demo.
