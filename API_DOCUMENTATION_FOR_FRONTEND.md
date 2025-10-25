# Daily Task API Documentation for Frontend Integration

## Base URL
```
http://localhost:8080/api
```

## Authentication
Currently, no authentication is required. All endpoints are open.

## Common Response Format

### Success Response
All successful responses return JSON data with appropriate HTTP status codes.

### Error Response
```json
{
  "timestamp": "2024-01-01T10:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/users"
}
```

---

## User Management

### User DTO Models

#### UserResponse
```typescript
interface UserResponse {
  id: number;
  username: string;
  email?: string;
  fullName?: string;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}
```

#### CreateUserRequest
```typescript
interface CreateUserRequest {
  username: string; // Required, 3-255 characters
  email?: string; // Optional, valid email format
  fullName?: string; // Optional, max 255 characters
}
```

#### UpdateUserRequest
```typescript
interface UpdateUserRequest {
  username?: string; // Optional, 3-255 characters
  email?: string; // Optional, valid email format
  fullName?: string; // Optional, max 255 characters
}
```

### User Endpoints

#### GET /users
**Description:** Get all users
**Response:** `UserResponse[]`
```json
[
  {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "fullName": "John Doe",
    "createdAt": "2024-01-01T10:00:00",
    "updatedAt": "2024-01-01T10:00:00"
  }
]
```

#### GET /users/{id}
**Description:** Get user by ID
**Parameters:** 
- `id` (path): User ID
**Response:** `UserResponse`
**Status Codes:**
- 200: Success
- 404: User not found

#### POST /users
**Description:** Create new user
**Request Body:** `CreateUserRequest`
**Response:** `UserResponse`
**Status Codes:**
- 201: User created successfully
- 400: Validation error

**Example Request:**
```json
{
  "username": "jane_doe",
  "email": "jane@example.com",
  "fullName": "Jane Doe"
}
```

#### PUT /users/{id}
**Description:** Update user
**Parameters:**
- `id` (path): User ID
**Request Body:** `UpdateUserRequest`
**Response:** `UserResponse`
**Status Codes:**
- 200: User updated successfully
- 404: User not found
- 400: Validation error

**Example Request:**
```json
{
  "email": "newemail@example.com",
  "fullName": "Jane Smith"
}
```

#### DELETE /users/{id}
**Description:** Delete user
**Parameters:**
- `id` (path): User ID
**Status Codes:**
- 200: User deleted successfully
- 404: User not found

---

## Task Management

### Task DTO Models

#### TaskResponse
```typescript
interface TaskResponse {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  date: string; // YYYY-MM-DD format
  starred: boolean;
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}
```

#### CreateTaskRequest
```typescript
interface CreateTaskRequest {
  title: string; // Required
  description?: string; // Optional
  priority: 'LOW' | 'MEDIUM' | 'HIGH'; // Required
  date: string; // Required, YYYY-MM-DD format
}
```

#### UpdateTaskRequest
```typescript
interface UpdateTaskRequest {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  starred?: boolean;
}
```

### Task Endpoints

#### GET /tasks
**Description:** Get all tasks
**Response:** `TaskResponse[]`

#### GET /tasks/{id}
**Description:** Get task by ID
**Parameters:** 
- `id` (path): Task ID
**Response:** `TaskResponse`
**Status Codes:**
- 200: Success
- 404: Task not found

#### GET /tasks/user/{userId}
**Description:** Get all tasks for a user (ordered by creation date, newest first)
**Parameters:**
- `userId` (path): User ID
**Response:** `TaskResponse[]`

#### GET /tasks/user/{userId}/date/{date}
**Description:** Get tasks for a user on specific date
**Parameters:**
- `userId` (path): User ID
- `date` (path): Date in YYYY-MM-DD format
**Response:** `TaskResponse[]`

#### GET /tasks/user/{userId}/completed
**Description:** Get completed tasks for a user
**Parameters:**
- `userId` (path): User ID
**Response:** `TaskResponse[]`

#### GET /tasks/user/{userId}/pending
**Description:** Get pending (incomplete) tasks for a user
**Parameters:**
- `userId` (path): User ID
**Response:** `TaskResponse[]`

#### POST /tasks/user/{userId}
**Description:** Create new task for a user
**Parameters:**
- `userId` (path): User ID
**Request Body:** `CreateTaskRequest`
**Response:** `TaskResponse`
**Status Codes:**
- 201: Task created successfully
- 400: Validation error
- 404: User not found

**Example Request:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive API docs",
  "priority": "HIGH",
  "date": "2024-01-15"
}
```

#### PUT /tasks/{id}
**Description:** Update task
**Parameters:**
- `id` (path): Task ID
**Request Body:** `UpdateTaskRequest`
**Response:** `TaskResponse`
**Status Codes:**
- 200: Task updated successfully
- 404: Task not found
- 400: Validation error

**Example Request:**
```json
{
  "completed": true,
  "starred": true
}
```

#### DELETE /tasks/{id}
**Description:** Delete task
**Parameters:**
- `id` (path): Task ID
**Status Codes:**
- 200: Task deleted successfully
- 404: Task not found

---

## Reflection Management

### Reflection DTO Models

#### ReflectionResponse
```typescript
interface ReflectionResponse {
  id: number;
  content: string;
  moodRating: number; // 1-10 scale
  productivityRating: number; // 1-10 scale
  date: string; // YYYY-MM-DD format
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}
```

#### CreateReflectionRequest
```typescript
interface CreateReflectionRequest {
  content: string; // Required
  moodRating: number; // Required, 1-10
  productivityRating: number; // Required, 1-10
  date: string; // Required, YYYY-MM-DD format
}
```

#### UpdateReflectionRequest
```typescript
interface UpdateReflectionRequest {
  content?: string;
  moodRating?: number; // 1-10
  productivityRating?: number; // 1-10
}
```

### Reflection Endpoints

#### GET /reflections
**Description:** Get all reflections
**Response:** `ReflectionResponse[]`

#### GET /reflections/{id}
**Description:** Get reflection by ID
**Parameters:** 
- `id` (path): Reflection ID
**Response:** `ReflectionResponse`
**Status Codes:**
- 200: Success
- 404: Reflection not found

#### GET /reflections/user/{userId}
**Description:** Get all reflections for a user (ordered by date, newest first)
**Parameters:**
- `userId` (path): User ID
**Response:** `ReflectionResponse[]`

#### GET /reflections/user/{userId}/date/{date}
**Description:** Get reflection for a user on specific date
**Parameters:**
- `userId` (path): User ID
- `date` (path): Date in YYYY-MM-DD format
**Response:** `ReflectionResponse`
**Status Codes:**
- 200: Success
- 404: No reflection found for that date

#### GET /reflections/user/{userId}/range
**Description:** Get reflections for a user within date range
**Parameters:**
- `userId` (path): User ID
- `startDate` (query): Start date in YYYY-MM-DD format
- `endDate` (query): End date in YYYY-MM-DD format
**Response:** `ReflectionResponse[]`

**Example:** `/reflections/user/1/range?startDate=2024-01-01&endDate=2024-01-31`

#### POST /reflections/user/{userId}
**Description:** Create new reflection for a user
**Parameters:**
- `userId` (path): User ID
**Request Body:** `CreateReflectionRequest`
**Response:** `ReflectionResponse`
**Status Codes:**
- 201: Reflection created successfully
- 400: Validation error
- 404: User not found

**Example Request:**
```json
{
  "content": "Had a productive day working on the new features. Feeling motivated!",
  "moodRating": 8,
  "productivityRating": 9,
  "date": "2024-01-15"
}
```

#### PUT /reflections/{id}
**Description:** Update reflection
**Parameters:**
- `id` (path): Reflection ID
**Request Body:** `UpdateReflectionRequest`
**Response:** `ReflectionResponse`
**Status Codes:**
- 200: Reflection updated successfully
- 404: Reflection not found
- 400: Validation error

#### DELETE /reflections/{id}
**Description:** Delete reflection
**Parameters:**
- `id` (path): Reflection ID
**Status Codes:**
- 200: Reflection deleted successfully
- 404: Reflection not found

---

## Energy Assessment Management

### Energy Assessment DTO Models

#### EnergyAssessmentResponse
```typescript
interface EnergyAssessmentResponse {
  id: number;
  energyLevel: number; // 1-10 scale
  sleepQuality: number; // 1-10 scale
  stressLevel: number; // 1-10 scale
  date: string; // YYYY-MM-DD format
  username: string; // Associated user's username
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
}
```

#### CreateEnergyAssessmentRequest
```typescript
interface CreateEnergyAssessmentRequest {
  energyLevel: number; // Required, 1-10
  sleepQuality: number; // Required, 1-10
  stressLevel: number; // Required, 1-10
  date: string; // Required, YYYY-MM-DD format
}
```

#### UpdateEnergyAssessmentRequest
```typescript
interface UpdateEnergyAssessmentRequest {
  energyLevel?: number; // 1-10
  sleepQuality?: number; // 1-10
  stressLevel?: number; // 1-10
}
```

### Energy Assessment Endpoints

#### GET /energy
**Description:** Get all energy assessments
**Response:** `EnergyAssessmentResponse[]`

#### GET /energy/{id}
**Description:** Get energy assessment by ID
**Parameters:** 
- `id` (path): Energy assessment ID
**Response:** `EnergyAssessmentResponse`
**Status Codes:**
- 200: Success
- 404: Energy assessment not found

#### GET /energy/user/{userId}
**Description:** Get all energy assessments for a user (ordered by date, newest first)
**Parameters:**
- `userId` (path): User ID
**Response:** `EnergyAssessmentResponse[]`

#### GET /energy/user/{userId}/date/{date}
**Description:** Get energy assessment for a user on specific date
**Parameters:**
- `userId` (path): User ID
- `date` (path): Date in YYYY-MM-DD format
**Response:** `EnergyAssessmentResponse`
**Status Codes:**
- 200: Success
- 404: No assessment found for that date

#### GET /energy/user/{userId}/range
**Description:** Get energy assessments for a user within date range
**Parameters:**
- `userId` (path): User ID
- `startDate` (query): Start date in YYYY-MM-DD format
- `endDate` (query): End date in YYYY-MM-DD format
**Response:** `EnergyAssessmentResponse[]`

**Example:** `/energy/user/1/range?startDate=2024-01-01&endDate=2024-01-31`

#### GET /energy/user/{userId}/average
**Description:** Get average energy level for a user within date range
**Parameters:**
- `userId` (path): User ID
- `startDate` (query): Start date in YYYY-MM-DD format
- `endDate` (query): End date in YYYY-MM-DD format
**Response:** `number` (average energy level)

**Example:** `/energy/user/1/average?startDate=2024-01-01&endDate=2024-01-31`
**Response:** `7.5`

#### POST /energy/user/{userId}
**Description:** Create new energy assessment for a user
**Parameters:**
- `userId` (path): User ID
**Request Body:** `CreateEnergyAssessmentRequest`
**Response:** `EnergyAssessmentResponse`
**Status Codes:**
- 201: Energy assessment created successfully
- 400: Validation error
- 404: User not found

**Example Request:**
```json
{
  "energyLevel": 8,
  "sleepQuality": 7,
  "stressLevel": 3,
  "date": "2024-01-15"
}
```

#### PUT /energy/{id}
**Description:** Update energy assessment
**Parameters:**
- `id` (path): Energy assessment ID
**Request Body:** `UpdateEnergyAssessmentRequest`
**Response:** `EnergyAssessmentResponse`
**Status Codes:**
- 200: Energy assessment updated successfully
- 404: Energy assessment not found
- 400: Validation error

#### DELETE /energy/{id}
**Description:** Delete energy assessment
**Parameters:**
- `id` (path): Energy assessment ID
**Status Codes:**
- 200: Energy assessment deleted successfully
- 404: Energy assessment not found

---

## Health Check

#### GET /health
**Description:** Check API health status
**Response:**
```json
{
  "status": "UP",
  "timestamp": "2024-01-01T10:00:00",
  "message": "Daily Task API is running"
}
```

---

## Frontend Integration Notes

### Date Handling
- All dates are in YYYY-MM-DD format (e.g., "2024-01-15")
- Timestamps are in ISO 8601 format (e.g., "2024-01-01T10:00:00")

### Error Handling
- Always check HTTP status codes
- Parse error messages from response body
- Handle 404 errors gracefully for missing resources

### Validation Rules
- Username: 3-255 characters, required for creation
- Email: Valid email format when provided
- Ratings: 1-10 scale for mood, productivity, energy, sleep quality, and stress
- Priority: Must be 'LOW', 'MEDIUM', or 'HIGH'

### Recommended Frontend TypeScript Types
```typescript
// Create a types file with all the interfaces above
// Import and use these types for better type safety
import { UserResponse, CreateUserRequest, TaskResponse, etc. } from './types/api';
```

### CORS
- All endpoints support CORS with `origins = "*"`
- Safe for local development and testing

### Performance Tips
- Use specific endpoints (e.g., `/tasks/user/{userId}/completed`) instead of filtering on frontend
- Utilize date range queries for analytics features
- Cache user data when possible to reduce API calls 