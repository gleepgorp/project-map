# Backend - NestJS + Drizzle ORM

Modern NestJS backend with Drizzle ORM and PostgreSQL (Supabase).

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **Drizzle ORM** - TypeScript ORM for PostgreSQL
- **PostgreSQL** - Database (via Supabase)
- **TypeScript** - Type-safe development

## Setup

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and update with your Supabase credentials:

```bash
cp .env.example .env
```

Update `DATABASE_URL` in `.env`:

```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres
```

### 3. Generate Database Schema

Push your schema to the database:

```bash
pnpm db:push
```

Or generate migrations:

```bash
pnpm db:generate
pnpm db:migrate
```

## Development

### Start Development Server

```bash
pnpm start:dev
```

Server runs on `http://localhost:3001`

### Available Scripts

- `pnpm start:dev` - Start with hot-reload
- `pnpm build` - Build for production
- `pnpm start:prod` - Run production build
- `pnpm db:generate` - Generate migrations from schema
- `pnpm db:migrate` - Run migrations
- `pnpm db:push` - Push schema directly to DB (development)
- `pnpm db:studio` - Open Drizzle Studio (database GUI)

## Project Structure

```
src/
├── database/
│   ├── schema.ts          # Database schema definitions
│   ├── connection.ts      # Drizzle connection setup
│   └── database.module.ts # NestJS global database module
├── users/                 # Example users module
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── app.module.ts          # Root application module
└── main.ts                # Application entry point
```

## Using Drizzle in Your Modules

### 1. Inject Drizzle in Services

```typescript
import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE } from '../database/database.module';
import type { DrizzleDB } from '../database/connection';
import { users } from '../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class YourService {
  constructor(@Inject(DRIZZLE) private db: DrizzleDB) {}

  async findUser(id: number) {
    return this.db
      .select()
      .from(users)
      .where(eq(users.id, id));
  }
}
```

### 2. Define Schemas

Add tables to `src/database/schema.ts`:

```typescript
export const yourTable = pgTable('your_table', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
```

### 3. Push Changes to Database

```bash
pnpm db:push
```

## Example API Endpoints

### Users (Example Module)

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create user
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user

## Database Management

### Drizzle Studio

Visual database browser:

```bash
pnpm db:studio
```

Opens at `https://local.drizzle.studio`

### Migrations

For production, use migrations:

```bash
# Generate migration from schema changes
pnpm db:generate

# Apply migrations
pnpm db:migrate
```

## Next Steps

1. Connect to your Supabase database
2. Update schema in `src/database/schema.ts`
3. Run `pnpm db:push` to sync schema
4. Create your feature modules

## Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Supabase Documentation](https://supabase.com/docs)
