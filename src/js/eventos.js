
const eventoForm = document.getElementById('evento-form');
const listaEventos = document.getElementById('lista-eventos');
const cancelarEdicao = document.getElementById('cancelar-edicao');

let eventos = [];

async function carregarEventos() {
    try {
        eventos = await api('/events');

        listaEventos.innerHTML = eventos.map(evento => `
            <tr>
                <td>${escapeHTML(evento.title)}</td>
                <td>${escapeHTML(evento.location)}</td>
                <td>${new Date(evento.date).toLocaleDateString('pt-PT')}</td>
                <td>
                    <div class="actions">
                        <button onclick="editarEvento('${evento._id}')">Editar</button>
                        <button class="danger" onclick="eliminarEvento('${evento._id}')">
                            Eliminar
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');

        if (eventos.length === 0) {
            listaEventos.innerHTML = '<tr><td colspan="4">Nenhum evento encontrado.</td></tr>';
        }

    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
}

eventoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('evento-id').value;

    const dados = {
        title: document.getElementById('titulo').value,
        description: document.getElementById('descricao').value,
        location: document.getElementById('localizacao').value,
        date: document.getElementById('data').value,
        image: document.getElementById('imagem').value || undefined
    };

    try {
        if (id) {
            await api(`/events/${id}`, {
                method: 'PUT',
                body: JSON.stringify(dados)
            });
        } else {
            await api('/events', {
                method: 'POST',
                body: JSON.stringify(dados)
            });
        }

        eventoForm.reset();
        document.getElementById('evento-id').value = '';
        document.getElementById('form-titulo').textContent = 'Criar evento';
        cancelarEdicao.hidden = true;

        mostrarMensagem('mensagem', 'Evento guardado com sucesso.');
        carregarEventos();

    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
});

function editarEvento(id) {
    const evento = eventos.find(item => item._id === id);

    if (!evento) return;

    document.getElementById('evento-id').value = evento._id;
    document.getElementById('titulo').value = evento.title;
    document.getElementById('descricao').value = evento.description;
    document.getElementById('localizacao').value = evento.location;
    document.getElementById('imagem').value = evento.image || '';

    const data = new Date(evento.date);
    const dataLocal = new Date(data.getTime() - data.getTimezoneOffset() * 60000);

    document.getElementById('data').value = dataLocal.toISOString().slice(0, 16);

    document.getElementById('form-titulo').textContent = 'Editar evento';
    cancelarEdicao.hidden = false;

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function eliminarEvento(id) {
    if (!confirm('Tens a certeza que pretendes eliminar este evento?')) return;

    try {
        await api(`/events/${id}`, { method: 'DELETE' });
        mostrarMensagem('mensagem', 'Evento eliminado.');
        carregarEventos();
    } catch (error) {
        mostrarMensagem('mensagem', error.message);
    }
}

cancelarEdicao.addEventListener('click', () => {
    eventoForm.reset();
    document.getElementById('evento-id').value = '';
    document.getElementById('form-titulo').textContent = 'Criar evento';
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
carregarEventos();
