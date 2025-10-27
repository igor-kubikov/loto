import styles from './nav.module.css';
import Link from 'next/link'

function Nav() {
    return (
        <nav className={styles.nav}>
            <Link href="/">Главная</Link>
            <Link href="/play">Играть</Link>
            <Link href="/login">Вход</Link>
        </nav>
    );
}

export default Nav;