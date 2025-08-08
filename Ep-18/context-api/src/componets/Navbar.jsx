import React, { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const Navbar = () => {
  const { tasks } = useContext(TaskContext);

  return (
    <>
      <h1 className="text-center my-4 text-primary">Project Management</h1>
      <p className="text-center lead">Currently {tasks.length} task(s) pending</p>
    </>
  );
};

export default Navbar;
