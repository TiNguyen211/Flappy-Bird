document.addEventListener("keydown", function(e) {
    if (e.code === "Space") {
        accelerate(- 0.25);
    }
});

document.addEventListener("keyup", function(e) {
    if (e.code === "Space") {
        accelerate(0.05);
    }
});
