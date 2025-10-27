import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import TicketView from '@/widgets/Ticket/tsx/TicketView';
import { fn } from 'storybook/internal/test';

const meta = {
    title: 'Loto/TicketView',
    component: TicketView,
    parameters: {
      layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
    },
    args: {
        
    }
} satisfies Meta<typeof TicketView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initial: Story = {
    name: 'Начальное состояние',
    args: {
        getTicketClickHandler: fn(),
        ticket: null,
        gettingTicket: false,
    }
};

export const WithTicket: Story = {
    name: 'Билет успешно получен',
    args: {
        getTicketClickHandler: fn(),
        ticket: [5, 12, 18,],
        gettingTicket: false,
    }
};

export const Loading: Story = {
    name: 'Загрузка',
    args: {
        getTicketClickHandler: fn(),
        ticket: null,
        gettingTicket: true,
    }
};
