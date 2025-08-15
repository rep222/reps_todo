import { addTodo, removeTodo, toggleTodo } from "./actions";

function mapStateToProps(state) {
    return{
        tasks: state
    };
}

function mapDispatchToProps(dispatch) {
    return {
        addTodo: (textContent) => dispatch(addTodo(textContent)),
        toggleTodo: (id) => dispatch(toggleTodo(id)),
        removeTodo: (id) => dispatch(removeTodo(id))
    };
}

export { mapDispatchToProps, mapStateToProps};