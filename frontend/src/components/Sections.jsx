
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

import {
  FaHtml5,
  FaCss3Alt,
  FaJava,
  FaLinkedin,
  FaGithub
} from 'react-icons/fa6';

import { VscVscode } from 'react-icons/vsc';

import {
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPython,
  SiC,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel
} from 'react-icons/si';

import { Plug, Database } from 'lucide-react';

import { me, projects, certs } from '../data';
import Modal from './Modal';
import { sendMessage } from '../services/contact';


/* REUSABLE SECTION */
const S = ({ id, title, children, tint }) => (
  <section
    id={id}
    className={`px-5 py-20 ${tint ? 'bg-mist/60' : ''}`}
  >
    <div className="mx-auto max-w-5xl">
      <h2 className="mb-10 text-4xl font-bold md:text-5xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);


/* REUSABLE LINK */
const Link = ({ href, children, solid }) =>
  href ? (
    <a
      className={`btn ${solid ? 'solid' : ''}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  ) : null;


/* TECHNOLOGY TAGS */
const Tags = ({ list = [] }) => (
  <ul className="flex flex-wrap gap-2">
    {list.map(t => (
      <li className="chip" key={t}>
        {t}
      </li>
    ))}
  </ul>
);


/* ABOUT SECTION */
export const About = () => (
  <S id="about" title="About me">
    <p className="max-w-3xl text-xl leading-relaxed">
      I'm Deepika, a Computer Science (Data Science) student pursuing
      my B.E. at AMC Engineering College, Bengaluru. I am passionate
      about full-stack development, building real-world applications,
      exploring modern technologies, and solving problems. I enjoy
      transforming ideas into functional, user-friendly digital
      experiences while continuously improving my technical skills.
    </p>

    <div className="mt-6">
      <Tags
        list={[
          'Full-stack development',
          'Frontend development',
          'Backend development',
          'Problem-solving',
          'Continuous learning'
        ]}
      />
    </div>
  </S>
);


/* SKILLS */
const skills = {
  Frontend: [
    ['HTML', FaHtml5],
    ['CSS', FaCss3Alt],
    ['JavaScript', SiJavascript],
    ['React.js', SiReact],
    ['Tailwind CSS', SiTailwindcss]
  ],

  Backend: [
    ['Node.js', SiNodedotjs],
    ['Express.js', SiExpress],
    ['REST APIs', Plug]
  ],

  Database: [
    ['PostgreSQL', SiPostgresql],
    ['SQL', Database]
  ],

  Programming: [
    ['Java', FaJava],
    ['Python', SiPython],
    ['C', SiC]
  ],

  Tools: [
    ['Git', SiGit],
    ['GitHub', SiGithub],
    ['VS Code', VscVscode],
    ['Postman', SiPostman],
    ['Vercel', SiVercel]
  ]
};


export const Skills = () => (
  <S id="skills" title="Technical skills" tint>
    {Object.entries(skills).map(([group, list]) => (
      <div
        key={group}
        className="grid gap-3 border-t border-lav/30 py-5 md:grid-cols-[10rem_1fr]"
      >
        <h3 className="text-xl font-bold text-plum">
          {group}
        </h3>

        <ul className="flex flex-wrap gap-3">
          {list.map(([name, Icon], i) => (
            <motion.li
              key={name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{
                y: -6,
                scale: 1.06,
                rotateX: 5
              }}
              className="glass flex items-center gap-2 rounded-2xl px-4 py-3"
            >
              <Icon
                className="text-2xl text-plum"
                aria-hidden="true"
              />
              {name}
            </motion.li>
          ))}
        </ul>
      </div>
    ))}
  </S>
);


/* PROJECT IMAGE */
const Shot = ({ p }) => {
  const [bad, setBad] = useState(false);

  return bad ? (
    <div className="grid aspect-video place-items-center rounded-2xl bg-gradient-to-br from-mist to-lav/50 font-display text-3xl text-plum">
      {p.name}
    </div>
  ) : (
    <img
      src={p.img}
      alt={p.name + ' screenshot'}
      loading="lazy"
      onError={() => setBad(true)}
      className="aspect-video w-full rounded-2xl object-cover"
    />
  );
};


/* PROJECTS */
export function Projects() {
  const [sel, setSel] = useState(null);

  return (
    <S id="projects" title="Featured projects">
      {projects.map((p, i) => (
        <motion.article
          key={p.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="mb-14 grid items-center gap-8 md:grid-cols-2"
        >
          <div className={i % 2 ? 'md:order-2' : ''}>
            <Shot p={p} />
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-bold">
              {p.name}
            </h3>

            <p>{p.text}</p>

            <Tags list={p.stack} />

            <ul className="list-disc pl-5">
              {p.features.slice(0, 3).map(f => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link href={p.live} solid>
                View Live
              </Link>

              <Link href={p.code}>
                Source Code
              </Link>

              <button
                className="btn"
                onClick={() => setSel(p)}
              >
                Project details
              </button>
            </div>
          </div>
        </motion.article>
      ))}

      {sel && (
        <Modal onClose={() => setSel(null)}>
          <Shot p={sel} />

          <h3 className="my-3 text-2xl font-bold">
            {sel.name}
          </h3>

          <p>{sel.text}</p>

          <ul className="my-3 list-disc pl-5">
            {sel.features.map(f => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <Tags list={sel.stack} />
        </Modal>
      )}
    </S>
  );
}


/* INTERNSHIP, EDUCATION AND ACHIEVEMENTS */
export const Journey = () => (
  <>
    <S id="experience" title="Internship experience" tint>
      <div className="border-l-2 border-lav pl-6">
        <h3 className="text-2xl font-bold">
          Full Stack Developer Intern, CodeAlpha
        </h3>

        <p className="text-plum">Completed</p>

        <ul className="my-4 list-disc pl-5">
          {[
            'Developed full-stack web applications using modern web technologies.',
            'Worked on frontend and backend development.',
            'Integrated REST APIs and PostgreSQL databases.',
            'Implemented application features and deployment.'
          ].map(t => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <Tags
          list={[
            'REST APIs',
            'PostgreSQL',
            'Full-stack'
          ]}
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link href={projects[1]?.live}>
            ConnectSphere
          </Link>

          <span className="chip">TaskNova</span>
        </div>
      </div>
    </S>

    <S id="education" title="Education">
      <div className="border-l-2 border-lav pl-6">
        <h3 className="text-2xl font-bold">
          B.E. Computer Science and Engineering (Data Science)
        </h3>

        <p>AMC Engineering College, Bengaluru</p>

        <p className="mt-2 font-semibold text-plum">
          CGPA 9.1. Expected graduation 2029.
        </p>
      </div>
    </S>

    <S id="achievements" title="Achievements" tint>
      <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {[
          '9.1 CGPA',
          'Full-stack development projects',
          'Completed CodeAlpha internship',
          'Technical certifications',
          'Deployed applications'
        ].map(a => (
          <motion.li
            key={a}
            whileHover={{
              y: -7,
              scale: 1.04,
              rotateX: 4
            }}
            className="glass rounded-3xl p-6 font-display text-xl"
          >
            {a}
          </motion.li>
        ))}
      </ul>
    </S>
  </>
);


/* CERTIFICATES - INFINITE HORIZONTAL CAROUSEL */
export function Certificates() {
  const [sel, setSel] = useState(null);
  const trackRef = useRef(null);

  const move = direction => {
    if (!trackRef.current) return;

    trackRef.current.scrollBy({
      left: direction * 310,
      behavior: 'smooth'
    });
  };

  if (!certs.length) {
    return (
      <S id="certificates" title="Certificates">
        <p>Certificates will appear here soon.</p>
      </S>
    );
  }

  return (
    <S id="certificates" title="Certificates">

      <div className="relative">

        <div
          ref={trackRef}
          className="marquee"
        >

          <div className="track">

            {[...certs, ...certs].map((c, i) => (
              <motion.button
                key={`${c.title}-${i}`}
                type="button"
                onClick={() => setSel(c)}
                whileHover={{
                  y: -10,
                  scale: 1.04,
                  rotateY: -5,
                  rotateX: 4
                }}
                whileTap={{ scale: 0.96 }}
                className="certificate-card"
                tabIndex={i < certs.length ? 0 : -1}
                aria-hidden={i >= certs.length}
              >

                <div className="rounded-2xl bg-mist/60 p-2">
                  <img
                    src={c.img}
                    alt={c.title}
                    loading="lazy"
                    className="h-48 w-full rounded-xl object-contain"
                  />
                </div>

                <span className="mt-3 block font-semibold text-plum">
                  {c.title}
                </span>

                <span className="mt-1 block text-xs text-gray-500">
                  View certificate ↗
                </span>

              </motion.button>
            ))}

          </div>
        </div>


        {/* PREVIOUS AND NEXT */}
        <div className="mt-7 flex justify-center gap-4">

          <button
            className="btn"
            onClick={() => move(-1)}
            aria-label="Previous certificates"
          >
            ← Previous
          </button>

          <button
            className="btn solid"
            onClick={() => move(1)}
            aria-label="Next certificates"
          >
            Next →
          </button>

        </div>

      </div>


      {/* CERTIFICATE PREVIEW */}
      {sel && (
        <Modal onClose={() => setSel(null)}>
          <h3 className="mb-3 text-xl font-bold">
            {sel.title}
          </h3>

          <img
            src={sel.img}
            alt={sel.title}
            className="max-h-[60vh] w-full object-contain"
          />

          {sel.verify && (
            <a
              className="btn solid mt-4"
              href={sel.verify}
              target="_blank"
              rel="noreferrer"
            >
              Verify certificate
            </a>
          )}
        </Modal>
      )}

    </S>
  );
}


/* CONTACT */
export function Contact() {
  const [state, setState] = useState({});

  const submit = async e => {
    e.preventDefault();

    const f = e.currentTarget;

    setState({
      busy: true,
      msg: 'Sending…'
    });

    try {
      await sendMessage(
        Object.fromEntries(new FormData(f))
      );

      f.reset();

      setState({
        msg: 'Message sent. Thank you!'
      });

    } catch (x) {
      setState({
        msg:
          x.message === 'Failed to fetch'
            ? 'Could not reach the server. Please email me instead.'
            : x.message
      });
    }
  };

  const field =
    'w-full rounded-2xl border border-lav/50 bg-white p-3';

  return (
    <S id="contact" title="Contact me" tint>

      <div className="grid gap-10 md:grid-cols-2">

        <div className="space-y-3">

          <a
            className="block break-all text-xl text-plum"
            href={'mailto:' + me.email}
          >
            {me.email}
          </a>

          <a
            className="flex items-center gap-2"
            href={me.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            className="flex items-center gap-2"
            href={me.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            GitHub
          </a>

        </div>

        <form
          onSubmit={submit}
          className="space-y-3"
        >

          {[
            ['name', 'Name', 'text', 2, 80],
            ['email', 'Email', 'email', 5, 120],
            ['subject', 'Subject', 'text', 3, 150]
          ].map(([n, label, type, min, max]) => (
            <label key={n} className="block">
              {label}

              <input
                className={field}
                name={n}
                type={type}
                required
                minLength={min}
                maxLength={max}
              />
            </label>
          ))}

          <label className="block">
            Message

            <textarea
              className={field}
              name="message"
              rows="5"
              required
              minLength="10"
              maxLength="3000"
            />
          </label>

          <input
            name="website"
            tabIndex="-1"
            autoComplete="off"
            className="hidden"
          />

          <button
            className="btn solid"
            disabled={state.busy}
          >
            {state.busy ? 'Sending...' : 'Send message'}
          </button>

          <p role="status">
            {state.msg}
          </p>

        </form>
      </div>
    </S>
  );
}
