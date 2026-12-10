import tokens from '../../tokens/strata.tokens.json';
import './docs.css';

const v = (name: string) => `var(--strata-${name.replaceAll('/', '-')})`;

const roles = [
  ['bg', 'Backgrounds', 'Surfaces, fills and their hover states.'],
  ['text', 'Text', 'Labels, body text and icons.'],
  ['border', 'Borders', 'Dividers, field outlines and focus lines.'],
  ['gradient', 'AI gradient', 'Reserved for AI actions.'],
] as const;

export function Colour() {
  const ramps: Record<string, [string, string][]> = {};
  for (const [name, hex] of Object.entries(tokens.primitives)) {
    const [family, step = ''] = name.split('/');
    (ramps[family] ??= []).push([step, hex]);
  }
  return (
    <div className="sd sd-page">
      <div className="sd-head">
        <h1>Colour</h1>
        <p>Components use semantic tokens, named by the job they do. Each one points to a primitive and changes between light and dark. Use the theme switch in the toolbar to see both.</p>
      </div>
      {roles.map(([role, title, text]) => (
        <section className="sd-section" key={role}>
          <div className="sd-head"><h2>{title}</h2><p>{text}</p></div>
          <div className="sd-swatches">
            {Object.entries(tokens.color).filter(([n]) => n.startsWith(`${role}/`)).map(([n, c]) => (
              <div className="sd-swatch" key={n}>
                <i style={{ background: v(n) }} />
                <b>{n}</b>
                <code>{c.light === c.dark ? c.light : `${c.light} · ${c.dark}`}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section className="sd-section">
        <div className="sd-head"><h2>Primitives</h2><p>The raw palette behind the tokens. Never use these directly in a component.</p></div>
        {Object.entries(ramps).map(([family, steps]) => (
          <div className="sd-ramp" key={family}>
            <b>{family}</b>
            <div>{steps.map(([step, hex]) => (
              <div className="sd-chip" key={step} title={hex}><i style={{ background: hex }} /><code>{step || hex}</code></div>
            ))}</div>
          </div>
        ))}
      </section>
    </div>
  );
}

export function Typography() {
  return (
    <div className="sd sd-page">
      <div className="sd-head">
        <h1>Typography</h1>
        <p>Inter for headings, labels and numbers. Source Sans 3 for reading text. Thirteen styles cover the whole system.</p>
      </div>
      <div className="sd-rows">
        {tokens.textStyles.map((row) => {
          const [name, family, weight, size, line, spacing] = row as [string, string, string, string, string, number];
          const px = tokens.fontSize[size as keyof typeof tokens.fontSize];
          const lh = tokens.lineHeight[line as keyof typeof tokens.lineHeight];
          return (
            <div className="sd-row" key={name}>
              <b>{name}</b>
              <span style={{
                fontFamily: v(`font-family/${family}`), fontWeight: v(`font-weight/${weight}`),
                fontSize: px, lineHeight: `${lh}px`, letterSpacing: `${spacing / 100}em`,
              }}>
                {name.startsWith('Number') ? '1,284 of 3,096' : 'Every layer of your product'}
              </span>
              <code>{px}/{lh}</code>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SpacingRadius() {
  const steps = Object.entries(tokens.spacing).sort((a, b) => a[1] - b[1]);
  return (
    <div className="sd sd-page">
      <div className="sd-head"><h1>Spacing and radius</h1><p>Spacing is built on a 4px step, with a few smaller values for tight controls.</p></div>
      <section className="sd-section">
        <h2>Spacing</h2>
        <div className="sd-rows">{steps.map(([k, n]) => (
          <div className="sd-row" key={k}><b>spacing/{k}</b><div className="sd-bar" style={{ width: n }} /><code>{n}px</code></div>
        ))}</div>
      </section>
      <section className="sd-section">
        <h2>Radius</h2>
        <div className="sd-tiles">{Object.entries(tokens.radius).map(([k, n]) => (
          <div className="sd-tile" key={k}>
            <i style={{ borderRadius: n, background: 'var(--strata-bg-brand-subtle)', border: '1px solid var(--strata-border-brand)' }} />
            <b>radius/{k}</b><code>{n}px</code>
          </div>
        ))}</div>
      </section>
    </div>
  );
}

export function Elevation() {
  return (
    <div className="sd sd-page">
      <div className="sd-head"><h1>Elevation</h1><p>Five shadows, from a resting card to a dialog. The higher the layer, the larger the shadow.</p></div>
      <div className="sd-tiles">{Object.keys(tokens.elevation).map((k) => (
        <div className="sd-tile" key={k}><i style={{ borderRadius: 12, boxShadow: v(`elevation/${k}`) }} /><b>shadow/{k}</b></div>
      ))}</div>
    </div>
  );
}
