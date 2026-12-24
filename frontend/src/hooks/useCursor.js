import {useEffect,useRef} from 'react';
export default function useCursor(){const ref=useRef(null);useEffect(()=>{const m=e=>{if(ref.current)ref.current.style.transform=`translate(${e.clientX}px,${e.clientY}px)`};addEventListener('pointermove',m);return()=>removeEventListener('pointermove',m)},[]);return ref}
