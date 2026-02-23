let button= document.querySelector(".button")
let form= document.querySelector('form');

form.addEventListener('submit',function(e){
    e.preventDefault();
    let height=parseFloat(document.querySelector("#height").value)
    let weight=parseFloat(document.querySelector("#weight").value)
    let result= document.querySelector(".results")
    console.log([height,weight]);
    if (height=="" || isNaN(height) ||height<0) {
        result.style.color="red";
        result.innerHTML="Please enter a valid number"
    }else if(weight=="" || isNaN(weight) || weight<0){
        result.style.color="red";
        result.innerHTML="Please enter a valid number"
    }else{
        let bmi=weight/(height**2)
        console.log({weight,height})
        result.innerHTML=`The Body mass Index is: ${bmi.toFixed(2)}`
        result.style.color="#04ee04";
    }
})