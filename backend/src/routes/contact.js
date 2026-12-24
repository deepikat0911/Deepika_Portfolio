import {Router} from 'express';import rateLimit from 'express-rate-limit';import {createMessage} from '../controllers/contact.js';
export default Router().post('/',rateLimit({windowMs:15*60*1000,limit:5,message:{error:'Too many messages. Try again later.'}}),createMessage);
