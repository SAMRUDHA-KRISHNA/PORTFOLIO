// ===============================
// RANDOM STARS
// ===============================

const stars = document.querySelector(".stars");

for(let i = 0; i < 250; i++){

    const star = document.createElement("span");

    let size = Math.random() * 3;

    star.style.position = "absolute";

    star.style.width = `${size}px`;

    star.style.height = `${size}px`;

    star.style.background = "white";

    star.style.borderRadius = "50%";

    star.style.top = `${Math.random() * 100}%`;

    star.style.left = `${Math.random() * 100}%`;

    star.style.opacity = Math.random();

    star.style.animation =
    `twinkle ${2 + Math.random() * 4}s infinite`;

    stars.appendChild(star);
}



// ===============================
// STAR ANIMATION
// ===============================

const style = document.createElement("style");

style.innerHTML = `

@keyframes twinkle{

0%{
opacity:.2;
}

50%{
opacity:1;
}

100%{
opacity:.2;
}

}

`;

document.head.appendChild(style);



// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(
        this.getAttribute("href")
        ).scrollIntoView({

            behavior:"smooth"

        });

    });

});



// ===============================
// TYPING EFFECT
// ===============================

const heading =
document.querySelector(".home-content h1");

const text = heading.innerText;

heading.innerHTML = "";

let index = 0;

function typeWriter(){

    if(index < text.length){

        heading.innerHTML +=
        text.charAt(index);

        index++;

        setTimeout(typeWriter,100);
    }

}

window.addEventListener("load",typeWriter);




// ===============================
// SCROLL REVEAL
// ===============================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0)";
        }

    });

},{
    threshold:0.1
});


document.querySelectorAll(

'.about-card,.skill-box,.soft-card,.project-card,.timeline-item,.resume-card,.contact-box'

).forEach(element=>{

    element.style.opacity = "0";

    element.style.transform =
    "translateY(70px)";

    element.style.transition =
    "all 1s ease";

    observer.observe(element);

});




// ===============================
// ACTIVE NAVBAR
// ===============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 200;

        if(pageYOffset >= sectionTop){

            current =
            section.getAttribute("id");

        }

    });


    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")
        === `#${current}`){

            link.classList.add("active");

        }

    });

});




// ===============================
// NAVBAR SHADOW
// ===============================

const navbar =
document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){

        navbar.style.boxShadow =
        "0 10px 40px rgba(0,0,0,.4)";

    }

    else{

        navbar.style.boxShadow =
        "none";

    }

});




// ===============================
// MOON PARALLAX
// ===============================

const moon =
document.querySelector(".moon");

document.addEventListener("mousemove",(e)=>{

    let x =
    (window.innerWidth/2 - e.pageX)/70;

    let y =
    (window.innerHeight/2 - e.pageY)/70;

    moon.style.transform =
    `translate(${x}px,${y}px)`;

});




// ===============================
// FLOATING EFFECT
// ===============================

const cards = document.querySelectorAll(

".about-card,.skill-box,.soft-card,.project-card"

);

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform =
        "translateY(-15px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "translateY(0px)";

    });

});




// ===============================
// CONTACT FORM
// ===============================

const form =
document.querySelector(".contact-form");

if(form){

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert(
    "Message Sent Successfully!"
    );

    form.reset();

});

}




// ===============================
// RANDOM SHOOTING STARS
// ===============================

setInterval(()=>{

    const shootingStar =
    document.createElement("div");

    shootingStar.style.position =
    "fixed";

    shootingStar.style.width =
    "3px";

    shootingStar.style.height =
    "120px";

    shootingStar.style.background =
    "linear-gradient(white,transparent)";

    shootingStar.style.top =
    Math.random()*300 + "px";

    shootingStar.style.left =
    Math.random()*window.innerWidth + "px";

    shootingStar.style.transform =
    "rotate(45deg)";

    shootingStar.style.zIndex =
    "-1";

    shootingStar.style.opacity =
    "1";

    shootingStar.style.transition =
    "all 1.5s linear";

    document.body.appendChild(
    shootingStar
    );


    setTimeout(()=>{

        shootingStar.style.left =
        parseInt(shootingStar.style.left)-800+"px";

        shootingStar.style.top =
        parseInt(shootingStar.style.top)+800+"px";

        shootingStar.style.opacity =
        "0";

    },50);


    setTimeout(()=>{

        shootingStar.remove();

    },1600);

},5000);




// ===============================
// CONSOLE MESSAGE
// ===============================

console.log(

"🚀 Samrudha Krishna Portfolio Loaded Successfully"

);