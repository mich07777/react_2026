import React from 'react';
import { useParams } from 'react-router-dom';

const User = () => {
  const { user } = useParams();

  return (
    <div>
      <h1>User Profile: {user}</h1>
    </div>
  );
};

export default User;
