document.addEventListener('DOMContentLoaded', () => {
    const botoesFiltro = document.querySelectorAll('.btn-filtro');
    const cardsProduto = document.querySelectorAll('.card-produto');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
            botao.classList.add('ativo');
            const filtroSelecionado = botao.getAttribute('data-filtro');
            cardsProduto.forEach(card => {
                const tipoCard = card.getAttribute('data-tipo');
                if (filtroSelecionado === 'todos' || tipoCard.includes(filtroSelecionado)) {
                    card.style.display = 'flex';
                    card.style.opacity = '0';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});

document.querySelector('.seta-scroll').addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 0;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        const duration = 800;
        let start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const time = progress / duration;
            const easing = time < 0.5 ? 2 * time * time : -1 + (4 - 2 * time) * time;
            window.scrollTo(0, startPosition + distance * easing);
            if (progress < duration) {
                window.requestAnimationFrame(step);
            }
        }
        window.requestAnimationFrame(step);
    }
});

document.getElementById('logo-topo').addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const logo = document.getElementById('logo-topo');
setInterval(() => {
    logo.style.transform = "translateY(-3px)";
    setTimeout(() => {
        logo.style.transform = "translateY(0px)";
    }, 1000);
}, 3000);


const animarElementos = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('grid-produtos')) {
                    const cards = entry.target.querySelectorAll('.card-produto');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('reveal-visible');
                        }, index * 150);
                    });
                } else {
                    entry.target.classList.add('reveal-visible');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const targets = document.querySelectorAll('.hero-produtos, .card-produto, .col-footer, .rodape-completo');

    targets.forEach(target => {
        target.classList.add('reveal-init');
        observer.observe(target);
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animarElementos);
} else {
    animarElementos();
}