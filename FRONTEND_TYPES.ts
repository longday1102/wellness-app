// TypeScript Type Definitions for Daily Task API
// Copy this file to your frontend project for better type safety

// ===== USER TYPES =====

export interface UserResponse {
  id: number;
  username: string;
  email?: string;
  fullName?: string;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}

export interface CreateUserRequest {
  username: string; // Required, 3-255 characters
  email?: string; // Optional, valid email format
  fullName?: string; // Optional, max 255 characters
}

export interface UpdateUserRequest {
  username?: string; // Optional, 3-255 characters
  email?: string; // Optional, valid email format
  fullName?: string; // Optional, max 255 characters
}

// ===== TASK TYPES =====

export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';

export interface TaskResponse {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  date: string; // YYYY-MM-DD format
  starred: boolean;
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}

export interface CreateTaskRequest {
  title: string; // Required
  description?: string; // Optional
  priority: TaskPriority; // Required
  date: string; // Required, YYYY-MM-DD format
}

export interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: TaskPriority;
  starred?: boolean;
}

// ===== REFLECTION TYPES =====

export interface ReflectionResponse {
  id: number;
  content: string;
  moodRating: number; // 1-10 scale
  productivityRating: number; // 1-10 scale
  date: string; // YYYY-MM-DD format
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}

export interface CreateReflectionRequest {
  content: string; // Required
  moodRating: number; // Required, 1-10
  productivityRating: number; // Required, 1-10
  date: string; // Required, YYYY-MM-DD format
}

export interface UpdateReflectionRequest {
  content?: string;
  moodRating?: number; // 1-10
  productivityRating?: number; // 1-10
}

// ===== ENERGY ASSESSMENT TYPES =====

export interface EnergyAssessmentResponse {
  id: number;
  energyLevel: number; // 1-10 scale
  sleepQuality: number; // 1-10 scale
  stressLevel: number; // 1-10 scale
  date: string; // YYYY-MM-DD format
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}

export interface CreateEnergyAssessmentRequest {
  energyLevel: number; // Required, 1-10
  sleepQuality: number; // Required, 1-10
  stressLevel: number; // Required, 1-10
  date: string; // Required, YYYY-MM-DD format
}

export interface UpdateEnergyAssessmentRequest {
  energyLevel?: number; // 1-10
  sleepQuality?: number; // 1-10
  stressLevel?: number; // 1-10
}

// ===== HEALTH CHECK TYPE =====

export interface HealthResponse {
  status: string;
  timestamp: string;
  message: string;
}

// ===== API ERROR TYPE =====

export interface ApiError {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
}

// ===== UTILITY TYPES =====

export type DateString = string; // YYYY-MM-DD format
export type ISODateString = string; // ISO 8601 format

// Rating scale (1-10)
export type Rating = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

// ===== API RESPONSE WRAPPER =====

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

// ===== PAGINATION TYPES (for future use) =====

export interface PaginationRequest {
  page: number;
  size: number;
  sort?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// ===== API CLIENT TYPES =====

export interface ApiClientConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

// ===== FORM VALIDATION TYPES =====

export interface ValidationError {
  field: string;
  message: string;
}

export interface FormErrors {
  [key: string]: string | undefined;
}

// ===== DATE RANGE TYPES =====

export interface DateRange {
  startDate: DateString;
  endDate: DateString;
}

// ===== ANALYTICS TYPES =====

export interface EnergyAnalytics {
  averageEnergyLevel: number;
  averageSleepQuality: number;
  averageStressLevel: number;
  period: DateRange;
}

export interface TaskAnalytics {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  period: DateRange;
}

export interface ProductivityAnalytics {
  averageMoodRating: number;
  averageProductivityRating: number;
  totalReflections: number;
  period: DateRange;
}

// ===== DASHBOARD TYPES =====

export interface DashboardData {
  user: UserResponse;
  todayTasks: TaskResponse[];
  todayReflection?: ReflectionResponse;
  todayEnergyAssessment?: EnergyAssessmentResponse;
  recentTasks: TaskResponse[];
  taskAnalytics: TaskAnalytics;
  energyAnalytics: EnergyAnalytics;
  productivityAnalytics: ProductivityAnalytics;
}

// ===== FILTER TYPES =====

export interface TaskFilters {
  completed?: boolean;
  priority?: TaskPriority;
  starred?: boolean;
  dateRange?: DateRange;
}

export interface ReflectionFilters {
  moodRating?: {
    min?: number;
    max?: number;
  };
  productivityRating?: {
    min?: number;
    max?: number;
  };
  dateRange?: DateRange;
}

export interface EnergyFilters {
  energyLevel?: {
    min?: number;
    max?: number;
  };
  dateRange?: DateRange;
}

// ===== CHART DATA TYPES =====

export interface ChartDataPoint {
  date: DateString;
  value: number;
  label?: string;
}

export interface MultiSeriesChartData {
  date: DateString;
  [key: string]: number | string;
}

// ===== EXPORT TYPES =====

export interface ExportOptions {
  format: 'json' | 'csv' | 'pdf';
  dateRange: DateRange;
  includeTypes: ('tasks' | 'reflections' | 'energy')[];
}

// ===== THEME TYPES =====

export interface ThemeConfig {
  mode: 'light' | 'dark';
  primaryColor: string;
  accentColor: string;
}

// ===== USER PREFERENCES =====

export interface UserPreferences {
  theme: ThemeConfig;
  timezone: string;
  dateFormat: string;
  notifications: {
    taskReminders: boolean;
    dailyReflection: boolean;
    energyAssessment: boolean;
  };
}

// ===== HOOK RETURN TYPES =====

export interface UseApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export interface UseMutationResponse<T, P> {
  mutate: (params: P) => Promise<T>;
  loading: boolean;
  error: string | null;
}

// ===== CONTEXT TYPES =====

export interface AuthContext {
  user: UserResponse | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

// All types are available as named exports
// Usage: import { UserResponse, TaskResponse, etc. } from './types'; 