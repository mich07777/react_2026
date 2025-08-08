import React, { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import Table from "react-bootstrap/Table";
import MyVerticallyCenteredModal from "./UpdateTask";
import { TaskContext } from "../context/TaskContext";

const TasksList = () => {
  const { tasks, deleteTask } = useContext(TaskContext);
  const [modalShow, setModalShow] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleUpdate = (index) => {
    setSelectedIndex(index);
    setModalShow(true);
  };

  return (
    <>
      <Table striped bordered hover>
        <thead>
          <tr className="text-center">
            <th>#</th>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, index) => (
            <tr className="text-center" key={index}>
              <td>{index + 1}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <Button
                  variant="primary"
                  className="mx-2"
                  onClick={() => handleUpdate(index)}
                >
                  <i className="bi bi-pencil-square"></i>
                </Button>
                <Button
                  variant="danger"
                  onClick={() => deleteTask(index)}
                >
                  <i className="bi bi-trash3"></i>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {selectedIndex !== null && (
        <MyVerticallyCenteredModal
          show={modalShow}
          onHide={() => setModalShow(false)}
          index={selectedIndex}
        />
      )}
    </>
  );
};

export default TasksList;
