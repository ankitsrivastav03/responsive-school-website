console.log("School Website Loaded Successfully");
window.onload = function() {
    console.log("School Website Loaded Successfully");
};
window.onload = function(){

const counters = document.querySelectorAll('.counter');

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute('data-target');
const count=+counter.innerText;

const increment=target/100;

if(count<target){
counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,20);
}
else{
counter.innerText=target+"+";
}

}

updateCounter();

});

};
document.getElementById("topBtn").onclick=function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}