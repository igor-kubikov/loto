import { createEvent, createStore } from "effector";
import { produce } from 'immer';
import { Ticket } from "@/widgets/Ticket/api/getTicket";

export interface TicketStore {
    ticket: null | Ticket,
}

export const $ticketStore = createStore<TicketStore>({
    ticket: null,
});

export const setTicket = createEvent<Ticket>();

$ticketStore.on(setTicket, (store, ticket) => produce(store, (draft) => {
    draft.ticket = ticket;
}));
