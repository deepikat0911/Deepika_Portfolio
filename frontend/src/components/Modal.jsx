import {useEffect,useRef} from 'react';
export default function Modal({onClose,children}){const r=useRef(null);useEffect(()=>{if(!r.current.open)r.current.showModal()},[]);
 return <dialog ref={r} onClose={onClose} onClick={e=>e.target===r.current&&r.current.close()}>{children}<button className="btn mt-4" onClick={()=>r.current.close()}>Close</button></dialog>}
