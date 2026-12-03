const logo = document.getElementById("logo-tecboard");
const darkLigthMode =document.getElementById("temaDeTela");
const icon=document.getElementById("favicon");

function trocar(figura,imgAtual,imgAnterior,atributo){
    if(!figura) return;

    const imgCompleta = figura.getAttribute(atributo)

    if (imgCompleta.includes(imgAtual)){
        figura.setAttribute(atributo, imgAnterior);
    } else {
        figura.setAttribute(atributo, imgAtual);
    }
}


document.getElementById("botaoDm").addEventListener("click",()=>{
    document.body.classList.toggle("dark-mode");  
    
    var logoPreta = "img/Logo-tecboard--preto.png";
    var logoBranca = "img/Logo-tecboard-branco.png";
    trocar(logo,logoBranca,logoPreta,"src");

    var ligthMode = "img/Property=Light.png";
    var darkMode = "img/Property=Dark.png";
    trocar(darkLigthMode,ligthMode,darkMode,"src");

    var iconBranco = "Favicon-tecboard-branco.svg";
    var iconPreto = "Favicon-tecboard-preto.svg";
    trocar(icon,iconBranco,iconPreto,"href");

});

