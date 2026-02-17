let count = [0, 0, 0, 0];;
function startCounter(){
    count[3] += 1;
    if(count[3] > 9){
        count[3] = 0;
        count[2] += 1;
    }
    if(count[2] > 9){
        count[2] = 0;
        count[1] += 1;
    }
    if(count[1] > 9){
        count[1] = 0;
        count[0] += 1;
    }
    document.getElementById("counter").innerHTML = count.join(":");
}
function resetCounter(){
    count = [0, 0, 0, 0];
    document.getElementById("counter").innerHTML = count.join(":");
}