# 🎲 Takmičenje 6 (`Euro Model`)

Web and Progressive Web App (PWA) built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Recharts**, and **Supabase** for running a daily sports-pick competition among friends.

---

## ✨ Key Features

- **Daily Ticket System (`2/2` & Joker `3` Picks):** Players submit daily picks (`match1`, `match2`, and optional `match3` when a Joker is active) with sport icon, match name, tip, and decimal odds.
- **Best-2-of-3 Scoring Rule:** Whenever a player lands at least two winning picks on a ticket (`2/2`, `2/3`, or `3/3`), the two highest winning odds are multiplied to calculate ticket points.
- **Joker Grants:** Supports granting a 3rd pick slot (`match3`) to a player for a specific date.
- **Spoiler / Lock Protection:** Players must complete their own picks for a date before unlocking other players' picks for that same date in profile and live matchday views.
- **Live Matchday & Profile Views (`PlayerTable`):** Switch between individual player profiles (with pick entry, status toggling, editing, deletion, reactions, and comments) and a live **Svi Danas** matchday board.
- **Podium (`Leaderboard`):** Ranks players by total points, highlights top-3 podium positions with animated scores and recent form dots, tracks **Sniper Sezone** and **Hasler**, and syncs with the leader song toggle.
- **Statistics (`Statistics`):** Displays per-player hit rates, average odds, active win/loss streaks, reaction leaderboards (**Miljenik Grupe** and **Dežurni Degenerik**), a fullscreen **Trka za titulu** area chart, all-time awards (**Maher**, **Baksuz**, **Retard**, **Najveći Jadnik**), and **Zid Srama**.
- **PWA Support:** Configured as a Progressive Web App with a generated service worker (`public/sw.js`).

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router) & React
- **Language:** TypeScript
- **Styling & Animation:** Tailwind CSS & Framer Motion
- **Charts:** Recharts
- **Validation:** Zod (`betSchema`)
- **Backend & Database:** Supabase (`player_bets`, `pick_reactions`, comments/auth)

---

## 📁 Project Structure

```text
src/
├── app/
│   └── page.tsx               # Main app shell, leader calculation, and state wiring
├── components/
│   ├── PlayerTable.tsx        # Profile tickets, pick form, live matchday tab, reactions & comments
│   ├── Leaderboard.tsx        # Podium, achievements, chasers list, and leader anthem button
│   ├── Statistics.tsx         # Player stats cards, race chart, awards, and wall of shame
│   ├── MatchComments.tsx      # Ticket-level comments
│   └── ReactionButtons.tsx    # Ticket-level reactions
├── lib/
│   └── supabase.ts            # Supabase client setup
├── types/
│   └── index.ts               # Shared types, player list, match statuses, and constants
└── utils/
    └── validation.ts          # Zod schemas for pick validation
public/
└── sw.js                      # Generated PWA service worker

