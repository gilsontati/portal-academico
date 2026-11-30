
const cursoForm = document.getElementById('curso-form');
const listaCursos = document.getElementById('lista-cursos');
const cancelarEdicao = document.getElementById('cancelar-edicao');

let cursos = [];

async function carregarCursos() {
    try {
        cursos = await api('/courses');

        listaCursos.innerHTML = cursos.map(curso => `
            <tr>
                <td>${escapeHTML(curso.name)}</td>
                <td>${escapeHTML(curso.teacher)}</td>
                <td>${Number(curso.price).toLocaleString('pt-PT')} Kz</td>
                <td>
                    <div class="actions">
                        <button onclick="editarCurso('${curso._id}')">Editar</button>
                        <button class="danger" onclick="eliminarCurso('${curso._id}')">
                            Eliminar
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');

        if (cursos.length === 0) {
            listaCursos.innerHTML = '<tr><td colspan="4">Nenhum curso encontrado.</td></tr>';
        }

    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
}

cursoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('curso-id').value;

    const dados = {
        name: document.getElementById('nome').value,
        description: document.getElementById('descricao').value,
        duration: document.getElementById('duracao').value,
        degree: document.getElementById('grau').value,
        teacher: document.getElementById('professor').value,
        price: Number(document.getElementById('preco').value),
        image: document.getElementById('imagem').value || undefined
    };

    try {
        if (id) {
            await api(`/courses/${id}`, {
                method: 'PUT',
                body: JSON.stringify(dados)
            });
        } else {
            await api('/courses', {
                method: 'POST',
                body: JSON.stringify(dados)
            });
        }

        cursoForm.reset();
        document.getElementById('curso-id').value = '';
        document.getElementById('form-titulo').textContent = 'Criar curso';
        cancelarEdicao.hidden = true;

        mostrarMensagem('mensagem', 'Curso guardado com sucesso.');
        carregarCursos();

    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
});

function editarCurso(id) {
    const curso = cursos.find(item => item._id === id);

    if (!curso) return;

    document.getElementById('curso-id').value = curso._id;
    document.getElementById('nome').value = curso.name;
    document.getElementById('descricao').value = curso.description;
    document.getElementById('duracao').value = curso.duration;
    document.getElementById('grau').value = curso.degree;
    document.getElementById('professor').value = curso.teacher;
    document.getElementById('preco').value = curso.price;
    document.getElementById('imagem').value = curso.image || '';

    document.getElementById('form-titulo').textContent = 'Editar curso';
    cancelarEdicao.hidden = false;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function eliminarCurso(id) {
    if (!confirm('Tens a certeza que pretendes eliminar este curso?')) return;

    try {
        await api(`/courses/${id}`, { method: 'DELETE' });
        mostrarMensagem('mensagem', 'Curso eliminado.');
        carregarCursos();
    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
}

cancelarEdicao.addEventListener('click', () => {
    cursoForm.reset();
    document.getElementById('curso-id').value = '';
    document.getElementById('form-titulo').textContent = 'Criar curso';
    cancelarEdicao.hidden = true;
});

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
carregarCursos();
