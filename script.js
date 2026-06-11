function mostrarMensaje() {
    document.getElementById("carta").style.display = "block";

    document.getElementById("btnAbrir").style.display = "none";
    document.getElementById("intro").style.display = "none";
    document.getElementById("corazon").style.display = "none";
}

function cerrarMensaje() {
    document.getElementById("carta").style.display = "none";

    document.getElementById("btnAbrir").style.display = "inline-block";
    document.getElementById("intro").style.display = "block";
    document.getElementById("corazon").style.display = "block"; 
}

