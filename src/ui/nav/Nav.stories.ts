import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Nav from './Nav';

const meta = {
    title: 'Loto/Nav',
    component: Nav,
    parameters: {
      layout: 'fullscreen',
    },
    tags: ['autodocs'],
    argTypes: {
    },
} satisfies Meta<typeof Nav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
    
};