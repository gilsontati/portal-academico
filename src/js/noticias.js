
const noticiaForm = document.getElementById('noticia-form');
const listaNoticias = document.getElementById('lista-noticias');
const cancelarEdicao = document.getElementById('cancelar-edicao');

let noticias = [];

async function carregarNoticias() {
    try {
        noticias = await api('/news');

        listaNoticias.innerHTML = noticias.map(noticia => `
            <tr>
                <td>${escapeHTML(noticia.title)}</td>
                <td>${escapeHTML(noticia.category)}</td>
                <td>${new Date(noticia.createdAt).toLocaleDateString('pt-PT')}</td>
                <td>
                    <div class="actions">
                        <button onclick="editarNoticia('${noticia._id}')">
                            Editar
                        </button>

                        <button class="danger" onclick="eliminarNoticia('${noticia._id}')">
                            Eliminar
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');

        if (noticias.length === 0) {
            listaNoticias.innerHTML = `
                <tr>
                    <td colspan="4">Nenhuma notícia encontrada.</td>
                </tr>
            `;
        }

    } catch (error) {
        console.error('Erro ao carregar notícias:', error);
        mostrarMensagem('mensagem', error.message);
    }
}

// Criar ou actualizar notícia
noticiaForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('noticia-id').value;

    const formData = new FormData();

    formData.append(
        'title',
        document.getElementById('titulo').value.trim()
    );

    formData.append(
        'content',
        document.getElementById('conteudo').value.trim()
    );

    formData.append(
        'category',
        document.getElementById('categoria').value.trim()
    );

    const imagem = document.getElementById('imagem').files[0];

    // Só envia imagem se uma nova tiver sido seleccionada
    if (imagem) {
        formData.append('image', imagem);
    }

    try {
        if (id) {
            await api(`/news/${id}`, {
                method: 'PUT',
                body: formData
            });
        } else {
            await api('/news', {
                method: 'POST',
                body: formData
            });
        }

        noticiaForm.reset();

        document.getElementById('noticia-id').value = '';
        document.getElementById('form-titulo').textContent = 'Criar notícia';

        cancelarEdicao.hidden = true;

        mostrarMensagem('mensagem', 'Notícia guardada com sucesso.');

        await carregarNoticias();

    } catch (error) {
        console.error('Erro ao guardar notícia:', error);
        mostrarMensagem('mensagem', error.message);
    }
});

// Editar notícia
function editarNoticia(id) {
    const noticia = noticias.find(item => item._id === id);

    if (!noticia) return;

    document.getElementById('noticia-id').value = noticia._id;
    document.getElementById('titulo').value = noticia.title;
    document.getElementById('conteudo').value = noticia.content;
    document.getElementById('categoria').value = noticia.category;

    // Não preencher o input file com o caminho antigo.
    // O navegador não permite essa operação.

    document.getElementById('form-titulo').textContent = 'Editar notícia';

    cancelarEdicao.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Eliminar notícia
async function eliminarNoticia(id) {
    if (!confirm('Tens a certeza que pretendes eliminar esta notícia?')) {
        return;
    }

    try {
        await api(`/news/${id}`, {
            method: 'DELETE'
        });

        mostrarMensagem('mensagem', 'Notícia eliminada.');

        await carregarNoticias();

    } catch (error) {
        console.error('Erro ao eliminar notícia:', error);
        mostrarMensagem('mensagem', error.message);
    }
}

// Cancelar edição
cancelarEdicao.addEventListener('click', () => {
    noticiaForm.reset();

    document.getElementById('noticia-id').value = '';

    document.getElementById('form-titulo').textContent = 'Criar notícia';

    cancelarEdicao.hidden = true;
});

// Escapar HTML
function escapeHTML(value = '') {
    return String(value).replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    })[char]);
}

verificarAutenticacao();
carregarNoticias();
