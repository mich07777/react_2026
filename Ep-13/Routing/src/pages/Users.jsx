import React from 'react';
import { Link } from 'react-router-dom';

const Users = () => {
  const userList = ['john', 'jane', 'alice'];

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {userList.map((u, i) => (
          <li key={i}>
            <Link to={`/users/${u}`}>{u}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
