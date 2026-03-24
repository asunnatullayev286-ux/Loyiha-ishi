const box = document.querySelector('.box')
window.addEventListener('mousemove',(nuqta)=>{
  let harakatX = nuqta.clientX;
  let harakatY = nuqta.clientY;


box.style.transform = `translate(${harakatX}px,${harakatY}px)`


})