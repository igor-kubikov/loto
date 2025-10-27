import Button from "@/ui/button/Button";
import { Ticket } from "@/widgets/Ticket/api/getTicket";
import styles from "@/widgets/Ticket/styles/ticket.module.css";
import Image from "next/image";
import ticketImg from "@/widgets/Ticket/assets/ticket.png";

interface Args {
    ticket: Ticket | null,
    getTicketClickHandler: () => void,
    gettingTicket: boolean,
}

function TicketView({ ticket, getTicketClickHandler, gettingTicket, }: Args) {

    return (
        <div>
            {ticket === null && <div>У вас пока нет лотерейного билета.</div>}

            {Array.isArray(ticket) &&
                <div>
                    Ваш лотерейный билет:

                    <div>
                        <div className={styles.ticketWrap}>

                            <Image
                                src={ticketImg}
                                alt="ticket"
                                width={100}
                                height={100}
                            />

                            {ticket.map(num => <div className={styles.ticketNum} key={num}>{num}</div>)}
                        </div>
                    </div>

                </div>
            }
            
            <Button onClick={getTicketClickHandler} loading={gettingTicket}>Получить лотерейный билет</Button>
        </div>
    );
}

export default TicketView;