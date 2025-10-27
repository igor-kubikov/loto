import { ChangeEvent } from "react";
import styles from "./input.module.css";

export interface InputProps {
    value: string,
    name: string,
    type?: string,
    placeholder?: string,
    id?: string,
    onChange: (e: ChangeEvent<HTMLInputElement>) => void,
    className?: string,
    visualState?: 'initial' | 'focused' | 'hovered',
}

function Input({value, name, type, placeholder, id, onChange, className, visualState,  ...props}: InputProps) {

    const resultClasses = [
        styles.input,
        visualState === 'focused' && styles.focused,
        visualState === 'hovered' && styles.hovered,
        className,
    ].filter(Boolean).join(' ');

    type = type ?? "text";
    placeholder = placeholder ?? "";

    return (
        <input 
            className={resultClasses} 
            value={value} 
            onChange={onChange}
            placeholder={placeholder}
            name={name}
            type={type}
            id={id}
            {...props}
        />
    );
}

export default Input;