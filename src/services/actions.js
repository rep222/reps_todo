export const ADD_TODO = "ADD_TODO";
export const TOGGLE_TODO = "TOGGLE_TODO";
export const REMOVE_TODO = "REMOVE_TODO";

export function addTodo(textContent) {
    return { type: ADD_TODO, id:Date.now(), textContent};
}

export function toggleTodo(id) {
    return { type: TOGGLE_TODO, id: id}
}

export function removeTodo(id) {
    return { type: REMOVE_TODO, id: id}
}