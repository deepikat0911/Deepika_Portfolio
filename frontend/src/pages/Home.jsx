import {useEffect} from 'react';import Hero from '../components/Hero';import {About,Skills,Projects,Journey,Certificates,Contact} from '../components/Sections';
export default function Home(){useEffect(()=>{if(location.hash)document.querySelector(location.hash)?.scrollIntoView()},[]);return <><Hero/><About/><Skills/><Projects/><Journey/><Certificates/><Contact/></>}
