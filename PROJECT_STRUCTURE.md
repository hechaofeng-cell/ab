# Demo Folder Structure Sample

This is a sample folder structure for the MVP version of:

- Black Box Theater: Aviation Accident Investigation Interactive Demo

The structure is optimized for:

- one initial accident case
- evidence-centered gameplay
- future expansion to multiple cases
- configurable scoring rules
- theme system growth later

## Directory Overview

```text
public/
  assets/
    audio/           # static audio assets, such as CVR clips
    images/          # static images, such as wreckage photos and diagrams

src/
  components/
    evidence/        # evidence cards, evidence detail panels, clue tags
    investigation/   # clue board, cause tags, reasoning widgets
    layout/          # app shell, sidebar, top bar, page wrappers
    report/          # report form and answer components
    result/          # score panel, rank card, feedback blocks
    ui/              # reusable UI wrappers if needed on top of shadcn/ui

  data/
    cases/           # case definitions, evidence data, clue mappings
    scoring/         # score weights, rank rules, feedback templates
    themes/          # theme tokens and display configuration

  hooks/             # reusable React hooks
  lib/               # shared helpers, storage access, constants
  pages/             # route-level pages
  store/             # lightweight app state if later needed
  types/             # TypeScript types for cases, clues, scoring
  utils/             # pure utility functions
```

## Why This Shape

- `data/cases` is reserved for future multi-case expansion.
- `data/scoring` keeps the scoring rules out of page components.
- `components/evidence` is separated early because evidence is the MVP core.
- `components/investigation` leaves room for future clue board upgrades.
- `themes` is isolated so the first theme can be simple, while later themes stay compatible.

## Recommended First Build Order

1. `types`
2. `data/cases`
3. `data/scoring`
4. `pages`
5. `components/evidence`
6. `components/report`
7. `components/result`

## Suggested Next Step

If this folder structure looks good, the next useful files to generate are:

- case data sample
- scoring config sample
- page skeleton files
- route map sample
