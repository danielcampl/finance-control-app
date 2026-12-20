import { useEffect, useRef } from "react";

// Quanto cada luz se desloca (px) com o mouse e com a rolagem.
// Valores diferentes criam a sensação de profundidade.
const LIGHTS = [
    { className: "bg-light bg-light-silver", mouse: 160, scroll: 120 },
    { className: "bg-light bg-light-orange", mouse: -110, scroll: -160 },
    { className: "bg-light bg-light-graphite", mouse: 70, scroll: 200 },
];

const SMOOTHNESS = 0.05; // menor = movimento mais lento e suave

// Fundo quase preto com luzes que acompanham o mouse (desktop) e a rolagem (celular)
export default function DynamicBackground() {
    const refs = useRef([]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const target = { x: 0, y: 0, scroll: 0 };
        const current = { x: 0, y: 0, scroll: 0 };
        let frame = null;

        const animate = () => {
            let moving = false;
            Object.keys(target).forEach((key) => {
                const diff = target[key] - current[key];
                current[key] += diff * SMOOTHNESS;
                if (Math.abs(diff) > 0.001) moving = true;
            });

            LIGHTS.forEach((light, i) => {
                const x = current.x * light.mouse + current.scroll * light.scroll * 0.5;
                const y = current.y * light.mouse + current.scroll * light.scroll;
                if (refs.current[i]) refs.current[i].style.transform = `translate3d(${x}px, ${y}px, 0)`;
            });

            // Para de animar quando as luzes chegam ao destino
            frame = moving ? requestAnimationFrame(animate) : null;
        };

        const start = () => {
            if (frame === null) frame = requestAnimationFrame(animate);
        };

        // Posição do mouse de -1 a 1, a partir do centro da tela
        const onPointerMove = (e) => {
            if (e.pointerType !== "mouse") return;
            target.x = (e.clientX / window.innerWidth) * 2 - 1;
            target.y = (e.clientY / window.innerHeight) * 2 - 1;
            start();
        };

        // O seno mantém as luzes na tela mesmo em páginas longas
        const onScroll = () => {
            target.scroll = Math.sin(window.scrollY / 400);
            start();
        };

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("scroll", onScroll);
            if (frame !== null) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
            {LIGHTS.map((light, i) => (
                <div
                    key={light.className}
                    ref={(el) => {
                        refs.current[i] = el;
                    }}
                    className={light.className}
                />
            ))}
        </div>
    );
}
