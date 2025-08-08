import React from "react";
import Navbar from "./componets/Navbar";
import AddTask from "./componets/AddTask";
import TasksList from "./componets/TasksList";
import Container from "react-bootstrap/Container";
import { Row, Col } from "react-bootstrap";
import { TaskProvider } from "./context/TaskContext";

const App = () => (
  <TaskProvider>
    <Container>
      <Navbar />
      <Row className="justify-content-md-center">
        <Col lg="6">
          <AddTask />
          <TasksList />
        </Col>
      </Row>
    </Container>
  </TaskProvider>
);

export default App;
