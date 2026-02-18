import React, { useState } from "react";
import { Task, TaskStatus } from "../types/task";
import { Header } from "./Header";
import "../styles/EditTaskForm.css";

interface EditTaskFormProps {
  task: Task;
  onCancel: () => void;
  onUpdate: (
    taskId: string,
    title: string,
    description: string,
    status: TaskStatus,
  ) => void;
}

export const EditTaskForm: React.FC<EditTaskFormProps> = ({
  task,
  onCancel,
  onUpdate,
}) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState<TaskStatus>(task.status);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [titleError, setTitleError] = useState("");
  const [touched, setTouched] = useState(false);

  const validateTitle = (value: string): string => {
    if (!value.trim()) {
      return "Title is required";
    }
    return "";
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTitle(value);
    if (touched) {
      setTitleError(validateTitle(value));
    }
  };

  const handleTitleBlur = () => {
    setTouched(true);
    setTitleError(validateTitle(title));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const error = validateTitle(title);
    setTitleError(error);

    if (!error) {
      onUpdate(task.id, title.trim(), description.trim(), status);
    }
  };

  const statusOptions: TaskStatus[] = ["Pending", "In Progress", "Completed"];

  const getStatusColor = (statusOption: TaskStatus): string => {
    switch (statusOption) {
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

  return (
    <div className="edit-task-form">
      <Header title="Edit Task" onBack={onCancel} />
      <form className="form-content" onSubmit={handleSubmit}>
        <div className="form-field">
          <input
            type="text"
            className={`form-input ${titleError ? "error" : ""}`}
            placeholder="Enter the title"
            value={title}
            onChange={handleTitleChange}
            onBlur={handleTitleBlur}
          />
          {titleError && <span className="form-error">{titleError}</span>}
        </div>
        <div className="form-field">
          <textarea
            className="form-textarea"
            placeholder="Enter the description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
          />
        </div>
        <div className="status-selector">
          <button
            type="button"
            className="status-selector-button"
            onClick={() => setShowStatusDropdown(!showStatusDropdown)}
          >
            <span
              className="status-dot"
              style={{ backgroundColor: getStatusColor(status) }}
            />
            <span className="status-text">{status}</span>
            <svg
              className={`status-arrow ${showStatusDropdown ? "expanded" : ""}`}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="#666666"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          {showStatusDropdown && (
            <div className="status-dropdown">
              {statusOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`status-option ${option === status ? "selected" : ""}`}
                  onClick={() => {
                    setStatus(option);
                    setShowStatusDropdown(false);
                  }}
                >
                  <span
                    className="status-dot"
                    style={{ backgroundColor: getStatusColor(option) }}
                  />
                  <span className="status-text">{option}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="form-actions">
          <button
            type="button"
            className="form-button cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="submit" className="form-button submit">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};
