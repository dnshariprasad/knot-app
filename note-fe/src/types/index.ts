// Auth types
export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

export interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Note types
export interface NoteMessage {
  type: "message";
  title: string;
  body: string;
  tags: string[];
}

export interface NoteLink {
  type: "link";
  title: string;
  url: string;
  body: string;
  tags: string[];
}

export interface NoteLocation {
  type: "location";
  title: string;
  body: string;
  address: string;
  tags: string[];
}

export interface NoteDate {
  type: "date";
  title: string;
  targetDate: string;
  body?: string;
  tags: string[];
}

export interface NoteIds {
  type: "ids";
  title: string;
  referenceId: string;
  body?: string;
  tags: string[];
}

export type Note = (NoteMessage | NoteLink | NoteLocation | NoteDate | NoteIds) & {
  _id: string;
  userId: string;
  isPinned: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
};

export interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  loading: boolean;
  error: string | null;
  filters: {
    type?: string;
    tag?: string;
    isPinned?: boolean;
    isArchived?: boolean;
    search?: string;
  };
  pagination: {
    current: number;
    total: number;
    pages: number;
    limit: number;
  };
}

// API Request/Response types
export interface SignUpRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface SignInResponse {
  accessToken: string;
  user: AuthUser;
}

export interface VerifyEmailRequest {
  token: string;
  email: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  email: string;
  newPassword: string;
  confirmPassword: string;
}

export interface CreateNoteRequest {
  type: "message" | "link" | "location" | "date" | "ids";
  title: string;
  tags?: string[];
  body?: string;
  url?: string;
  coordinates?: { latitude: number; longitude: number };
  address?: string;
  targetDate?: string;
  referenceId?: string;
}

export interface UpdateNoteRequest {
  title?: string;
  tags?: string[];
  body?: string;
  url?: string;
  coordinates?: { latitude: number; longitude: number };
  address?: string;
  targetDate?: string;
  referenceId?: string;
  isPinned?: boolean;
  isArchived?: boolean;
}
