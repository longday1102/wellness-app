// fe/src/hooks/useTasks.ts
import { useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import * as api from '../services/apiService';
import { showToast } from '../utils/toast';

export function useTasks(userId: number, date: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const fetchedTasks = await api.getTasksForDate(userId, date);
      setTasks(fetchedTasks || []);
    } catch (error) {
      console.error("Failed to load tasks:", error);
      showToast.error("Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }, [userId, date]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (title: string) => {
    try {
      const newTask = await api.createTask(userId, { title, date });
      setTasks(prevTasks => [...prevTasks, newTask]);
    } catch (error) {
      console.error("Failed to create task:", error);
      showToast.error("Could not create task.");
    }
  };

  const editTask = async (taskId: number, newTitle: string) => {
    try {
      const updatedTask = await api.updateTask(taskId, { title: newTitle });
      setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? updatedTask : t));
    } catch (error) {
      console.error("Failed to update task:", error);
      showToast.error("Could not update task.");
    }
  };

  const deleteTask = async (taskId: number) => {
    try {
      await api.deleteTask(taskId);
      setTasks(prevTasks => prevTasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error("Failed to delete task:", error);
      showToast.error("Could not delete task.");
    }
  };

  const toggleTask = async (taskId: number) => {
    const taskToToggle = tasks.find(t => t.id === taskId);
    if (!taskToToggle) return;

    try {
      const updatedTask = await api.updateTask(taskId, { completed: !taskToToggle.completed });
      setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? updatedTask : t));
    } catch (error) {
      console.error("Failed to update task status:", error);
      showToast.error("Could not update task status.");
    }
  };

  const toggleStar = async (taskId: number) => {
    const taskToToggle = tasks.find(t => t.id === taskId);
    if (!taskToToggle) return;

    try {
      const updatedTask = await api.updateTask(taskId, { starred: !taskToToggle.starred });
      setTasks(prevTasks => prevTasks.map(t => t.id === taskId ? updatedTask : t));
    } catch (error) {
      console.error("Failed to update task status:", error);
      showToast.error("Could not update task status.");
    }
  };

  return { tasks, loading, addTask, editTask, deleteTask, toggleTask, toggleStar };
}