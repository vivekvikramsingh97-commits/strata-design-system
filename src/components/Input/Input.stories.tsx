import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const label = { display: 'grid', gap: 6, width: 280, font: '500 12px/16px var(--strata-font-family-heading)', color: 'var(--strata-text-default)' } as const;

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ width: 280 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `A single-line text field.

**Use when:** names, numbers, URLs and search terms.

**Avoid:** long text, or choosing from a known list.

**Accessibility:** always give it a visible label. An error needs the red style and a text message linked with \`aria-describedby\`.`,
      },
    },
  },
  argTypes: {
    type: { table: { disable: true } },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  args: { 'aria-label': 'Page title', placeholder: 'Enter page title', size: 'sm', invalid: false, disabled: false, readOnly: false },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Input size="sm" aria-label="Small" placeholder="Small, 32px" />
      <Input size="md" aria-label="Medium" placeholder="Medium, 36px" />
    </div>
  ),
};

export const WithLabel: Story = {
  render: () => <label style={label}>Page title<Input size="md" defaultValue="About our studio" /></label>,
};

export const WithError: Story = {
  render: () => (
    <div>
      <label style={label}>Website<Input size="md" invalid defaultValue="studio" aria-describedby="website-error" /></label>
      <p id="website-error" style={{ margin: '8px 0 0', font: '400 13px/18px var(--strata-font-family-body)', color: 'var(--strata-text-danger)' }}>
        Enter a full address, such as studio.com.
      </p>
    </div>
  ),
};

export const ReadOnly: Story = { args: { readOnly: true, defaultValue: 'About our studio' } };
export const Disabled: Story = { args: { disabled: true } };
