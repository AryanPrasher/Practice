// Practical 4: React Components, Props, State, Events, Conditionals, Lists & Hooks
import { useState, useEffect } from "react";

function Student({ name, onRemove }) {
  return (
    <li>
      {name} <button onClick={onRemove}>Remove</button>
    </li>
  );
}

export default function App() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const [students, setStudents] = useState(["Aryan", "Riya", "Kabir"]);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const removeStudent = (name) => {
    setStudents(students.filter((s) => s !== name));
  };

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"} List</button>

      {show && (
        <ul>
          {students.map((name) => (
            <Student key={name} name={name} onRemove={() => removeStudent(name)} />
          ))}
        </ul>
      )}
    </div>
  );
}
