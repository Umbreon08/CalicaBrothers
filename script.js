

document.addEventListener('DOMContentLoaded', () => {

    
    const bgMusic = document.querySelector('audio');
    if (bgMusic) {
        bgMusic.loop = true;
        bgMusic.volume = 0.35;

        
        document.body.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play().catch(() => {});
            }
        }, { once: true });
    }

    
    const players = document.querySelectorAll('.plyr1, .plyr2');

    players.forEach(img => {
        img.style.transition = 'all 0.15s';

        
        setInterval(() => {
            if (Math.random() < 0.18) {
                img.style.opacity = '0.4';
                img.style.filter = 'brightness(1.4) contrast(1.3)';
                setTimeout(() => {
                    img.style.opacity = '1';
                    img.style.filter = 'none';
                }, 120 + Math.random() * 80);
            }
        }, 1800 + Math.random() * 2400);
    });

    
    function bobAnimation() {
        players.forEach((img, i) => {
            const offset = Math.sin(performance.now() * 0.0015 + i * 3) * 12;
            img.style.transform = `translateY(${offset}px)`;
        });
        requestAnimationFrame(bobAnimation);
    }
    bobAnimation();

    
    const scanlines = document.createElement('div');
    scanlines.style.cssText = `
        position: fixed; inset: 0; pointer-events: none; z-index: 9999;
        background: repeating-linear-gradient(
            to bottom,
            transparent 0px,
            rgba(0,0,0,0.07) 1px,
            transparent 2px
        );
        background-size: 100% 4px;
        mix-blend-mode: multiply;
    `;
    document.body.appendChild(scanlines);

    
    function playSelectBeep() {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(880, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(220, audioCtx.currentTime + 0.12);

        gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.18);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.18);
    }

    players.forEach(img => {
        img.addEventListener('click', playSelectBeep);
    });

    
    console.log("%cCALICA BROS. – PLAYER SELECT", "font-family: 'Press Start 2P', cursive; font-size: 18px; color: #ffea00; background: #000; padding: 8px 12px;");
    console.log("%c↑ ↑ ↓ ↓ ← → ← → B A START", "color: #ff0044; font-size: 14px;");

});