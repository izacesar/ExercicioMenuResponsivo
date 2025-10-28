const menu = document.getElementById("itensMenu");
const modeIcon = document.getElementById("mode-icon");
const body = document.body;

function openMenu(){
    if(menu.style.display === 'block'){
        menu.style.display = 'none'
    }else{
        menu.style.display = 'block'
    }
}

function mudarTamanho(){
    if(window.innerWidth >= 768){
        menu.style.display = 'block';
    }
    else{
        menu.style.display = 'none';
    }
}

modeIcon.addEventListener("click", () => {
    if (modeIcon.classList.contains("fa-moon")) {
      modeIcon.classList.remove("fa-moon");
      modeIcon.classList.add("fa-sun");
    } else {
      modeIcon.classList.remove("fa-sun");
      modeIcon.classList.add("fa-moon");
    }
    body.classList.toggle("dark");
  });








