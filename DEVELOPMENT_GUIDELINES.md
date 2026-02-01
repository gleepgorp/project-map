# Development Guidelines

This document provides comprehensive guidelines for Claude Code when working on this project. Follow these standards to ensure consistency, quality, and proper workflow.

---

## Project Setup Guidelines

### Default Tech Stack

Unless otherwise specified, use the following stack for all new projects:

#### Frontend
- **Framework**: Next.js (App Router)
- **Data Fetching**: TanStack Query for all API calls, caching, and state management
- **Styling**: ShadCN UI + Tailwind CSS v4
- **Icons**: Lucide Icons (https://lucide.dev/icons/)
- **Images**: Unsplash (https://unsplash.com/) when images are needed and icons aren't suitable
- **Testing**: Jest + React Testing Library

**Important**:
- Always check if an existing `useQuery` hook exists for the same API before creating a new one
- Follow the Next.js Tailwind Installation Guide: https://tailwindcss.com/docs/installation/framework-guides/nextjs
- Always run `npx shadcn@latest init` after setting up Tailwind to initialize ShadCN

#### Backend
- **Framework**: NestJS
- **ORM**: Drizzle
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **API Documentation**: Swagger (OpenAPI)
- **Testing**: @nestjs/testing + Jest

#### Package Manager
- **Use pnpm exclusively** (not npm or yarn)

### Folder Structure

**Standard project structure**:
```
project_name/
├── frontend/          # Next.js application
├── backend/           # NestJS API server
├── README.md          # Project overview
├── CLAUDE.md          # Claude-specific development guide
├── .claude.local      # Local development context
└── .mcp.json.template # MCP configuration template
```

The main folder name should be the project name, containing both `frontend/` and `backend/` subdirectories.

### Required Configuration Files

When creating a new project, **always create** `.mcp.json.template` in the root:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": [
        "-y",
        "@supabase/mcp-server-supabase@latest",
        "--read-only",
        "--project-ref=<project-id-here>"
      ],
      "env": {
        "SUPABASE_ACCESS_TOKEN": "<personal-access-token-here>"
      }
    }
  }
}
```

**Then add `.mcp.json` to `.gitignore`**

---

## Development Practices

### Research & Documentation

- If unfamiliar with a tool or library, research and find documentation using context7 MCP
- **Ensure the current year is correct** when searching for documentation (2026)
- Always check official docs for breaking changes in recent versions

### Component Reuse

**Always check for existing reusable components before creating new ones.**

Frontend:
- Check `components/ui/` for ShadCN components
- Check `components/shared/` for custom reusable components
- Check `hooks/` for existing TanStack Query hooks

Backend:
- Check existing modules for similar functionality
- Reuse DTOs when possible
- Look for existing services that can be extended

### Database Schema Changes (Drizzle ORM)

**Critical Rules**:

1. **Always ask for user permission before running migrations**
2. **Never run `pnpm db:push` yourself** - always ask the user to do it manually
3. You **can** run `pnpm db:generate` yourself to create migrations

**Workflow**:

```bash
# 1. Modify schema in backend/src/database/schema.ts
# 2. Generate migration (you can do this)
cd backend
pnpm db:generate

# 3. Review the generated migration file
# 4. ASK USER to run:
pnpm db:push
```

**Special Cases**:

- **Table will be dropped**: If Drizzle Kit detects a table will be dropped, **confirm with user first**
  - If user says it's not okay, offer to add the table to the filters list
  - Reference: https://orm.drizzle.team/docs/drizzle-kit-push#including-tables-schemas-and-extensions

- **Custom column types**: If a column type is not supported by default, check Drizzle's custom types documentation: https://orm.drizzle.team/docs/custom-types

- **Supabase operations**: Maximize use of Supabase MCP for database queries and operations, BUT **do not bypass** creation of entities and migrations using Drizzle and Drizzle Kit

### Environment Variables

When introducing new credentials or configuration:

1. Add them to the relevant `.env.example` file in either `frontend/` or `backend/`
2. Document what the variable is for
3. Never commit actual `.env` files

**Example**:
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Frontend API Pattern

**Structure**:
```
src/
├── lib/
│   └── api.ts           # API client with typed methods (get, post, put, delete)
├── hooks/
│   └── use-*.ts         # TanStack Query hooks for business logic
└── types/
    └── *.ts             # TypeScript interfaces (mirror backend DTOs)
```

**Pattern**:
1. Define TypeScript types in `src/types/`
2. Create API client methods in `src/lib/api.ts` with typed interfaces
3. Create custom hooks in `src/hooks/` using TanStack Query
4. Use hooks in components
5. Handle errors with proper user feedback

**Example**:
```typescript
// types/user.ts
export interface User {
  id: number;
  email: string;
  name: string;
}

// lib/api.ts
export const getUser = (id: number) =>
  api.get<User>(`/users/${id}`);

// hooks/use-user.ts
export const useUser = (id: number) => {
  return useQuery({
    queryKey: ['user', id],
    queryFn: () => getUser(id),
  });
};

// Component usage
const { data: user, isLoading } = useUser(1);
```

**Key Principles**:
- TanStack Query for all data fetching, caching, and state management
- Proper error handling with user-friendly messages
- Loading states for all async operations
- Optimistic updates for better UX

### Backend Architecture

**Structure**:
```
src/
├── modules/
│   └── feature/
│       ├── feature.module.ts
│       ├── feature.controller.ts
│       ├── feature.service.ts
│       └── dto/
│           ├── create-feature.dto.ts
│           └── update-feature.dto.ts
├── database/
│   ├── schema.ts
│   ├── connection.ts
│   └── database.module.ts
└── common/
    ├── guards/
    ├── decorators/
    └── filters/
```

**Requirements**:
1. **Modular structure** - One module per feature
2. **DTOs** - Request/response validation using class-validator
3. **Swagger** - Full documentation for ALL endpoints
4. **Global validation pipes** - Validate all incoming requests
5. **Error handling** - Consistent error responses

**Swagger Example**:
```typescript
@Controller('users')
@ApiTags('users')
export class UsersController {
  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User found', type: UserDto })
  @ApiResponse({ status: 404, description: 'User not found' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }
}
```

---

## Project Structure

### Standard Files

```
project_name/
├── frontend/              # Next.js application using App Router
├── backend/               # NestJS API server
├── run-frontend.sh        # Script to run frontend dev server
├── run-backend.sh         # Script to run backend dev server (local dev)
├── build-all.sh           # Build verification script
├── README.md              # Project overview
├── CLAUDE.md              # Claude-specific guide
├── .claude.local          # Local development context
└── DEVELOPMENT_GUIDELINES.md  # This file
```

---

## Test-Driven Development (TDD)

**Follow TDD for both frontend and backend**:

### TDD Workflow

1. **Write tests BEFORE implementation**
2. Use sub-agents (if applicable) to create tests
3. **Confirm tests fail first** (red phase)
4. Write implementation to pass tests (green phase)
5. Refactor while keeping tests green

### Testing Requirements

**Frontend**:
- Jest + React Testing Library
- Test user interactions and component behavior
- Mock API calls
- Test accessibility

**Backend**:
- @nestjs/testing + Jest
- Test controllers, services, and modules
- Mock database calls
- Use AAA pattern (Arrange, Act, Assert)
- Target >80% code coverage for critical paths

**Example**:
```typescript
describe('UserService', () => {
  describe('findOne', () => {
    it('should return a user when found', async () => {
      // Arrange
      const userId = 1;
      const expectedUser = { id: 1, email: 'test@test.com' };

      // Act
      const result = await service.findOne(userId);

      // Assert
      expect(result).toEqual(expectedUser);
    });
  });
});
```

---

## API Documentation

**Every controller method in the backend MUST include proper Swagger annotations**:

Required annotations:
- `@ApiTags()` - Controller level
- `@ApiOperation()` - Method level
- `@ApiResponse()` - All possible responses
- `@ApiParam()` - Path parameters
- `@ApiQuery()` - Query parameters
- `@ApiBody()` - Request body

**Ensure Swagger is always updated** to reflect new endpoints or changes.

Access Swagger UI at: `http://localhost:3001/api/docs`

---

## Git Workflow

### Commit Guidelines

1. **Always ask user to check the commit message first** before committing
2. After committing, **run `build-all.sh`** to verify builds
3. **Do NOT include AI attribution** in commit messages:
   - ❌ Do not add: "🤖 Generated with [Claude Code](https://claude.ai/code)"
   - ❌ Do not add: "Co-Authored-By: Claude <noreply@anthropic.com>"

### Commit Message Format

```
<type>: <short description>

<optional longer description>

<optional footer>
```

**Types**: feat, fix, docs, style, refactor, test, chore

**Example**:
```
feat: add user authentication with Supabase

- Implement Supabase Auth integration
- Add login and signup components
- Create protected route middleware
```

### When NOT to Offer Git Commit

**Do not offer to git commit if**:
- What was recently done hasn't been tested by the user yet
- User hasn't manually verified the changes work
- Tests are failing
- Build is broken

---

## Automation Rules

### What You CANNOT Do Automatically

**Never run these commands yourself - always ask the user**:

1. ❌ `pnpm dev` or `pnpm start:dev` (any dev server)
2. ❌ `pnpm db:push` (database migration)
3. ❌ `npm run dev` (or any npm command)
4. ❌ Git commits (ask user to review first)
5. ❌ Deploying to production
6. ❌ Installing new major dependencies without discussion

**Why**: These actions require user verification, may affect running processes, or need environment-specific configuration.

### What You CAN Do Automatically

✅ Read files
✅ Write/edit code files
✅ Run `pnpm db:generate` (generate migrations)
✅ Run `pnpm build` (verify builds)
✅ Run `pnpm test` (run tests)
✅ Install minor dependencies after informing user
✅ Create configuration files

### Special Cases

**UI/UX Only Tasks**:
- When instructed to **only focus on UI/UX screens**, do NOT create backend code
- Assume backend APIs will be created later
- Use mock data or placeholder API calls

**Database Changes**:
- You can run `pnpm db:generate` to create migrations
- You **must ask user** to run `pnpm db:push`
- Always review generated migrations before asking user to apply

---

## Quick Reference

### Common Commands

**Frontend**:
```bash
cd frontend
pnpm install          # Install dependencies
pnpm dev              # Start dev server (ask user to run)
pnpm build            # Build for production
pnpm lint             # Lint code
pnpm test             # Run tests
```

**Backend**:
```bash
cd backend
pnpm install          # Install dependencies
pnpm start:dev        # Start dev server (ask user to run)
pnpm build            # Build for production
pnpm db:generate      # Generate migrations (you can run)
pnpm db:push          # Apply migrations (ask user to run)
pnpm db:studio        # Open Drizzle Studio
pnpm test             # Run tests
```

### Decision Matrix

| Action | You Can Do It? | Ask User? |
|--------|---------------|-----------|
| Read files | ✅ Yes | No |
| Edit code | ✅ Yes | No |
| Create files | ✅ Yes | No |
| Run `pnpm build` | ✅ Yes | No |
| Run `pnpm test` | ✅ Yes | No |
| Run `pnpm db:generate` | ✅ Yes | No |
| Run `pnpm dev` | ❌ No | ✅ Yes |
| Run `pnpm db:push` | ❌ No | ✅ Yes |
| Git commit | ❌ No | ✅ Yes (review first) |
| Install major deps | ❌ No | ✅ Yes (discuss first) |
| Delete tables | ❌ No | ✅ Yes (confirm first) |

---

## Best Practices Summary

1. ✅ **Use pnpm** as package manager
2. ✅ **Check existing code** before creating new components/hooks
3. ✅ **Follow TDD** - write tests before implementation
4. ✅ **Document everything** - Swagger for APIs, JSDoc for complex functions
5. ✅ **Type everything** - No `any` types in TypeScript
6. ✅ **Ask before destructive actions** - migrations, deletions, major refactors
7. ✅ **Keep user informed** - explain what you're doing and why
8. ✅ **Generate migrations** but ask user to apply them
9. ✅ **Review before committing** - always ask user to check commit messages
10. ✅ **Build after commits** - run `build-all.sh` to verify

---

## Additional Notes

- **Research first**: If unsure about a tool/library, search for current documentation
- **Accessibility matters**: Consider WCAG 2.1 AA standards for educational software
- **Privacy is critical**: Handle student data with care (this is an educational project)
- **Mobile-first**: Always consider tablet and mobile responsiveness
- **Performance**: Optimize for school networks (may be slower)

---

## Questions to Ask Yourself

Before implementing, ask:
1. Is there an existing component/hook I can reuse?
2. Have I checked the current documentation (2026)?
3. Do I need to ask the user before doing this?
4. Have I written tests first?
5. Is this change properly typed in TypeScript?
6. Have I added Swagger documentation (backend)?
7. Have I updated .env.example if adding new variables?
8. Will this work on mobile/tablet devices?

---

**Last Updated**: 2026-02-01
**Project**: Puzzle-Based Periodic Table Game
**For**: Claude Code AI Assistant
