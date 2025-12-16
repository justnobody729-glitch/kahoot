function yuborish() {
    let name = document.getElementById("name").value.trim();
    let lastName = document.getElementById("last-name").value.trim();

    if (name === "" || lastName === "") {
        alert("Iltimos, ism va familiyangizni kiriting");
        return;
    }

    localStorage.setItem("name", name);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("score", "0");

    window.location.href = "test1.html";
}

function tekshir(togriJavob, nextPage, questionName) {
    let answers = document.getElementsByName(questionName);  
    let tanlangan = null;

    for (let i = 0; i < answers.length; i++) {
        if (answers[i].checked) {
            tanlangan = answers[i].value;
            break;
        }
    }


    let score = parseInt(localStorage.getItem("score")) || 0;

    if (tanlangan === togriJavob) {
        score++;
        localStorage.setItem("score", score);
    } else {
        alert("Noto'g'ri javob. " + togriJavob);
    }

    updateNavbar();

    setTimeout(function() {
        window.location.href = nextPage;
    }, 1000);
}

function updateNavbar() {
    let name = localStorage.getItem("name");
    let lastName = localStorage.getItem("lastName");
    let score = localStorage.getItem("score") || "0";

    let userInfo = document.getElementById("userInfo");
    if (userInfo) {
        if (name && lastName) {
            userInfo.innerText = `${name} ${lastName} | Ball: ${score}`;
        } else {
            userInfo.innerText = `Ism Familiya | Ball: ${score}`;
        }
    }
}

function showResults() {
    let name = localStorage.getItem("name");
    let lastName = localStorage.getItem("lastName");
    let score = localStorage.getItem("score") || "0";
    let totalQuestions = 5;

    updateNavbar();

    let percentage = (score / totalQuestions) * 100;
    let message = "";

    if (percentage >= 80) {
        message = "Siz yutdingiz";
    } 

    let finalScoreElement = document.getElementById("finalScore");
    let scoreMessageElement = document.getElementById("scoreMessage");

    if (finalScoreElement) {
        finalScoreElement.innerHTML = `
            ${name} ${lastName}<br>
            <span style="color: #000000ff; font-size: 80px;">${score}/${totalQuestions}</span><br>
            ${percentage.toFixed(0)}%
        `;
    }

    if (scoreMessageElement) {
        scoreMessageElement.textContent = message;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    
    if (window.location.pathname.includes("result.html") || 
        window.location.pathname.includes("result")) {
        showResults();
    }
});