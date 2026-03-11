const botao = document.getElementById('mais-opções');
const conteudo = document.getElementById('msc-oculta');

botao.addEventListener('click', function() {
    if (conteudo.style.display === 'none') {
        conteudo.style.display = 'flex'; 
        botao.textContent = 'Mostrar Menos'; 
    } else {
        conteudo.style.display = 'none'; 
        botao.textContent = 'Mostrar Mais'; 
    }
});

