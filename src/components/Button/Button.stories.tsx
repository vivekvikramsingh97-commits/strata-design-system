import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import type { ButtonSize, ButtonVariant } from './Button';

const Plus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M12 5v14" /></svg>
);
const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
);

const variants: ButtonVariant[] = ['primary', 'secondary', 'soft', 'ghost', 'ai', 'destructive', 'link'];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];
const row = { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } as const;

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `The main way to trigger an action.

**Use when:** one Primary per screen for the main action, Secondary for the rest, Ghost in toolbars, Destructive for delete, and AI only for AI actions.

**Avoid:** moving between pages (use a link), or several Primary buttons side by side.

**Accessibility:** it is a native \`<button>\`. The label should say what happens ("Create report", not "OK"). Loading sets \`aria-busy\`.`,
      },
    },
  },
  argTypes: {
    type: { table: { disable: true } },
    variant: { control: 'select', options: variants },
    size: { control: 'inline-radio', options: sizes },
    disabled: { control: 'boolean', description: 'Turns the button off.' },
    children: { control: 'text', description: 'The label.' },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
  args: { children: 'Create report', variant: 'primary', size: 'sm', loading: false, disabled: false },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Button>Save changes</Button>
      <Button variant="secondary">Export</Button>
      <Button variant="soft">Edit</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="ai">Write a summary</Button>
      <Button variant="destructive">Delete page</Button>
      <Button variant="link">View details</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => <div style={row}>{sizes.map((s) => <Button key={s} size={s}>Create report</Button>)}</div>,
};

export const WithIcons: Story = {
  render: () => (
    <div style={row}>
      <Button leadingIcon={<Plus />}>Add page</Button>
      <Button variant="secondary" trailingIcon={<ChevronDown />}>Options</Button>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div style={row}>
      <Button loading>Saving</Button>
      <Button variant="secondary" loading>Exporting</Button>
      <Button variant="ai" loading>Writing</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <div style={row}>{variants.map((v) => <Button key={v} variant={v} disabled>Button</Button>)}</div>,
};
