document.getElementById('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const student = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value,
  };

  const res = await fetch('http://localhost:3000/api/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });

  const data = await res.json();
  alert('Student added!');
  loadStudents(); // Refresh list
});

async function loadStudents() {
  const res = await fetch('http://localhost:3000/api/students');
  const students = await res.json();

  const list = document.getElementById('studentList');
  list.innerHTML = '';
  students.forEach((s) => {
    const li = document.createElement('li');
    li.innerText = `${s.name} - ${s.email} - ${s.course}`;
    list.appendChild(li);
  });
}

loadStudents();
