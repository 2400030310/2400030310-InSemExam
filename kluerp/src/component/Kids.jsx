import React from 'react'

const Kids = () => {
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
        <img src="kid.jpg" alt="Kids 1" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>1200</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

    
      <div style={{ textAlign: "center" }}>
        <img src="kid.jpg" alt="Kids 2" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>1500</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

      <div style={{ textAlign: "center" }}>
        <img src="kid.jpg" alt="Kids 3" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>900</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>

      
      <div style={{ textAlign: "center" }}>
        <img src="kid.jpg" alt="Kids 4" width="500" style={{ marginBottom: "5px" }} />
        <div>
          <button>1300</button>&nbsp;
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default Kids;