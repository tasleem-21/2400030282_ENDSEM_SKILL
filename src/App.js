import React, { useReducer } from "react";

const data = [
  { id: 1, name: "Aisha", att: "" },
  { id: 2, name: "Ravi", att: "" },
  { id: 3, name: "Sneha", att: "" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(st =>
        st.id === action.id ? { ...st, att: "PRESENT" } : st
      );
    case "MARK_ABSENT":
      return state.map(st =>
        st.id === action.id ? { ...st, att: "ABSENT" } : st
      );
    case "RESET":
      return state.map(st => ({ ...st, att: "" }));
    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, data);

  return (
    <div>
      <h3>Student Attendance</h3>

      <button onClick={() => dispatch({ type: "RESET" })}>Reset</button>

      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>Name</th>
            <th>Attendance</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.att}</td>
              <td>
                <button onClick={() => dispatch({ type: "MARK_PRESENT", id: s.id })}>
                  Present
                </button>
                <button onClick={() => dispatch({ type: "MARK_ABSENT", id: s.id })}>
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
