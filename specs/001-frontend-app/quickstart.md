# Quickstart Guide

**Feature**: Frontend Todo Application
**Date**: 2026-02-15
**Target**: Developers setting up the frontend for the first time

## Prerequisites

Before starting, ensure you have:

- **Node.js 18+** installed ([download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Backend API** running (see backend setup documentation)
- **Git** installed for version control
- **Code editor** (VS Code recommended)

## Environment Setup

### 1. Clone Repository

```bash
git clone <repository-url>
cd <repository-name>
git checkout 001-frontend-app
```

### 2. Navigate to Frontend Directory

```bash
cd frontend
```

### 3. Install Dependencies

```bash
npm install
# or
yarn install
```

### 4. Configure Environment Variables

Create `.env.local` file in the `frontend/` directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Better Auth Secret (must match backend)
BETTER_AUTH_SECRET=your-secret-key-here-min-32-chars

# Next.js URL (for Better Auth callbacks)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Important**:
- `BETTER_AUTH_SECRET` must be at least 32 characters
- `BETTER_AUTH_SECRET` must match the backend configuration
- Never commit `.env.local` to version control

### 5. Start Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at: **http://localhost:3000**

---

## Project Structure Overview

```
frontend/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navbar
│   ├── page.tsx           # Landing page (/)
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   └── dashboard/         # Protected dashboard
├── components/            # Reusable React components
│   ├── Navbar.tsx
│   ├── AuthForm.tsx
│   ├── TaskList.tsx
│   └── ...
├── lib/                   # Utility libraries
│   ├── api.ts            # API client
│   ├── auth.ts           # Better Auth config
│   └── utils.ts
├── hooks/                 # Custom React hooks
│   ├── useSession.ts
│   └── useTasks.ts
├── types/                 # TypeScript type definitions
│   ├── user.ts
│   └── task.ts
├── middleware.ts          # Auth middleware
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

---

## Development Workflow

### Running the Application

1. **Start backend API** (in separate terminal):
   ```bash
   cd backend
   # Follow backend quickstart
   ```

2. **Start frontend dev server**:
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open browser**: Navigate to http://localhost:3000

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Run type checking
npm run type-check

# Run tests
npm test
```

---

## First-Time Setup Checklist

- [ ] Node.js 18+ installed
- [ ] Repository cloned and on correct branch (`001-frontend-app`)
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` created with correct values
- [ ] Backend API running and accessible
- [ ] `BETTER_AUTH_SECRET` matches backend configuration
- [ ] Development server starts without errors
- [ ] Can access landing page at http://localhost:3000

---

## Testing the Application

### Manual Testing Flow

1. **Landing Page**:
   - Visit http://localhost:3000
   - Verify hero section displays
   - Verify "Log In" and "Sign Up" buttons are visible

2. **Signup Flow**:
   - Click "Sign Up"
   - Fill form with valid email, password, name
   - Submit form
   - Verify auto-redirect to `/dashboard`
   - Verify user name displays in navbar

3. **Dashboard**:
   - Verify empty state shows (if no tasks)
   - Create a new task
   - Verify task appears in list
   - Toggle task completion
   - Edit task
   - Delete task

4. **Logout**:
   - Click "Logout" in navbar
   - Verify redirect to landing page
   - Verify navbar shows "Log In" and "Sign Up" buttons

5. **Login Flow**:
   - Click "Log In"
   - Enter credentials from signup
   - Submit form
   - Verify auto-redirect to `/dashboard`
   - Verify tasks from previous session are visible

6. **Protected Routes**:
   - Logout
   - Try to access http://localhost:3000/dashboard directly
   - Verify redirect to `/login`

---

## Common Issues & Troubleshooting

### Issue: "Cannot connect to backend API"

**Solution**:
- Verify backend is running: `curl http://localhost:8000/health`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Ensure no CORS issues (backend should allow frontend origin)

### Issue: "Authentication fails / 401 errors"

**Solution**:
- Verify `BETTER_AUTH_SECRET` matches between frontend and backend
- Check backend logs for JWT verification errors
- Clear browser cookies and try again

### Issue: "Module not found" errors

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Port 3000 already in use"

**Solution**:
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
PORT=3001 npm run dev
```

### Issue: "TypeScript errors"

**Solution**:
```bash
# Run type checking
npm run type-check
# Check tsconfig.json is correct
```

---

## Development Tips

### Hot Reload

Next.js automatically reloads when you save files. If hot reload stops working:
```bash
# Restart dev server
npm run dev
```

### Debugging

1. **Browser DevTools**: Use React DevTools extension
2. **Console Logs**: Check browser console for errors
3. **Network Tab**: Inspect API requests/responses
4. **VS Code Debugger**: Configure launch.json for Next.js

### Code Quality

```bash
# Format code
npm run format

# Lint code
npm run lint

# Type check
npm run type-check
```

---

## Next Steps

After successful setup:

1. **Review the spec**: Read `specs/001-frontend-app/spec.md`
2. **Review the plan**: Read `specs/001-frontend-app/plan.md`
3. **Start implementation**: Run `/sp.tasks` to generate implementation tasks
4. **Follow task order**: Implement features in priority order (P1 → P2 → P3)

---

## Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Better Auth Documentation](https://better-auth.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React Documentation](https://react.dev)

---

## Support

If you encounter issues not covered in this guide:

1. Check the project's issue tracker
2. Review backend API documentation
3. Consult the team lead or senior developer
4. Check constitution and planning documents for architectural decisions

---

**Status**: ✅ Quickstart guide complete, ready for implementation
