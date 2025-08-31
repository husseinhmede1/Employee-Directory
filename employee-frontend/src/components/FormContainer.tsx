'use client';
import { motion } from "framer-motion";

type FormContainerProps = {
    children: React.ReactNode;
    keyProp: string | number;
};

export default function FormContainer({ children, keyProp }: FormContainerProps) {
    return (
        <motion.div
            key={keyProp}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
        >
            {children}
        </motion.div>
    );
}