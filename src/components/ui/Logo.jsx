import { useId } from "react";

// Logo Vault finance: "V" cuja perna direita sobe como seta de crescimento.
// O favicon (public/favicon.svg) usa o mesmo símbolo em versão "selo".
export function LogoMark({ size = 32, className = "" }) {
    const gradientId = useId();

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
            className={className}
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FF7A45" />
                    <stop offset="1" stopColor="#E2470F" />
                </linearGradient>
            </defs>
            <g
                stroke={`url(#${gradientId})`}
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M8 18 L19 35 L40 14" />
                <path d="M31 14 L40 14 L40 23" />
            </g>
        </svg>
    );
}

// Selo: o mesmo símbolo em escuro dentro de um quadrado laranja (igual ao favicon)
export function LogoBadge({ size = 48, className = "" }) {
    const gradientId = useId();

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            className={className}
            role="img"
            aria-label="Vault finance"
        >
            <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#FF7A45" />
                    <stop offset="1" stopColor="#D9440F" />
                </linearGradient>
            </defs>
            <rect x="2" y="2" width="44" height="44" rx="12" fill={`url(#${gradientId})`} />
            <rect
                x="2.5"
                y="2.5"
                width="43"
                height="43"
                rx="11.5"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.25"
            />
            <g
                transform="translate(24 24.5) scale(0.62) translate(-24 -24.5)"
                fill="none"
                stroke="#0B0B0D"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M8 18 L19 35 L40 14" />
                <path d="M31 14 L40 14 L40 23" />
            </g>
        </svg>
    );
}

export default function Logo({ size = 36, className = "" }) {
    return (
        <div className={`flex items-center gap-2 select-none ${className}`} role="img" aria-label="Vault finance">
            <LogoMark size={size} />
            <span className="text-xl tracking-tight leading-none">
                <span className="font-bold text-ink">Vault</span>{" "}
                <span className="font-medium text-ink-muted">finance</span>
            </span>
        </div>
    );
}
