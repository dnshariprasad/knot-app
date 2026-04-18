# Note App - Frontend

React + TypeScript frontend for note-taking application using Redux Saga for state management and Styled Components for styling.

## Features

- **Authentication**: Sign-up with email verification, sign-in, forgot password, password reset
- **Notes Management**: Create, read, update, delete notes with 3 types (message, link, location)
- **State Management**: Redux + Redux Saga for predictable state and async actions
- **Styling**: Styled Components for component-scoped CSS
- **Type Safety**: Full TypeScript support
- **HTTP Client**: Axios with interceptors for authentication

## Prerequisites

- Node.js (v14+)
- npm or yarn

## Installation

1. Clone the repository:

```bash
cd note-fe
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Update `.env` with your configuration:

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## Running the App

Development mode:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

App runs on `http://localhost:5173`

## Project Structure

```
src/
├── app/
│   ├── store.ts          # Redux store configuration
│   ├── hooks.ts          # Pre-typed useAppDispatch/useAppSelector
│   └── rootSaga.ts       # Root Redux Saga
├── features/
│   ├── auth/
│   │   ├── authSlice.ts      # Redux slice for auth state
│   │   └── authSaga.ts       # Redux Saga for auth async actions
│   └── notes/
│       ├── notesSlice.ts     # Redux slice for notes state
│       └── notesSaga.ts      # Redux Saga for notes async actions
├── services/
│   ├── api.ts            # Axios instance with interceptors
│   ├── authService.ts    # API calls for authentication
│   └── noteService.ts    # API calls for notes
├── types/
│   └── index.ts          # TypeScript type definitions
├── styles/
│   ├── globals.ts        # Global styles and theme
│   ├── mixins.ts         # Styled-components utilities
│   ├── components.ts     # Common styled components
│   └── layout.ts         # Layout styled components
├── App.tsx              # Main app with routing
└── main.tsx            # React entry point
```

## Tech Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Redux Toolkit**: State management
- **Redux Saga**: Async action handling
- **Styled Components**: CSS-in-JS styling
- **Axios**: HTTP client
- **React Router**: Client-side routing
- **Vite**: Build tool and dev server
- **Zod**: Runtime type validation (ready to integrate)

## Redux Architecture

### Store Structure

```typescript
{
  auth: {
    user: AuthUser | null,
    accessToken: string | null,
    isAuthenticated: boolean,
    loading: boolean,
    error: string | null
  },
  notes: {
    notes: Note[],
    selectedNote: Note | null,
    loading: boolean,
    error: string | null,
    filters: {...},
    pagination: {...}
  }
}
```

### Auth Flow

1. User submits sign-up form
2. `signUpRequested` action dispatched
3. Redux Saga intercepts, calls `authService.signUp()`
4. On success: `signUpSuccess` → reducer updates state
5. On error: `signUpError` → reducer updates error state
6. Component subscribes to state via selectors

### Async Patterns

- Uses `takeLatest` to cancel previous requests if new ones come in
- Centralized error handling through selectors
- Access token stored in localStorage
- Automatic 401 redirect when token expires

## Authentication

- **Access Token**: JWT stored in localStorage (15-minute expiration)
- **Refresh Token**: HTTP-only cookie (7-day expiration, handled by backend)
- **Protected Routes**: Redirect to /login if not authenticated
- **Interceptors**: Automatically attach token to requests

## Note Types

1. **Message**: text-based note with title, message, and tags
2. **Link**: URL with title, description, and tags
3. **Location**: coordinates-based with address and tags

## API Integration

All API calls go through Redux Saga:

- Service layer makes HTTP requests
- Saga handles async logic
- Reducer updates state
- Component selectors query state

## Styling

Global theme defined in `globals.ts`:

- Colors, spacing, typography
- Common breakpoints for responsive design
- Transition timings

Styled Component utilities in `mixins.ts`:

- Flexbox helpers
- Typography utilities
- Media query shortcuts

## Development Tips

1. **Redux DevTools**: Install Redux DevTools browser extension to debug state/actions/sagas
2. **Hot Reload**: Changes auto-reload in browser
3. **Type Support**: TypeScript catches errors at compile time
4. **Server Proxy**: `vite.config.ts` proxies `/api` to backend

## Environment Variables

```
VITE_API_BASE_URL=http://localhost:3000/api
```

## Next Steps

1. Install dependencies: `npm install`
2. Start backend: `cd ../note-be && npm run dev`
3. Start frontend: `npm run dev`
4. Create account at http://localhost:5173/signup
5. Verify email from Ethereal Email
6. Sign in and start creating notes!

## Connecting to Backend

Ensure backend is running on `http://localhost:3000` before starting frontend.

API requests are made through `axios` instance configured in `src/services/api.ts` which:

- Sets base URL from `.env` (defaults to localhost:3000/api)
- Includes auth token in all requests
- Handles 401 errors with automatic logout
- Supports credentials for cookie-based refresh tokens
