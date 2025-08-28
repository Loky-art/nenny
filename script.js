
let cardState = 0;
const card = document.getElementById('card');
const hintText = document.getElementById('hint-text');
const starsContainer = document.getElementById('stars-container');

/**
 * @param {MouseEvent} e
 */
function createClickParticles(e) {
    const x = e.clientX;
    const y = e.clientY;

    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';

        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;

        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 50 + 50;

        const targetX = Math.cos(angle) * distance;
        const targetY = Math.sin(angle) * distance;

        requestAnimationFrame(() => {
            sparkle.style.transform = `translate(${targetX}px, ${targetY}px) scale(0)`;
            sparkle.style.opacity = '0';
        });

        starsContainer.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 800);
    }
}

window.animateCard = function (event) {
    if (event.target.tagName === 'A' || event.target.tagName === 'BUTTON') {
        return;
    }

    createClickParticles(event);

    if (cardState === 2) {
        card.classList.add('is-closing');
    }

    cardState = (cardState + 1) % 3;
    card.classList.remove('leaf-opened', 'flipped-over');

    switch (cardState) {
        case 0:
            hintText.textContent = 'Toca para descubrir tu destino';
            setTimeout(() => {
                card.classList.remove('is-closing');
            }, 1200);
            break;
        case 1:
            card.classList.add('leaf-opened');
            hintText.textContent = 'Toca para revelar el lazo 🪢';
            break;
        case 2:
            card.classList.add('flipped-over');
            hintText.textContent = 'Toca para sellar el hilo ❤️';
            break;
    }
}

function createStar() {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.animationDuration = (Math.random() * 5 + 8) + 's';
    star.style.animationDelay = (Math.random() * 2) + 's';
    const size = Math.random() * 3 + 2;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    starsContainer.appendChild(star);

    setTimeout(() => { star.remove(); }, 13000);
}

// MODIFICAR: Frecuencia con la que aparecen nuevas estrellas (en milisegundos). Un número más bajo significa más estrellas.
setInterval(createStar, 250);
                            