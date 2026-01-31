const robot = require("robotjs");


function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function randomDelay(min = 20, max = 40) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function typeLikeHuman(text) {
    for (const char of text) {
        robot.typeString(char);

        if (char === " " || char === "." || char === ",") {
            await sleep(randomDelay(40, 100));
        } else {
            await sleep(randomDelay());
        }
    }
}

(async () => {
    await sleep(2000); // time to focus the target window
    await typeLikeHuman("Hello, this is typed one character at a time.");
})();