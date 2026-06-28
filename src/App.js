import { useState } from "react";
import Form from "./components/Form";
import Student from "./components/Student";

function App() {
  const [student, setStudent] = useState(null);

  return (
    <div className="App">
      <Form setStudent={setStudent} />
      <Student student={student} />
    </div>
  );
}

export default App;