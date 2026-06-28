import { useState } from "react";
import "./Form.css";

function Form({ setStudent }) {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    age: "",
    date: "",
    language: "",
  });

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();

    setStudent(form);

    setForm({
      name: "",
      surname: "",
      age: "",
      date: "",
      language: "",
    });
  };

  return (
    <form className="form" onSubmit={submitHandler}>

      <input
        type="text"
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={changeHandler}
      />

      <input
        type="text"
        placeholder="Surname"
        name="surname"
        value={form.surname}
        onChange={changeHandler}
      />

      <input
        type="number"
        placeholder="Age"
        name="age"
        value={form.age}
        onChange={changeHandler}
      />

      <input
        type="date"
        name="date"
        value={form.date}
        onChange={changeHandler}
      />

      <select
        name="language"
        value={form.language}
        onChange={changeHandler}
      >
        <option value="">Language</option>
        <option>Azerbaycan dili</option>
        <option>Ingilis dili</option>
        <option>Turk dili</option>
        <option>Rus dili</option>
      </select>

      <button>Submit</button>

    </form>
  );
}

export default Form;