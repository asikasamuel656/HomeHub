let menu = document.querySelector('.header .menu');

document.querySelector('#menu-btn').onclick = () =>{
   menu.classList.toggle('active');
}

window.onscroll = () =>{
   menu.classList.remove('active');
}

document.querySelectorAll('input[type="number"]').forEach(inputNumber => {
   inputNumber.oninput = () =>{
      if(inputNumber.value.length > inputNumber.maxLength) inputNumber.value = inputNumber.value.slice(0, inputNumber.maxLength);
   };
});

document.querySelectorAll('.small-images img').forEach(img => {
   img.addEventListener('click', () => {
      img.closest('.thumb')
         .querySelector('.big-image img')
         .src = img.src;
   });
});

document.querySelectorAll('.faq .box-container .box h3').forEach(headings =>{
   headings.onclick = () =>{
      headings.parentElement.classList.toggle('active');
   }
});


document.addEventListener("DOMContentLoaded", () => {

  // hide all properties
  document.querySelectorAll(".view-property").forEach(section => {
    section.style.display = "none";
  });

  // get id from URL
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if(id){
    const selected = document.getElementById(`property-${id}`);
    if(selected){
      selected.style.display = "block";
    }
  }
});

