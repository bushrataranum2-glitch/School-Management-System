// Add student message
const addStudentForm = document.getElementById("add-student-form");
const studentList = document.querySelector(".student-list");
const studentMessage = document.getElementById("student-message");

addStudentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const name = document.getElementById("student-name").value;
  const roll = document.getElementById("student-roll").value;
  const email = document.getElementById("student-email").value;

  // Add student to the list
  const li = document.createElement("li");
  li.textContent = `${name} (Roll ${roll}) - ${email}`;
  studentList.appendChild(li);

  // Show message
  studentMessage.textContent = "Student added successfully!";
  studentMessage.style.display = "block";

  // Hide message after 3 seconds
  setTimeout(() => studentMessage.style.display = "none", 3000);

  // Reset form
  addStudentForm.reset();
});

// Homework message
const homeworkForm = document.getElementById("homework-form");
const homeworkMessage = document.getElementById("homework-message");

homeworkForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Show message
  homeworkMessage.textContent = "Homework assigned successfully!";
  homeworkMessage.style.display = "block";

  // Hide message after 3 seconds
  setTimeout(() => homeworkMessage.style.display = "none", 3000);

  // Reset form
  homeworkForm.reset();
});
