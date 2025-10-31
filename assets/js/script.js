// Função para alternar entre modo claro e escuro
const toggleButton = document.getElementById('toggle-theme');
const body = document.body;

// Verificar a preferência do usuário na sessão
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
} else {
    body.classList.add('light-mode');
}

// Alternar entre os temas
toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');

    // Salvar a escolha do tema no armazenamento local
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
});
