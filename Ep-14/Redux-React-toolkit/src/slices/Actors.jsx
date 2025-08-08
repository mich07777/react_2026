import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    Actor:[],
};

export const Actor = createSlice({
    name:"ceinma",
    initialState,
    reducers:{
        setActor:(state,action) => {
            state.Actor =[...state.Actor,action.payload];
        },

    },
});

export const {setActor} =Actor.actions;
export default Actor.reducer;