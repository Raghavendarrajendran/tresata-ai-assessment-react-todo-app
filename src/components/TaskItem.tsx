import React, { useState, useEffect, useRef } from "react";
import { Task, TaskStatus } from "../types/task";
import { formatDate } from "../utils/date";
import "../styles/TaskItem.css";

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onStatusChange?: (taskId: string, status: TaskStatus) => void;
  onDragStart?: (e: React.DragEvent, task: Task) => void;
  onDragEnd?: () => void;
  isDragging?: boolean;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onDragStart,
  onDragEnd,
  isDragging,
}) => {
  const [showActions, setShowActions] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const prevTaskRef = useRef<Task>(task);

  useEffect(() => {
    if (prevTaskRef.current.id === task.id) {
      const prevTask = prevTaskRef.current;
      const hasChanged =
        prevTask.title !== task.title ||
        prevTask.description !== task.description ||
        prevTask.status !== task.status;

      if (hasChanged) {
        setIsUpdating(true);
        const timer = setTimeout(() => setIsUpdating(false), 600);
        return () => clearTimeout(timer);
      }
    }
    prevTaskRef.current = task;
  }, [task]);

  const getStatusColor = (status: TaskStatus): string => {
    switch (status) {
      case "Pending":
        return "var(--status-pending)";
      case "In Progress":
        return "var(--status-in-progress)";
      case "Completed":
        return "var(--status-completed)";
      default:
        return "var(--status-pending)";
    }
  };

  const getInitial = (title: string): string => {
    return title.charAt(0).toUpperCase();
  };

  const isCompleted = task.status === "Completed";

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", task.id);
    if (onDragStart) {
      onDragStart(e, task);
    }
  };

  const handleDragEnd = () => {
    if (onDragEnd) {
      onDragEnd();
    }
  };

  return (
    <div
      className={`task-item ${isCompleted ? "completed" : ""} ${isDragging ? "dragging" : ""} ${isUpdating ? "updating" : ""}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="task-item-avatar">{getInitial(task.title)}</div>
      <div className="task-item-content">
        <div className="task-item-header">
          <h3 className={`task-item-title ${isCompleted ? "completed" : ""}`}>
            {task.title}
          </h3>
          <div className="task-item-status">
            <span
              className="task-status-dot"
              style={{ backgroundColor: getStatusColor(task.status) }}
            />
            <span className="task-status-text">{task.status}</span>
          </div>
        </div>
        <p className="task-item-description">{task.description}</p>
        <p className="task-item-date">{formatDate(task.createdAt)}</p>
      </div>
      {showActions && (
        <div className="task-item-actions">
          <button
            className="task-action-button"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.3333 2.00001C11.5084 1.82491 11.7163 1.68601 11.9444 1.59124C12.1726 1.49648 12.4163 1.44775 12.6622 1.44775C12.9081 1.44775 13.1518 1.49648 13.38 1.59124C13.6081 1.68601 13.816 1.82491 13.9911 2.00001C14.1662 2.17511 14.3051 2.38305 14.3999 2.61116C14.4946 2.83927 14.5434 3.08298 14.5434 3.3289C14.5434 3.57482 14.4946 3.81853 14.3999 4.04664C14.3051 4.27475 14.1662 4.48269 13.9911 4.65779L5.32444 13.3245L1.33331 14.6667L2.67554 10.6756L11.3333 2.00001Z"
                stroke="#666666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="task-action-button"
            onClick={() => {
              if (
                window.confirm("Are you sure you want to delete this task?")
              ) {
                onDelete(task.id);
              }
            }}
            aria-label="Delete task"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 4H14M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66667C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33333 13.687 3.33333 13.3333V4M5.33333 4V2.66667C5.33333 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33333 6.66667 1.33333H9.33333C9.68696 1.33333 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4"
                stroke="#666666"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};
