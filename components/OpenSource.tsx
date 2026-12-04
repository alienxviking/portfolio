'use client';
import { motion } from 'motion/react';
import { useRef } from 'react';
import { OSS } from '@/lib/data';
import { Odo } from './Numbers';
import { useScrambleInView } from './useScramble';

const Arrow = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 11L11 5M6 5h5v5" /></svg>;
const prs = (org: string, repo: string) => `https://github.com/${org}/${repo}/pulls?q=is%3Apr+author%3Aalienxviking`;

export default function OpenSource() {
  const h2 = useRef<HTMLHeadingElement>(null);
  useScrambleInView(h2);
  const merged = OSS.reduce((s, o) => s + o.merged, 0);
  const open = OSS.reduce((s, o) => s + o.approved + o.review, 0);
  const stats = [
    { v: String(merged), d: 'pull requests merged upstream' },
    { v: String(OSS.length), d: 'projects, from WordPress to Microsoft' },
    { v: String(open), d: 'more open, in review or approved' },
  ];

  return (
    <section className="oss" id="opensource">
      <div className="w">
        <div className="sh">
          <h2 ref={h2}>Open source</h2>
          <span className="lbl">Pull requests to other people&apos;s code · reviewed by their maintainers</span>
        </div>
        <div className="oss-orgs" aria-hidden="true">
          {OSS.map((o, i) => (
            <motion.span key={o.org} className={o.merged > 0 ? 'lit' : undefined} style={{ ['--oc' as string]: o.acc }} initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.6 }} transition={{ type: 'spring', stiffness: 140, damping: 20, delay: i * 0.07 }}>{o.name}</motion.span>
          ))}
        </div>
        <div className="oss-nums">
          {stats.map((s) => (
            <div className="num" key={s.d}>
              <div className="v"><Odo value={s.v} /></div>
              <div className="d">{s.d}</div>
            </div>
          ))}
        </div>
        <div className="rows">
          {OSS.map((o, i) => (
            <motion.div key={o.repo} className="row orow" style={{ ['--oc' as string]: o.acc }} initial={{ opacity: 0.35, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
              transition={{ type: 'spring', stiffness: 160, damping: 22, delay: i * 0.03 }}>
              <span className="i">{String(i + 1).padStart(2, '0')}</span>
              <div className="on">
                <h3><a href={prs(o.org, o.repo)} target="_blank" rel="noopener noreferrer"><span className="org">{o.org}/</span>{o.repo}</a></h3>
                <span className="wh">{o.what}</span>
              </div>
              <p>{o.desc}</p>
              <span className="st">
                {o.merged > 0 && <b className="m">{o.merged} merged</b>}
                {o.approved > 0 && <b className="a">{o.approved} approved</b>}
                {o.review > 0 && <b className="r">{o.review} in review</b>}
              </span>
              <span className="go"><a className="lk" href={prs(o.org, o.repo)} target="_blank" rel="noopener noreferrer">PRs <Arrow /></a></span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
