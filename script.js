const lockScreen = document.getElementById("lock-screen");
const homeScreen = document.getElementById("home-screen");
const appScreen = document.getElementById("app-screen");
const unlockButton = document.getElementById("unlock-button");
const backButton = document.getElementById("back-button");
const homeButton = document.getElementById("home-button");
const appTitle = document.getElementById("app-title");
const appContent = document.getElementById("app-content");
const phoneTime = document.getElementById("phone-time");
const lockTime = document.getElementById("locktime");
const lockDate = document.getElementById("lockdate");
const homeTime = document.getElementById("home-time");
const apps = document.querySelectorAll(".app");
const dockButtons = document.querySelectorAll(".dock-button");

function updateTime() {

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();

    let hour12 = hours % 12;

    if (hour12 === 0) {
        hour12 = 12;
    }

    const minuteText = String(minutes).padStart(2, "0");

    const time = `${hour12}:${minuteText}`;

    phoneTime.textContent = time;
    lockTime.textContent = time;
    homeTime.textContent = time;

    const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ];

    lockDate.textContent =
        `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}

updateTime();

setInterval(updateTime, 1000);

function showLockScreen() {

    lockScreen.classList.remove("hidden");

    homeScreen.classList.add("hidden");

    appScreen.classList.add("hidden");

}

function showHomeScreen() {

    lockScreen.classList.add("hidden");

    homeScreen.classList.remove("hidden");

    appScreen.classList.add("hidden");

}

function showAppScreen() {

    lockScreen.classList.add("hidden");

    homeScreen.classList.add("hidden");

    appScreen.classList.remove("hidden");

}

unlockButton.addEventListener("click", function () {

    showHomeScreen();

});

function openApp(appName) {

    showAppScreen();

    if (appName === "chrome") {
        openChrome();
    }

    else if (appName === "instagram") {
        openInstagram();
    }

    else if (appName === "calculator") {
        openCalculator();
    }

    else if (appName === "clock") {
        openClock();
    }

    else if (appName === "gallery") {
        openGallery();
    }

    else if (appName === "settings") {
        openSettings();
    }

    else if (appName === "pulse") {
        openPulse();
    }

}
apps.forEach(function (app) {

    app.addEventListener("click", function () {

        const appName = app.dataset.app;

        openApp(appName);

    });

});

dockButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const appName = button.dataset.app;

        openApp(appName);

    });

});

backButton.addEventListener("click", function () {

    showHomeScreen();

});

homeButton.addEventListener("click", function () {

    showHomeScreen();

});

function openChrome() {

    appTitle.textContent = "Chrome";

    appContent.innerHTML = `
        <div class="browser">

            <input
                id="browser-input"
                type="text"
                placeholder="Search or enter address"
            >

            <button id="browser-go">
                Go
            </button>

            <p>
                Search something or enter a website.
            </p>

        </div>
    `;

    const input = document.getElementById("browser-input");
    const goButton = document.getElementById("browser-go");

    function search() {

        const value = input.value.trim();

        if (value === "") {
            return;
        }

        if (
            value.startsWith("http://") ||
            value.startsWith("https://")
        ) {

            window.open(value, "_blank");

        }

        else if (
            value.includes(".") &&
            !value.includes(" ")
        ) {

            window.open(
                "https://" + value,
                "_blank"
            );

        }

        else {

            window.open(
                "https://www.google.com/search?q=" +
                encodeURIComponent(value),
                "_blank"
            );

        }

    }

    goButton.addEventListener("click", search);

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            search();

        }

    });

}

function openInstagram() {

    appTitle.textContent = "Instagram";

    appContent.innerHTML = `
        <div class="instagram-page">

            <h3>@red0x</h3>

            <p>12 posts · 106 followers</p>

            <hr>

            <div class="instagram-post">

                <div class="fake-post-image">
                    no image
                </div>

                <p>
                    <strong>@red0x</strong>
                    building Pocket OS.
                </p>

                <button class="like-button">
                    Like
                </button>

            </div>

            <div class="instagram-post">

                <div class="fake-post-image">
                    another post
                </div>

                <p>
                    <strong>@red0x</strong>
                    testing Pulse.
                </p>

                <button class="like-button">
                    Like
                </button>

            </div>

        </div>
    `;

    const likeButtons =
        document.querySelectorAll(".like-button");

    likeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            if (button.textContent === "Like") {

                button.textContent = "Liked";

            }

            else {

                button.textContent = "Like";

            }

        });

    });

}

function openCalculator() {

    appTitle.textContent = "Calculator";

    appContent.innerHTML = `
        <div class="calculator">

            <input
                id="calc-display"
                type="text"
                readonly
            >

            <div class="calc-buttons">

                <button data-value="7">7</button>
                <button data-value="8">8</button>
                <button data-value="9">9</button>
                <button data-value="/">÷</button>

                <button data-value="4">4</button>
                <button data-value="5">5</button>
                <button data-value="6">6</button>
                <button data-value="*">×</button>

                <button data-value="1">1</button>
                <button data-value="2">2</button>
                <button data-value="3">3</button>
                <button data-value="-">−</button>

                <button data-value="0">0</button>
                <button data-value=".">.</button>
                <button id="calc-clear">C</button>
                <button data-value="+">+</button>

                <button id="calc-equals">
                    =
                </button>

            </div>

        </div>
    `;

    const display =
        document.getElementById("calc-display");

    const buttons =
        document.querySelectorAll("[data-value]");

    const clear =
        document.getElementById("calc-clear");

    const equals =
        document.getElementById("calc-equals");


    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            display.value += button.dataset.value;

        });

    });


    clear.addEventListener("click", function () {

        display.value = "";

    });


    equals.addEventListener("click", function () {

        try {

            if (display.value === "") {
                return;
            }

            display.value =
                Function("return " + display.value)();

        }

        catch {

            display.value = "Error";

        }

    });

}

function openClock() {

    appTitle.textContent = "Clock";

    appContent.innerHTML = `
        <div class="clock-page">

            <div id="big-clock">
                12:00:00
            </div>

            <p id="clock-date">
                Loading...
            </p>

            <hr>

            <p>
                Pocket OS Clock
            </p>

        </div>
    `;

    function updateClockApp() {

        const now = new Date();

        let hours = now.getHours();

        const minutes =
            String(now.getMinutes()).padStart(2, "0");

        const seconds =
            String(now.getSeconds()).padStart(2, "0");

        hours = hours % 12 || 12;

        const time =
            `${String(hours).padStart(2, "0")}:${minutes}:${seconds}`;

        document.getElementById("big-clock").textContent =
            time;

        document.getElementById("clock-date").textContent =
            now.toDateString();

    }

    updateClockApp();

    setInterval(updateClockApp, 1000);

}

function openGallery() {

    appTitle.textContent = "Gallery";

    appContent.innerHTML = `
        <div class="gallery-page">

            <h3>Your Gallery</h3>

            <input
                id="gallery-upload"
                type="file"
                accept="image/*"
                multiple
            >

            <div id="gallery-images">
                <p>No images yet.</p>
            </div>

        </div>
    `;

    const upload =
        document.getElementById("gallery-upload");

    const gallery =
        document.getElementById("gallery-images");


    upload.addEventListener("change", function () {

        const files = upload.files;

        if (!files.length) {
            return;
        }

        gallery.innerHTML = "";

        Array.from(files).forEach(function (file) {

            const image =
                document.createElement("img");

            image.src =
                URL.createObjectURL(file);

            image.alt = file.name;

            image.style.width = "100%";

            image.style.marginBottom = "10px";

            gallery.appendChild(image);

        });

    });

}


function openSettings() {

    appTitle.textContent = "Settings";

    appContent.innerHTML = `
        <div class="settings-page">

            <h3>Phone Settings</h3>

            <p>Wallpaper</p>

            <input
                id="wallpaper-input"
                type="file"
                accept="image/*"
            >

            <hr>

            <p>Lock screen</p>

            <button id="set-pin">
                Set PIN
            </button>

            <button id="remove-pin">
                Remove PIN
            </button>

            <hr>

            <button id="reset-phone">
                Reset Pocket OS
            </button>

        </div>
    `;


    const wallpaperInput =
        document.getElementById("wallpaper-input");


    wallpaperInput.addEventListener("change", function () {

        const file = wallpaperInput.files[0];

        if (!file) {
            return;
        }

        const reader = new FileReader();

        reader.onload = function () {

            const wallpaper = reader.result;

            localStorage.setItem(
                "pocketos-wallpaper",
                wallpaper
            );

            document.querySelector(
                ".phone-screen"
            ).style.backgroundImage =
                `url("${wallpaper}")`;

        };

        reader.readAsDataURL(file);

    });


    document
        .getElementById("set-pin")
        .addEventListener("click", function () {

            const pin = prompt(
                "Set a PIN:"
            );

            if (pin === null) {
                return;
            }

            if (pin.trim() === "") {

                alert("PIN cannot be empty.");

                return;

            }

            localStorage.setItem(
                "pocketos-pin",
                pin
            );

            alert("PIN saved.");

        });


    document
        .getElementById("remove-pin")
        .addEventListener("click", function () {

            localStorage.removeItem(
                "pocketos-pin"
            );

            alert("PIN removed.");

        });


    document
        .getElementById("reset-phone")
        .addEventListener("click", function () {

            const reset =
                confirm("Reset Pocket OS?");

            if (!reset) {
                return;
            }

            localStorage.clear();

            location.reload();

        });

}


function openPulse() {

    appTitle.textContent = "Pulse";

    appContent.innerHTML = `
        <div class="pulse-page">

            <canvas
                id="pulse-canvas"
                width="320"
                height="420">
            </canvas>

            <div class="pulse-controls">

                <button id="pulse-start">
                    Start
                </button>

                <button id="pulse-restart">
                    Restart
                </button>

            </div>

            <p id="pulse-score">
                Score: 0
            </p>

        </div>
    `;

    startPulse();

}


function startPulse() {

    const canvas =
        document.getElementById("pulse-canvas");

    const ctx =
        canvas.getContext("2d");

    const startButton =
        document.getElementById("pulse-start");

    const restartButton =
        document.getElementById("pulse-restart");

    const scoreText =
        document.getElementById("pulse-score");


    let player = {

        x: 50,
        y: 330,

        width: 25,
        height: 25,

        velocityY: 0,

        jumpPower: -10,

        gravity: 0.5,

        grounded: false

    };


    let obstacles = [];

    let score = 0;

    let gameRunning = false;

    let gameOver = false;

    let gameSpeed = 3;


    function resetGame() {

        player.x = 50;

        player.y = 330;

        player.velocityY = 0;

        obstacles = [];

        score = 0;

        gameSpeed = 3;

        gameRunning = false;

        gameOver = false;

        scoreText.textContent =
            "Score: 0";

        draw();

    }


    function jump() {

        if (!gameRunning) {
            return;
        }

        if (player.grounded) {

            player.velocityY =
                player.jumpPower;

            player.grounded = false;

        }

    }


    function createObstacle() {

        obstacles.push({

            x: canvas.width,

            y: 355,

            width: 25,

            height: 45

        });

    }


    function collision(a, b) {

        return (

            a.x < b.x + b.width &&

            a.x + a.width > b.x &&

            a.y < b.y + b.height &&

            a.y + a.height > b.y

        );

    }


    function update() {

        if (!gameRunning) {
            return;
        }


        player.velocityY +=
            player.gravity;

        player.y +=
            player.velocityY;


        if (
            player.y + player.height >=
            400
        ) {

            player.y =
                400 - player.height;

            player.velocityY = 0;

            player.grounded = true;

        }


        obstacles.forEach(function (obstacle) {

            obstacle.x -= gameSpeed;

        });


        obstacles =
            obstacles.filter(function (obstacle) {

                return obstacle.x +
                    obstacle.width > 0;

            });


        for (const obstacle of obstacles) {

            if (collision(player, obstacle)) {

                gameRunning = false;

                gameOver = true;

            }

        }


        score++;

        scoreText.textContent =
            "Score: " + score;


        if (score % 500 === 0) {

            gameSpeed += 0.3;

        }

    }


    function draw() {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        ctx.fillStyle = "#e5e5e5";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );


        ctx.fillStyle = "#222";

        ctx.fillRect(
            0,
            400,
            canvas.width,
            20
        );


        ctx.fillStyle = "#111";

        ctx.fillRect(
            player.x,
            player.y,
            player.width,
            player.height
        );


        ctx.fillStyle = "#777";

        obstacles.forEach(function (obstacle) {

            ctx.fillRect(
                obstacle.x,
                obstacle.y,
                obstacle.width,
                obstacle.height
            );

        });


        ctx.fillStyle = "#222";

        ctx.font = "20px Arial";

        ctx.textAlign = "center";


        if (!gameRunning && !gameOver) {

            ctx.fillText(
                "Press Start",
                canvas.width / 2,
                200
            );

        }


        if (gameOver) {

            ctx.font = "24px Arial";

            ctx.fillText(
                "Game Over",
                canvas.width / 2,
                190
            );

        }

    }


    function gameLoop() {

        update();

        draw();

        requestAnimationFrame(gameLoop);

    }


    startButton.addEventListener(
        "click",
        function () {

            gameRunning = true;

            gameOver = false;

        }
    );


    restartButton.addEventListener(
        "click",
        function () {

            resetGame();

            gameRunning = true;

        }
    );


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.code === "Space" ||
                event.code === "ArrowUp"
            ) {

                event.preventDefault();

                jump();

            }

        }
    );


    canvas.addEventListener(
        "click",
        function () {

            jump();

        }
    );


    setInterval(function () {

        if (gameRunning) {

            createObstacle();

        }

    }, 1500);


    resetGame();

    gameLoop();

}

function loadWallpaper() {

    const savedWallpaper =
        localStorage.getItem(
            "pocketos-wallpaper"
        );

    if (!savedWallpaper) {
        return;
    }

    document.querySelector(
        ".phone-screen"
    ).style.backgroundImage =
        `url("${savedWallpaper}")`;

}

loadWallpaper();

showLockScreen();

console.log("Pocket OS started!");