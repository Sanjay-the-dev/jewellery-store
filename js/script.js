


document.addEventListener("DOMContentLoaded", () => {

  const anim = document.querySelectorAll(".fade-section,.slide-animation , .slide-animation2");
  const form = document.getElementById("contactForm");



  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  } , { threshold: 0.4 });


  anim.forEach(section => observer.observe(section))


  form.addEventListener("submit", submited);

 function submited(e){

  e.preventDefault();
  window.alert ("Form has been submitted !");
  form.reset();

 }

});
