import {Link} from 'react-router-dom';
export default function NotFound(){return <section className="grid min-h-screen place-content-center gap-4 text-center"><h1 className="text-8xl font-bold text-plum">404</h1><p>This page doesn't exist.</p><Link className="btn solid justify-center" to="/">Back to portfolio</Link></section>}
