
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

const Tags = ({ list }) => (
  <ul className="flex flex-wrap gap-2">
    {list.map(t => (
      <li className="chip" key={t}>
        {t}
      </li>
    ))}
  </ul>
);

// ABOUT
export const About = () => (
  <S id="about" title="About me">
    <p className="max-w-3xl text-xl leading-relaxed">
      I'm Deepika, a Computer Science (Data Science) student pursuing my
      B.E. at AMC Engineering College, Bengaluru. I am passionate about
      full-stack development, building real-world applications, exploring
      modern technologies, and solving problems. I enjoy transforming ideas
      into functional, user-friendly digital experiences while continuously
      improving my technical skills.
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

// SKILLS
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
    {Object.entries(skills).map(([g, l]) => (
      <div
        key={g}
        className="grid gap-3 border-t border-lav/30 py-5 md:grid-cols-[10rem_1fr]"
      >
        <h3 className="text-xl font-bold text-plum">
          {g}
        </h3>

        <ul className="flex flex-wrap gap-3">
          {l.map(([n, I], i) => (
            <motion.li
              key={n}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{
                y: -8,
                scale: 1.06,
                rotateY: 8,
                rotateX: 5
              }}
              style={{ transformStyle: 'preserve-3d' }}
              className="glass flex items-center gap-2 rounded-2xl px-4 py-3"
            >
              <I
                className="text-2xl text-plum"
                aria-hidden="true"
              />
              {n}
            </motion.li>
          ))}
        </ul>
      </div>
    ))}
  </S>
);

// PROJECT IMAGE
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

// PROJECTS
export function Projects() {
  const [sel, setSel] = useState(null);

  return (
    <S id="projects" title="Featured projects">
      {projects.map((p, i) => (
        <motion.article
          key={p.name}
          whileHover={{
            y: -8,
            scale: 1.015,
            rotateX: 2,
            rotateY: i % 2 === 0 ? 2 : -2
          }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 15
          }}
          style={{ transformStyle: 'preserve-3d' }}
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

// INTERNSHIP, EDUCATION AND ACHIEVEMENTS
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
              scale: 1.06,
              y: -8,
              rotateY: 6
            }}
            style={{ transformStyle: 'preserve-3d' }}
            className="glass rounded-3xl p-6 font-display text-xl"
          >
            {a}
          </motion.li>
        ))}
      </ul>
    </S>
  </>
);

// CERTIFICATES
export function Certificates() {
  const [sel, setSel] = useState(null);
  const marqueeRef = useRef(null);

  const move = direction => {
    if (!marqueeRef.current) return;

    const card = marqueeRef.current.querySelector('button');
    const distance = card
      ? card.getBoundingClientRect().width + 20
      : 300;

    marqueeRef.current.scrollBy({
      left: direction * distance,
      behavior: 'smooth'
    });
  };

  return (
    <S id="certificates" title="Certificates">
      <div className="relative">
        <div
          ref={marqueeRef}
          className="marquee"
          style={{
            overflowX: 'auto',
            scrollbarWidth: 'none',
            scrollBehavior: 'smooth'
          }}
        >
          <div className="track">
            {[...certs, ...certs].map((c, i) => (
              <motion.button
                key={i}
                type="button"
                tabIndex={i < certs.length ? 0 : -1}
                aria-hidden={i >= certs.length}
                onClick={() => setSel(c)}
                whileHover={{
                  scale: 1.06,
                  y: -10,
                  rotateY: -8,
                  rotateX: 5
                }}
                whileTap={{ scale: 0.95 }}
                transition={{
                  type: 'spring',
                  stiffness: 250
                }}
                style={{
                  transformStyle: 'preserve-3d'
                }}
                className="mr-5 w-72 shrink-0 cursor-pointer rounded-2xl border border-lav/40 p-3 text-left"
              >
                <img
                  src={c.img}
                  alt={c.title}
                  className="h-48 w-full object-contain"
                />

                <span className="mt-2 block text-sm font-semibold">
                  {c.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex justify-center gap-5">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous certificates"
            className="btn"
          >
            ← Previous
          </button>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next certificates"
            className="btn solid"
          >
            Next →
          </button>
        </div>
      </div>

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
              className="btn solid mt-4 mr-3"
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

// CONTACT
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
      await sendMessage(Object.fromEntries(new FormData(f)));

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
          ].map(([n, l, t, min, max]) => (
            <label key={n} className="block">
              {l}

              <input
                className={field}
                name={n}
                type={t}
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
            Send message
          </button>

          <p role="status">{state.msg}</p>
        </form>
      </div>
    </S>
  );
}
