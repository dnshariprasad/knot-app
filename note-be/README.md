# Note App - Backend

Full-stack note-taking application backend built with Node.js, Express, and MongoDB.

## Features

- **Authentication**: Sign-up, email verification, sign-in, forgot password, password reset
- **Notes Management**: Create, read, update, delete notes with multiple types (message, link, location)
- **Security**: JWT authentication, bcrypt password hashing, rate limiting, input validation
- **Email Service**: Integration with Nodemailer for email verification and password reset

## Prerequisites

- Node.js (v14+)
- MongoDB (local or remote)

## Installation

1. Clone the repository:

```bash
cd note-be
npm install
```

2. Create `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
   - Set `MONGODB_URI` to your MongoDB connection string
   - Configure email service (use Ethereal Email for development)
   - Set JWT secrets (change in production)

## Running the Server

Development mode (with auto-reload):

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server runs on `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register new user
- `GET /api/auth/verify-email` - Verify email
- `POST /api/auth/signin` - Sign in
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/refresh-token` - Refresh access token
- `POST /api/auth/logout` - Logout

### Notes (require authentication)

- `GET /api/notes` - Get paginated notes with filters
- `POST /api/notes` - Create note
- `GET /api/notes/:id` - Get single note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `POST /api/notes/:id/archive` - Archive note
- `POST /api/notes/:id/pin` - Toggle pin status

## Project Structure

```
src/
├── config/          # Configuration files (database, env)
├── middleware/      # Express middleware (auth, error, rate limiting)
├── modules/
│   ├── auth/       # Authentication module
│   └── notes/      # Notes module
├── utils/          # Utilities (tokens, email service)
├── errors/         # Custom error classes
├── app.js          # Express app setup
└── server.js       # Server entry point
```

## Email Configuration

For development:

- Use Ethereal Email (fake SMTP service) - free testing email service
- Create account at https://ethereal.email
- Update ETHEREAL_USER and ETHEREAL_PASS in .env

For production:

- Use Gmail, SendGrid, AWS SES, or other email service
- Update EMAIL_SERVICE, EMAIL_USER, EMAIL_PASSWORD in .env

## Database

MongoDB with Mongoose ODM. Collections:

- `users` - User accounts with email verification and password reset data
- `refreshtokens` - Refresh tokens for session management
- `notes` - User notes with polymorphic structure (message, link, location types)

## Security Features

- **HTTPS in Production**: Use helmet.js for security headers
- **CORS**: Configured to allow requests from frontend URL only
- **Rate Limiting**: 5 requests per 15 minutes for auth endpoints
- **Password Hashing**: bcryptjs with salt rounds 12
- **JWT**: Short-lived access tokens (15min) + long-lived refresh tokens (7 days)
- **Input Validation**: Joi schema validation
- **Email Verification**: Required before sign-in
- **Password Reset**: Invalidates all sessions

## Testing

Health check endpoint:

```bash
curl http://localhost:3000/api/health
```

## Environment Variables

See `.env.example` for all available options.

## Next Steps

1. Install dependencies: `npm install`
2. Setup MongoDB locally or use remote connection
3. Configure email service in `.env`
4. Run `npm run dev`
5. Start the frontend development server
