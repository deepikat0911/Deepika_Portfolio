
import { useState, useEffect } from 'react';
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
    <motion.a
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 350, damping: 18 }}
      className={`btn ${solid ? 'solid' : ''}`}
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </motion.a>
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
              transition={{
                delay: i * 0.07,
                type: 'spring',
                stiffness: 300,
                damping: 16
              }}
              whileHover={{
                y: -8,
                scale: 1.07,
                rotateX: 5,
                rotateY: -5
              }}
              whileTap={{ scale: 0.95 }}
              style={{ transformStyle: 'preserve-3d' }}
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
            y: -9,
            scale: 1.015,
            rotateX: 2,
            rotateY: -2
          }}
          whileTap={{ scale: 0.985 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 18
          }}
          style={{
            transformStyle: 'preserve-3d',
            perspective: 1000
          }}
          className="mb-14 grid items-center gap-8 rounded-3xl p-3 md:grid-cols-2"
        >
          <div className={i % 2 ? 'md:order-2' : ''}>
            <Shot p={p} />
          </div>

          <div className="space-y-4">
            <h3 className="text-3xl font-bold">{p.name}</h3>
            <p>{p.text}</p>

            <Tags list={p.stack} />

            <ul className="list-disc pl-5">
              {p.features.slice(0, 3).map(f => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link href={p.live} solid>View Live</Link>
              <Link href={p.code}>Source Code</Link>

              <motion.button
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn"
                onClick={() => setSel(p)}
              >
                Project details
              </motion.button>
            </div>
          </div>
        </motion.article>
      ))}

      {sel && (
        <Modal onClose={() => setSel(null)}>
          <Shot p={sel} />
          <h3 className="my-3 text-2xl font-bold">{sel.name}</h3>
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

// EXPERIENCE, EDUCATION AND ACHIEVEMENTS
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

        <Tags list={['REST APIs', 'PostgreSQL', 'Full-stack']} />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Link href={projects[1]?.live}>ConnectSphere</Link>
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
      <ul className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
        {[
          '9.1 CGPA',
          'Full-stack development projects',
          'Completed CodeAlpha internship',
          'Technical certifications',
          'Deployed applications'
        ].map((achievement, i) => (
          <motion.li
            key={achievement}
            initial={{
              opacity: 0,
              y: 35,
              rotateX: -15,
              scale: 0.9
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              rotateX: 0,
              scale: 1
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              delay: i * 0.12,
              type: 'spring',
              stiffness: 180,
              damping: 15
            }}
            whileHover={{
              y: -12,
              scale: 1.06,
              rotateX: 8,
              rotateY: -8,
              boxShadow: '0 20px 35px rgba(107,45,110,0.2)'
            }}
            whileTap={{ scale: 0.96 }}
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'center',
              perspective: 1000
            }}
            className="glass cursor-pointer rounded-3xl border border-lav/30 p-6 font-display text-xl transition-colors hover:border-plum/50"
          >
            <span
              style={{ transform: 'translateZ(25px)' }}
              className="block"
            >
              {achievement}
            </span>
          </motion.li>
        ))}
      </ul>
    </S>
  </>
);

// CERTIFICATES
export function Certificates() {
  const [sel, setSel] = useState(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Automatically change certificate every 5 seconds
  useEffect(() => {
    if (certs.length < 2 || paused || sel) return;

    const timer = setInterval(() => {
      setActive(current => (current + 1) % certs.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused, sel]);

  const changeSlide = direction => {
    if (!certs.length) return;

    setActive(current =>
      (current + direction + certs.length) % certs.length
    );
  };

  if (!certs.length) {
    return (
      <S id="certificates" title="Certificates">
        <p>Certificates will appear here soon.</p>
      </S>
    );
  }

  const current = certs[active] || certs[0];

  return (
    <S id="certificates" title="Certificates">
      <div
        className="mx-auto max-w-2xl"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={e => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setPaused(false);
          }
        }}
      >
        <motion.button
          key={active}
          type="button"
          onClick={() => setSel(current)}
          initial={{
            opacity: 0,
            y: 25,
            scale: 0.94,
            rotateY: 12
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            rotateY: 0
          }}
          whileHover={{
            scale: 1.04,
            y: -12,
            rotateX: 7,
            rotateY: -6,
            boxShadow: '0 25px 45px rgba(107,45,110,0.2)'
          }}
          whileTap={{ scale: 0.97 }}
          transition={{
            type: 'spring',
            stiffness: 180,
            damping: 18
          }}
          style={{
            transformStyle: 'preserve-3d',
            perspective: 1000,
            transformOrigin: 'center'
          }}
          className="w-full overflow-hidden rounded-3xl border border-lav/40 bg-white p-4 text-left shadow-xl shadow-plum/10 md:p-6"
          aria-label={`View certificate: ${current.title}`}
        >
          <div
            className="rounded-2xl bg-mist/50 p-2"
            style={{ transform: 'translateZ(20px)' }}
          >
            <img
              src={current.img}
              alt={current.title}
              loading="lazy"
              className="h-64 w-full rounded-xl object-contain md:h-80"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-4">
            <span className="font-semibold text-plum">
              {current.title}
            </span>

            <span className="shrink-0 rounded-full bg-lav/30 px-3 py-1 text-xs font-medium text-plum">
              View certificate ↗
            </span>
          </div>
        </motion.button>

        {/* Previous and Next buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.07, y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => changeSlide(-1)}
            className="btn"
            aria-label="Previous certificate"
          >
            ← Previous
          </motion.button>

          <span
            className="min-w-16 text-center text-sm font-semibold text-plum"
            aria-live="polite"
          >
            {active + 1} / {certs.length}
          </span>

          <motion.button
            type="button"
            whileHover={{ scale: 1.07, y: -3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => changeSlide(1)}
            className="btn solid"
            aria-label="Next certificate"
          >
            Next →
          </motion.button>
        </div>

        {/* Certificate indicators */}
        <div className="mt-5 flex justify-center gap-2">
          {certs.map((c, i) => (
            <button
              key={`${c.title}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show certificate ${i + 1}`}
              aria-current={active === i ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                active === i
                  ? 'w-8 bg-plum'
                  : 'w-2.5 bg-lav hover:bg-plum/60'
              }`}
            />
          ))}
        </div>

        <p className="mt-4 text-center text-xs text-gray-500">
          Automatically changing every 5 seconds · Hover to pause
        </p>
      </div>

      {/* Certificate preview modal */}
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
    setState({ busy: true, msg: 'Sending…' });

    try {
      await sendMessage(Object.fromEntries(new FormData(f)));
      f.reset();
      setState({ msg: 'Message sent. Thank you!' });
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
            <FaLinkedin /> LinkedIn
          </a>

          <a
            className="flex items-center gap-2"
            href={me.github}
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub /> GitHub
          </a>
        </div>

        <form onSubmit={submit} className="space-y-3">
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

          <button className="btn solid" disabled={state.busy}>
            Send message
          </button>

          <p role="status">{state.msg}</p>
        </form>
      </div>
    </S>
  );
}
