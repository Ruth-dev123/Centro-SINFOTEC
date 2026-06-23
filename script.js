// VALIDAÇÃO E ENVIO DO FORMULÁRIO
document.getElementById('formInscricao').addEventListener('submit', function(e){
  e.preventDefault(); // IMPEDE RECARREGAMENTO
  alert('Inscrição registada com sucesso! O Centro SINFOTEC vai contactar-te para confirmar a matrícula.');
  this.reset(); // LIMPA CAMPOS
});

// MENU DESTACA SECÇÃO ATIVA
window.addEventListener('scroll', () => {
  let sections = document.querySelectorAll('section');
  let navLinks = document.querySelectorAll('nav a');
  
  sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 100;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');
    
    if(top >= offset && top < offset + height){
      navLinks.forEach(link => {
        link.style.color = '#fff';
        if(link.getAttribute('href') == '#' + id){
          link.style.color = '#e67e22'; // LARANJA NO LINK ATIVO
        }
      });
    }
  });
});