// script.js

function calcularStock(){

    for(let i = 1; i <= 15; i++){

        let stock =
        parseInt(document.getElementById("s"+i).value);

        let vendidos =
        parseInt(document.getElementById("v"+i).value);

        if(isNaN(stock) || isNaN(vendidos)){
            continue;
        }

        let acumulado = stock - vendidos;

        document.getElementById("a"+i).innerHTML =
        acumulado;

        if(acumulado > 100){

            document.getElementById("e"+i).innerHTML =
            "Stock Alto";

            document.getElementById("e"+i).className =
            "alto";
        }

        else{

            document.getElementById("e"+i).innerHTML =
            "Stock Normal";

            document.getElementById("e"+i).className =
            "normal";
        }
    }
}