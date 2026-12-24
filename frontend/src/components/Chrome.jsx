import {useState,useEffect} from 'react';import {motion,useScroll} from 'framer-motion';import {Menu,X,ArrowUp} from 'lucide-react';import useCursor from '../hooks/useCursor';
export default function Chrome(){
 const [open,setOpen]=useState(false),[top,setTop]=useState(false),[load,setLoad]=useState(true);const {scrollYProgress}=useScroll(),cur=useCursor();
 useEffect(()=>{const s=()=>setTop(scrollY>600);addEventListener('scroll',s);const t=setTimeout(()=>setLoad(false),900);return()=>{removeEventListener('scroll',s);clearTimeout(t)}},[]);
 return <>
 {load&&<div role="status" className="fixed inset-0 z-[100] grid place-items-center bg-white"><motion.b initial={{scale:.6,opacity:0}} animate={{scale:1,opacity:1}} className="font-display text-5xl text-plum">DT.</motion.b></div>}
 <div ref={cur} className="cursor" aria-hidden="true"/>
 <motion.div style={{scaleX:scrollYProgress}} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-plum"/>
 <header className="glass fixed inset-x-3 top-3 z-40 mx-auto max-w-5xl rounded-3xl px-5 py-3"><nav className="flex flex-wrap items-center justify-between">
  <a href="/#home" className="font-display text-xl font-bold text-plum">Deepika T.</a>
  <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <ul className={`${open?'flex':'hidden'} w-full flex-col gap-3 pt-3 lg:flex lg:w-auto lg:flex-row lg:gap-6 lg:pt-0`}>{['About','Skills','Projects','Experience','Certificates','Contact'].map(n=><li key={n}><a className="hover:text-plum" onClick={()=>setOpen(false)} href={'/#'+n.toLowerCase()}>{n}</a></li>)}</ul>
 </nav></header>
 {top&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="btn solid fixed bottom-5 right-5 z-40"><ArrowUp/></button>}
 </>}
