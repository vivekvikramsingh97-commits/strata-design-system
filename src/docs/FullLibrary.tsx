import table from './assets/preview-data-table.png';
import datePicker from './assets/preview-date-picker.png';
import filter from './assets/preview-filter-popover.png';
import { mailto } from './profile';
import './docs.css';

// Images only. Code for paid components must never be added to this project:
// anything published here can be downloaded by visitors.
const groups = [
  ['Actions', 'Icon Button, Button Group, Toggle, Toggle Group'],
  ['Inputs and forms', 'Field, Select, Combobox, Checkbox, Radio, Switch, Slider, Input OTP, Calendar, Date Picker'],
  ['Navigation', 'Left Navigation, Top Bar, Client Switcher, Mobile Drawer'],
  ['Data display', 'Status Chip, Avatar, Card, KPI Tile, Item, Skeleton'],
  ['Tables', 'Data Table, Column Header, Bulk Bar, Pagination'],
  ['Filters', 'Filter Popover, Advanced Filters Panel, Applied Filter Bar, Views Menu'],
  ['Feedback', 'Alert, Toast, AI Banner, Empty, Progress, Spinner'],
];

const Preview = ({ src, width, title, text }: { src: string; width: number; title: string; text: string }) => (
  <figure className="sd-preview">
    <div className="sd-preview__frame"><img src={src} width={width} alt={`Preview of the ${title} component`} /></div>
    <figcaption><h3>{title}</h3><p>{text}</p></figcaption>
  </figure>
);

export function FullLibrary() {
  return (
    <div className="sd sd-page">
      <div className="sd-head">
        <h1>Full library</h1>
        <p>A look at the components in the full version. Write to me and I will send you the details and access.</p>
        <div style={{ marginTop: 8 }}><a className="sd-cta" href={mailto}>Get the full library</a></div>
      </div>
      <div className="sd-previews">
        <Preview src={table} width={1552} title="Data Table" text="Sortable columns, row selection and status at a glance." />
        <div className="sd-pair">
          <Preview src={datePicker} width={462} title="Date Picker" text="Quick ranges next to a full calendar." />
          <Preview src={filter} width={304} title="Filter Popover" text="Grouped options with a count for each one." />
        </div>
      </div>
      <section className="sd-section">
        <h2>What is included</h2>
        <div className="sd-list">{groups.map(([name, items]) => <div key={name}><b>{name}</b><p>{items}</p></div>)}</div>
      </section>
    </div>
  );
}
