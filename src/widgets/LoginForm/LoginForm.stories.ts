import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import LoginForm from './LoginForm';

const meta = {
    title: 'Loto/LoginForm',
    component: LoginForm,
    parameters: {
      layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
    },
    args: {
        
    }
} satisfies Meta<typeof LoginForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
    name: 'Обычное состояние',
    args: {
        formId: 'loginForm',
    }
};