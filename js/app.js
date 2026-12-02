const nightsInput = document.getElementById("nightsInput");
const peopleInput = document.getElementById("peopleInput");
const nightsError = document.getElementById("nightsError");
const peopleError = document.getElementById("peopleError");
const result = document.getElementById("result");
const resultText = document.getElementById("resultText");
const verdict = document.getElementById("verdict");

document.getElementById("calculateBtn").addEventListener("click", function () {
  const nights = parseFloat(nightsInput.value);
  const people = parseFloat(peopleInput.value);
  const nightsOk = nights >= 1 && nights <= 14;
  const peopleOk = people >= 1 && people <= 8;

  nightsInput.classList.remove("invalid");
  peopleInput.classList.remove("invalid");
  nightsError.style.display = "none";
  peopleError.style.display = "none";
  result.style.display = "none";

  if (!nightsOk) {
    nightsInput.classList.add("invalid");
    nightsError.style.display = "block";
  }
  if (!peopleOk) {
    peopleInput.classList.add("invalid");
    peopleError.style.display = "block";
  }

  if (nightsOk && peopleOk) {
    const total = nights * people * 300;
    resultText.textContent = "Sejurul costă " + total + " lei (300 lei de persoană pe noapte)";

    result.classList.remove("short", "family", "long");

    if (total < 1500) {
      verdict.textContent = "Sejur scurt";
      result.classList.add("short");
    } else if (total < 4000) {
      verdict.textContent = "Sejur de familie";
      result.classList.add("family");
    } else {
      verdict.textContent = "Vacanță lungă: cina din prima seară e din partea casei";
      result.classList.add("long");
    }
    result.style.display = "block";
  }
});

document.getElementById("clearBtn").addEventListener("click", function () {
  nightsInput.value = "";
  peopleInput.value = "";
  nightsInput.classList.remove("invalid");
  peopleInput.classList.remove("invalid");
  nightsError.style.display = "none";
  peopleError.style.display = "none";
  result.style.display = "none";
});