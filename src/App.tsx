import { useState, useEffect } from "react";
import { Task, TaskStatus } from "./types/task";
import { loadTasksFromStorage, saveTasksToStorage } from "./utils/storage";
import { Header } from "./components/Header";
import { TaskList } from "./components/TaskList";
import { AddTaskForm } from "./components/AddTaskForm";
import { EditTaskForm } from "./components/EditTaskForm";
import { FloatingActionButton } from "./components/FloatingActionButton";
import { PortfolioBadge } from "./components/PortfolioBadge";
import { FilterType } from "./components/FilterBar";
import "./styles/App.css";

type View = "list" | "add" | "edit";

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    return loadTasksFromStorage();
  });
  const [currentView, setCurrentView] = useState<View>("list");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  useEffect(() => {
    saveTasksToStorage(tasks);
  }, [tasks]);

  const handleAddTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
    setCurrentView("list");
  };

  const handleUpdateTask = (
    taskId: string,
    title: string,
    description: string,
    status: TaskStatus,
  ) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, title, description, status } : task,
      ),
    );
    setCurrentView("list");
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setCurrentView("edit");
  };

  const handleStatusChange = (taskId: string, status: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === taskId ? { ...task, status } : task)),
    );
  };

  const handleCancel = () => {
    setCurrentView("list");
    setEditingTask(null);
  };

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggingTaskId(task.id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggingTaskId(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent, targetStatus: TaskStatus) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggingTaskId) return;

    const draggedTask = tasks.find((t) => t.id === draggingTaskId);
    if (!draggedTask || draggedTask.status === targetStatus) {
      setDraggingTaskId(null);
      return;
    }

    setTasks((prev) =>
      prev.map((task) =>
        task.id === draggingTaskId ? { ...task, status: targetStatus } : task,
      ),
    );
    setDraggingTaskId(null);
  };

  if (currentView === "add") {
    return <AddTaskForm onCancel={handleCancel} onAdd={handleAddTask} />;
  }

  if (currentView === "edit" && editingTask) {
    return (
      <EditTaskForm
        task={editingTask}
        onCancel={handleCancel}
        onUpdate={handleUpdateTask}
      />
    );
  }

  return (
    <div className="app">
      <Header title="TO-DO APP" />
      <TaskList
        tasks={tasks}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onEdit={handleEditTask}
        onDelete={handleDeleteTask}
        onStatusChange={handleStatusChange}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        draggingTaskId={draggingTaskId}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
      />
      <FloatingActionButton onClick={() => setCurrentView("add")} />
      {currentView === "list" && <PortfolioBadge />}
    </div>
  );
}

export default App;
