import React from 'react';

const Fashion = () => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)", // 2 items per row
        gap: "30px", // reduced space between items
        justifyItems: "center"
      }}
    >
  
      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 1" width="500" />
        <br />
        <br></br>
        <button>2000</button>&nbsp;
        <button>Add to Cart</button>
       
      </div>

  
      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 2" width="500" />
        <br />
        <br></br>
        <button>2500</button>&nbsp;
        <button>Add to Cart</button>
      </div>

  
      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 3" width="500" />
        <br />
        <br></br>
        <button>3000</button>&nbsp;
        <button>Add to Cart</button>
      </div>


      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 4" width="500" />
        <br />
        <br></br>
        <button>2800</button>&nbsp;
        <button>Add to Cart</button>
      </div>

      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 3" width="500" />
        <br />
        <br></br>
        <button>3000</button>&nbsp;
        <button>Add to Cart</button>
      </div>

      
      <div style={{ textAlign: "center" }}>
        <img src="fashion.webp" alt="Fashion 4" width="500" />
        <br />
        <br></br>
        <button>2800</button>&nbsp;
        <button>Add to Cart</button>
      </div>


    </div>
  );
};

export default Fashion;
