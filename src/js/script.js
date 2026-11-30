
const API_URL = 'http://127.0.0.1:3000/api';

// Evita inserir conteúdo HTML não confiável diretamente na página.
function escapeHTML(value = '') {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

// Buscar cursos
async function carregarCursos() {
    const lista = document.querySelector('#lista-cursos');

    try {
        const response = await fetch(`${API_URL}/courses`);

        if (!response.ok) {
            throw new Error('Erro ao carregar cursos');
        }

        const cursos = await response.json();

        lista.innerHTML = cursos.map(curso => `
            <div class="list-curser">
                <img
                    src="${escapeHTML(curso.image || '/n1.jpg')}"
                    alt="${escapeHTML(curso.name)}"
                >

                <div class="card-info">
                    <h2>${escapeHTML(curso.name)}</h2>

                    <div class="professor">
                        <p>${escapeHTML(curso.teacher)}</p>
                    </div>

                    <p>${escapeHTML(curso.description)}</p>

                    <p>${escapeHTML(curso.degree)}</p>

                    <p class="preco">
                        ${Number(curso.price).toLocaleString('pt-PT')} Kz
                    </p>
                </div>
            </div>
        `).join('');

        if (cursos.length === 0) {
            lista.textContent = 'Ainda não existem cursos disponíveis.';
        }

    } catch (error) {
        console.error(error);
        lista.textContent = 'Não foi possível carregar os cursos.';
    }
}

// Buscar eventos
async function carregarEventos() {
    const lista = document.querySelector('#lista-eventos');

    try {
        const response = await fetch(`${API_URL}/events`);

        if (!response.ok) {
            throw new Error('Erro ao carregar eventos');
        }

        const eventos = await response.json();

        lista.innerHTML = eventos.map(evento => {
            const data = new Date(evento.date);

            const dia = data.toLocaleDateString('pt-PT', {
                day: '2-digit'
            });

            const mes = data.toLocaleDateString('pt-PT', {
                month: 'short'
            });

            return `
                <div class="evento-card">
                    <div class="evento-data data-rosa">
                        <span class="mes">${escapeHTML(mes)}</span>
                        <span class="dia">${escapeHTML(dia)}</span>
                    </div>

                    <div class="evento-detalhes">
                        <h3>${escapeHTML(evento.title)}</h3>
                        <p>${escapeHTML(evento.description)}</p>
                        <p class="evento-local">
                            ${escapeHTML(evento.location)}
                        </p>
                    </div>
                </div>
            `;
        }).join('');

        if (eventos.length === 0) {
            lista.textContent = 'Ainda não existem eventos disponíveis.';
        }

    } catch (error) {
        console.error(error);
        lista.textContent = 'Não foi possível carregar os eventos.';
    }
}

// Buscar notícias
async function carregarNoticias() {
    const lista = document.querySelector('#lista-noticias');

    try {
        const response = await fetch(`${API_URL}/news`);

        if (!response.ok) {
            throw new Error('Erro ao carregar notícias');
        }

        const noticias = await response.json();

        lista.innerHTML = noticias.map(noticia => `
            <article class="noticia-card">
                <img
                    src="${escapeHTML(noticia.image || '/n1.jpg')}"
                    alt="Notícia"
                >

                <div class="noticia-conteudo">
                    <span class="noticia-categoria">
                        ${escapeHTML(noticia.category)}
                    </span>

                    <h3>${escapeHTML(noticia.title)}</h3>

                    <p>${escapeHTML(noticia.content)}</p>

                    <span class="noticia-data">
                        ${new Date(noticia.createdAt).toLocaleDateString('pt-PT')}
                    </span>
                </div>
            </article>
        `).join('');

        if (noticias.length === 0) {
            lista.textContent = 'Ainda não existem notícias disponíveis.';
        }

    } catch (error) {
        console.error(error);
        lista.textContent = 'Não foi possível carregar as notícias.';
    }
}

// Executar as três funções
carregarCursos();
carregarEventos();
carregarNoticias();
