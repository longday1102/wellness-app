# Daily Task API - Quick Reference for Frontend

## Base URL
```
http://localhost:8080/api
```

## Quick Endpoint Reference

### Users
```
GET    /users                    # Get all users
GET    /users/{id}               # Get user by ID
POST   /users                    # Create user
PUT    /users/{id}               # Update user
DELETE /users/{id}               # Delete user
```

### Tasks
```
GET    /tasks                           # Get all tasks
GET    /tasks/{id}                      # Get task by ID
GET    /tasks/user/{userId}             # Get user's tasks
GET    /tasks/user/{userId}/date/{date} # Get tasks for date
GET    /tasks/user/{userId}/completed   # Get completed tasks
GET    /tasks/user/{userId}/pending     # Get pending tasks
POST   /tasks/user/{userId}             # Create task
PUT    /tasks/{id}                      # Update task
DELETE /tasks/{id}                      # Delete task
```

### Reflections
```
GET    /reflections                            # Get all reflections
GET    /reflections/{id}                       # Get reflection by ID
GET    /reflections/user/{userId}              # Get user's reflections
GET    /reflections/user/{userId}/date/{date}  # Get reflection for date
GET    /reflections/user/{userId}/range        # Get reflections in date range
POST   /reflections/user/{userId}              # Create reflection
PUT    /reflections/{id}                       # Update reflection
DELETE /reflections/{id}                       # Delete reflection
```

### Energy Assessments
```
GET    /energy                            # Get all energy assessments
GET    /energy/{id}                       # Get energy assessment by ID
GET    /energy/user/{userId}              # Get user's assessments
GET    /energy/user/{userId}/date/{date}  # Get assessment for date
GET    /energy/user/{userId}/range        # Get assessments in date range
GET    /energy/user/{userId}/average      # Get average energy level
POST   /energy/user/{userId}              # Create assessment
PUT    /energy/{id}                       # Update assessment
DELETE /energy/{id}                       # Delete assessment
```

### Health Check
```
GET    /health                           # API health status
```

## Common Query Parameters

### Date Range Queries
```
?startDate=2024-01-01&endDate=2024-01-31
```

## HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## Frontend Integration Examples

### JavaScript/TypeScript Examples

#### Create User
```javascript
const createUser = async (userData) => {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData)
  });
  return response.json();
};

// Usage
const newUser = await createUser({
  username: 'john_doe',
  email: 'john@example.com',
  fullName: 'John Doe'
});
```

#### Get User Tasks
```javascript
const getUserTasks = async (userId) => {
  const response = await fetch(`/api/tasks/user/${userId}`);
  return response.json();
};

// Get completed tasks only
const getCompletedTasks = async (userId) => {
  const response = await fetch(`/api/tasks/user/${userId}/completed`);
  return response.json();
};
```

#### Create Task
```javascript
const createTask = async (userId, taskData) => {
  const response = await fetch(`/api/tasks/user/${userId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData)
  });
  return response.json();
};

// Usage
const newTask = await createTask(1, {
  title: 'Complete documentation',
  description: 'Write API docs',
  priority: 'HIGH',
  date: '2024-01-15'
});
```

#### Update Task Status
```javascript
const markTaskCompleted = async (taskId) => {
  const response = await fetch(`/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ completed: true })
  });
  return response.json();
};
```

#### Get Energy Data with Date Range
```javascript
const getEnergyData = async (userId, startDate, endDate) => {
  const params = new URLSearchParams({
    startDate,
    endDate
  });
  const response = await fetch(`/api/energy/user/${userId}/range?${params}`);
  return response.json();
};

// Get average energy level
const getAverageEnergy = async (userId, startDate, endDate) => {
  const params = new URLSearchParams({
    startDate,
    endDate
  });
  const response = await fetch(`/api/energy/user/${userId}/average?${params}`);
  return response.json(); // Returns a number
};
```

### React Hook Examples

#### Custom Hook for User Tasks
```javascript
import { useState, useEffect } from 'react';

const useUserTasks = (userId) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/tasks/user/${userId}`);
        if (!response.ok) throw new Error('Failed to fetch tasks');
        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchTasks();
    }
  }, [userId]);

  return { tasks, loading, error };
};
```

#### Task Management Hook
```javascript
const useTaskManagement = (userId) => {
  const [tasks, setTasks] = useState([]);

  const createTask = async (taskData) => {
    const response = await fetch(`/api/tasks/user/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(taskData)
    });
    const newTask = await response.json();
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = async (taskId, updates) => {
    const response = await fetch(`/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    const updatedTask = await response.json();
    setTasks(prev => prev.map(task => 
      task.id === taskId ? updatedTask : task
    ));
    return updatedTask;
  };

  const deleteTask = async (taskId) => {
    await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  return { tasks, createTask, updateTask, deleteTask };
};
```

## Data Models Summary

### Core Types
```typescript
interface User {
  id: number;
  username: string;
  email?: string;
  fullName?: string;
  createdAt: string;
  updatedAt: string;
}

interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  date: string;
  starred: boolean;
  username: string;
  createdAt: string;
  updatedAt: string;
}

interface Reflection {
  id: number;
  content: string;
  moodRating: number; // 1-10
  productivityRating: number; // 1-10
  date: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}

interface EnergyAssessment {
  id: number;
  energyLevel: number; // 1-10
  sleepQuality: number; // 1-10
  stressLevel: number; // 1-10
  date: string;
  username: string;
  createdAt: string;
  updatedAt: string;
}
```

## Common Patterns

### Error Handling
```javascript
const handleApiCall = async (apiCall) => {
  try {
    const response = await apiCall();
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API call failed');
    }
    return response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

### Date Formatting
```javascript
// Format date for API (YYYY-MM-DD)
const formatDateForApi = (date) => {
  return date.toISOString().split('T')[0];
};

// Parse API date
const parseApiDate = (dateString) => {
  return new Date(dateString);
};
```

This quick reference should help frontend developers integrate with the updated API efficiently! 