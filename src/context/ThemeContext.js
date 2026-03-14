import { createContext, useContext, useEffect } from "react";

const ThemeContext = createContext({
    toggleTheme: () => {},
});

export function ThemeProvider({ children }) {
    // Sem useState — o data-theme no body É o estado do tema.
    // Isso evita qualquer re-render do React durante a transição CSS.

    useEffect(() => {
        const saved = localStorage.getItem("prohouse-theme");
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const initial = saved ?? (prefersDark ? "dark" : "light");
        document.body.setAttribute("data-theme", initial);
    }, []);

    function toggleTheme() {
        // Lê o tema atual direto do DOM — sem estado React
        const current = document.body.getAttribute("data-theme") ?? "dark";
        const next = current === "dark" ? "light" : "dark";

        // Atualiza apenas o DOM e localStorage.
        // O CSS cuida de tudo o mais — nenhum re-render ocorre.
        document.body.setAttribute("data-theme", next);
        localStorage.setItem("prohouse-theme", next);
    }

    return (
        <ThemeContext.Provider value={{ toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
