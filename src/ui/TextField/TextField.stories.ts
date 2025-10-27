import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import TextField from './TextField';

const meta = {
    title: 'Loto/TextField',
    component: TextField,
    parameters: {
      layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
    },
    args: {
        onChange: (e) => {console.log(e.target.value)},
    }
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
    name: 'Обычное состояние',
    args: {
        name: 'fieldName',
        label: 'Лейбл',
        hint: '',
        value: ''
    }
};

export const Success: Story = {
    name: 'Правильно заполненное поле',
    args: {
        name: 'fieldName',
        label: 'Лейбл',
        hint: '',
        value: '',
        variant: "success",
    }
};

export const Error: Story = {
    name: 'Неправильно заполненное поле',
    args: {
        name: 'fieldName',
        label: 'Лейбл',
        hint: 'Поле заполнено неправильно',
        value: '',
        variant: "error",
    }
};
