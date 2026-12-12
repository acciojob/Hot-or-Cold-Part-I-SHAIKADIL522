const secret = Math.floor(Math.random() * 100) + 1; // 1 to 100
const input = document.getElementById("guess");
const btn = document.getElementById("btn");
const response = document.getElementById("response");

let prevDiff = null;

btn.addEventListener("click", () => {
  const guess = Number(input.value);
  const diff = Math.abs(guess - secret);

  if (guess === secret) {
    response.textContent = "Correct!";
    prevDiff = diff;
    return;
  }

  const direction = guess < secret ? "guess higher" : "guess lower";

  if (prevDiff === null) {
    response.textContent = direction;                          // first guess
  } else if (diff < prevDiff) {
    response.textContent = "Getting hotter, " + direction;     // closer
  } else {
    response.textContent = direction;                          // not closer (Part 2 adds "colder")
  }

  prevDiff = diff;
});