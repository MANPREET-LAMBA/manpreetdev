const card = document.querySelector(".cardx");
const person = document.getElementById("person");
const container = document.querySelector(".hero");
const skillBox = document.querySelector(".skillBox");

function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("active");
}

container.addEventListener("mousemove", (e) => {
  const rect = container.getBoundingClientRect();

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 5;
  const rotateY = ((x - centerX) / centerX) * 13;

  person.style.transform = ` rotateY(${rotateY}deg)`;
});

container.addEventListener("mouseleave", () => {
  person.style.transform = `rotateX(0deg) rotateY(0deg)`;
});

// gsap=============

document.addEventListener("DOMContentLoaded", function () {

  gsap.registerPlugin(ScrollTrigger);

  // Skill Box Animation
  gsap.to(".skillBox", {
    x: -500,
    scrollTrigger: {
      trigger: ".skillBox",
      start: "top 90%",
      end: "bottom 4%",
      scrub: true,
      marker: true
      
    }
  });

  // Cards Animation
  gsap.utils.toArray(".cardx").forEach(card => {

    gsap.to(card, {
      scale: 0.6,
      opacity: 0.5,
      ease: "none",
      scrollTrigger: {
        trigger: card,
        start: "top 20%",
        end: "bottom top",
        scrub: true,
       
      }
    });

  });

});

function copyText() {
  // Get the text content from the HTML element
  var text = document.getElementById('textToCopy').innerHTML;

  // Use the Clipboard API to write the text to the clipboard
  navigator.clipboard.writeText(text).then(function() {
    // Optional: Provide user feedback
    alert('Copied the text: ' + text);
  }, function(err) {
    // Handle potential errors
    
    console.error('Unable to copy text: ', err);
  });
}