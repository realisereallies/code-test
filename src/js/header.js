export function initHeader() {
  const navLinks = document.querySelectorAll('.header__nav-link')
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      navLinks.forEach(l => l.classList.remove('header__nav-link--active'))
      link.classList.add('header__nav-link--active')
    })
  })
}

