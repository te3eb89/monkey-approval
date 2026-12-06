const monkey = document.getElementById("monkey");
const title = document.getElementById("title");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");

let step = 0;

nextBtn.onclick = function () {

    step++;

    switch(step) {

        case 1:
            monkey.src = "./monkey-surprised.png";

            title.innerHTML = "DATA VERIFIED";

            message.innerHTML =
                "Scanning messages...<br><br>" +
                "Checking evidence...<br><br>" +
                "WAIT...<br><br>" +
                "Paulina really said:<br><br>" +
                "❤️ I love you too ❤️";

            nextBtn.innerHTML = "Yes. It's true.";
            break;

        case 2:
            monkey.src = "./monkey-approves.png";

            title.innerHTML = "FINAL REVIEW";

            message.innerHTML =
                "After careful investigation...<br><br>" +
                "The Monkey Council has reached a unanimous decision.";

            nextBtn.innerHTML = "Reveal Decision";
            break;

        case 3:
            monkey.src = "./monkey-celebrate.png";

            title.innerHTML = "✅ MONKEY APPROVED";

            message.innerHTML =
                "✅ Relationship Approved<br><br>" +
                "✅ Paulina Approved<br><br>" +
                "✅ Amine Approved<br><br>" +
                "❤️ Love Detected";

            nextBtn.style.display = "none";
            break;
    }
};
