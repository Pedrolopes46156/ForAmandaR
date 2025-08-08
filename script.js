function mostrarMais() {
    var maisTexto = document.getElementById("mais");
    var btn = document.querySelector(".btn-mais");
    
    if (maisTexto.style.display === "none") {
        maisTexto.style.display = "inline";
        btn.textContent = "Mostrar menos...";
    } else {
        maisTexto.style.display = "none";
        btn.textContent = "Mostrar mais...";
    }
}
