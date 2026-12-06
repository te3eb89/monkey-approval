const monkey = document.getElementById("monkey");
const title = document.getElementById("title");
const message = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const secretBtn = document.getElementById("secretBtn");

let step = 0;

nextBtn.addEventListener("click", () => {

    if (step === 0) {

        progressBar.style.width = "35%";

        monkey.src = "./monkey-surprised.png";

        title.innerHTML =
            "INVESTIGATION IN PROGRESS";

        message.innerHTML =
            "Checking compatibility...<br><br>" +
            "Checking message history...<br><br>" +
            "WAIT...<br><br>" +
            "Paulina really said:<br><br>" +
            "❤️ I love you too ❤️";

        nextBtn.innerHTML =
            "Yes. It's true.";

        step++;
    }

    else if (step === 1) {

        progressBar.style.width = "75%";

        monkey.src = "./monkey-approves.png";

        title.innerHTML =
            "FINAL REVIEW";

        message.innerHTML =
            "The Monkey Council is extremely impressed.<br><br>" +
            "A final decision has been reached.";

        nextBtn.innerHTML =
            "Reveal Verdict";

        step++;
    }

    else if (step === 2) {

        progressBar.style.width = "100%";

        monkey.src = "./monkey-celebrate.png";

        title.innerHTML =
            "🏆 MONKEY APPROVED";

        message.innerHTML =
            "✅ Relationship Approved<br><br>" +
            "✅ Paulina Approved<br><br>" +
            "✅ Amine Approved<br><br>" +
            "❤️ Love Detected<br><br>" +

            "<strong>ACHIEVEMENTS UNLOCKED</strong><br><br>" +

            "🏅 First Date<br>" +
            "🏅 Official Couple<br>" +
            "🏅 I Love You<br>" +
            "🏅 Monkey Approval<br>" +
            "🏅 Banana Certified";

        nextBtn.style.display = "none";

        confetti({
            particleCount: 300,
            spread: 180
        });

        setInterval(() => {

            confetti({
                particleCount: 30,
                spread: 120
            });

        }, 2500);

        step++;
    }

});

secretBtn.addEventListener("click", () => {

    alert(
`🍌 CLASSIFIED REPORT

Probability that Amine smiles
when reading Paul's messages:

100%

Likelihood of monkey approval:

100%

Likelihood of Paulina being amazing:

CONFIRMED

FINAL VERDICT:

KEEP THIS HUMAN ❤️`
    );

});
