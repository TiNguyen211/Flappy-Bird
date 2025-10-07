let myGame;
let myObstacles = [];
let myScore;
let gameOver = false;

function playGame() {
    document.getElementById("restartBtn").style.display = "none";
    gameOver = false;  // chơi lại
    startGame();
}

function startGame() {
    myObstacles = [];
    myGame = new component(
        40, 40,
        "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=1200,height=1200,fit=cover,f=png/5e0df231478aa0a331a4718d09dd91a2/flappy-bird.png",
        10, 120,
        "image"
    );
    myGame.gravity = 0.05;
    myScore = new component("30px", "Consolas", "black", 20, 40, "text");
    myGameArea.start();
    myGameArea.scoreValue = 0;
}

let myGameArea = {
    canvas: document.getElementById("myCanvas"),
    start: function() {
        this.context = this.canvas.getContext("2d");
        this.frameNo = 0;
        clearInterval(this.interval);
        this.interval = setInterval(updateGameArea, 20);  // cứ 20ms vẽ lại 1 frame
    },
    clear: function() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    },
    stop: function() {
        clearInterval(this.interval);
    }
};

function component(width, height, color, x, y, type) {  // tạo môi trường
    this.type = type;
    this.width = width;
    this.height = height;
    this.speedX = 0;
    this.speedY = 0;
    this.x = x;
    this.y = y;
    this.gravity = 0;
    this.gravitySpeed = 0;

    if (this.type === "image") {
        this.image = new Image();
        this.image.src = color;
    }

    this.update = function() {
        let ctx = myGameArea.context;
        if (this.type === "text") {
            ctx.font = this.width + " " + this.height;
            ctx.fillStyle = color;
            ctx.fillText(this.text, this.x, this.y);
        } else if (this.type === "image") {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            ctx.fillStyle = color;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }

    this.newPos = function() {
        this.gravitySpeed += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY + this.gravitySpeed;
        this.hitBottom();
    }

    this.hitBottom = function() {
        var rockbottom = myGameArea.canvas.height - this.height;
        if (this.y > rockbottom) {
            this.y = rockbottom;
            endGame();
        }
    }

    this.crashWith = function(otherobj) {
        let left = this.x;
        let right = this.x + (this.width);
        let top = this.y;
        let bottom = this.y + (this.height);
        let otherleft = otherobj.x;
        let otherright = otherobj.x + (otherobj.width);
        let othertop = otherobj.y;
        let otherbottom = otherobj.y + (otherobj.height);
        let crash = true;
        if ((bottom < othertop) || (top > otherbottom) ||
            (right < otherleft) || (left > otherright)) {
            crash = false;
        }
        return crash;
    }
}

function updateGameArea() {
    if (gameOver) return;

    let x, height, gap, minHeight, maxHeight, minGap, maxGap;

    for (let i = 0; i < myObstacles.length; i++) {
        if (myGame.crashWith(myObstacles[i])) {
            endGame();
            return;
        }
    }

    myGameArea.clear();
    myGameArea.frameNo += 1;

    if (myGameArea.frameNo == 1 || everyinterval(150)) {
        x = myGameArea.canvas.width;
        minHeight = 20;
        maxHeight = 200;
        height = Math.floor(Math.random()*(maxHeight-minHeight+1)+minHeight);
        minGap = 50;
        maxGap = 200;
        gap = Math.floor(Math.random()*(maxGap-minGap+1)+minGap);

        let topObstacle = new component(50, height, "pipeTop.png", x, 0, "image");
        let bottomObstacle = new component(50, myGameArea.canvas.height - height - gap, "pipeBottom.png", x, height + gap, "image");

        topObstacle.counted = false;
        myObstacles.push(topObstacle);
        myObstacles.push(bottomObstacle);
    }

    for (let i = 0; i < myObstacles.length; i++) {
        myObstacles[i].x += -1;
        myObstacles[i].update();

        if (i % 2 === 0) {
            let obs = myObstacles[i];
            if (!obs.counted && myGame.x > obs.x + obs.width) {
                myGameArea.scoreValue += 1;
                obs.counted = true;
            }
        }
    }

    myScore.text = "SCORE: " + myGameArea.scoreValue;
    myScore.update();

    myGame.newPos();
    myGame.update();
}

function endGame() {
    gameOver = true;
    myGameArea.stop();
    let ctx = myGameArea.context;
    ctx.font = "60px Consolas";
    ctx.fillStyle = "white";
    ctx.fillText("SUCH A BIRD BRAIN", 120, 200);
    document.getElementById("restartBtn").style.display = "inline-block";
}

function everyinterval(n) {
    return (myGameArea.frameNo / n) % 1 == 0;
}

function accelerate(n) {  // thay đổi trọng lực của nhân vật
    if (!gameOver) {
        myGame.gravity = n;
    }
}

function restartGame() {
    myObstacles = [];
    gameOver = false;
    playGame();
}
