import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Input from './Input';

const meta = {
    title: 'Loto/Input',
    component: Input,
    parameters: {
      layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
    },
    args: {
        onChange: (e) => {console.log(e.target.value)},
        value: "value",
    }
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Base: Story = {
    name: 'Обычное состояние',
    args: {
        name: 'fieldName',
    }
};

export const Focused: Story = {
    name: 'С фокусом',
    args: {
        visualState: 'focused',
        name: 'fieldName',
    },
    parameters: {
        docs: {
            description: {
                story: 'Так выглядит поле ввода, когда пользователь кликнул в него и курсор находится внутри.'
            }
        }
    }
};

export const Hovered: Story = {
    name: 'При наведении',
    args: {
        visualState: 'hovered',
        name: 'fieldName',
    },
    parameters: {
        docs: {
            description: {
                story: 'Так выглядит поле ввода при наведении мыши.'
            }
        }
    }
};
