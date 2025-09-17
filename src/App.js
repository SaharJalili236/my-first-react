import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");       // Name des Benutzers
  const [message, setMessage] = useState(""); // Begrüßung oder Fehlermeldung
  const [bgColor, setBgColor] = useState("white"); // Hintergrundfarbe

  const [task, setTask] = useState("");       // Eingabe für Aufgabe
  const [tasks, setTasks] = useState([]);     // Liste von Aufgaben (als Objekte)

  // Eingabe Name ändern
  const handleInputChange = (event) => {
    setName(event.target.value);
  };

  // Begrüßung oder Fehlermeldung anzeigen
  const handleGreet = () => {
    if (name.trim() === "") {
      setMessage("⚠️ Bitte gib deinen Namen ein!");
    } else {
      setMessage(`Hallo ${name}! 🚀 Willkommen in meiner App`);
    }
  };

  // Hintergrundfarbe ändern
  const handleChangeColor = () => {
    const colors = ["white", "lightblue", "lightpink", "lightgreen", "lightyellow"];
    const nextColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(nextColor);
  };

  // Eingabe Aufgabe ändern
  const handleTaskChange = (event) => {
    setTask(event.target.value);
  };

  // Aufgabe hinzufügen
  const handleAddTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { text: task, done: false }]); // Objekt mit Text und Status
      setTask("");
    }
  };

  // Aufgabe erledigt/unerledigt markieren
  const handleToggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done; // Status umschalten
    setTasks(newTasks);
  };

  // Aufgabe löschen
  const handleDeleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", backgroundColor: bgColor, minHeight: "100vh" }}>
      <h1>Meine erste React App 🚀</h1>

      {/* Eingabe Name */}
      <input
        type="text"
        placeholder="Schreib deinen Namen..."
        value={name}
        onChange={handleInputChange}
        style={{
          padding: "10px",
          marginRight: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px"
        }}
      />

      {/* Begrüßungs-Button */}
      <button
        onClick={handleGreet}
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginRight: "10px"
        }}
      >
        Begrüßen
      </button>

      {/* Farbwechsel-Button */}
      <button
        onClick={handleChangeColor}
        style={{
          backgroundColor: "purple",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Farbe ändern
      </button>

      {/* Nachricht anzeigen */}
      <p style={{ marginTop: "20px", fontSize: "18px", color: name.trim() === "" ? "red" : "black" }}>
        {message}
      </p>

      {/* To-Do Liste */}
      <div style={{ marginTop: "40px" }}>
        <h2>📝 Meine Aufgaben</h2>
        <input
          type="text"
          placeholder="Neue Aufgabe..."
          value={task}
          onChange={handleTaskChange}
          style={{
            padding: "10px",
            marginRight: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        />
        <button
          onClick={handleAddTask}
          style={{
            backgroundColor: "orange",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Aufgabe hinzufügen
        </button>

        <ul style={{ listStyleType: "none", padding: 0, marginTop: "20px" }}>
          {tasks.map((t, index) => (
            <li
              key={index}
              style={{
                fontSize: "18px",
                marginBottom: "10px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px"
              }}
            >
              {/* Aufgabe anklicken = erledigt/unerledigt */}
              <span
                onClick={() => handleToggleTask(index)}
                style={{
                  cursor: "pointer",
                  color: t.done ? "gray" : "black",
                  textDecoration: t.done ? "line-through" : "none",
                  flex: 1,
                  textAlign: "left"
                }}
              >
                {t.done ? "✅" : "⬜"} {t.text}
              </span>

              {/* Löschen-Button */}
              <button
                onClick={() => handleDeleteTask(index)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer"
                }}
              >
                ❌ Löschen
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
