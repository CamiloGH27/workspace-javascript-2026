function randoInt(min, max ){
    let num = Math.floor(Math.random() * (max - min + 1)) + min;
    return num;

}

let M = randoInt(500, 700);
document.getElementById("M").textContent = M.toString();
//generate random number for N and update the textCont

let N = randoInt(50, 150);
document.getElementById("N").textContent = N.toString();

//generate random number for K and update the textContent
let K = randoInt(1, 10);
document.getElementById("K").textContent = K.toString();

//update the textContent for the question
document.querySelector('[value="4"]').nextSibling.nodeValue = M.toString()+ "-" + N.toString() + "+" + K.toString();
document.querySelector('[value="3"]').nextSibling.nodeValue = M.toString()+ "-" + N.toString() + "-" + K.toString();
document.querySelector('[value="2"]').nextSibling.nodeValue = M.toString()+ "-" + N.toString();
document.querySelector('[value="1"]').nextSibling.nodeValue = M.toString()+ "-" + N.toString() + "-" + K.toString();

//changing style of the answer block ---- click ---- selected to unselected, viceversa
function changeStyle(event){
    event.preventDefault();
    console.log(this.getAttribute('class'));
    let classname = this.getAttribute('class');
    if (classname == "answer selected"){
        classname = "answer";
    } // change from answer to answer selected

    this.settAttribute("class",classname);
}




//event -- action --- add listener to all the selection items 

for (let index = 0; step <5; index++){
    document.getElementsByClassName('answer')[index].addEventListener('click', changeStyle);
    

}
document.getElementsByClassName('answer')[0].addEventListener('click', changeStyle);
document.getElementsByClassName('answer')[1].addEventListener('click', changeStyle);
document.getElementsByClassName('answer')[2].addEventListener('click', changeStyle);
document.getElementsByClassName('answer')[3].addEventListener('click', changeStyle);
document.getElementsByClassName('answer')[4].addEventListener('click', changeStyle);