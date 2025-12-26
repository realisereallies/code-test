export function initHero() {
  const heroTags = document.querySelectorAll('.hero__tag')
  
  heroTags.forEach(tag => {
    tag.addEventListener('click', () => {
      heroTags.forEach(t => t.classList.remove('hero__tag--active'))
      tag.classList.add('hero__tag--active')
    })
  })
}

