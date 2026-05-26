window.addEventListener("scroll", function(){

  let reveals = document.querySelectorAll(".reveal");

  for(let i = 0; i < reveals.length; i++)
  
  {  
    if(reveals[i].getBoundingClientRect().top < window.innerHeight - 100)
 {reveals[i].classList.add("active"); }
        }

});