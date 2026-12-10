# Ranking Climb Remotion (`ranking-climb-remotion`)

A Remotion recreation of the **Text Arena** leaderboard ranking climb motion graphic (`1080×1920`, `30fps`, `8s` / `240` frames).

## Animation Highlights

- **3D Perspective Camera Rig**: Tilted macro fly-in that dynamically tracks the highlighted **Alibaba (`qwen3.8-max`)** row as it climbs from the bottom of the leaderboard up to **Rank 2**, then pulls back and flattens into a full-frame leaderboard reveal.
- **Smooth Row Displacement**: Competitor rows dynamically shift downward and update their `Lab Rank` numbers as the floating hero row overtakes them.
- **Tilt-Shift Depth of Field**: Per-row optical blur centered on the focal plane that smoothly clears to razor-sharp focus during the final pull-back.
- **Studio-Editable Props**: Title, metadata stats, hero lab/model/score, and target rank are exposed via a Zod schema (`rankingClimbSchema`) for live editing in Remotion Studio.

## Getting Started

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run studio
```

### Typecheck

```bash
npm run typecheck
```

### Render MP4 (`1080×1920`, 30fps, H.264)

```bash
npm run render
```

The rendered video is saved to `out/ranking-climb.mp4`.

## Project Structure

- `src/index.ts` — Remotion root registration
- `src/Root.tsx` — `RankingClimb` composition definition (`1080×1920`, 30fps, 240 frames)
- `src/data/leaderboard.ts` — Leaderboard entries, Zod schema, and default props
- `src/components/LabLogo.tsx` — Crisp inline SVG brand icons for each lab
- `src/components/LeaderboardHeader.tsx` — Navigation bar, Text Arena title/stats, filter bar, and table header
- `src/components/RankingClimb.tsx` — Main 3D camera choreography, depth-of-field blur, and row climb animation
