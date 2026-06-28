function Student({ student }) {
  return (
    <div className="student">

      {student && (
        <>
          <h1>Student Registered</h1>

          <p>
            <b>Name:</b> {student.name}
          </p>

          <p>
            <b>Surname:</b> {student.surname}
          </p>

          <p>
            <b>Age:</b> {student.age}
          </p>

          <p>
            <b>Date:</b> {student.date}
          </p>

          <p>
            <b>Language:</b> {student.language}
          </p>
        </>
      )}

    </div>
  );
}

export default Student;