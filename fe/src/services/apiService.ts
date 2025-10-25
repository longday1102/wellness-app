// fe/src/services/apiService.ts

import { Reflection, Task, EnergyAssessment } from "../types";

const API_BASE_URL = "http://127.0.0.1:8080/api";
// Hardcode username và userId để test, sau này sẽ thay bằng hệ thống xác thực
const MOCK_USERNAME = "testuser1";
export const MOCK_USER_ID = 1;

// === HÀM XỬ LÝ CHUNG ===
async function handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 204 || response.headers.get("content-length") === "0") {
        return Promise.resolve(undefined as T);
    }

    const data = await response.json();

    if (!response.ok) {
        const message = data.message || `An error occurred: ${response.statusText}`;
        console.error("API Error Response:", data);
        throw new Error(message);
    }
    return data;
}

// === TASK API ===
export const getTasksForDate = async (userId: number, date: string): Promise<Task[]> => {
    const response = await fetch(`${API_BASE_URL}/tasks/user/${userId}/date/${date}`);
    return handleResponse<Task[]>(response);
};

export const createTask = async (userId: number, taskData: { title: string; date: string }): Promise<Task> => {
    const body = { ...taskData, username: MOCK_USERNAME };
    const response = await fetch(`${API_BASE_URL}/tasks/user/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return handleResponse<Task>(response);
};

export const updateTask = async (taskId: number, updates: Partial<Omit<Task, "id" | "date" | "username">>): Promise<Task> => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
    });
    return handleResponse<Task>(response);
};

export const deleteTask = async (taskId: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: "DELETE",
    });
    return handleResponse<void>(response);
};


// === REFLECTION & ENERGY API ===
export const getReflectionForDate = async (userId: number, date: string): Promise<Reflection | null> => {
    const response = await fetch(`${API_BASE_URL}/reflections/user/${userId}/date/${date}`);
    if (response.status === 404) {
        return null;
    }
    return handleResponse<Reflection>(response);
};

export const upsertReflection = async (userId: number, reflectionData: { date: string; energyRating: number; reflectionText: string; }): Promise<Reflection> => {
    const body = { ...reflectionData, username: MOCK_USERNAME };
    const response = await fetch(`${API_BASE_URL}/reflections/user/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return handleResponse<Reflection>(response);
};

export const getEnergyForDate = async (userId: number, date: string): Promise<EnergyAssessment | null> => {
    const response = await fetch(`${API_BASE_URL}/energy/user/${userId}/date/${date}`);
    if (response.status === 404) {
        return null;
    }
    return handleResponse<EnergyAssessment>(response);
};

export const upsertEnergy = async (userId: number, energyData: { date: string; energyLevel: number }): Promise<EnergyAssessment> => {
    const body = { ...energyData, username: MOCK_USERNAME };
    const response = await fetch(`${API_BASE_URL}/energy/user/${userId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return handleResponse<EnergyAssessment>(response);
};