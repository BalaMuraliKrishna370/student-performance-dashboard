let students = JSON.parse(localStorage.getItem("students")) || [];

function loadStudents() {
  return new Promise(resolve => {
    setTimeout(() => resolve(students), 1000);
  });
}

loadStudents().then(data => {
  students = data;
  displayStudents(students);
});

function saveStudent() {
  const id = document.getElementById("studentId").value;
  const name = document.getElementById("name").value;
  const marks = document.getElementById("marks").value
    .split(",")
    .map(m => Number(m.trim()));

  if (!name || marks.some(isNaN)) {
    alert("Invalid input");
    return;
  }

  if (id) {
    students = students.map(s =>
      s.id == id ? { ...s, name, marks } : s
    );
  } else {
    students = [
      ...students,
      { id: Date.now(), name, marks }
    ];
  }

  saveToLocalStorage();
  clearForm();
  displayStudents(students);
}

function editStudent(id) {
  const student = students.find(s => s.id === id);
  document.getElementById("studentId").value = student.id;
  document.getElementById("name").value = student.name;
  document.getElementById("marks").value = student.marks.join(",");
}

function deleteStudent(id) {
  students = students.filter(s => s.id !== id);
  saveToLocalStorage();
  displayStudents(students);
}

function calculateTotal(marks) {
  return marks.reduce((sum, m) => sum + m, 0);
}

function calculateAverage(marks) {
  return (calculateTotal(marks) / marks.length).toFixed(2);
}

function calculateGrade(avg) {
  return avg >= 90 ? "A"
       : avg >= 75 ? "B"
       : avg >= 60 ? "C"
       : "D";
}

function displayStudents(data) {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  data.map(student => {
    const total = calculateTotal(student.marks);
    const avg = calculateAverage(student.marks);
    const grade = calculateGrade(avg);

    table.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${total}</td>
        <td>${avg}</td>
        <td>${grade}</td>
        <td>
          <button onclick="editStudent(${student.id})">Edit</button>
          <button onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}

function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("marks").value = "";
}
