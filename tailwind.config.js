export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        neon: { pink:'#FF2D78', purple:'#B026FF', orange:'#FF6B35', blue:'#00D4FF', cyan:'#00FFD1' },
        vice: { dark:'#050510', mid:'#0A0A1E', card:'rgba(255,255,255,0.04)' }
      },
      fontFamily: { display:['Bebas Neue','cursive'], body:['Rajdhani','sans-serif'], mono:['Share Tech Mono','monospace'] }
    }
  }
}
