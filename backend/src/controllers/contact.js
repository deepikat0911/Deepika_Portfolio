import pool from '../config/db.js';
const rules={name:[2,80],email:[5,120],subject:[3,150],message:[10,3000]};
export async function createMessage(req,res){
 const b=req.body||{};if(b.website)return res.status(201).json({ok:true});
 const v={};for(const [k,[min,max]] of Object.entries(rules)){const s=typeof b[k]==='string'?b[k].trim():'';if(s.length<min||s.length>max)return res.status(400).json({error:`${k} must be ${min} to ${max} characters.`});v[k]=s}
 if(!/^\S+@\S+\.\S+$/.test(v.email))return res.status(400).json({error:'Enter a valid email address.'});
 try{await pool.query('INSERT INTO messages(name,email,subject,message) VALUES($1,$2,$3,$4)',[v.name,v.email,v.subject,v.message]);
  const key=process.env.RESEND_API_KEY;
  if(key)fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({from:'onboarding@resend.dev',to:process.env.NOTIFY_EMAIL,reply_to:v.email,subject:'Portfolio: '+v.subject,text:`${v.name} <${v.email}>\n\n${v.message}`})}).then(r=>{if(!r.ok)console.error('Email failed',r.status)}).catch(e=>console.error(e.message));
  res.status(201).json({ok:true})}
 catch(e){console.error(e.message);res.status(500).json({error:'Message not saved. Please email me instead.'})}
}
