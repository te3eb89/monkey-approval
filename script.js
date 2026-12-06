const monkey = document.getElementById("monkey");
const title = document.getElementById("title");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

let step = 0;

nextBtn.addEventListener("click", () => {

  step++;

  if (step === 1) {

    monkey.src = "monkey-surprised.png";

    title.innerHTML = "DATA VERIFIED";

    message.innerHTML = `
      Scanning messages...<br><br>
      Checking evidence...<br><br>
      WAIT...<br><br>
      Paulina really said:
      <br><br>
      ❤️ "I love you too" ❤️
    `;

    nextBtn.innerText = "Yes. It's true.";

  }

  else if (step === 2) {

    monkey.src = "monkey-approves.png";

    title.innerHTML = "FINAL REVIEW";

    message.innerHTML = `
      After careful investigation,<br><br>
      the Monkey Council has reached<br><br>
      a unanimous decision.
    `;

    nextBtn.innerText = "Reveal Decision";

  }

  else if (step === 3) {

    monkey.src = "monkey-celebrate.png";

    title.innerHTML = "✅ MONKEY APPROVED";

    message.innerHTML = `
      ✅ Relationship Approved<br><br>
      ✅ Paulina Approved<br><br>
      ✅ Mohamed Approved<br><br>
      ❤️ Love Detected
    `;

    nextBtn.style.display = "none";

  }

});
