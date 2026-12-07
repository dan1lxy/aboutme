document.addEventListener('DOMContentLoaded', () => {
    
    // Плавное появление элементов при скролле
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100; // Насколько элемент должен показаться, чтобы сработала анимация

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    
    // Запускаем один раз при загрузке (на случай, если элементы уже в зоне видимости)
    revealOnScroll();

    // Эффект параллакса для линии под именем (опционально, для красоты)
    const line = document.querySelector('.line');
    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 10 - 5;
        if(line) {
            line.style.transform = `scaleX(1) translateY(${x * 0.1}px)`;
        }
    });
});