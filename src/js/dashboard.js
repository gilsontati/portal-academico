
async function carregarDashboard() {
    await verificarAutenticacao();

    try {
        const [eventos, noticias, cursos] = await Promise.all([
            api('/events'),
            api('/news'),
            api('/courses')
        ]);

        document.getElementById('total-eventos').textContent = eventos.length;
        document.getElementById('total-noticias').textContent = noticias.length;
        document.getElementById('total-cursos').textContent = cursos.length;

    } catch (error) {
        console.error(error);
    }
}

carregarDashboard();
