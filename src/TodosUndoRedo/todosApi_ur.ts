import { QueryStatus } from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { popRedo, popUndo, pushHistory } from "./todoHistory.slice";
import type { AppDispatch, RootState } from "../store/store";

export const baseApiUR = createApi({
    reducerPath: '/apiUR',
    baseQuery: fetchBaseQuery({
        // baseUrl: 'https://dummyjson.com',
        baseUrl: 'http://localhost:5000',
    }),
    tagTypes: ['TodosUR'],
    endpoints: () => ({})
})


type TodoUR = {
    id: number;
    todo: string;
    completed: boolean;
    userId: number
}

interface ToggleTodoURArgs {
    id: number,
    completed: boolean,
    isUndoRedo?: boolean
}


export const todosURApi = baseApiUR.injectEndpoints({
    endpoints: (builder) => ({
        getTodosUR: builder.query<TodoUR[], void>({
            query: () => '/todos',
            providesTags: ['TodosUR']
        }),
        toggleTodoStatus: builder.mutation<TodoUR, ToggleTodoURArgs>({
            query: ({id, completed}) => ({
               url: `/todos/${id}`,
               method: 'PATCH',  // RTK Query automatically adds 'Content-Type: application/json'
               body: {completed}
            }),

            // invalidatesTags: ['TodosUR'],   //This also updates UI but only after the successful updation/patch to server

            onQueryStarted: async ({id, completed}, {dispatch, queryFulfilled}) => {
                const patch = dispatch(
                    todosURApi.util.updateQueryData('getTodosUR', undefined, draft => {
                        const item = draft.find(l => l.id === id)
                        if(item) item.completed = completed === true
                    })
                )
                    try {
                        if(true){
                            dispatch(pushHistory(
                                {
                                    id,
                                    previous: !completed,
                                    next: completed
                                }
                            ))
                        }
                        await queryFulfilled
                    } catch (error) {
                        patch.undo()
                    }
            }

        
        })
    })
})

export const { useGetTodosURQuery, useToggleTodoStatusMutation } = todosURApi


// excute undoredo

export const executeUndo = () => (dispatch: AppDispatch, getState: () => RootState) => {
    const {pastTodos} = getState().todosHistory
    const lastTodo = pastTodos[pastTodos.length - 1]
    if(!lastTodo) return
    dispatch(popUndo())
    dispatch(
        todosURApi.endpoints.toggleTodoStatus.initiate({
            id: lastTodo.id,
            completed: lastTodo.previous,
            isUndoRedo: true
        })
    )
} 

export const executeRedo = (dispatch: AppDispatch, getState: () => RootState) => {
   const { futureTodos } = getState().todosHistory;
   const futureTodo = futureTodos[futureTodos.length - 1]
   if(!futureTodo) return
   dispatch(popRedo()),
   dispatch(
    todosURApi.endpoints.toggleTodoStatus.initiate({
        id: futureTodo.id,
        completed: futureTodo.next,
        isUndoRedo: true,
    })
   )
}

