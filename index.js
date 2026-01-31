const robot = require("robotjs");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeLikeHuman(text, delay = 10) {
    for (const char of text) {
        robot.typeString(char);
        await sleep(delay);
    }
}

(async () => {
    await sleep(2000); // time to focus the target window
    await typeLikeHuman("Hello, this is typed one character at a time.");
})();
