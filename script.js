function analisar() {
    let texto = document.getElementById("texto").value;

    // quantidade de caracteres
    let caracteres = texto.length;

    // quantidade de palavras (remove espaços extras)
    let palavras = texto.trim().split(/\s+/);
    if (texto.trim() === "") {
        palavras = [];
    }

    // quantidade de letras maiúsculas
    let maiusculas = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] >= 'A' && texto[i] <= 'Z') {
            maiusculas++;
        }
    }

    document.getElementById("caracteres").innerHTML =
        "Caracteres: " + caracteres;

    document.getElementById("palavras").innerHTML =
        "Palavras: " + palavras.length;

    document.getElementById("maiusculas").innerHTML =
        "Maiúsculas: " + maiusculas;
}