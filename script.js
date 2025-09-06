// Active link highlight on scroll
    const links = Array.from(document.querySelectorAll('header nav a'))
    const sections = links.map(a => document.querySelector(a.getAttribute('href')))
    const setActive = () => {
      const y = window.scrollY + 120
      for (let i=sections.length-1;i>=0;i--){
        const s = sections[i]
        if (!s) continue
        if (y >= s.offsetTop){
          links.forEach(l=>l.classList.remove('active'))
          links[i].classList.add('active')
          break
        }
      }
    }
    window.addEventListener('scroll', setActive)
    setActive()

    // Portfolio lightbox
    const dlg = document.getElementById('lightbox')
    const lbImg = document.getElementById('lbImg')
    const lbMeta = document.getElementById('lbMeta')
    const closeLb = () => dlg.close()
    document.getElementById('closeLb').addEventListener('click', closeLb)
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && dlg.open) closeLb() })
    document.querySelectorAll('.work').forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img')
        lbImg.src = img.src
        lbImg.alt = img.alt
        lbMeta.innerHTML = card.querySelector('.meta').innerHTML
        dlg.showModal()
      })
      card.addEventListener('keypress', (e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); card.click() }})
    })

    // Contact form demo validation + mailto fallback
    const form = document.getElementById('contactForm')
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const data = new FormData(form)
      const name = data.get('name').toString().trim()
      const email = data.get('email').toString().trim()
      const message = data.get('message').toString().trim()
      if(!name || !email || !message){
        alert('Please complete all fields.')
        return
      }
      // very basic email check
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        alert('Please enter a valid email address.')
        return
      }
      const body = encodeURIComponent(`Hi Glenard,\n\n${message}\n\n— ${name}`)
      window.location.href = `mailto:you@example.com?subject=Website%20Inquiry&body=${body}`
      form.reset()
    })

    // Year in footer
    document.getElementById('y').textContent = new Date().getFullYear()