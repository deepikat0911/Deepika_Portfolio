import {useState} from 'react';import {motion} from 'framer-motion';import {FaGithub,FaLinkedin} from 'react-icons/fa6';import {me} from '../data';
export default function Hero(){const [note,setNote]=useState('');
 const resume=async()=>{const r=await fetch('/resume.pdf',{method:'HEAD'}).catch(()=>null);if(!r?.headers.get('content-type')?.includes('pdf'))return setNote('Resume not uploaded yet.');const a=document.createElement('a');a.href='/resume.pdf';a.download='Deepika_T_Resume.pdf';a.click()};
 return <section id="home" className="relative overflow-hidden px-5 pt-32 pb-16"><div className="blob -left-20 top-20 h-80 w-80"/><div className="blob right-0 bottom-0 h-72 w-72 opacity-60"/>
 <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.3fr_1fr]">
 <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.8}}>
  <p className="chip inline-flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-green-500"/>Available for internships</p>
  <h1 className="mt-5 text-6xl font-bold md:text-7xl">Hi, I'm Deepika.</h1>
  <p className="mt-4 text-2xl font-semibold text-plum">Full Stack Developer</p><p>Computer Science (Data Science) Student</p>
  <p className="mt-4 max-w-md text-lg">Building innovative digital experiences through clean code, creative thinking, and modern technologies.</p>
  <div className="mt-7 flex flex-wrap gap-3"><a className="btn solid" href="#projects">View Projects</a><button className="btn" onClick={resume}>Download Resume</button><a className="btn" href="#contact">Contact Me</a></div>
  <p role="status" className="mt-2 text-sm">{note}</p>
  <div className="mt-3 flex gap-4 text-2xl text-plum"><a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a><a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a></div>
 </motion.div>
 <div className="relative mx-auto w-full max-w-xs"><img src="/photo.webp" alt="Portrait of Deepika T." className="aspect-[3/4] w-full rounded-t-full rounded-b-3xl border-8 border-mist object-cover shadow-2xl shadow-lav/30"/>
  {[['<Deepika />','-left-6 top-1/3'],['const idea = app;','-right-4 bottom-16'],['SELECT * FROM skills;','left-2 -bottom-4']].map(([t,p],i)=><motion.code key={t} aria-hidden="true" animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:4+i}} className={`glass absolute ${p} rounded-xl px-3 py-2 text-sm text-plum`}>{t}</motion.code>)}
 </div></div></section>}
