import React from 'react'

const Electronics = () => {
  return (
  
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)", // 2 items per row
        gap: "10px", // space between rows and columns
        justifyItems: "center"
      }}
    >
      
      <div style={{ textAlign: "center" }}>
        <img src="lp.webp" alt="Electronics 1" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>12000</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

      
      <div style={{ textAlign: "center" }}>
        <img src="lp.webp" alt="Electronics 2" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>15000</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

      
      <div style={{ textAlign: "center" }}>
        <img src="lp.webp" alt="Electronics 3" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>18000</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

    
      <div style={{ textAlign: "center" }}>
        <img src="lp.webp" alt="Electronics 4" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>16000</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
 
  );
};

export default Electronics;
