"use client";

import { useQuery } from "@tanstack/react-query";
import getTicket from "@/widgets/Ticket/api/getTicket";
import { useEffect } from "react";
import TicketView from "./TicketView";
import { useUnit } from "effector-react";
import { $ticketStore, setTicket } from "../store/ticketStore";

function Ticket() {

    const { data, isFetching, refetch, } = useQuery({ queryKey: ['ticket'], queryFn: getTicket, enabled: false, });

    const [ticketStore, setTicketToStore] = useUnit([$ticketStore, setTicket]);

    function handleClick() {
        refetch();
    }

    useEffect(() => {
        if (data) {
            setTicketToStore(data);
        }
    }, [data]);

    return (
        <div>
            <TicketView ticket={ticketStore.ticket} getTicketClickHandler={handleClick} gettingTicket={isFetching} />
        </div>
    );
}

export default Ticket;