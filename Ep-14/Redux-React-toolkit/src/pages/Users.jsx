import React from 'react';
import { useSelector,useDispatch } from 'react-redux';
import { deletePeople } from '../slices/Pepole';

const Users = () => {

 const users = useSelector((state) => state.PeopleInfo.People);
 const dispatch = useDispatch();

  console.log(users);

  const deletePepoleInfo = (index) => {
    dispatch(deletePeople(index))
  }

  return (
    <div>
      {
        users?.map((men, index) => {
          return (
            <div key={index}>
              <h1>{men.name}</h1>
              <h1>{men.age}</h1>
              <h1>{men.number}</h1>
              <h1>{men.email}</h1>
              <button onClick={() => deletePepoleInfo(index)}>Delete</button>
            </div>
          )
        })
      }

    </div>
  );
};

export default Users;
