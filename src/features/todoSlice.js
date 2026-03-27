import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";
const initialState = {
    todos: [{ id: 1, text: "Hello React" }]


}
const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addtodo: (state, action) => {
            const todo = { id: nanoid(), text: action.payload }
            state.todos.push(todo)

        },
        removetodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },

        editTodo: (state, action) => {
            const { id, text } = action.payload

            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.text = text;
            }
        },

    }
})
export const { addtodo, removetodo, editTodo } = todoSlice.actions
export default todoSlice.reducer