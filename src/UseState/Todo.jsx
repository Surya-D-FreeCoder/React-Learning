import React, { useState } from 'react';

function Todo() {
    const [task, setTask] = useState("");
    const [taskList, setTaskList] = useState([]);

    const handleAddTask = () => {
        if (task.trim() !== "") {
            setTaskList([...taskList, task.trim()]);
            setTask("");
        }
    };

    const handleDeleteTask = (index) => {
        setTaskList(taskList.filter((_, i) => i !== index));
    };

    // --- INLINE STYLES OBJECT ---
    const styles = {
        container: {
            maxWidth: "450px",
            margin: "60px auto",
            padding: "30px",
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.08)",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        },
        title: {
            color: "#1a1a1a",
            fontSize: "24px",
            marginBottom: "20px",
            fontWeight: "700",
        },
        label: {
            color: "#666666",
            fontSize: "14px",
            marginBottom: "8px",
            fontWeight: "500",
            display: "block",
        },
        inputGroup: {
            display: "flex",
            gap: "10px",
            marginBottom: "25px",
        },
        input: {
            flex: 1,
            padding: "12px 16px",
            fontSize: "15px",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            outline: "none",
        },
        addBtn: {
            padding: "12px 20px",
            fontSize: "15px",
            fontWeight: "600",
            color: "#ffffff",
            backgroundColor: "#4f46e5",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
        },
        list: {
            listStyle: "none",
            padding: 0,
            margin: 0,
        },
        listItem: {
            display: "flex",
            justifyContent: "between",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "14px 16px",
            backgroundColor: "#f9fafb",
            border: "1px solid #f3f4f6",
            borderRadius: "8px",
            marginBottom: "10px",
            fontSize: "15px",
            color: "#374151",
        },
        deleteBtn: {
            padding: "6px 12px",
            fontSize: "13px",
            fontWeight: "500",
            color: "#ef4444",
            backgroundColor: "transparent",
            border: "none",
            cursor: "pointer",
        }
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.title}>Task List</h1>
            <label style={styles.label}>Enter the task:</label>
            
            <div style={styles.inputGroup}>
                <input 
                    type="text" 
                    style={styles.input}
                    placeholder="e.g., Review project proposal..."
                    value={task} 
                    onChange={(e) => setTask(e.target.value)}
                />
                <button style={styles.addBtn} onClick={handleAddTask}>Add Task</button>
            </div>
            
            <ul style={styles.list}>
                {taskList.map((taskItem, index) => (
                    <li key={`${taskItem}-${index}`} style={styles.listItem}>
                        <span>{taskItem}</span>
                        <button 
                            style={styles.deleteBtn} 
                            onClick={() => handleDeleteTask(index)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;