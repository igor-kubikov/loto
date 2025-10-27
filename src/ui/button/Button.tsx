import styles from "./button.module.css";
import loadingSvg from "./assets/loading.svg";
import Image from "next/image";

export interface ButtonProps {
    children: React.ReactNode | React.ReactNode[],
    loading?: boolean,
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void,
}

function Button({ children, loading, onClick, ...props }: ButtonProps) {

    return (
        <button className={styles.button} disabled={loading} onClick={onClick} {...props}>
            {loading ? 
                <Image
                    src={loadingSvg}
                    alt="spinner"
                    className={`${styles.spinning} ${styles.spinner}`}
                /> 
            : 
                children
            }
        </button>
    );
}

export default Button;