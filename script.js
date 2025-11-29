let ampm=document.getElementById('ampm')
function display(){
    let dateTime=new Date();
    let hr=addzero(dateTime.getHours());
    let min=addzero(dateTime.getMinutes());
    let sec=addzero(dateTime.getSeconds());

    if(hr>12){
        hr=hr-12;
        ampm.innerHTML='PM'
    }
       
    document.getElementById('hours').innerHTML=addzero(hr);
    document.getElementById('mins').innerHTML=min;
    document.getElementById('seconds').innerHTML=sec;

}

function addzero(n){
       return n<10?"0"+n:n;
}

setInterval(display,500)
