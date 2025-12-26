function Calcular() {

    let nome = document.getElementById("noo").value; 
    let peso = Number(document.getElementById('pes').value);
    let altura = Number(document.getElementById('numm').value);

    let res = document.getElementById('resul');


    let imc= peso/(altura * altura); 

    if(imc<18.5) {

        res.innerHTML= "Olá " + nome + " você está Abaixo do peso / Magreza"
    } else if(imc>=18.5 && imc<=24.9) {

        res.innerHTML= "Olá " + nome + " você está Peso Normal / Eutrófico"

    } else if(imc>=25.0 && imc<=29.9) {

        res.innerHTML= "Olá " + nome + " você está Sobrepeso"

    } else if(imc>=30.0 && imc<=34.9) {

        res.innerHTML= "Olá " + nome + " você está Obesidade Grau I"

    } else if(imc>=35.0 && imc<=39.9) {

        res.innerHTML= "Olá " + nome + " você está Obesidade Grau II (Severa)"

    } else if(imc > 40.0) {

        res.innerHTML= "Olá " + nome + " você está Obesidade Grau III (Mórbida/Grave)" 

    } 
}