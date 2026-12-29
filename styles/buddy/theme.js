try {
 const html=document.documentElement
 const mode=localStorage.getItem(html.dataset.product==='blog'?'broka:blog:theme':'broka:theme')||html.dataset.themeDefault
 html.classList.toggle('light',mode==='light'||(mode==='system'&&matchMedia('(prefers-color-scheme: light)').matches))
}catch{}
