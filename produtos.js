document.addEventListener('DOMContentLoaded', () => {
    const botoesFiltro = document.querySelectorAll('.btn-filtro');
    const cardsProduto = document.querySelectorAll('.card-produto');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            // 1. Remove a classe 'ativo' de todos os botões e adiciona no clicado
            botoesFiltro.forEach(btn => btn.classList.remove('ativo'));
            botao.classList.add('ativo');

            // 2. Pega o valor do filtro selecionado (todos, PF, PJ)
            const filtroSelecionado = botao.getAttribute('data-filtro');

            // 3. Mostra ou esconde os cards baseado no tipo
            cardsProduto.forEach(card => {
                const tipoCard = card.getAttribute('data-tipo');

                // Se clicou em "todos" OU se o tipo do card inclui a string do filtro (ex: 'PF-PJ' inclui 'PF')
                if (filtroSelecionado === 'todos' || tipoCard.includes(filtroSelecionado)) {
                    card.style.display = 'flex'; // Volta ao display normal do grid
                    // Pequena animação de fade-in
                    card.style.opacity = '0';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.display = 'none'; // Esconde o card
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
        // Pega a posição do alvo descontando a altura do seu header fixo (ex: 140px)
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - 0;
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;

        // --- DEFINA A VELOCIDADE AQUI ---
        // 1500ms = 1.5 segundos. Aumente para ficar mais lento.
        const duration = 800;

        let start = null;

        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;

            // Função de Easing (Ease-In-Out Quad)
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
    // Usamos o window.scrollTo com behavior smooth para uma subida nativa e fluida
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// BÔNUS: Fazer a logo aparecer apenas quando o usuário descer um pouco (opcional)
// Se quiser que a logo pulse quando o usuário estiver no topo:
const logo = document.getElementById('logo-topo');
setInterval(() => {
    logo.style.transform = "translateY(-3px)";
    setTimeout(() => {
        logo.style.transform = "translateY(0px)";
    }, 1000);
}, 3000);


const animarElementos = () => {
    const observerOptions = {
        threshold: 0.1, // Dispara quando 10% aparece
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Se for um container de cards, anima em cascata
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

    // Seleciona os alvos
    const targets = document.querySelectorAll('.hero-produtos, .card-produto, .col-footer, .rodape-completo');

    targets.forEach(target => {
        target.classList.add('reveal-init'); // Aplica o estado inicial via JS
        observer.observe(target);
    });
};

// Executa apenas quando o DOM estiver totalmente pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animarElementos);
} else {
    animarElementos();
}