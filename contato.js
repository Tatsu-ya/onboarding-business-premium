document.addEventListener('DOMContentLoaded', () => {

    // --- MÁSCARAS DE INPUT ---
    const cpfInput = document.getElementById('cpf');
    const telefoneInput = document.getElementById('telefone');

    // Máscara de CPF
    if (cpfInput) {
        cpfInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            v = v.replace(/(\d{3})(\d)/, '$1.$2');
            v = v.replace(/(\d{3})(\d)/, '$1.$2');
            v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            e.target.value = v.substring(0, 14);
        });
    }

    // Máscara de Telefone (Fixo ou Celular)
    if (telefoneInput) {
        telefoneInput.addEventListener('input', (e) => {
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
    }

    // --- LÓGICA DE ENVIO DO FORMULÁRIO E MODAL ---
    const formConsultor = document.getElementById('formConsultor');
    const modalSucesso = document.getElementById('modalSucesso');
    const btnFecharModal = document.getElementById('btnFecharModal');

    if (formConsultor) {
        formConsultor.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o "refresh" da página

    const btnSubmit = formConsultor.querySelector('.btn-finalizar');
    const formData = new FormData(formConsultor);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    btnSubmit.innerHTML = "<span>Enviando...</span>";
    btnSubmit.disabled = true;

    fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: json
        })
        .then(async (response) => {
            if (response.status == 200) {
                // SUCESSO: Ativa o seu modal premium
                modalSucesso.classList.add('ativo');
            } else {
                alert("Erro no envio. Verifique a chave ou tente o WhatsApp.");
            }
        })
        .catch(error => {
            alert("Erro de conexão. Tente novamente.");
        })
        .finally(() => {
            btnSubmit.innerHTML = "SOLICITAR CONTATO";
            btnSubmit.disabled = false;
        });
});
    }

    // Fecha o modal e limpa o formulário
    // Fecha o modal e redireciona para a página de produtos
    if (btnFecharModal) {
        btnFecharModal.addEventListener('click', () => {
            // Remove a classe para animação de saída (opcional, já que vai mudar de página)
            modalSucesso.classList.remove('ativo');

            // Redireciona o usuário
            window.location.href = "produtos.html";
        });
    }
});