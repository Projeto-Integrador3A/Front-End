import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchTasks();
    } else {
      setTasks([]);
    }
  }, [user]);

  const fetchTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      console.log('Erro ao buscar tarefas:', err);
    }
  };

  const addTask = async (task) => {
    try {
      const response = await api.post('/tasks', {
        title: task.title,
        description: '',
        date: task.date,
      });
      setTasks((prev) => [response.data, ...prev]);
    } catch (err) {
      console.log('Erro ao adicionar tarefa:', err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const task = tasks.find((t) => t.id === id);
      const response = await api.put(`/tasks/${id}`, {
        title: task.title,
        description: task.description,
        completed: !task.completed,
      });
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? response.data : t))
      );
    } catch (err) {
      console.log('Erro ao atualizar tarefa:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.log('Erro ao deletar tarefa:', err);
    }
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, toggleTask, deleteTask, fetchTasks }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}