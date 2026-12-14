// Os links internos levam às seções correspondentes da página.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (evento) => {
    const destino = document.querySelector(link.getAttribute('href'));
    if (destino) {
      evento.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Alterna entre o tema claro e o tema escuro.
const botaoTema = document.getElementById('btn-tema');

if (botaoTema) {
  botaoTema.addEventListener('click', () => {
    const escuroAtivo = document.body.classList.toggle('tema-escuro');
    botaoTema.textContent = escuroAtivo ? '☀️ Tema claro' : '🌙 Tema escuro';
    botaoTema.setAttribute(
      'aria-label',
      escuroAtivo ? 'Trocar para tema claro' : 'Trocar para tema escuro'
    );
  });
}
