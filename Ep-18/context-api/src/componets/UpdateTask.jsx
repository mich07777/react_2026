import React, { useContext, useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import { TaskContext } from "../context/TaskContext";

const MyVerticallyCenteredModal = ({ show, onHide, index }) => {
  const { tasks, updateTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (tasks[index]) {
      setTitle(tasks[index].title);
      setDescription(tasks[index].description);
    }
  }, [index, tasks]);

  const handleUpdate = (e) => {
    e.preventDefault();
    updateTask(index, { title, description });
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Update Task</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleUpdate}>
          <Form.Group className="mb-3">
            <Form.Label>Task Title</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Task Description</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter Task Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>
          <div className="text-end">
            <Button variant="primary" type="submit">
              Update Task
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default MyVerticallyCenteredModal;
