# White Elephant Gift Exchange Application - Design Document

**Date:** 2025-11-04
**Status:** Approved

## Overview

A web-based White Elephant gift exchange application for in-person events. The host runs the app on a shared screen to manage turn order, track gift ownership, enforce classic White Elephant rules, and display steal history.

## Requirements

- **Platform:** Web application (browser-based)
- **Use Case:** In-person events only
- **Usage Model:** Host-only mode (one person operates, displayed on shared screen)
- **Rules:** Classic White Elephant rules (max 3 steals per gift, frozen after 3rd steal)
- **Tracking:** Player names and complete steal history
- **Turn Order:** Automatic randomization
- **Persistence:** Single session only (no saves)

## Architecture & Tech Stack

**Architecture:** Single-page application with client-side state management. No backend required.

**Tech Stack:**
- **Frontend Framework:** React with Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Testing:** Vitest + React Testing Library
- **Deployment:** Vercel (static hosting)

**Project Structure:**
```
white-elephant/
├── src/
│   ├── components/      # UI components
│   ├── hooks/           # Custom React hooks for game logic
│   ├── types/           # TypeScript types for game state
│   └── App.tsx          # Main application
├── public/              # Static assets
└── package.json
```

## Data Model

### Core Types

```typescript
type Player = {
  id: string;
  name: string;
  currentGiftId: string | null;
}

type Gift = {
  id: string;
  number: number;           // Gift #1, #2, etc. for display
  currentOwnerId: string;   // Which player currently has it
  stealCount: number;       // How many times stolen (max 3)
  isFrozen: boolean;        // True after 3rd steal
}

type StealEvent = {
  timestamp: Date;
  stealerId: string;
  victimId: string;
  giftId: string;
}

type GameState = {
  players: Player[];
  gifts: Gift[];
  stealHistory: StealEvent[];
  currentTurnIndex: number;
  phase: 'setup' | 'playing' | 'finished';
}
```

### State Management

Use React Context or custom hook (`useGameState`) to manage central game state. All components read from and update this single source of truth.

## Game Flow

### Phase 1: Setup
1. Host enters player names (form input)
2. App randomizes turn order
3. Display preview of order
4. "Start Game" button initializes game state

### Phase 2: Playing
Turn-by-turn progression:
1. Display current player's turn
2. Player chooses: "Open New Gift" OR "Steal a Gift"
3. Execute action, update state, advance turn
4. Repeat until all players have gifts

### Phase 3: Finished
1. Display final gift ownership
2. Show complete steal history
3. Offer "Start New Game" option

## UI Design

### Setup Screen
- Form to add player names
- Preview of randomized turn order
- "Start Game" button

### Main Game Screen

**Layout (3 sections):**

1. **Current Turn Panel** (top, prominent)
   - "It's [Player Name]'s turn!"
   - Two action buttons: "Open New Gift" | "Steal a Gift"

2. **Gift Status Board** (center)
   - Grid/list of all opened gifts showing:
     - Gift number (#1, #2, #3...)
     - Current owner's name
     - Steal count indicator (e.g., "2/3 steals")
     - Frozen indicator (grayed out, lock icon)
   - Count of unopened gifts remaining

3. **Steal History Log** (sidebar or bottom)
   - Chronological list: "Alice stole Gift #3 from Bob"
   - Latest at top, scrollable

### End Game Screen
- Final ownership table
- Complete steal history recap
- "Start New Game" button

## Game Logic & Rules

### Classic White Elephant Rules

1. **Turn Structure:**
   - Player opens new wrapped gift OR steals opened gift
   - If gift is stolen, victim gets immediate turn (open or steal)
   - Continues until someone opens new gift
   - Advance to next player in turn order

2. **Steal Rules:**
   - Gift becomes frozen after 3rd steal (can't be stolen again)
   - Can't steal from yourself
   - Can't immediately steal back gift just taken from you

3. **Game End:**
   - Game ends when all players have exactly one gift

### Validation Logic

**Steal Validation:**
- `canStealGift(gift, currentPlayer)`: Check if gift is frozen, not owned by current player, and not just stolen from them

**Core Functions:**
- `handleOpenGift()`: Create new opened gift, assign to current player
- `handleSteal(giftId)`: Transfer ownership, increment steal count, check if frozen, log event
- `advanceTurn()`: Move to next player or handle steal chain reactions

### Edge Cases
- Last wrapped gift opened with stealable gifts remaining
- Steal chains (A steals from B, B steals from C, C opens new)
- All available gifts are frozen

## Error Handling

### Prevention
- Disable invalid actions in UI (gray out frozen gifts, hide steal button if no valid targets)
- Input validation on setup (min 3 players, max 20 players)
- TypeScript type safety for state management

### User Feedback
- Toast notifications for actions: "Alice opened Gift #5!", "Bob stole Gift #2 from Charlie!"
- Visual indicators: highlight current player, show frozen status
- Confirmation prompt for "Start New Game"

## Testing Strategy

### Unit Tests
- Core game logic functions (steal validation, turn advancement, freeze logic)
- State management helpers

### Integration Tests
- State transitions (setup → playing → finished)
- Steal chain scenarios
- Edge cases

### Manual Testing
- Full game scenario with 5-6 players
- Various steal patterns and chains
- UI/UX on different screen sizes

### Testing Tools
- Vitest for unit/integration tests
- React Testing Library for component tests
- Manual QA checklist

## Deployment

**Platform:** Vercel

**Process:**
1. Connect GitHub repository to Vercel
2. Configure build settings (Vite build command)
3. Auto-deploy on push to main branch
4. Production URL provided by Vercel

**Build Configuration:**
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables needed (client-side only)

## Future Enhancements (Out of Scope for MVP)

- LocalStorage persistence (prevent loss on refresh)
- Gift photos/descriptions
- Custom rule configurations
- Remote participant support
- Game history/analytics
- Mobile-optimized layout
