import Icon from '../components/Icon';
import './HeroFlow.css';

const steps = [
  { icon: 'search', title: 'Discover', desc: 'Goals, users and scope', when: 'Week 1' },
  { icon: 'pen', title: 'Design', desc: 'Flows, UI and prototype', when: 'Week 2–3' },
  { icon: 'code', title: 'Build', desc: 'Sprint-based development', when: 'Week 3–6' },
  { icon: 'rocket', title: 'Launch', desc: 'QA, deploy and support', when: 'Week 7–8' },
];

export default function HeroFlow() {
  return (
    <div className="hf" aria-label="Our delivery flow">
      <div className="hf__top">
        <span className="hf__label"><i className="hf__live" /> Delivery flow</span>
        <span className="hf__eta">6–8 weeks</span>
      </div>

      <div className="hf__steps">
        {steps.map((s, i) => (
          <div className="hf__step" key={s.title} style={{ '--i': i }}>
            <span className="hf__node">
              <Icon name={s.icon} size={20} stroke={1.8} />
              <i className="hf__ring" />
            </span>
            <div className="hf__copy">
              <span className="hf__num">0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </div>
            <span className="hf__when">{s.when}</span>
          </div>
        ))}
      </div>

      <div className="hf__foot">
        <span><i /> Strategy to launch</span>
        <span className="hf__foot-note">One accountable team</span>
      </div>
    </div>
  );
}
