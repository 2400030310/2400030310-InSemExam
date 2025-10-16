import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <fieldset
        style={{
          border: "3px solid black",
          padding: "25px",
          width: "320px",
          margin: "0 auto",
          borderRadius: "12px",
          backgroundColor: "#f3e8ff", // light lavender box
          boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
        }}
      >
        <legend
          style={{
            fontWeight: "bold",
            fontSize: "20px",
            padding: "0 10px",
            color: "#4b0082", // indigo
          }}
        >
          Counter Application
        </legend>

        {/* Counter display inside box */}
        <div
          style={{
            margin: "15px auto",
            padding: "15px",
            width: "120px",
            borderRadius: "10px",
            backgroundColor: "white",
            border: "2px solid #ccc",
            fontSize: "36px",
            fontWeight: "bold",
            color: count > 0 ? "green" : count < 0 ? "red" : "darkblue",
            boxShadow: "inset 0px 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          {count}
        </div>

        {/* Buttons inside the same box */}
        <div>
          <button
            type="button"
            style={{
              backgroundColor: "lightgreen",
              padding: "8px 14px",
              margin: "6px",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "none",
            }}
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
          <button
            type="button"
            style={{
              backgroundColor: "lightcoral",
              padding: "8px 14px",
              margin: "6px",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "none",
            }}
            onClick={() => setCount(count - 1)}
          >
            −
          </button>
          <button
            type="button"
            style={{
              backgroundColor: "lightgray",
              padding: "8px 14px",
              margin: "6px",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "none",
            }}
            onClick={() => setCount(0)}
          >
            Reset
          </button>
          <br />
          <button
            type="button"
            style={{
              backgroundColor: "lightblue",
              padding: "8px 14px",
              margin: "6px",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "none",
            }}
            onClick={() => setCount(count * 2)}
          >
            Double
          </button>
          <button
            type="button"
            style={{
              backgroundColor: "plum",
              padding: "8px 14px",
              margin: "6px",
              fontWeight: "bold",
              borderRadius: "6px",
              border: "none",
            }}
            onClick={() => setCount(Math.floor(count / 2))}
          >
            Half
          </button>
        </div>
      </fieldset>
    </div>
  );
};

export default Counter;
