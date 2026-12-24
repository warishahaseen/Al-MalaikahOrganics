import { useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { Box, Button, Container, CssBaseline, ThemeProvider, ToggleButton, ToggleButtonGroup, Typography, createTheme } from '@mui/material';
import * as c from './content';

const ink = '#17261C', gold = '#F0AC25', cream = '#FBF8F1';
const langs = [['en','EN'],['hi','हिन्दी'],['ur','اردو']] as const;
const img = (n: string) => `./images/${n}.jpg`;
const liquid: c.T = ['Liquid honey','तरल शहद','مائع شہد'];
const solid: c.T = ['Crystallised honey, also normal','जमा हुआ शहद, ये भी सामान्य है','جما ہوا شہد، یہ بھی عام بات ہے'];

const css = `
html{scroll-behavior:smooth}
@keyframes up{from{opacity:0;transform:translateY(40px)}}
@keyframes zoom{from{transform:scale(1.14)}}
@keyframes fly{0%{transform:translate(-10vw,0) scaleX(-1)}50%{transform:translate(50vw,-60px) scaleX(-1)}100%{transform:translate(110vw,20px) scaleX(-1)}}
@supports (animation-timeline:view()){.reveal{animation:up both;animation-timeline:view();animation-range:entry 0% entry 45%}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;scroll-behavior:auto!important}.bee{display:none}}`;

function App() {
  const [i, setI] = useState(() => Number(localStorage.getItem('lang')) || 0);
  const t = (v: c.T) => v[i];
  const rtl = i === 2;
  useEffect(() => {
    document.documentElement.lang = langs[i][0];
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    localStorage.setItem('lang', String(i));
  }, [i, rtl]);
  const serif = rtl ? '"Noto Nastaliq Urdu", serif' : '"Fraunces", "Tiro Devanagari Hindi", serif';
  const theme = createTheme({
    direction: rtl ? 'rtl' : 'ltr',
    palette: { primary:{ main:ink }, background:{ default:cream }, text:{ primary:ink } },
    typography: { fontFamily: rtl ? serif : '"Mukta", sans-serif', body1:{ fontSize:18, lineHeight: rtl ? 2.3 : 1.6 }, button:{ textTransform:'none', fontWeight:700 } },
  });
  const H = ({ children, light }: { children: ReactNode; light?: boolean }) =>
    <Typography component="h2" className="reveal" sx={{ fontFamily:serif, fontSize:{ xs:36, md:56 }, fontWeight:600, lineHeight: rtl ? 2 : 1.15, color: light ? '#fff' : ink, mb:5 }}>{children}</Typography>;
  const pill = { borderRadius:10, px:4, py:1.4, fontSize:17 };
  const card = (p: c.Product, ratio = '4/5') => <Box key={p.img} className="reveal" sx={{ '& img':{ transition:'transform .7s' }, '&:hover img':{ transform:'scale(1.06)' } }}>
    <Box sx={{ borderRadius:5, overflow:'hidden', boxShadow:'0 30px 50px -30px #0008' }}>
      <Box component="img" src={img(p.img)} alt={t(p.name)} loading="lazy" sx={{ display:'block', width:'100%', aspectRatio:ratio, objectFit:'cover', objectPosition:'center 75%' }} /></Box>
    <Typography component="h3" sx={{ fontFamily:serif, fontSize:23, fontWeight:600, mt:2 }}>{t(p.name)}</Typography>
    <Typography sx={{ opacity:.75 }}>{t(p.note)}</Typography>
    {c.WHATSAPP && <Button variant="outlined" color="inherit" sx={{ borderRadius:10, mt:1.5 }} href={`https://wa.me/${c.WHATSAPP}?text=${encodeURIComponent(p.name[0])}`} target="_blank">{t(c.order)}</Button>}
  </Box>;

  return <ThemeProvider theme={theme}><CssBaseline /><style>{css}</style>
    <Box component="header" sx={{ position:'fixed', top:10, insetInline:10, zIndex:10, maxWidth:1200, mx:'auto', px:2, py:1, borderRadius:5, bgcolor:'#fbf8f1e6', backdropFilter:'blur(14px)', boxShadow:'0 8px 30px #0003', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:1 }}>
      <Typography sx={{ fontFamily:'"Fraunces", serif', fontSize:{ xs:18, md:22 }, fontWeight:700 }}>Al Malaikah Organics</Typography>
      <Box component="nav" sx={{ order:{ xs:3, md:0 }, width:{ xs:'100%', md:'auto' }, display:'flex', gap:3, overflowX:'auto', whiteSpace:'nowrap' }}>
        {(Object.keys(c.nav) as (keyof typeof c.nav)[]).map(k => <Box component="a" key={k} href={`#${k}`} sx={{ color:ink, textDecoration:'none', fontWeight:600, '&:hover':{ color:'#B26F00' } }}>{t(c.nav[k])}</Box>)}
      </Box>
      <ToggleButtonGroup size="small" exclusive value={i} onChange={(_, v) => v !== null && setI(v)} sx={{ direction:'ltr' }}>
        {langs.map(([k, label], n) => <ToggleButton key={k} value={n} sx={{ border:0, borderRadius:'20px!important', py:.3, '&.Mui-selected,&.Mui-selected:hover':{ bgcolor:ink, color:'#fff' } }}>{label}</ToggleButton>)}
      </ToggleButtonGroup>
    </Box>

    <Box sx={{ position:'relative', minHeight:'100svh', display:'flex', alignItems:'flex-end', overflow:'hidden', color:'#fff' }}>
      <Box component="img" src={img('cooked')} alt="" sx={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', animation:'zoom 2.4s ease-out both' }} />
      <Box sx={{ position:'absolute', inset:0, background:'linear-gradient(0deg,#0d1a11f2 8%,#0d1a1199 45%,#0d1a1122 75%)' }} />
      {[0,1,2].map(n => <Box key={n} className="bee" aria-hidden sx={{ position:'absolute', left:0, top:`${22+n*18}%`, fontSize:26, animation:`fly ${15+n*5}s linear ${-n*7}s infinite` }}>🐝</Box>)}
      <Container sx={{ position:'relative', pb:{ xs:6, md:10 }, animation:'up 1s both' }}>
        <Typography component="h1" sx={{ fontFamily:serif, fontSize:{ xs:44, md:82 }, fontWeight:600, lineHeight: rtl ? 1.9 : 1.05, maxWidth:850 }}>{t(c.hero.title)}</Typography>
        <Typography sx={{ fontSize:{ xs:19, md:23 }, my:2, maxWidth:560 }}>{t(c.hero.text)}</Typography>
        <Box sx={{ display:'flex', gap:2, flexWrap:'wrap' }}>
          <Button variant="contained" href="#talbina" sx={{ ...pill, bgcolor:gold, color:ink, '&:hover':{ bgcolor:'#ffc247' } }}>{t(c.hero.cta)}</Button>
          <Button variant="outlined" color="inherit" href="#recipe" sx={pill}>{t(c.nav.recipe)}</Button>
        </Box>
      </Container>
    </Box>

    <Box component="section" id="talbina" sx={{ py:{ xs:9, md:14 } }}><Container><H>{t(c.nav.talbina)}</H>
      <Box sx={{ display:'grid', gap:3, gridTemplateColumns:{ xs:'1fr', sm:'1fr 1fr', md:'repeat(4,1fr)' } }}>{c.talbina.map(p => card(p))}</Box></Container></Box>

    <Box component="section" id="recipe" sx={{ bgcolor:'#F4E8CC', py:{ xs:9, md:14 } }}><Container sx={{ display:'grid', gap:6, gridTemplateColumns:{ md:'1fr 1fr' }, alignItems:'start' }}>
      <Box component="img" src={img('cooked')} alt={t(c.nav.recipe)} sx={{ width:'100%', aspectRatio:{ md:'4/5' }, objectFit:'cover', borderRadius:6, position:{ md:'sticky' }, top:110 }} />
      <Box><H>{t(c.nav.recipe)}</H>{c.recipe.map((v, n) => <Box key={n} className="reveal" sx={{ display:'flex', gap:3, py:3.5, borderTop:'1px solid #17261c33' }}>
        <Typography sx={{ fontFamily:'"Fraunces", serif', fontSize:52, lineHeight:1, color:'#B26F00' }}>{n+1}</Typography><Typography sx={{ fontSize:21 }}>{t(v)}</Typography></Box>)}</Box>
    </Container></Box>

    <Box component="section" id="honey" sx={{ bgcolor:ink, color:'#fff', py:{ xs:9, md:14 } }}><Container maxWidth="md"><H light>{t(c.nav.honey)}</H>
      <Box sx={{ display:'grid', gap:4, gridTemplateColumns:{ xs:'1fr', sm:'1fr 1fr' } }}>{c.honey.map(p => card(p, '3/4'))}</Box>
      <Typography sx={{ mt:4, color:gold }}>{t(c.infant)}</Typography></Container></Box>

    <Box component="section" id="harvest" sx={{ py:{ xs:9, md:14 } }}><Container><H>{t(c.nav.harvest)}</H>
      <Box component="img" className="reveal" src={img('harvest')} alt={t(c.nav.harvest)} loading="lazy" sx={{ width:'100%', display:'block', maxHeight:640, objectFit:'cover', borderRadius:6 }} />
      <Box sx={{ display:'grid', gap:2, gridTemplateColumns:{ md:'repeat(3,1fr)' }, mt:{ xs:2, md:-8 }, px:{ md:4 }, position:'relative' }}>
        {c.harvest.map((v, n) => <Box key={n} className="reveal" sx={{ bgcolor:'#fff', p:3, borderRadius:4, boxShadow:'0 24px 40px -24px #0007', borderTop:`5px solid ${gold}` }}><Typography>{t(v)}</Typography></Box>)}
      </Box></Container></Box>

    <Box component="section" id="crystal" sx={{ bgcolor:'#F4E8CC', py:{ xs:9, md:14 } }}><Container maxWidth="md"><H>{t(c.nav.crystal)}</H>
      <Typography sx={{ fontSize:22, mb:4 }}>{t(c.crystal.intro)}</Typography>
      <Box sx={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:2 }}>{([['honey-500', liquid], ['crystal', solid]] as const).map(([n, v]) => <Box key={n} className="reveal">
        <Box component="img" src={img(n)} alt={t(v)} loading="lazy" sx={{ width:'100%', borderRadius:4 }} /><Typography sx={{ fontWeight:700, textAlign:'center' }}>{t(v)}</Typography></Box>)}</Box>
      {([[c.crystal.ok,'#4E7D3A'],[c.crystal.bad,'#B3401F'],[c.crystal.fix,gold]] as const).map(([v, col]) =>
        <Box key={v[0]} className="reveal" sx={{ bgcolor:'#fff', p:2.5, mt:2, borderRadius:3, borderInlineStart:`6px solid ${col}` }}><Typography>{t(v)}</Typography></Box>)}
    </Container></Box>

    <Box component="footer" sx={{ bgcolor:ink, color:'#fff', textAlign:'center', py:8 }}>
      <Typography sx={{ fontFamily:'"Fraunces", serif', fontSize:34, color:gold }}>Al Malaikah Organics</Typography>© {new Date().getFullYear()}</Box>
  </ThemeProvider>;
}
createRoot(document.getElementById('root')!).render(<App />);
