import React from "react";

function App() {
  const handleClick = () => {
    alert("Hallo Sahar! 🚀 Du hast auf den Button geklickt");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Hello Sahar 🚀</h1>
      <p>Welcome to my first React project!</p>

      <button
        onClick={handleClick}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "20px"
        }}
      >
        Klicke mich
      </button>
    </div>
  );
}

export default App;

