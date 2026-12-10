function Tasks(props) {
  return (
    <div className="task-item">
      <h1
        id={props.id}
        style={{
          textDecoration: props.completed ? "line-through" : "none",
        }}
      >
        {props.name}
      </h1>
      <button onClick={() => props.completeTask(props.id)}>Complete</button>
      <button onClick={() => props.deleteTask(props.id)}>Delete</button>
    </div>
  );
}

export default Tasks;