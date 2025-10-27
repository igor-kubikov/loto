import LoginForm from "@/widgets/LoginForm/LoginForm";
import styles from "./styles/loginPage.module.css";
import { v4 as uuidv4 } from 'uuid';

export default function Login() {
    return (
        <div className={styles.loginWrap}>
            <LoginForm formId={uuidv4()} />
        </div>
    );
}
