const canvas = document.getElementById('matrix-bg');
const ctx = canvas.getContext('2d');

const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソ{}[]<>/\\;';
const fontSize = 15;
let columns;
let drops;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 8, 22, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const isPurple = Math.random() > 0.8;
        ctx.fillStyle = isPurple ? '#a855f7' : '#0ea5e9';
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);
setInterval(drawMatrix, 45);