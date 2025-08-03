import { createSlice } from '@reduxjs/toolkit';

const getTodos = JSON.parse(localStorage.getItem('todos'))
export const todoSlice = createSlice({
    name: 'todo',
    initialState: {
        todos: getTodos ? getTodos : [],
    },
    reducers: {
        addTodo: (state, action) => {
            state.todos.push(action.payload);
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter(todo => todo.id !== action.payload.id);
        },
        toggleTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id);
            if (todo) {
                todo.completed = !todo.completed;
            }
        },
        editTodo: (state, action) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id)
            if (todo) {
                console.log(action)
                todo.text = action.payload.text;
            }
        }
    }
})

export const { addTodo, removeTodo, toggleTodo, editTodo } = todoSlice.actions;

export default todoSlice.reducer;