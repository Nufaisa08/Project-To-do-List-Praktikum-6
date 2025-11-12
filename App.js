import React, { useState } from "react";
import { Container, Button } from "react-bootstrap";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleShowForm = () => {
    setShowForm(true);
    setTaskToEdit(null);
  };

  const handleCloseForm = () => setShowForm(false);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now() }]);
  };

  const editTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const showEditForm = (task) => {
    setTaskToEdit(task);
    setShowForm(true);
  };

  return (
 <Container className="my-5">
    <h1 className="mb-4 text-center"> Nufaisa Task List</h1>

    <div className="text-center mb-3">
      <Button
        variant="outline-primary"
        onClick={handleShowForm}
        style={{ fontWeight: "bold", borderRadius: "10px" }}
      >
        + Add Task
      </Button>
    </div>

    <div className="mt-4">
      {tasks.length > 0 ? (
        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          showEditForm={showEditForm}
        />
      ) : (
        <p className="text-muted text-center">No tasks yet. Let's add one!</p>
      )}
    </div>

      {showForm && (
        <TaskForm
        show={showForm}
          handleClose={handleCloseForm}
          addTask={addTask}
          editTask={editTask}
          taskToEdit={taskToEdit}
        />
      )}
    </Container>
  );
}

export default App;
