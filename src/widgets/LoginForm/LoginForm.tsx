"use client";

import TextField from "@/ui/TextField/TextField";
import { FormikProps, useFormik } from 'formik';
import * as Yup from 'yup';
import styles from "./loginForm.module.css";
import Button from '@/ui/button/Button';

export interface LoginFormInterface {
    email: string,
    password: string,
}

export interface LoginFormProps {
    formId: string,
}

const validationSchema = Yup.object().shape({
    email: Yup.string()
        .email('Неверный формат email')
        .required('Email обязателен'),
    password: Yup.string()
        .min(6, 'Пароль должен содержать минимум 6 символов')
        .required('Пароль обязателен'),
});

function LoginForm({ formId }: LoginFormProps) {

    const form: FormikProps<LoginFormInterface> = useFormik<LoginFormInterface>({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema,
        onSubmit: async (values) => {

            try {
                

            } catch (e: unknown) {
                
            }
        },
    });

    return (
        <form onSubmit={form.handleSubmit} className={styles.form}>

            <div>
                <TextField 
                    value={form.values.email} 
                    name="email" 
                    type="text"
                    onChange={form.handleChange} 
                    label="Email"
                    placeholder="mail@example.com"
                    id={`email-${formId}`}
                    variant={form.errors.email ? 'error' : 'base'}
                    hint={form.errors.email}
                    fullWidth={true}
                />
            </div>
            
            <div className={styles.offset}>
                <TextField 
                    value={form.values.password} 
                    name="password" 
                    type="password"
                    onChange={form.handleChange} 
                    label="Ваш пароль"
                    id={`password-${formId}`}
                    variant={form.errors.password ? 'error' : 'base'}
                    hint={form.errors.password}
                    fullWidth={true}
                />
            </div>

            <div className={styles.offset}>
                <Button>Войти</Button>
            </div>
            
        </form>
    );
}

export default LoginForm;