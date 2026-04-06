function calcular() {
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    let op = document.getElementById("operacao").value;
    let resultado;

    if (isNaN(num1) || isNaN(num2)) {
        resultado = "Digite números válidos!";
    } else {
        switch(op) {
            case "+":
                resultado = num1 + num2;
                break;
            case "-":
                resultado = num1 - num2;
                break;
            case "*":
                resultado = num1 * num2;
                break;
            case "/":
                resultado = num2 !== 0 ? num1 / num2 : "Não pode dividir por 0";
                break;
        }
    }

    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
