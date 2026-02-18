import { Task } from "../types/task";

const STORAGE_KEY = "todo-app-tasks";

export const loadTasksFromStorage = (): Task[] => {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return [];
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) {
      return parsed.filter((task) => {
        return (
          task &&
          typeof task === "object" &&
          task.id &&
          task.title &&
          task.status &&
          task.createdAt
        );
      });
    }
    return [];
  } catch (error) {
    console.error("Failed to load tasks from storage:", error);
    return [];
  }
};

export const saveTasksToStorage = (tasks: Task[]): void => {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }

    const tasksToSave = tasks.map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description || "",
      status: task.status,
      createdAt: task.createdAt,
    }));

    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasksToSave));
  } catch (error) {
    console.error("Failed to save tasks to storage:", error);
    if (error instanceof DOMException && error.name === "QuotaExceededError") {
      console.error("LocalStorage quota exceeded. Please clear some space.");
    }
  }
};
