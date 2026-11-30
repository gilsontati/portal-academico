const API_URL = 'http://127.0.0.1:3000/api';

const loginForm = document.getElementById('login-form');
const mensagem = document.getElementById('mensagem');
const loginButton = document.getElementById('login-button');

// Verificar se já existe uma sessão
async function verificarSessao() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            credentials: 'include'
        });

        if (response.ok) {
            const data = await response.json();

            if (data.user?.role === 'admin') {
                window.location.href = 'admin/dashboard.html';
            }
        }
    } catch (error) {
        console.error('Erro ao verificar sessão:', error);
    }
}

// Realizar login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    mensagem.textContent = '';
    loginButton.disabled = true;
    loginButton.textContent = 'A verificar...';

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',

            credentials: 'include',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Email ou palavra-passe incorrectos.');
        }

        // Confirmar que a conta tem permissão de administrador
        if (data.user?.role !== 'admin') {
            throw new Error('Esta conta não tem acesso administrativo.');
        }

        window.location.href = '/src/dashboard.html';

    } catch (error) {
        mensagem.textContent = error.message;

        loginButton.disabled = false;
        loginButton.textContent = 'Iniciar sessão';
    }
});

verificarSessao();
