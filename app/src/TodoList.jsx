import { useState } from "react";

// 1. JavaScript Logic (Add, Complete, Delete functions)
const todoLogic = {
  createTask(inputText) {
    const trimmed = inputText.trim();
    if (!trimmed) return null;
    return {
      id: Date.now(),
      name: trimmed,
      completed: false,
    };
  },

  toggleTask(tasks, id) {
    return tasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
  },

  removeTask(tasks, id) {
    return tasks.filter((item) => item.id !== id);
  },
};

// 2. CSS Styles Object
const todoStyles = {
  container: {
    maxWidth: "520px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    marginBottom: "16px",
    color: "#0f172a",
  },
  inputBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px 14px",
    fontSize: "16px",
    border: "1px solid #cbd5e1",
    borderRadius: "8px",
  },
  addBtn: {
    padding: "10px 18px",
    fontSize: "15px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  resultBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  taskItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "12px 16px",
    backgroundColor: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
  },
  taskTitle: (completed) => ({
    margin: 0,
    fontSize: "18px",
    fontWeight: 500,
    color: "#0f172a",
    flex: 1,
    textDecoration: completed ? "line-through" : "none",
  }),
  completeBtn: {
    padding: "6px 12px",
    fontSize: "14px",
    backgroundColor: "#16a34a",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "6px 12px",
    fontSize: "14px",
    backgroundColor: "#dc2626",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

// 3. Task Component (Single task item)
function Task({ id, name, completed, onComplete, onDelete }) {
  return (
    <div style={todoStyles.taskItem}>
      <h1 id={id} style={todoStyles.taskTitle(completed)}>
        {name}
      </h1>
      <button style={todoStyles.completeBtn} onClick={() => onComplete(id)}>
        Complete
      </button>
      <button style={todoStyles.deleteBtn} onClick={() => onDelete(id)}>
        Delete
      </button>
    </div>
  );
}

// 4. TaskList Component (Input + Task list)
function TaskList({ tasks, inputText, setInputText, onAdd, onComplete, onDelete }) {
  return (
    <>
      <div style={todoStyles.inputBox}>
        <input
          type="text"
          id="input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Task type..."
          style={todoStyles.input}
        />
        <button style={todoStyles.addBtn} onClick={() => onAdd(inputText)}>
          Add
        </button>
      </div>

      <div style={todoStyles.resultBox}>
        {tasks.map((v) => (
          <Task
            key={v.id}
            id={v.id}
            name={v.name}
            completed={v.completed}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}

// 5. Main TodoList Component
function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [inputText, setInputText] = useState("");

  function handleAdd(text) {
    const newTask = todoLogic.createTask(text);
    if (!newTask) return;
    setTasks((prev) => [...prev, newTask]);
    setInputText("");
  }

  function handleComplete(id) {
    setTasks((prev) => todoLogic.toggleTask(prev, id));
  }

  function handleDelete(id) {
    setTasks((prev) => todoLogic.removeTask(prev, id));
  }

  return (
    <div style={todoStyles.container}>
      <h1 style={todoStyles.heading}>My Todo List</h1>
      <TaskList
        tasks={tasks}
        inputText={inputText}
        setInputText={setInputText}
        onAdd={handleAdd}
        onComplete={handleComplete}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default TodoList;