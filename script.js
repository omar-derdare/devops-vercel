function addition(a, b) {
    return a + b;
}

document.getElementById("btn").addEventListener("click", function () {

    const resultat = addition(10, 5);

    document.getElementById("message").textContent =
        "Résultat : " + resultat;

});