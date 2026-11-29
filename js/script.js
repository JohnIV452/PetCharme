const botaoMenu = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const cabecalho = document.querySelector('.header');
const telaMobile = window.matchMedia('(max-width: 1000px)');

function definirMenu(aberto) {
    menu.classList.toggle('aberto', aberto);
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    if (aberto) menu.scrollTop = 0;
}

if (botaoMenu && menu && cabecalho) {
    cabecalho.classList.add('menu-ativo');

    botaoMenu.addEventListener('click', () => {
        definirMenu(!menu.classList.contains('aberto'));
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (!telaMobile.matches) return;
            definirMenu(false);
            const destino = document.getElementById(link.hash.slice(1));
            if (destino) {
                destino.setAttribute('tabindex', '-1');
                destino.focus({ preventScroll: true });
            }
        });
    });

    document.addEventListener('keydown', evento => {
        if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
            definirMenu(false);
            botaoMenu.focus();
        }
    });

    document.addEventListener('click', evento => {
        if (!menu.contains(evento.target) && !botaoMenu.contains(evento.target)) {
            definirMenu(false);
        }
    });

    cabecalho.addEventListener('focusout', evento => {
        if (evento.relatedTarget && !cabecalho.contains(evento.relatedTarget)) {
            definirMenu(false);
        }
    });

    telaMobile.addEventListener('change', () => {
        const focoNoMenu = menu.contains(document.activeElement);
        definirMenu(false);
        if (telaMobile.matches && focoNoMenu) botaoMenu.focus();
    });
}

const formulario = document.querySelector('#form-depoimento');
const listaDepoimentos = document.querySelector('#lista-depoimentos');
const mensagemFormulario = document.querySelector('#mensagem-formulario');
const chaveArmazenamento = 'petcharme-avaliacoes';
let avaliacoes = [];

function criarCardAvaliacao(avaliacao) {
    const card = document.createElement('article');
    card.className = 'card-depoimento';

    const cabecalho = document.createElement('div');
    cabecalho.className = 'card-depoimento-cabecalho';

    const identificacao = document.createElement('div');
    const nome = document.createElement('h3');
    nome.textContent = avaliacao.nome;
    identificacao.appendChild(nome);

    if (Number.isInteger(avaliacao.nota) && avaliacao.nota >= 1 && avaliacao.nota <= 5) {
        const estrelas = document.createElement('span');
        estrelas.className = 'estrelas-depoimento';
        estrelas.textContent = '★'.repeat(avaliacao.nota) + '☆'.repeat(5 - avaliacao.nota);
        estrelas.setAttribute('aria-label', `Nota ${avaliacao.nota} de 5`);
        identificacao.appendChild(estrelas);
    }

    cabecalho.appendChild(identificacao);

    const data = new Date(avaliacao.data);
    if (!Number.isNaN(data.getTime())) {
        const elementoData = document.createElement('time');
        elementoData.dateTime = data.toISOString();
        elementoData.textContent = new Intl.DateTimeFormat('pt-BR').format(data);
        cabecalho.appendChild(elementoData);
    }

    const comentario = document.createElement('p');
    comentario.textContent = avaliacao.comentario;
    card.append(cabecalho, comentario);
    return card;
}

function mostrarAvaliacoes() {
    if (!listaDepoimentos) return;

    if (avaliacoes.length === 0) {
        const aviso = document.createElement('p');
        aviso.className = 'estado-vazio';
        aviso.textContent = 'Ainda não há avaliações neste navegador. Compartilhe sua experiência!';
        listaDepoimentos.replaceChildren(aviso);
        return;
    }

    const conteudo = document.createDocumentFragment();
    avaliacoes.forEach(avaliacao => conteudo.appendChild(criarCardAvaliacao(avaliacao)));
    listaDepoimentos.replaceChildren(conteudo);
}

function carregarAvaliacoes() {
    try {
        const dados = JSON.parse(localStorage.getItem(chaveArmazenamento) || '[]');
        if (Array.isArray(dados)) {
            avaliacoes = dados.filter(item =>
                item &&
                typeof item.nome === 'string' && item.nome.trim().length >= 2 && item.nome.length <= 60 &&
                typeof item.comentario === 'string' && item.comentario.trim().length >= 5 && item.comentario.length <= 400 &&
                typeof item.data === 'string' &&
                (item.nota === undefined || (Number.isInteger(item.nota) && item.nota >= 1 && item.nota <= 5))
            ).slice(0, 20);
        }
    } catch (erro) {
        avaliacoes = [];
    }
    mostrarAvaliacoes();
}

function salvarAvaliacoes() {
    try {
        localStorage.setItem(chaveArmazenamento, JSON.stringify(avaliacoes));
        return true;
    } catch (erro) {
        return false;
    }
}

function avisarFormulario(texto, tipo = 'sucesso') {
    if (!mensagemFormulario) return;
    mensagemFormulario.textContent = texto;
    mensagemFormulario.dataset.tipo = tipo;
}

if (formulario && listaDepoimentos) {
    formulario.addEventListener('submit', evento => {
        evento.preventDefault();

        const campoNome = formulario.elements.namedItem('nome');
        const campoNota = formulario.elements.namedItem('nota');
        const campoComentario = formulario.elements.namedItem('comentario');
        const nome = campoNome.value.trim();
        const comentario = campoComentario.value.trim();
        const nota = Number(campoNota.value);

        if (nome.length < 2 || nome.length > 60) {
            avisarFormulario('Informe um nome entre 2 e 60 caracteres.', 'erro');
            campoNome.focus();
            return;
        }
        if (!Number.isInteger(nota) || nota < 1 || nota > 5) {
            avisarFormulario('Escolha uma nota de 1 a 5 estrelas.', 'erro');
            campoNota.focus();
            return;
        }
        if (comentario.length < 5 || comentario.length > 400) {
            avisarFormulario('Escreva um comentário entre 5 e 400 caracteres.', 'erro');
            campoComentario.focus();
            return;
        }

        avaliacoes.unshift({ nome, nota, comentario, data: new Date().toISOString() });
        avaliacoes = avaliacoes.slice(0, 20);
        mostrarAvaliacoes();

        const salvo = salvarAvaliacoes();
        avisarFormulario(salvo
            ? `Obrigado, ${nome}! Sua avaliação foi salva neste navegador.`
            : 'Avaliação exibida, mas não foi possível salvá-la neste navegador.',
            salvo ? 'sucesso' : 'erro'
        );

        formulario.reset();
    });

    formulario.addEventListener('input', () => {
        if (mensagemFormulario && mensagemFormulario.dataset.tipo === 'erro') {
            avisarFormulario('', '');
        }
    });
}

const anoAtual = document.querySelector('#ano-atual');
if (anoAtual) anoAtual.textContent = new Date().getFullYear();

carregarAvaliacoes();
