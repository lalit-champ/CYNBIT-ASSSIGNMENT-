const users = [
  { name: "Lalit Mali", branch: "AI", email: "lalit@example.com", year: 2025 },
  { name: "Neha Sharma", branch: "IT", email: "neha@example.com", year: 2024 },
  { name: "Rahul Jain", branch: "ECE", email: "rahul@example.com", year: 2026 },
  { name: "Anjali Singh", branch: "EEE", email: "anjali@example.com", year: 2023 },
  { name: "Mohit Verma", branch: "ME", email: "mohit@example.com", year: 2025 },
  { name: "Pooja Gupta", branch: "CSE", email: "pooja@example.com", year: 2024 }
];

let filteredUsers = [...users];

const userList = document.getElementById("userList");
const searchInput = document.getElementById("searchInput");
const sortButton = document.getElementById("sortButton");

function displayUsers(usersToShow) {
  userList.innerHTML = "";
  usersToShow.forEach(user => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `<strong>${user.name}</strong> - ${user.branch}`;
    userList.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(query) ||
    user.branch.toLowerCase().includes(query)
  );
  displayUsers(filteredUsers);
});

sortButton.addEventListener("click", () => {
  filteredUsers.sort((a, b) => a.year - b.year);
  displayUsers(filteredUsers);
});

window.onload = () => displayUsers(users);
