/* --- CONTROLE DO CABEÇALHO --- */
const cabecalho = document.getElementById('cabecalho');
if (cabecalho) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            cabecalho.classList.add('rolagem');
        } else {
            cabecalho.classList.remove('rolagem');
        }
    });
}

const logoTopo = document.getElementById('logo-topo');
if (logoTopo) {
    logoTopo.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* --- LÓGICA DO CARROSSEL PREMIUM COM AUTO-PLAY --- */
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('track');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    // Se os elementos não existirem na página (ex: tela de login), o script para aqui e não dá erro
    if (!track || !nextBtn || !prevBtn) return;

    let index = 0;
    const intervalTime = 4000; // Tempo do Auto-Play (4 segundos)
    let autoPlay;

    function getItemsVisible() {
        if (window.innerWidth > 1024) return 3; // Desktop
        if (window.innerWidth > 768) return 2;  // Tablet
        return 1;                               // Mobile
    }

    function atualizarCarrossel() {
        const items = document.querySelectorAll('.carrossel-item');
        const itemsVisible = window.innerWidth > 1024 ? 3 : (window.innerWidth > 768 ? 2 : 1);
        const totalItems = items.length;
        const maxIndex = totalItems - itemsVisible;

        if (index > maxIndex) index = 0;
        if (index < 0) index = maxIndex;

        const width = items[0].clientWidth;
        track.style.transform = `translateX(-${index * width}px)`;

        // --- LÓGICA DE DESTAQUE ---
        items.forEach((item, i) => {
            item.classList.remove('item-central');

            // No desktop (3 itens), o central é o index + 1
            let centro;
            if (window.innerWidth > 1024) {
                centro = index + 1;
            } else {
                centro = index; // No mobile o próprio item é o centro
            }

            if (i === centro) {
                item.classList.add('item-central');
            }
        });
    }

    const moverProximo = () => {
        const itemsVisible = getItemsVisible();
        const totalItems = document.querySelectorAll('.carrossel-item').length;
        const maxIndex = totalItems - itemsVisible;

        if (index < maxIndex) {
            index++;
        } else {
            index = 0; // Volta ao início (Loop Infinito)
        }
        atualizarCarrossel();
    };

    const moverAnterior = () => {
        const itemsVisible = getItemsVisible();
        const totalItems = document.querySelectorAll('.carrossel-item').length;
        const maxIndex = totalItems - itemsVisible;

        if (index > 0) {
            index--;
        } else {
            index = maxIndex; // Vai para o fim
        }
        atualizarCarrossel();
    };

    // Iniciar Auto-Play
    const startAutoPlay = () => {
        autoPlay = setInterval(moverProximo, intervalTime);
    };

    // Parar Auto-Play (quando o usuário clica ou passa o mouse)
    const stopAutoPlay = () => {
        clearInterval(autoPlay);
    };

    // Eventos de Clique
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        moverProximo();
        startAutoPlay(); // Reinicia o timer após o clique
    });

    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        moverAnterior();
        startAutoPlay();
    });

    // Pausar quando o mouse estiver em cima dos cards
    track.addEventListener('mouseenter', stopAutoPlay);
    track.addEventListener('mouseleave', startAutoPlay);

    // Ajustar se a janela mudar de tamanho
    window.addEventListener('resize', atualizarCarrossel);

    // Inicialização
    startAutoPlay();
    atualizarCarrossel();
});

/* --- LÓGICA DEFINITIVA DO CARROSSEL INFINITO --- */
/* --- JAVASCRIPT DO CARROSSEL COM BOTÕES E AUTO PLAY --- */
document.addEventListener('DOMContentLoaded', () => {
    const trilha = document.getElementById('trilhaPremium');
    const btnProximo = document.getElementById('btnProximo');
    const btnAnterior = document.getElementById('btnAnterior');
    const viewport = document.querySelector('.viewport-carrossel');

    if (!trilha || !btnProximo || !btnAnterior) return;

    let isAnimating = false;
    let autoPlayTimer;

    // O item do meio será sempre o segundo (índice 1)
    function atualizarDestaque() {
        const itens = trilha.querySelectorAll('.item-carrossel');
        itens.forEach(item => item.classList.remove('foco'));

        // No celular foca no 0, no PC foca no 1 (meio)
        const indiceFoco = window.innerWidth > 900 ? 1 : 0;
        if (itens[indiceFoco]) itens[indiceFoco].classList.add('foco');
    }

    function avançar() {
        if (isAnimating) return;
        isAnimating = true;

        // Acelerei para 0.3s (300ms)
        trilha.style.transition = 'transform 0.3s ease-in-out';
        trilha.style.transform = window.innerWidth > 900 ? 'translateX(-33.3333%)' : 'translateX(-100%)';

        setTimeout(() => {
            trilha.style.transition = 'none';
            trilha.appendChild(trilha.firstElementChild);
            trilha.style.transform = 'translateX(0)';

            atualizarDestaque();
            isAnimating = false;
        }, 300); // Ajustado para 300ms
    }

    function voltar() {
        if (isAnimating) return;
        isAnimating = true;

        trilha.style.transition = 'none';
        trilha.insertBefore(trilha.lastElementChild, trilha.firstElementChild);
        trilha.style.transform = window.innerWidth > 900 ? 'translateX(-33.3333%)' : 'translateX(-100%)';

        void trilha.offsetWidth;

        trilha.style.transition = 'transform 0.3s ease-in-out';
        trilha.style.transform = 'translateX(0)';

        setTimeout(() => {
            atualizarDestaque();
            isAnimating = false;
        }, 300); // Ajustado para 300ms
    }

    // Controle do Auto Play
    function iniciarAutoPlay() {
        clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(avançar, 2000); // De 3.5s para 2 segundos
    }

    // Eventos dos Botões
    btnProximo.addEventListener('click', () => {
        avançar();
        iniciarAutoPlay(); // Reinicia o timer ao clicar
    });

    btnAnterior.addEventListener('click', () => {
        voltar();
        iniciarAutoPlay();
    });

    // Pausa se o mouse estiver em cima
    viewport.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
    viewport.addEventListener('mouseleave', iniciarAutoPlay);
    window.addEventListener('resize', atualizarDestaque);

    // Liga tudo
    atualizarDestaque();
    iniciarAutoPlay();
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formEtapa1');
    const cnpjInput = document.getElementById('cnpj');

    // Máscara CNPJ
    cnpjInput?.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '');
        v = v.replace(/^(\d{2})(\d)/, '$1.$2');
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
        v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
        v = v.replace(/(\d{4})(\d)/, '$1-$2');
        e.target.value = v.substring(0, 18);
    });

    // Lógica do Botão Próximo
    form?.addEventListener('submit', (e) => {
        e.preventDefault();

        // Aqui guardaremos os dados para usar depois
        console.log("Dados da Etapa 1 salvos.");

        // Por enquanto, apenas um alerta antes de seguirmos para a próxima fase do projeto
        alert("Dados da Empresa validados! Pronto para a Etapa 2?");
    });

    const telPrincipal = document.getElementById('telPrincipal');
    const telAlternativo = document.getElementById('telAlternativo');

    const aplicarMascaraTelefone = (input) => {
        input?.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length <= 10) {
                v = v.replace(/^(\d{2})(\d)/, '($1) $2');
                v = v.replace(/(\d{4})(\d)/, '$1-$2');
            } else {
                v = v.replace(/^(\d{2})(\d)/, '($1) $2');
                v = v.replace(/(\d{5})(\d)/, '$1-$2');
            }
            e.target.value = v.substring(0, 15);
        });

        // Adicione dentro do seu DOMContentLoaded ou onde estão as máscaras:

        const cpfRep = document.getElementById('cpfRepresentante');
        const telRep = document.getElementById('telPessoal');

        // Máscara CPF
        cpfRep?.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            v = v.replace(/(\d{3})(\d)/, '$1.$2');
            v = v.replace(/(\d{3})(\d)/, '$1.$2');
            v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = v.substring(0, 14);

            // Pequeno feedback visual de erro
            if (v.length === 14 && !validarCPF(v)) {
                cpfRep.style.borderBottomColor = "#ff4d4d";
            } else {
                cpfRep.style.borderBottomColor = "";
            }
        });

        // Reutilize a função aplicarMascaraTelefone que criamos na etapa anterior
        aplicarMascaraTelefone(telRep);

        // Função de validação de CPF (Algoritmo Oficial)
        function validarCPF(cpf) {
            cpf = cpf.replace(/[^\d]+/g, '');
            if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
            let soma = 0, resto;
            for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
            resto = (soma * 10) % 11;
            if ((resto == 10) || (resto == 11)) resto = 0;
            if (resto != parseInt(cpf.substring(9, 10))) return false;
            soma = 0;
            for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
            resto = (soma * 10) % 11;
            if ((resto == 10) || (resto == 11)) resto = 0;
            if (resto != parseInt(cpf.substring(10, 11))) return false;
            return true;
        }

        const documentoSocio = document.getElementById('documentoSocio1');

        documentoSocio?.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');

            if (v.length <= 11) { // CPF
                v = v.replace(/(\d{3})(\d)/, '$1.$2');
                v = v.replace(/(\d{3})(\d)/, '$1.$2');
                v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            } else { // CNPJ
                v = v.replace(/^(\d{2})(\d)/, '$1.$2');
                v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
                v = v.replace(/\.(\d{3})(\d)/, '.$1/$2');
                v = v.replace(/(\d{4})(\d)/, '$1-$2');
            }
            e.target.value = v.substring(0, 18);
        });

        // Dentro do seu DOMContentLoaded
        const formFinal = document.getElementById('multiStepForm');

        formFinal?.addEventListener('submit', (e) => {
            e.preventDefault();

            const senha = document.getElementById('senha').value;
            const confirma = document.getElementById('confirmaSenha').value;

            if (senha !== confirma) {
                alert("As senhas não coincidem. Por favor, verifique.");
                document.getElementById('confirmaSenha').style.borderBottomColor = "#ff4d4d";
                return;
            }

            // Efeito de carregamento no botão
            const btn = document.querySelector('.btn-finalizar');
            btn.innerHTML = "<span>Processando sua conta...</span>";
            btn.style.opacity = "0.7";
            btn.disabled = true;

            setTimeout(() => {
                alert("Parabéns! Sua conta Business foi solicitada com sucesso. Verifique seu e-mail para os próximos passos.");
                window.location.href = "index.html"; // Volta para a home
            }, 2500);
        });
    };

    aplicarMascaraTelefone(telPrincipal);
    aplicarMascaraTelefone(telAlternativo);
});

function proximaEtapa(n) {
    // Esconde todas as partes
    document.querySelectorAll('.etapa-content').forEach(etapa => {
        etapa.classList.remove('active');
    });

    // Mostra a parte que queremos
    document.getElementById('etapa' + n).classList.add('active');

    // Atualiza as bolinhas lá no topo
    const steps = document.querySelectorAll('.step');
    steps.forEach((step, index) => {
        if (index < n - 1) {
            step.classList.add('completed');
            step.innerHTML = "✓";
        } else if (index === n - 1) {
            step.classList.add('active');
            step.innerHTML = n;
        } else {
            step.classList.remove('active', 'completed');
            step.innerHTML = index + 1;
        }
    });
}

function voltarEtapa(n) {
    proximaEtapa(n);
}


const btnMobile = document.getElementById('btn-mobile');

function toggleMenu(event) {
    if (event.type === 'touchstart') event.preventDefault();
    const nav = document.getElementById('nav-menu');
    nav.classList.toggle('active');
    
    // Acessibilidade
    const active = nav.classList.contains('active');
    event.currentTarget.setAttribute('aria-expanded', active);
    
    // Trava o scroll da página ao abrir o menu
    document.body.style.overflow = active ? 'hidden' : 'auto';
}

btnMobile.addEventListener('click', toggleMenu);
btnMobile.addEventListener('touchstart', toggleMenu);



function mudarSessao(idProxima) {
    const sessaoAtual = document.querySelector('.sessao-interativa.ativa');
    const proximaSessao = document.getElementById(idProxima);

    if (sessaoAtual && proximaSessao) {
        // Sai a atual
        sessaoAtual.classList.remove('ativa');
        sessaoAtual.classList.add('saindo');

        // Entra a próxima
        proximaSessao.classList.add('ativa');

        // Limpa o rastro da antiga após a animação
        setTimeout(() => {
            sessaoAtual.classList.remove('saindo');
        }, 800);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const itens = document.querySelectorAll('.item-3d');
    const btnNext = document.querySelector('.next');
    const btnPrev = document.querySelector('.prev');
    let currentIndex = 0; 
    const total = itens.length;

    function updateLayout() {
        itens.forEach((item, index) => {
            // Remove todas as classes de posicionamento
            item.classList.remove('foco', 'afastado-esq', 'afastado-dir', 'escondido');
            
            // Lógica Matemática para Carrossel Infinito
            // Calculamos a distância entre o item e o foco de forma circular
            let diff = index - currentIndex;

            // Ajuste para o comportamento circular (o "pulo" do último pro primeiro)
            if (diff > Math.floor(total / 2)) diff -= total;
            if (diff < -Math.floor(total / 2)) diff += total;

            if (diff === 0) {
                item.classList.add('foco');
            } else if (diff === -1) {
                item.classList.add('afastado-esq');
            } else if (diff === 1) {
                item.classList.add('afastado-dir');
            } else {
                item.classList.add('escondido');
            }
        });
    }

    btnNext.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % total;
        updateLayout();
    });

    btnPrev.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + total) % total;
        updateLayout();
    });

    // Clique direto no card lateral
    itens.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            updateLayout();
        });
    });

    updateLayout();
});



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