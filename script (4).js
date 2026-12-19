// Student Grade Calculator

function getGrade(avg) {
  if (avg >= 90) return "A";
  if (avg >= 80) return "B";
  if (avg >= 70) return "C";
  if (avg >= 60) return "D";
  return "F";
}

function calculate() {
  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("id").value.trim();
  const scores = document.getElementById("scores").value
    .split(",")
    .map(s => parseFloat(s.trim()))
    .filter(n => !isNaN(n));

  if (!name || !id || scores.length === 0) {
    document.getElementById("result").textContent = "Please fill in all fields with valid scores.";
    return;
  }

  const total = scores.reduce((sum, n) => sum + n, 0);
  const average = total / scores.length;

  document.getElementById("result").textContent =
    `Name: ${name}\nID: ${id}\nScores: ${scores.join(", ")}\nAverage: ${average.toFixed(2)}\nFinal Grade: ${getGrade(average)}`;
}
