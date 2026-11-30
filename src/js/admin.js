
const API_URL = 'http://127.0.0.1:3000/api';

// Requisições à API

async function api(endpoint, options = {}) {
    const headers = { ...options.headers };

    // Só definir JSON quando o corpo não for FormData
    if (!(options.body instanceof FormData) && options.body !== undefined) {
        headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        credentials: 'include',
        headers
    });

    if (response.status === 401 || response.status === 403) {
        window.location.href = '../login.html';
        throw new Error('Acesso não autorizado.');
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || 'Ocorreu um erro.');
    }

    return data;
}


// Verificar sessão
async function verificarAutenticacao() {
    try {
        await api('/auth/me');
    } catch (error) {
        window.location.href = '/src/login.html';
    }
}

// Mostrar mensagens
function mostrarMensagem(elementId, mensagem) {
    const elemento = document.getElementById(elementId);

    if (elemento) {
        elemento.textContent = mensagem;
    }
}
