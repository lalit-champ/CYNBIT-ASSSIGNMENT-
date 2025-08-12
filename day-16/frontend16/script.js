async function fetchStudents() {
  const res = await fetch('/students');
  const students = await res.json();
  const tbody = document.getElementById('studentTableBody');
  tbody.innerHTML = '';
  students.forEach(s => {
    const row = `<tr><td>${s.name}</td><td>${s.email}</td><td>${s.course}</td></tr>`;
    tbody.innerHTML += row;
  });
}

document.getElementById('studentForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    email: form.email.value,
    course: form.course.value
  };

  const res = await fetch('/students', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    form.reset();
    fetchStudents();
  }
});

window.onload = fetchStudents;
