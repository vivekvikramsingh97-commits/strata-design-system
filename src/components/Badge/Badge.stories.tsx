import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';
import type { BadgeProps, BadgeTone } from './Badge';

const tones: [BadgeTone, string][] = [
  ['neutral', 'Draft'], ['primary', 'New'], ['success', 'Published'], ['warning', 'Needs review'],
  ['error', 'Failed'], ['info', 'Scheduled'], ['ai', 'AI draft'],
];
const All = (props: BadgeProps) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
    {tones.map(([tone, text]) => <Badge key={tone} {...props} tone={tone}>{text}</Badge>)}
  </div>
);

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `A small label for a status, category or count. Seven tones, three styles and an optional dot.

**Use when:** statuses, tags, counts and phase labels.

**Avoid:** actions (use a button) and long text.

**Accessibility:** never rely on colour alone. The text carries the meaning.`,
      },
    },
  },
  argTypes: {
    tone: { control: 'select', options: tones.map(([t]) => t) },
    variant: { control: 'inline-radio', options: ['subtle', 'solid', 'outline'] },
    children: { control: 'text', description: 'The label.' },
  },
  args: { children: 'Published', tone: 'success', variant: 'subtle', dot: false },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Subtle: Story = { render: () => <All variant="subtle" /> };
export const Solid: Story = { render: () => <All variant="solid" /> };
export const OutlineWithDot: Story = { render: () => <All variant="outline" dot /> };
