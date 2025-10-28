// Rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior:'smooth' });
  });
});

// Formulário interativo
document.getElementById("leadForm").addEventListener("submit", function(e){
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const feedback = document.getElementById("feedback");
  feedback.textContent = `Obrigado, ${nome}! Em breve entraremos em contato no e-mail ${email}.`;
  this.reset();
});
