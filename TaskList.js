import React from 'react';
import { Button, Card } from 'react-bootstrap';

const TaskList = ({ tasks, deleteTask, showEditForm }) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-muted text-center">No tasks yet. Add one!</p>
      ) : (
        tasks.map((task) => (
          <Card
            className="mb-3 border-0 shadow-sm"
            key={task.id}
            style={{
              backgroundColor:
                task.priority === "High"
                  ? "#fdecea"      // merah muda lembut
                  : task.priority === "Medium"
                  ? "#fff3cd"      // kuning pastel
                  : "#e8f5e9",     // hijau muda
              borderLeft: 
                task.priority === "High"
                  ? "6px solid #dc3545"   // merah
                  : task.priority === "Medium"
                  ? "6px solid #ffc107"   // kuning
                  : "6px solid #28a745",  // hijau
            }}
          >
            <Card.Body className="d-flex justify-content-between align-items-center">
              
              {/* Bagian kiri - Informasi task */}
              <div>
                <strong>Task:</strong> {task.name} <br />
                <strong>Priority:</strong>{' '}
                <span
                  className={
                    task.priority === 'High'
                      ? 'text-danger fw-bold'
                      : task.priority === 'Medium'
                      ? 'text-warning fw-bold'
                      : 'text-success fw-bold'
                  }
                >
                  {task.priority}
                </span>{' '}
                <br />
                <strong>Status:</strong>{' '}
                <span
                  className={
                    task.status === 'Done'
                      ? 'text-success fw-bold'
                      : task.status === 'In Progress'
                      ? 'text-primary fw-bold'
                      : 'text-muted fw-bold'
                  }
                >
                  {task.status}
                </span>
              </div>

              {/* Bagian kanan - Tombol aksi */}
              <div>
                <Button
                  variant="outline-secondary"
                  size="sm"
                  className="me-2"
                  onClick={() => showEditForm(task)}
                >
                  ✏️ Edit
                </Button>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => deleteTask(task.id)}
                >
                  🗑️ Delete
                </Button>
              </div>

            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default TaskList;
