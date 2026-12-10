import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TodoState = {
    id: number,
    previous: boolean,
    next: boolean
}

type HistoryState = {
    past: TodoState[],
    future: TodoState[]
}

const initialState = {
    pastTodos: [],
    futureTodos: []
}
export const todosHistorySlice = createSlice({
    name: 'todosHistory',
    initialState,
    reducers: {
      pushHistory: (state, action:PayloadAction<TodoState>) => {
        if(state.pastTodos.length > 10) state.pastTodos.shift()  //cap for 10
        state.pastTodos.push(action.payload)
        state.futureTodos = []
      },

      popUndo: (state) => {
        const pastTodo = state.pastTodos.pop()
        if(pastTodo) state.futureTodos.unshift(pastTodo)
      },

      popRedo: (state) => {
        const futureTodo = state.futureTodos.shift();
        if(futureTodo) state.pastTodos.push(futureTodo)
      }
    }
})

export const {pushHistory, popUndo, popRedo} = todosHistorySlice.actions
export const todosHistoryReducer = todosHistorySlice.reducer


export const undo = () => {
    
}