import { useEffect, useRef } from "react";

const COLORS = [
    "#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff",
    "#f038ff", "#ff922b", "#38d9a9", "#74c0fc",
];

function randomBetween(a, b) {
    return a + Math.random() * (b - a);
}

function createParticle(canvas) {
    return {
        x: randomBetween(0, canvas.width),
        y: randomBetween(-canvas.height * 0.4, 0),
        w: randomBetween(8, 16),
        h: randomBetween(4, 10),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: randomBetween(0, Math.PI * 2),
        rotationSpeed: randomBetween(-0.08, 0.08),
        vx: randomBetween(-2, 2),
        vy: randomBetween(2, 6),
        gravity: 0.12,
        opacity: 1,
        fadeRate: randomBetween(0.004, 0.01),
    };
}

/**
 * Confetti — full-screen canvas confetti shower.
 *
 * Props:
 *   active  {boolean}  – render while true
 *   count   {number}   – number of particles (default 180)
 */
export default function Confetti({ active, count = 180 }) {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const rafRef = useRef(null);

    useEffect(() => {
        if (!active) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        // Match canvas size to window
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener("resize", resize);

        // Seed particles
        particlesRef.current = Array.from({ length: count }, () =>
            createParticle(canvas)
        );

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current = particlesRef.current.filter((p) => p.opacity > 0);

            for (const p of particlesRef.current) {
                ctx.save();
                ctx.globalAlpha = Math.max(0, p.opacity);
                ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
                ctx.rotate(p.rotation);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();

                // Physics
                p.vy += p.gravity;
                p.x += p.vx;
                p.y += p.vy;
                p.rotation += p.rotationSpeed;
                if (p.y > canvas.height * 0.6) p.opacity -= p.fadeRate * 3;
                else p.opacity -= p.fadeRate;
            }

            if (particlesRef.current.length > 0) {
                rafRef.current = requestAnimationFrame(draw);
            }
        };

        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
            window.removeEventListener("resize", resize);
        };
    }, [active, count]);

    if (!active) return null;

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                inset: 0,
                pointerEvents: "none",
                zIndex: 9999,
            }}
        />
    );
}
