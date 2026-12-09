// Mobile menu and current-page highlight.
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle')
  const nav = document.querySelector('.nav')
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'))
  }
  const path = window.location.pathname.replace(/index\.html$/, '')
  document.querySelectorAll('.nav a').forEach((link) => {
    const href = link.getAttribute('href')
    if (href !== '/' && path.endsWith(href)) link.classList.add('active')
  })
})
