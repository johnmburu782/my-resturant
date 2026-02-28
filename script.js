const btn=document.querySelector(".btn");

btn.addEventListener("click",() =>{
    const button=document.querySelector("btn");

    VisitUsToday()


});
function VisitUsToday() {
    alert("Thankyou for visiting us!");
    return;
    
}
const userName=document.getElementById("userName");
const userEmail=document.getElementById("userEmail");

const button=document.getElementById("btnn");
const outPut=document.getElementById("text");

button.addEventListener("click", () => {
     let name=userName.value.trim();
     let email=userEmail.value.trim();



     if (name=="" || email=="") {
        alert("fill all the fields")
        
     }
     else {
        outPut.textContent=`Thanks ${name || ''}! Your message was sent.`;
        
        
     }
})

