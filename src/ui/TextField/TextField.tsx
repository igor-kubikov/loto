import Input, { InputProps } from "../input/Input";
import styles from "./textField.module.css";

export interface TextFieldProps extends InputProps {
    label: string,
    hint?: string,
    variant?: "base" | "success" | "error",
    fullWidth?: boolean,
}

function TextField({label, hint, variant, fullWidth, ...props}: TextFieldProps) {

    const wrapClassName = fullWidth ? styles.fullWidthWrap : styles.wrap;

    const labelClassName = [
        styles.label,
        variant === 'success' && styles.labelSuccess,
        variant === 'error' && styles.labelError,
    ].filter(Boolean).join(' ');

    const inputClassName = [
        variant === 'success' && styles.inputSuccess,
        variant === 'error' && styles.inputError,
    ].filter(Boolean).join(' ');

    const hintClassName = [
        styles.hint,
        variant === 'success' && styles.hintSuccess,
        variant === 'error' && styles.hintError,
    ].filter(Boolean).join(' ');

    return (
        <div className={wrapClassName}>
            <label className={labelClassName} htmlFor={props.id}>{label}</label>
            <Input className={inputClassName} {...props} />
            <div className={hintClassName}>{hint}</div>
        </div>
    );
}

export default TextField;