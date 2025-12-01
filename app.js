
function getNumber(num){
    let output=document.getElementById('result')
    let lastchar=output.value.slice(-1);
    if(['+','-','*','/','%'].includes(lastchar)&&['+','-','*','/','%'].includes(num)){
        return;
}
    output.value +=num
}

function clearbtn(){
    let output=document.getElementById('result')
    output.value = ''
}

function equaloperator() {
    let output = document.getElementById('result');
    output.value = output.value.replace(/(\d+)%/g, "($1/100)");
    output.value = eval(output.value);
}

function delBtn(){
    let output=document.getElementById('result')
    output.value = output.value.toString().slice(0, -1);
}


