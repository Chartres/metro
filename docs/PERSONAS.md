# PERSONAS.md — Metro

Personas with concrete journeys, built by the flywheel recipe
(`flywheel/docs/standards/persona-journeys.md`). Each one is a trigger, a constraint and a finish
line. They gather the persona journeys already named across the e2e specs (Pavol's picks of
30 Oct – 5 Nov 2026, `docs/SIGNATURE.md` decision log) and add the two no spec walked.

How to use:
- **Testing:** every journey marked `e2e` runs in the spec named next to it:
  `PW_CHROMIUM=… npm run test:e2e` (`PW_PORT=nnnn` if 4173 is taken). Flash rings keep animating,
  so shots land in `e2e/shots/` only with `UPDATE_SHOTS=1`. Gaps are written down, not faked.
- **Feature selection:** a feature is buildable only when it names the journey below it serves and
  the step it improves. No match → a new persona with evidence, or the backlog with a
  `persona:?` tag. `docs/SIGNATURE.md` "Refused" still applies: no quiz, no streaks.

**Evidence and its limits.** Metro is a pet product (evidence tier T0) with traffic too small to
read; link events are "anecdotal" (`docs/SESSION.md`). The triggers come from the seven search
queries checked on 2026-10-27 (`docs/research/competition-2026-10.md`, "Search visibility"),
from what the competitors get wrong (Wikipedia's growth GIF cannot be paused or scrubbed; its
rename list and Line D dates disagree with themselves), and from Pavol's picks. No visitor has
been interviewed. Names are illustrative.

---

## P1 · Tomáš — watch the network grow (anchor persona)

A Prague-history enthusiast. Query: "interactive prague metro map history", "prague metro
history timeline". Wikipedia has a GIF he cannot stop.

- **Trigger:** curiosity; a link from a forum or a search.
- **Constraint:** one page; the map must be honest on every date it shows.
- **Journey (e2e — `metro.spec.ts`):**
  1. Land: today's network, 58 of 58 stations, 3 lines, Line D dashed blue as under construction.
  2. **Play** → from 9 May 1974 (9 stations, 1 line), each opening flashes as it comes.
  3. Scrub back to 1988: Dejvická reads "Leninova".
- **Done:** he has watched 1974 to today once and stopped on a year he cares about.
- **Watch for:** stations or lines counted wrong on a date (FOUNDER-CASES rows 1–10); a month
  label a day early or late across time zones; Line B broken during the 1998–2001 infill gap.

## P2 · Klára — when did my station open?

Lives at Háje and wants one fact about her station, maybe its old name. Query: "prague metro
stations old names communist".

- **Trigger:** a single question, often from a conversation.
- **Constraint:** on a phone; she wants the answer, not the animation.
- **Journey (e2e — `personas.spec.ts` P2; the A–Z list in `iterate-2026-11-04.spec.ts`):**
  1. Tap **Háje** on the map → **Station** panel: "Opened on Line C: 7 November 1980",
     "Former name: Kosmonautů (until 22 February 1990)".
  2. **Timeline** tab → the event "Line C extends south to Háje" → the map in November 1980
     labels it "Kosmonautů".
  3. Or, without the map: the station list below it, A–Z, with line, date and former name.
- **Done:** she can tell her neighbour the date and the old name.
- **Watch for:** the detail panel and the A–Z list disagreeing; dates written as ISO strings.

## P3 · Petr and Jana — teachers in class

History teachers. Jana shows the whole history at once on a phone or projector; Petr posts a link
to one day so the class sees the map as it was.

- **Trigger:** a lesson on Prague after 1945, or on 1989.
- **Constraint:** one look, or one link that opens exactly the day and station.
- **Journey (e2e — `picks-2026-10-30.spec.ts` Jana, `picks-2026-11-01.spec.ts` Petr,
  `picks-2026-11-02.spec.ts` Eva):**
  1. The six small multiples (1974, 1980, 1990, 2000, 2010, today) → tap one → the map jumps there.
  2. `?date=1988-10-26&station=dejvicka` → that day, Dejvická selected, labelled "Leninova".
  3. **Copy link** after moving → the link follows the map.
- **Done:** the class has seen the 1990 renames on the map, from a link in their chat.
- **Watch for:** a broken date in a link (falls back to today, no error); the link not following
  the map after a move.

## P4 · Věra — in Czech

Reads Czech, not English. Queries: "přejmenované stanice metra 1990", "historie pražského metra
mapa".

- **Trigger:** a Czech search or a shared link.
- **Constraint:** the same facts as the English page, marked `lang="cs"`, readable without
  JavaScript.
- **Journey (e2e — `picks-2026-10-30.spec.ts` Věra, `history-text.spec.ts`):**
  1. **Česky** in the header → the Czech section: openings, renames, Line D, corrections.
  2. The same openings and renames as the data, in Czech date format.
- **Done:** she finds the 1990 renames in Czech on the same page.
- **Watch for:** the Czech text drifting from the English or from the data.

## P5 · Tomáš again — when does Line D open?

Reads news about Line D and wants the real state. Query: "prague metro line D opening date";
the top results carry old targets (expats.cz: 2027).

- **Trigger:** news, or a DPP press release (19 Jun 2026: Ryšánka – Nové Dvory started).
- **Constraint:** only sections whose building has started, each with its start date and source.
- **Journey (e2e — `picks-2026-10-30.spec.ts` Tomáš, `picks-2026-11-01.spec.ts` Tomáš):**
  1. Line D drawn dashed blue: Pankrác – Ryšánka (from 21 Apr 2022) and Ryšánka – Nové Dvory
     (from 19 Jun 2026); nothing else.
  2. The Line D paragraph: both start dates and DPP's expected opening, with sources, in EN and CS.
- **Done:** he knows what is being built and when DPP expects it to open.
- **Watch for:** a planned section drawn as if building had started; a target date without a source.

## P6 · Hana — the date she remembers is different

Remembers Skalka opening in November 1990, or reads 11 November 1980 for Háje in one Wikipedia
table. She wants to know which date is right and why.

- **Trigger:** a disagreement between sources.
- **Constraint:** a source per line, disagreements named, and a dated log of what this site got
  wrong.
- **Journey (e2e — `iterate-2026-11-04.spec.ts` Hana, `picks-2026-11-01.spec.ts` Martin,
  `picks-2026-11-02.spec.ts` Jana):**
  1. The openings table: a source per line; the 1980 disagreement named.
  2. The correction log: what was wrong, what is right, the source, newest first.
- **Done:** she trusts one date and knows why.
- **Watch for:** a correction without a date or a source.

## P7 · Pavla — the 2002 flood (gap)

Lived through the August 2002 flood and wants to see which stations were under water and for
how long. Wikipedia's article has a flood subsection (19 stations, reopening into March 2003).

- **Trigger:** an anniversary, or the 2013 flood mentioned in the news.
- **Constraint:** the map is the product; the closure should show on it.
- **Journey (e2e — `personas.spec.ts` P7):**
  1. Timeline → **Catastrophic flooding** (14 Aug 2002) → the map jumps to August 2002.
  2. The event says "inundate 19 stations".
- **Done:** not reachable today.
- **Gap:** the map has no model for closures. In August 2002 it shows "Stations open: 48/58",
  every station drawn as open, and the event does not name the 19. The README and the
  one-liner promise "every extension, rename and closure". A closure layer needs dated
  per-station closures from a source; until then this is the evidence line for it.

---

## Journey ↔ automation map

| Persona | Journey | Where it runs |
|---------|---------|---------------|
| P1 Tomáš | today → Play → 1974 → renames | `e2e/metro.spec.ts` |
| P2 Klára | station detail → its opening day; A–Z list | `e2e/personas.spec.ts` (shot `persona-klara-haje`), `e2e/iterate-2026-11-04.spec.ts` |
| P3 Petr, Jana | multiples; date link; copy link | `e2e/picks-2026-10-30.spec.ts`, `e2e/picks-2026-11-01.spec.ts`, `e2e/picks-2026-11-02.spec.ts` |
| P4 Věra | Czech section, no JavaScript | `e2e/picks-2026-10-30.spec.ts`, `e2e/history-text.spec.ts` |
| P5 Tomáš | Line D sections and sources | `e2e/picks-2026-10-30.spec.ts`, `e2e/picks-2026-11-01.spec.ts` |
| P6 Hana | sources, disagreements, correction log | `e2e/iterate-2026-11-04.spec.ts`, `e2e/picks-2026-11-01.spec.ts`, `e2e/picks-2026-11-02.spec.ts` |
| P7 Pavla | 2002 flood | `e2e/personas.spec.ts` (shot `persona-pavla-flood-2002`); gap |

**Seasonal pass.** When DPP announces a Line D milestone, walk P5 against the press release.
On 9 May (the network's birthday) walk P1 on the live site.

## Sources

- Search queries and competitors: `docs/research/competition-2026-10.md` (2026-10-27).
- Pavol's picks and refusals: `docs/SIGNATURE.md`.
- Traffic: `docs/SESSION.md` (2026-11-11).
