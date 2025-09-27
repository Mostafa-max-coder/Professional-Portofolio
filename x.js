window.addEventListener('load',function(){
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.display = "none";
    }, 800);
});




const header = document.getElementById('header');
window.addEventListener('scroll',()=>{
    if(window.scrollY > 50){
        header.classList.add("scrolled");
    }
    else{
        header.classList.remove("scrolled");
    }
});


const textElement = document.getElementById('typed-text');
const cursorElement = document.getElementById('cursor');
const phrases = ["Creative Web Developer","Creative Front-End Developer","Creative UI/UX Designer"];
let phraseIndex = 0;
let charIndex = 0;

function type(){
    if(charIndex < phrases[phraseIndex].length){
        textElement.textContent+=phrases[phraseIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type,100);
    }
    else{
        setTimeout(erase,1500);
    }
}

    function erase(){
        if(charIndex > 0){
            textElement.textContent=phrases[phraseIndex].substring(0 ,charIndex - 1);
            charIndex--;
            setTimeout(erase,50);
        }
        else{
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type,500);
        }
    }

    document.addEventListener('DOMContentLoaded',()=>{
        type();
    })


  

    const h = document.querySelector('.hamburger');
    const n = document.querySelector('.nav');

    h.addEventListener('click',()=>{
        n.classList.toggle('active');
    })







 const rating = document.querySelector('.rating-hearts');
  rating.getSymbol = () => '<sl-icon name="heart-fill"></sl-icon>';


   function fun(event){
            event.preventDefault();
            let name = document.getElementById('demo1').value.trim();
            let email = document.getElementById('demo2').value.trim();
            let subject = document.getElementById('demo3').value.trim();

            document.getElementById('msg1').innerHTML = "";
            document.getElementById('msg2').innerHTML = "";
            document.getElementById('msg3').innerHTML = "";


            try{
                if(name === ""){throw "Name cannot be empty";}
                if(email === ""){throw "Email cannot be empty";}
                if(subject === ""){throw "Subject cannot be empty";}
                
                let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if(!emailPattern.test(email))  throw "Invalid Email format";   
                
                alert('email submitted Successifully')
            }

                catch(err){
                    if(err.includes("Name")) document.getElementById('msg1').innerHTML = err;
                    else if(err.includes("Email")) document.getElementById('msg2').innerHTML = err;
                    else if(err.includes("Subject")) document.getElementById('msg3').innerHTML = err;
                }
            }


  

            