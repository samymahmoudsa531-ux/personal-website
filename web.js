const navLinks = document.getElementById('navLinks');

const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');

// A reusable toggle function
const toggleMenu = () => navLinks.classList.toggle('active');

openMenu.addEventListener('click', toggleMenu);
closeMenu.addEventListener('click', toggleMenu);

document.querySelectorAll('.nav-links a').forEach(link =>{
   link.addEventListener('click', ()=> navLinks.classList.remove('active')); 
});

const btn = document.querySelector(".btn");

if (btn)
{
   btn.addEventListener('click', () =>{
       window.scrollTo({
         top:0,
         behavior: 'smooth'
       });
   });
}