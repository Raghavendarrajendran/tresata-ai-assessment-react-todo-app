import React, { useState } from "react";
import { Header } from "./Header";
import "../styles/AddTaskForm.css";

interface AddTaskFormProps {
  onCancel: () => void;
  onAdd: (title: string, description: string) => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({
  onCancel,
  onAdd,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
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
      onAdd(title.trim(), description.trim());
      setTitle("");
      setDescription("");
      setTitleError("");
      setTouched(false);
    }
  };

  return (
    <div className="add-task-form">
      <Header title="Add Task" onBack={onCancel} />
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
        <div className="form-actions">
          <button
            type="button"
            className="form-button cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="submit" className="form-button submit">
            ADD
          </button>
        </div>
      </form>
    </div>
  );
};
