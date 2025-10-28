// selecting the elements using querySelector
const navLinks = document.querySelectorAll('.nav-list a');
const sectionBtn = document.querySelector('.section-btn');
const getInTouchBtn = document.querySelector('.getInTouch-btn');
const getInTouchNameInput = document.querySelector('.name');
const getInTouchEmailInput = document.querySelector('.email');
const getInTouchTextArea = document.querySelector('.getInTouch-textArea');

// function that prevents the browser default when we refresh
const preventDefault = function(e){
    e.preventDefault();
}

sectionBtn.addEventListener('click',preventDefault);
getInTouchBtn.addEventListener('click', function(e){
    
    getInTouchNameInput.value='';
    getInTouchEmailInput.value='';
    getInTouchTextArea.value='';

    e.preventDefault();


})


//styling the current link when clicked
navLinks.forEach(link => {
  link.addEventListener('click', function (event) {

  
    const target = this.getAttribute('href');

    // Allow default behavior for external links (e.g., news.html)
    if (target && target.endsWith('.html')) {
      return; // Let the browser handle the navigation
    }

    // Prevent default behavior for in-page links
    event.preventDefault();

    // Handle 'current' class
    navLinks.forEach(nav => 
    nav.classList.remove('current'));
    this.classList.add('current');
  });
});





