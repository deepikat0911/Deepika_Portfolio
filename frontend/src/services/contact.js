const API=import.meta.env.VITE_API_URL||'http://localhost:5000';
export async function sendMessage(body){
 const r=await fetch(API+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Message not sent. Please email me instead.');
}
