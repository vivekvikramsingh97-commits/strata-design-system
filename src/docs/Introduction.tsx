import { Badge } from '../components/Badge/Badge';
import { Button } from '../components/Button/Button';
import { Input } from '../components/Input/Input';
import { mailto, profile } from './profile';
import './docs.css';

const layers = [
  { y: 222, top: '#3a2a96', left: '#2a1d73', right: '#241863' },
  { y: 160, top: '#5038ba', left: '#3d2a97', right: '#352485' },
  { y: 98, top: '#7159dc', left: '#5741b8', right: '#4c38a6' },
  { y: 36, top: '#b3a5ff', left: '#8672e6', right: '#7a66da' },
];

const Layers = () => (
  <svg viewBox="0 0 400 420" role="img" aria-label="Four stacked layers: tokens, primitives, components and patterns">
    {layers.map(({ y, top, left, right }) => (
      <g key={y} transform={`translate(0 ${y})`}>
        <path d="M10 90v12l190 94v-12z" fill={left} />
        <path d="M390 90v12l-190 94v-12z" fill={right} />
        <path d="M200 -4 390 90 200 184 10 90z" fill={top} />
      </g>
    ))}
  </svg>
);

export function Introduction() {
  return (
    <div className="sd sd-page">
      <header className="sd-hero">
        <div className="sd-hero__text">
          <h1>Strata</h1>
          <p>Every layer of your product, built to fit.</p>
          <span className="sd-by">
            {profile.company && <>by {profile.company}<br /></>}
            Designed by {profile.name}
          </span>
          <a className="sd-cta" href={mailto}>Get the full library</a>
        </div>
        <Layers />
      </header>

      <section className="sd-section">
        <div className="sd-head"><h2>Try it</h2><p>These are the real components, running on the Strata tokens.</p></div>
        <div className="sd-live">
          <Input aria-label="Page title" placeholder="Enter page title" />
          <Button>Save changes</Button>
          <Button variant="secondary">Preview</Button>
          <Button variant="ai">Suggest a title</Button>
          <Badge tone="success" dot>Published</Badge>
          <Badge tone="warning" dot>Needs review</Badge>
        </div>
      </section>

      <section className="sd-split">
        <div><h3>One main action</h3><p>Short sentences and everyday words. Each screen has one clear next step.</p></div>
        <div><h3>Status is never colour alone</h3><p>Every coloured status also has a word or an icon.</p></div>
        <div><h3>AI is labelled</h3><p>AI actions have their own style, so people always know what they are using.</p></div>
      </section>

      <section className="sd-section">
        <div className="sd-head">
          <h2>Free and full versions</h2>
          <p>The foundations and the components in this Storybook are the free part. The full library adds navigation, tables, filters, date pickers and more.</p>
        </div>
        <p>
          To get it, write to <a href={mailto}>{profile.email}</a>.
          {profile.portfolioUrl && <> See more work at <a href={profile.portfolioUrl}>{profile.portfolioUrl}</a>.</>}
        </p>
      </section>
    </div>
  );
}
