import axios from 'axios';

export type Ticket = [number, number, number];

export default async function getTicket(): Promise<Ticket> {
    const response = await axios.get('http://localhost:3000/api/get-ticket');
    return response.data.ticket as Ticket;
}