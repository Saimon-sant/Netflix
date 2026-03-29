// Seleciona todos os perfis
const profiles = document.querySelectorAll(".profile");

// Seleciona botão
const manageBtn = document.querySelector(".manage-btn");

// Clique nos perfis
profiles.forEach(profile => {
    profile.addEventListener("click", () => {

        const name = profile.querySelector("p").innerText;

        // Salva o perfil (tipo Netflix faz)
        localStorage.setItem("perfilSelecionado", name);

        // Efeito visual ao clicar
        profile.style.transform = "scale(0.95)";
        
        setTimeout(() => {
            // Redireciona (crie essa página depois)
            window.location.href = "home.html";
        }, 200);
    });
});

// Botão gerenciar perfis
manageBtn.addEventListener("click", () => {
    alert("Modo de gerenciamento ativado (em construção 🚧)");
});