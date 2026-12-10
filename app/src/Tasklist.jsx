import { useState } from "react";
import Tasks from "./Tasks";

function Tasklist() {
  const [mithra, setMithra] = useState([]);
  const [inputText, setInputText] = useState("");

  function Completed1(id) {
    setMithra((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, completed: !v.completed } : v
      )
    );
  }

  function Delete1(id) {
    const sangee = mithra.filter((v) => v.id !== id);
    setMithra(sangee);
  }

  function addTask(a) {
    const trimmed = a.trim();
    if (!trimmed) return;

    const newTask = {
      name: trimmed,
      id: Date.now(),
      completed: false,
    };

    setMithra([...mithra, newTask]);
    setInputText("");
  }

  return (
    <>
      <div className="inputbox">
        <input
          type="text"
          id="input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Task type pannunga..."
        />
        <button onClick={() => addTask(inputText)}>Add</button>
      </div>

      <div className="result">
        {mithra.map((v) => (
          <Tasks
            key={v.id}
            id={v.id}
            name={v.name}
            completed={v.completed}
            completeTask={Completed1}
            deleteTask={Delete1}
          />
        ))}
      </div>
    </>
  );
}

export default Tasklist;