# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Puzzle-Based Periodic Table Game** - An educational intervention tool for Grade 9 Chemistry students built with:
- **Frontend**: Next.js 16 (App Router) + React 19 + TanStack Query + ShadCN/Tailwind CSS v4
- **Backend**: NestJS + Drizzle ORM
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth

### Educational Context
This is an **action research project** focused on improving chemistry education. The game teaches periodic table concepts through interactive puzzles with:
- Color-coded element groups (metals, metalloids, non-metals)
- Task cards with chemistry questions
- Instant feedback and scoring
- Progress tracking for educators

## Common Commands

### Build & Development
```bash
# Frontend (port 3000)
cd frontend && pnpm dev        # Development server
cd frontend && pnpm build      # Production build
cd frontend && pnpm lint       # Lint code

# Backend (port 3001)
cd backend && pnpm start:dev   # Development server with hot reload
cd backend && pnpm build       # Production build
```

### Database (Drizzle)
```bash
cd backend
pnpm db:generate   # Generate migrations from schema changes
pnpm db:push       # Push schema directly (ASK USER TO RUN MANUALLY)
pnpm db:migrate    # Run migrations
pnpm db:studio     # Open Drizzle Studio for visual DB exploration
```

### Testing
```bash
# Frontend
cd frontend && pnpm test       # Run Jest tests
cd frontend && pnpm test:watch # Watch mode

# Backend
cd backend && pnpm test        # Run all tests
cd backend && pnpm test:watch  # Watch mode
cd backend && pnpm test:cov    # Coverage report
```

## Architecture

### Frontend (`frontend/`)

**Structure**:
```
app/                    # Next.js App Router
├── (auth)/            # Authentication routes
├── (game)/            # Game interface routes
├── (dashboard)/       # Teacher/admin dashboard
├── layout.tsx         # Root layout
└── page.tsx           # Home page

components/
├── ui/                # ShadCN components
├── game/              # Game-specific components
│   ├── PeriodicTable.tsx
│   ├── PuzzlePiece.tsx
│   ├── TaskCard.tsx
│   └── ScoreBoard.tsx
└── shared/            # Reusable components

hooks/
├── use-auth.ts        # Authentication hook
├── use-game.ts        # Game state management
└── use-progress.ts    # Progress tracking

lib/
├── api.ts             # API client with typed methods
├── supabase.ts        # Supabase client
└── utils.ts           # Utility functions

types/
├── game.ts            # Game-related types
├── periodic-table.ts  # Element and table types
└── user.ts            # User and auth types
```

**API Client** (`lib/api.ts`):
- Generic typed methods: `get<T>`, `post<T>`, `put<T>`, `patch<T>`, `delete<T>`
- Auto-injects Supabase auth token via `getAuthHeaders()`
- Throws `ApiError` class with `status` and `data` properties

**Hooks Pattern**:
- Use TanStack Query for all server state
- Query keys: `["resource", id]` pattern
- Optimistic updates for responsive UX
- Check existing hooks before creating new ones

**Component Guidelines**:
- Always check `components/ui/` for ShadCN components first
- Game components should be reusable and testable
- Use TypeScript for all component props
- Accessibility is critical for educational software

### Backend (`backend/src/`)

**Structure**:
```
database/
├── schema.ts          # Drizzle schema definitions
├── connection.ts      # Database connection
└── database.module.ts # NestJS database module

modules/
├── auth/              # Authentication (Supabase)
├── users/             # User management
├── game/              # Game logic
│   ├── game.controller.ts
│   ├── game.service.ts
│   ├── game.module.ts
│   └── dto/
├── progress/          # Student progress tracking
└── elements/          # Periodic table data

common/
├── guards/            # Auth guards
├── decorators/        # Custom decorators
└── filters/           # Exception filters
```

**Database Schema** (Drizzle):
Key tables to implement:
- `users` - Students and teachers
- `game_sessions` - Individual play sessions
- `progress` - Student learning progress
- `scores` - Game scores and achievements
- `elements` - Periodic table data
- `tasks` - Chemistry questions/challenges

**Module Pattern**:
- Each feature is a NestJS module
- Controllers handle HTTP requests with Swagger docs
- Services contain business logic
- DTOs validate request/response data

**Authentication**:
- Supabase Auth integration
- JWT validation via `SupabaseAuthGuard`
- Use `@Public()` decorator to bypass auth
- `@CurrentUser()` decorator extracts user from request

## Development Practices

### Frontend

**Component Creation**:
1. Check if ShadCN component exists first
2. Create in appropriate folder (`ui/`, `game/`, `shared/`)
3. Export from `index.ts` for clean imports
4. Add TypeScript props interface
5. Write basic test if complex logic

**API Integration**:
1. Define TypeScript types in `types/`
2. Create TanStack Query hook in `hooks/`
3. Use hook in components
4. Handle loading/error states

**Styling**:
- Tailwind CSS v4 utility classes
- Follow ShadCN theming patterns
- Use CSS variables for colors
- Responsive design (mobile-first)

### Backend

**New API Endpoint**:
1. Create DTOs in `modules/{feature}/dto/`
2. Add controller method with Swagger annotations:
   - `@ApiTags()`
   - `@ApiOperation()`
   - `@ApiResponse()`
3. Implement service method
4. Add validation with class-validator
5. Write unit tests

**Database Changes**:
1. Update schema in `src/database/schema.ts`
2. Run `pnpm db:generate` to create migration
3. Review migration file
4. **ASK USER** to run `pnpm db:push`
5. Never run `db:push` yourself

**Testing**:
- Follow TDD when possible
- Use AAA pattern (Arrange, Act, Assert)
- Mock database calls
- Test happy path + error cases

## Game-Specific Patterns

### Periodic Table Data
- Store element data in database (118 elements)
- Cache in frontend for performance
- Include: symbol, name, atomic number, group, period, category

### Task System
- Task cards are questions/challenges
- Difficulty levels: Easy, Medium, Hard
- Categories: Symbols, Names, Groups, Properties
- Randomized selection for variety

### Scoring Algorithm
```typescript
// Example scoring logic
const calculateScore = (
  isCorrect: boolean,
  timeSpent: number,
  difficulty: 'easy' | 'medium' | 'hard',
  hintsUsed: number
) => {
  const basePoints = { easy: 10, medium: 20, hard: 30 };
  const timeBonus = Math.max(0, 10 - Math.floor(timeSpent / 5));
  const hintPenalty = hintsUsed * 2;

  return isCorrect
    ? basePoints[difficulty] + timeBonus - hintPenalty
    : 0;
};
```

### Progress Tracking
- Track completion percentage per element group
- Monitor accuracy rates
- Time-on-task metrics
- Session history

## Adding New Features

### New Game Component
1. Define component interface in `types/game.ts`
2. Create React component in `components/game/`
3. Add state management hook if needed
4. Integrate with TanStack Query for data
5. Add to appropriate route in `app/`

### New API Resource
1. Generate NestJS module: `nest g module modules/{name}`
2. Generate controller: `nest g controller modules/{name}`
3. Generate service: `nest g service modules/{name}`
4. Create DTOs in `dto/` folder
5. Add Swagger documentation
6. Update database schema if needed

### New Database Table
1. Add table definition in `backend/src/database/schema.ts`
2. Define TypeScript types with `$inferSelect`, `$inferInsert`
3. Run `pnpm db:generate`
4. Ask user to run `pnpm db:push`
5. Create corresponding DTOs in backend
6. Create types in frontend `types/`

## Educational Data & Privacy

### Student Data Handling
- **No PII without consent** - Follow educational data privacy laws
- Store only necessary data (username, progress, scores)
- Implement role-based access (student vs teacher)
- Provide data export for teachers
- Allow account deletion

### Progress Reporting
Teachers need access to:
- Class-wide performance metrics
- Individual student progress
- Common misconceptions identified
- Time-on-task analytics
- Completion rates

## Important Guidelines

### General Rules
- **Never run `pnpm dev` or `pnpm start:dev`** - Ask user to do it
- **Never run `pnpm db:push`** - Ask user to run manually
- After changes, suggest user test the application
- Educational software requires extra attention to accessibility
- All user-facing text should be clear and age-appropriate

### Code Quality
- Write tests for game logic (scoring, validation)
- Document complex algorithms
- Use TypeScript strictly (no `any`)
- Follow existing code patterns
- Keep components small and focused

### Git Workflow
- Ask user to review commit messages
- Do not include AI attribution in commits
- Descriptive commit messages
- One feature per commit

### Environment Variables
- Add all new vars to `.env.example`
- Never commit `.env` files
- Document purpose of each variable

## Resources

### Tech Stack Documentation
- [Next.js 16](https://nextjs.org/docs)
- [NestJS](https://docs.nestjs.com)
- [Drizzle ORM](https://orm.drizzle.team)
- [TanStack Query](https://tanstack.com/query/latest)
- [ShadCN UI](https://ui.shadcn.com)
- [Supabase](https://supabase.com/docs)

### Educational Context
- Target audience: Grade 9 students (14-15 years old)
- Subject: Chemistry - Periodic Table
- Learning mode: Self-paced, game-based
- Deployment: School laptops, tablets, or smart TVs

## Known Patterns

### Optimistic Updates (Frontend)
```typescript
const { mutate } = useMutation({
  mutationFn: updateProgress,
  onMutate: async (newData) => {
    await queryClient.cancelQueries({ queryKey: ['progress'] });
    const previous = queryClient.getQueryData(['progress']);
    queryClient.setQueryData(['progress'], (old) => ({
      ...old,
      ...newData,
    }));
    return { previous };
  },
  onError: (err, vars, context) => {
    queryClient.setQueryData(['progress'], context?.previous);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['progress'] });
  },
});
```

### Drizzle Query Pattern (Backend)
```typescript
// Inject Drizzle
constructor(@Inject(DRIZZLE) private db: DrizzleDB) {}

// Query with relations
async findWithProgress(userId: number) {
  return this.db
    .select()
    .from(users)
    .leftJoin(progress, eq(users.id, progress.userId))
    .where(eq(users.id, userId));
}
```

### Error Handling (Both)
```typescript
// Frontend
try {
  const data = await api.get<GameSession>('/game/session');
} catch (error) {
  if (error instanceof ApiError) {
    toast.error(error.data?.message || 'Something went wrong');
  }
}

// Backend
throw new NotFoundException('Game session not found');
```
