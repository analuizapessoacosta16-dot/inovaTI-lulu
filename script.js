// ✨ Faz as seções aparecerem suavemente ao rolar
const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));

// 📆 Atualiza automaticamente o ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();


emailjs.init({
  publicKey: "8CUjppZkyykOCws53",
});

document.getElementById("contact_form").addEventListener("submit", function (event){
  event.preventDefault();

  const formData ={
  name: document.getElementById("name").value,
  email: document.getElementById("email").value, 
  subject: document.getElementById("subject").value,
  message: document.getElementById("message").value,
  }

  const serviceID = "service_bmyq9y8";
  const templateID = "template_z7aga4i"


  emailjs.send(serviceID, templateID, formData);
})






      










