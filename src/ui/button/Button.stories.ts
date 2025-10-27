import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Button from './Button';

const meta = {
    title: 'Loto/Button',
    component: Button,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
    },
    args: {
    }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
    name: 'Обычное состояние',
    args: {
        children: "Кнопка",
    }
};

export const Loading: Story = {
    name: 'Загрузка',
    args: {
        loading: true,
        children: "Кнопка",
    },
    parameters: {
        docs: {
            description: {
                story: 'Так выглядит кнопка в состоянии загрузки.'
            }
        }
    }
};