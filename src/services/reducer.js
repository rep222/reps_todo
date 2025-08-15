import { ADD_TODO, TOGGLE_TODO, REMOVE_TODO} from "./actions";

export function reducer(state = [], action) {
    switch (action.type) {
        case ADD_TODO:
            return [...state, { id: action.id, content: action.textContent, active: true }];
        case TOGGLE_TODO:
            return state.map( task => task.id === action.id ? { ...task, active: !task.active } : task);
        case REMOVE_TODO:
            return state.filter( task => task.id !== action.id);
        default: 
            return state;
    }
}