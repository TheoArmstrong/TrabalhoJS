var number, chute, numeroU

number = parseInt(Math.random() * (100 - 1) + 1)

chute=false

while(chute==false){
    numeroU=parseInt(prompt("Digite um numero: "))
    if(number==numeroU){
        alert("Voce acertou!")
        chute=true
    }else{
        if(number>numeroU)
        {
            alert("O numero é maior")
        }else{
            alert("O numero é menor")
        }
    }
}