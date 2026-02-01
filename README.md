# Puzzle-Based Periodic Table Game

An interactive digital educational game designed to improve chemistry learning for Grade 9 students through an engaging puzzle-based approach to the periodic table.

## Purpose

This application serves as an instructional intervention to:
- **Increase learner engagement** in Grade 9 Chemistry
- **Improve understanding** of element names, symbols, atomic numbers, and classifications
- **Enhance motivation and participation** during periodic table lessons

## Game Features

### Interactive Periodic Table Puzzle
- Digital periodic table layout with puzzle-based sections
- Drag-and-drop puzzle pieces representing elements
- Color-coded element groups for visual learning:
  - 🔵 **Blue** - Metals
  - 🟢 **Green** - Metalloids
  - 🔴 **Red** - Non-metals

### Learning Mechanics
- **Task Cards** - Chemistry-related questions and challenges
- **Instant Feedback** - Immediate validation of answers
- **Scoring System** - Track progress and achievements
- **Visual Cues** - Stars, checkmarks, and highlights reinforce learning
- **Smart Hints** - Guided learning when students struggle
- **Progress Tracking** - Monitor student performance over time

### Game Flow
1. Student selects a task card with a chemistry question
2. Student places puzzle piece (element) in correct position
3. ✔ **Correct** - Piece locks into place, score increases, visual reward
4. ✖ **Incorrect** - Hint appears, retry prompt, educational feedback

## Tech Stack

### Frontend
- **Next.js 16** - App Router for modern React development
- **React 19** - Latest React with concurrent features
- **TanStack Query** - Data fetching and caching
- **Tailwind CSS v4** - Utility-first styling
- **ShadCN UI** - Accessible component library
- **Lucide Icons** - Modern icon system

### Backend
- **NestJS** - Progressive Node.js framework
- **Drizzle ORM** - TypeScript-first database toolkit
- **PostgreSQL** - Relational database via Supabase

### Infrastructure
- **Supabase** - Database, Authentication, and Real-time subscriptions
- **pnpm** - Fast, disk space efficient package manager

## Project Structure

```
project-map/
├── frontend/          # Next.js application (port 3000)
│   ├── app/          # App Router pages and layouts
│   ├── components/   # React components
│   ├── hooks/        # TanStack Query hooks
│   ├── lib/          # Utilities and API client
│   └── types/        # TypeScript type definitions
├── backend/          # NestJS API server (port 3001)
│   ├── src/
│   │   ├── database/ # Drizzle schema and connection
│   │   ├── users/    # User management module
│   │   └── game/     # Game logic module (TBD)
│   └── drizzle/      # Database migrations
└── README.md         # This file
```

## Quick Start

### Prerequisites
- **Node.js** 18+
- **pnpm** 8+
- **Supabase account** (free tier works)

### 1. Install Dependencies

```bash
# Install frontend dependencies
cd frontend
pnpm install

# Install backend dependencies
cd ../backend
pnpm install
```

### 2. Configure Environment Variables

**Frontend** (`frontend/.env.local`):
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

**Backend** (`backend/.env`):
```env
DATABASE_URL=postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
PORT=3001
NODE_ENV=development
```

### 3. Set Up Database

```bash
cd backend
pnpm db:push
```

### 4. Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
pnpm start:dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
pnpm dev
```

Visit: `http://localhost:3000`

## Available Scripts

### Frontend
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm lint` - Lint code

### Backend
- `pnpm start:dev` - Start with hot-reload
- `pnpm build` - Build for production
- `pnpm db:push` - Push schema to database
- `pnpm db:generate` - Generate migrations
- `pnpm db:studio` - Open Drizzle Studio (database GUI)

## Educational Design

### Learning Objectives
Students will be able to:
1. Identify element symbols and names
2. Recall atomic numbers accurately
3. Classify elements by group (metals, metalloids, non-metals)
4. Understand periodic table organization
5. Apply knowledge through interactive challenges

### Assessment Features
- Real-time performance tracking
- Individual student progress reports
- Completion rates and accuracy metrics
- Time-on-task analytics
- Difficulty progression tracking

## Development Roadmap

### Phase 1: Foundation (Current)
- [x] Project setup (Next.js + NestJS)
- [x] Database configuration (Drizzle + Supabase)
- [ ] User authentication
- [ ] Basic UI components

### Phase 2: Game Core
- [ ] Periodic table visualization
- [ ] Puzzle piece system
- [ ] Drag-and-drop mechanics
- [ ] Task card system
- [ ] Scoring engine

### Phase 3: Educational Features
- [ ] Hint system
- [ ] Progress tracking
- [ ] Achievement system
- [ ] Analytics dashboard (teacher view)

### Phase 4: Polish & Testing
- [ ] User testing with Grade 9 students
- [ ] Performance optimization
- [ ] Accessibility improvements
- [ ] Mobile responsiveness

## Contributing

This is an action research project. For questions or collaboration inquiries, please contact the project maintainer.

## License

Educational use only. All rights reserved.
