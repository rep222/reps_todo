function TaskItem(props) {
    const tasks = props.tasks;
    return (
        <ul className="list-group ">
            {tasks.map((task) => (
                <li key={task.id} className="list-group-item d-flex justify-content-between align-items-center m-2">
                    <input
                        type="checkbox"
                        className="form-check-input me-2"
                        checked={!task.active}
                        onChange={() => props.onToggle(task.id)}
                    />
                    <span style={{ textDecoration: task.active ? "none" : "line-through" }}>
                         {task.content}
                    </span>
                    <button type="button" onClick={() => props.onDelete(task.id)} className="btn btn-sm btn-danger">X</button>
                </li>
            ))}
        </ul>
    );
}

export default TaskItem;