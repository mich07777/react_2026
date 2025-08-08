import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    People: [],
};

export const People = createSlice({
    name:"mens",
    initialState,
    reducers:{
        setPeople:(state,action) => {
            state.People =[...state.People,action.payload];
        },
        deletePeople:(state,action) => {
            state.People =state.People.filter((men,index) => index !== action.payload);
        },
    },
});

export const {setPeople,deletePeople} =People.actions;
export default People.reducer;