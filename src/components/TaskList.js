import React from "react";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

class TaskList extends React.Component {
    state = {
        tasks: [
            {
                id: Date.now(),
                active: true,
                content: 'My first task',
            }
        ],
        filter: 'all'
    }
    addTask = (taskContent) => {
        const newTask = {
            id: Date.now(),
            content: taskContent,
            active: true
        }
        const updatedTasks = [...this.state.tasks, newTask];

        this.setState( {tasks: updatedTasks})
    }
    toggleTaskDone = (id) => {
        const updatedTasks = this.state.tasks.map(task => task.id === id ? {...task, active: !task.active } : task);
        this.setState({ tasks: updatedTasks});
    }
    deleteTask = (id) => {
        const updatedTasks = this.state.tasks.filter( (el) => {return el.id !== id});
        this.setState({ tasks: updatedTasks});

    }
    setFilter = (filter) => {
        this.setState({filter});
    }


    render() {
        const {tasks, filter} = this.state;

        const filteredTasks = tasks.filter(task => {
            if(filter === 'active') return task.active;
            if(filter === 'completed') return !task.active;
            return true;
        })
        return(
            <div>
                <h1 className="text-primary">My Tasks</h1>
                <div className="mb-3">
                    <button
                        className={`btn ${this.state.filter === 'all' ? 'btn-primary' : 'btn-outline-primary'} me-2`}
                        onClick={() => this.setFilter('all')}
                    >
                        All
                    </button>
                    <button
                        className={`btn ${this.state.filter === 'active' ? 'btn-primary' : 'btn-outline-primary'} me-2`}
                        onClick={() => this.setFilter('active')}
                    >
                        Active
                    </button>
                    <button
                        className={`btn ${this.state.filter === 'completed' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => this.setFilter('completed')}
                    >
                        Completed
                    </button>
                </div>

                <TaskForm onAdd={this.addTask}/>
                <TaskItem tasks={filteredTasks} onToggle={this.toggleTaskDone} onDelete={this.deleteTask} />
            </div>
        );
    };
}

export default TaskList;