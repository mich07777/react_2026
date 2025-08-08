import { configureStore } from "@reduxjs/toolkit";
import pepoleReducer from "../slices/Pepole";
import actorReducer from "../slices/Actors";

const Store = configureStore({ 
  reducer:{
    PeopleInfo:pepoleReducer,
    ActorInfo:actorReducer
  },
});

export default Store;