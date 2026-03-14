import { motion } from "framer-motion";

/**
 * AnimationTitles
 *
 * Renderiza um <h1> com animação de entrada letra a letra.
 * Usa spring physics para o stagger — movimento mais orgânico
 * do que uma simples opacidade linear.
 */
function AnimationTitles({ title, className }) {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                // Cada letra entra 0.04s depois da anterior
                staggerChildren: 0.04,
                delayChildren: 0.1,
            },
        },
    };

    const letterVariants = {
        hidden: {
            opacity: 0,
            y: 18,
            rotateX: -40,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 14,
            },
        },
    };

    return (
        <motion.h1
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className={className}
            style={{ perspective: "600px" }}
        >
            {title.split("").map((char, index) => (
                <motion.span
                    variants={letterVariants}
                    key={index}
                    style={{ display: "inline-block" }}
                >
                    {/* Espaço visível no stagger */}
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </motion.h1>
    );
}

export default AnimationTitles;
