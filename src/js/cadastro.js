const API_URL = 'http://127.0.0.1:3000/api';

const cadastroForm = document.getElementById('cadastro-form');
const mensagem = document.getElementById('mensagem');
const cadastroButton = document.getElementById('cadastro-button');

cadastroForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    mensagem.textContent = '';

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        mensagem.textContent = 'As palavras-passe não coincidem.';
        return;
    }

    if (password.length < 8) {
        mensagem.textContent = 'A palavra-passe deve ter pelo menos 8 caracteres.';
        return;
    }

    cadastroButton.disabled = true;
    cadastroButton.textContent = 'A criar conta...';

    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Não foi possível criar a conta.');
        }

        mensagem.style.color = 'green';
        mensagem.textContent = 'Conta criada com sucesso! A redireccionar para o login...';

        cadastroForm.reset();

        setTimeout(() => {
            window.location.href = '/src/login.html';
        }, 1500);

    } catch (error) {
        mensagem.style.color = '#dc2626';
        mensagem.textContent = error.message;

    } finally {
        cadastroButton.disabled = false;
        cadastroButton.textContent = 'Criar conta';
    }
});
