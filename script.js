const monkey = document.getElementById("monkey");
const title = document.getElementById("title");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

let step = 0;

nextBtn.addEventListener("click", function () {

    if (step === 0) {

        monkey.src = "monkey-surprised.png";

        title.textContent = "DATA VERIFIED";

        message.innerHTML =
            'Scanning messages...<br><br>' +
            'Checking evidence...<br><br>' +
            'WAIT...<br><br>' +
            'Paulina really said:<br><br>' +
            '❤️ "I love you too" ❤️';

        nextBtn.textContent = "Yes. It's true.";

        step = 1;
    }

    else if (step === 1) {

        monkey.src = "monkey-approves.png";

        title.textContent = "FINAL REVIEW";

        message.innerHTML =
            'After careful investigation...<br><br>' +
            'The Monkey Council has reached a unanimous decision.';

        nextBtn.textContent = "Reveal Decision";

        step = 2;
    }

    else if (step === 2) {

        monkey.src = "monkey-celebrate.png";

        title.textContent = "✅ MONKEY APPROVED";

        message.innerHTML =
            '✅ Relationship Approved<br><br>' +
            '✅ Paulina Approved<br><br>' +
            '✅ Mohamed Approved<br><br>' +
            '❤️ Love Detected';

        nextBtn.style.display = "none";

        step = 3;
    }

});
