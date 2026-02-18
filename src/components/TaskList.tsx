import React, { useMemo } from "react";
import { Task, TaskStatus } from "../types/task";
import { SearchBar } from "./SearchBar";
import { FilterBar, FilterType } from "./FilterBar";
import { TaskCategory } from "./TaskCategory";
import "../styles/TaskList.css";

interface TaskListProps {
  tasks: Task[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
  onDragStart?: (e: React.DragEvent, task: Task) => void;
  onDragEnd?: () => void;
  onDragOver?: (e: React.DragEvent) => void;
  onDrop?: (e: React.DragEvent, targetStatus: TaskStatus) => void;
  draggingTaskId?: string | null;
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  searchQuery,
  onSearchChange,
  onEdit,
  onDelete,
  onStatusChange,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  draggingTaskId,
  activeFilter,
  onFilterChange,
}) => {
  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (activeFilter === "completed") {
      result = result.filter((task) => task.status === "Completed");
    } else if (activeFilter === "incomplete") {
      result = result.filter((task) => task.status !== "Completed");
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (task) =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query),
      );
    }

    return result;
  }, [tasks, searchQuery, activeFilter]);

  const tasksByStatus = useMemo(() => {
    const grouped: Record<TaskStatus, Task[]> = {
      "In Progress": [],
      Pending: [],
      Completed: [],
    };

    filteredTasks.forEach((task) => {
      grouped[task.status].push(task);
    });

    return grouped;
  }, [filteredTasks]);

  const shouldShowCategory = (status: TaskStatus): boolean => {
    if (activeFilter === "all") return true;
    if (activeFilter === "completed") return status === "Completed";
    if (activeFilter === "incomplete") return status !== "Completed";
    return true;
  };

  return (
    <div className="task-list">
      <SearchBar value={searchQuery} onChange={onSearchChange} />
      <FilterBar activeFilter={activeFilter} onFilterChange={onFilterChange} />
      <div className="task-list-content">
        {shouldShowCategory("In Progress") && (
          <TaskCategory
            title="In Progress"
            tasks={tasksByStatus["In Progress"]}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDragOver={onDragOver}
            onDrop={onDrop}
            draggingTaskId={draggingTaskId}
          />
        )}
        {shouldShowCategory("Pending") && (
          <TaskCategory
            title="Pending"
            tasks={tasksByStatus["Pending"]}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDragOver={onDragOver}
            onDrop={onDrop}
            draggingTaskId={draggingTaskId}
          />
        )}
        {shouldShowCategory("Completed") && (
          <TaskCategory
            title="Completed"
            tasks={tasksByStatus["Completed"]}
            onEdit={onEdit}
            onDelete={onDelete}
            onStatusChange={onStatusChange}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onDragOver={onDragOver}
            onDrop={onDrop}
            draggingTaskId={draggingTaskId}
          />
        )}
      </div>
    </div>
  );
};
