let logo = document.querySelector(".logo");

gsap.from(logo, {
    scale: 1.5,
    speed: 0.5,
    color: "#ff0000",
    duration:0.8,
    ease: "back.out(1.7)"
})

gsap.from(".menu-item", {
    y: -100,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(1.7)",
    stagger: 0.1
})

const text = new SplitType('.hero-title', { types: 'words, chars' });

text.chars.forEach((char, index)=>{

    let charsTL =   gsap.timeline();

    charsTL.from(char, {
    y: gsap.utils.random(-150, 150),
    x: gsap.utils.random(-250, 250)
    })
    charsTL.from(char, {
        color: `rgb(${gsap.utils.random(0,255)}, ${gsap.utils.random(0,255)}, ${gsap.utils.random(0,255)})`,
        duration: 0.5,
    }, "-=.25")

    char.addEventListener("mouseenter", charsHover);

    let charOriginalColor = window.getComputedStyle(char).color;

    function charsHover(){

        gsap.timeline()
        .to(char, {
            y: gsap.utils.random(-2, 2),
            x: gsap.utils.random(-2, 2),
            rotate: gsap.utils.random(-15, 15),
            scale: gsap.utils.random(1.1, 1.2),
            duration: .5,
            ease: "elastic.out ",
            color: `rgb(${gsap.utils.random(0,255)}, ${gsap.utils.random(0,255)}, ${gsap.utils.random(0,255)})`,
            onStart: ()=>{
                char.removeEventListener("mouseenter", charsHover);
            }
        })
        .to(char, {
            y: 0,
            x: 0,
            rotate: 0,
            scale: 1,
            color: charOriginalColor,
            delay: .5,
            duration: .5,
            ease: 'back.out',
            oncomplete: ()=>{
                setTimeout(() => {
                    char.addEventListener("mouseenter", charsHover);
                }, 100);
            }
        })

    }
    
})

gsap.registerPlugin(ScrollTrigger);

gsap.to(".cajita", {
    x:800,
    rotation: 360,
    scrollTrigger: {
        trigger: ".cajita",
        start: "top 100%",       
        end: "bottom 40%",
        scrub: 1.5,
        markers: true,
        
    }
})