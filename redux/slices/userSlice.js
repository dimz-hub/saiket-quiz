import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    user: '',
    score:null

}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload
        },
        setScore: (state, action) => {
            state.score = action.payload
        }
    }
})

export const { setUser, setScore } = userSlice.actions

export default userSlice.reducer