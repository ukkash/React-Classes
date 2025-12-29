import { createSlice } from "@reduxjs/toolkit"

const messageSlice = createSlice({
    name: "message",
    initialState: { text: 'Hello !' },
    reducers: {
        updateMessage: (state, action) => {
            state.text = action.payload              /* new value added called payload */
        },
        resetMessage: (state) => {
            state.text = 'Hello !'
        },
    },
})

export const { updateMessage, resetMessage } = messageSlice.actions
export default messageSlice.reducer