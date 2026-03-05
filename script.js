const btn = document.getElementById('glow-btn');
const input = document.getElementById('name-input');
const contentContainer = document.getElementById('content-container');
const welcomeMessage = document.getElementById('welcome-message');

btn.addEventListener('click', (e) => {
    const name = input.value.trim();
    if (!name) {
        input.style.borderColor = '#ff0000';
        setTimeout(() => input.style.borderColor = '', 1000);
        return;
    }

    // Determine the button's position relative to the viewport
    const rect = btn.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    contentContainer.style.display = 'none';
    welcomeMessage.textContent = `Welcome ${name}!`;
    welcomeMessage.style.display = 'block';

    // Fire confetti from the button's center
    const duration = 2000;
    const end = Date.now() + duration;

    (function frame() {
        // Fire confetti from left-ish and right-ish of the center
        confetti({
            particleCount: 7,
            angle: 60,
            spread: 55,
            origin: { x: x - 0.05, y: y },
            colors: ['#ffe600', '#c4a32a', '#ffffff', '#ff0000', '#00ff00', '#0000ff']
        });
        confetti({
            particleCount: 7,
            angle: 120,
            spread: 55,
            origin: { x: x + 0.05, y: y },
            colors: ['#ffe600', '#c4a32a', '#ffffff', '#ff0000', '#00ff00', '#0000ff']
        });

        // Continue until the duration is complete
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Also a burst at the exact center
    confetti({
        particleCount: 100,
        spread: 100,
        origin: { x: x, y: y },
        colors: ['#ffe600', '#c4a32a', '#ffffff', '#ff0000', '#00ff00', '#0000ff'],
        startVelocity: 30,
        gravity: 1.2,
        scalar: 1.2,
        ticks: 200
    });
});
