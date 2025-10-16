import React, { useState } from "react";

const Array = () => {
  const [employees] = useState([
    { eid: 6690, ename: "Ananya", esal: 1000 },
    { eid: 6691, ename: "Meera", esal: 1001 },
    { eid: 6692, ename: "Deepika", esal: 1002 },
    { eid: 6693, ename: "Riya", esal: 1003 },
    { eid: 6694, ename: "Ishita", esal: 1004 },
    { eid: 6695, ename: "Kavya", esal: 1005 },
  ]);

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", backgroundColor: "#111", color: "white" }}>
        <thead>
          <tr>
            <th>eid</th>
            <th>ename</th>
            <th>esal</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.eid}>
              <td>{emp.eid}</td>
              <td>{emp.ename}</td>
              <td>{emp.esal}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Array;
