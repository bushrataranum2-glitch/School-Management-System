const markButton = document.getElementById("mark-attendance");
const attendanceMessage = document.getElementById("attendance-message");

markButton.addEventListener("click", () => {
  const checkboxes = document.querySelectorAll(".attendance-check");
  let presentCount = 0;

  checkboxes.forEach(cb => {
    if(cb.checked) presentCount++;
  });

  attendanceMessage.textContent = `Attendance marked! ${presentCount} student(s) present.`;
  attendanceMessage.style.display = "block";

  setTimeout(() => attendanceMessage.style.display = "none", 3000);
});
