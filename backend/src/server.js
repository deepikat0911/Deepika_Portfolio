import 'dotenv/config';import express from 'express';import cors from 'cors';import helmet from 'helmet';import contact from './routes/contact.js';
const app=express();app.set('trust proxy',1);app.use(helmet(),cors({origin:process.env.CLIENT_ORIGIN}),express.json({limit:'20kb'}));
app.get('/health',(_,res)=>res.json({ok:true}));app.use('/api/contact',contact);
app.listen(process.env.PORT||5000,()=>console.log('API ready'));
