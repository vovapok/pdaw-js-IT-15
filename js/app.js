const nightsInput = document.getElementById("nightsInput");
const peopleInput = document.getElementById("peopleInput");
const nightsError = document.getElementById("nightsError");
const peopleError = document.getElementById("peopleError");
const result = document.getElementById("result");

document.getElementById("calculateBtn").addEventListener("click", function () {
  const nights = parseFloat(nightsInput.value);
  const people = parseFloat(peopleInput.value);

  nightsInput.classList.remove("invalid");
  peopleInput.classList.remove("invalid");
  nightsError.style.display = "none";
  peopleError.style.display = "none";
  result.style.display = "none";

  if (!(nights >= 1 && nights <= 14)) {
    nightsInput.classList.add("invalid");
    nightsError.style.display = "block";
  }
  if (!(people >= 1 && people <= 8)) {
    peopleInput.classList.add("invalid");
    peopleError.style.display = "block";
  }
});