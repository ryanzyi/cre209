let isSpacePressed = false;

window.addEventListener('keydown', (event) => {
    if (event.code === 'Space' && !isSpacePressed) {
        isSpacePressed = true;
        console.log('Spacebar HOLD started');
        // Start your "hold" logic here (e.g., start a timer or animation)
    }
});

window.addEventListener('keyup', (event) => {
    if (event.code === 'Space') {
        isSpacePressed = false;
        console.log('Spacebar RELEASED');
        // Stop your "hold" logic here
    }
});
