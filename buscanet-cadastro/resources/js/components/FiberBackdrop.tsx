import { useEffect, useRef } from 'react';
import * as stylex from '@stylexjs/stylex';

const styles = stylex.create({
    wrapper: {
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        backgroundImage:
            'radial-gradient(circle at 82% 16%, rgba(13, 53, 117, 0.58) 0%, rgba(4, 20, 48, 0.92) 48%, #020B1C 100%)',
    },
    canvas: {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        opacity: 0.72,
    },
    horizonGlow: {
        position: 'absolute',
        bottom: '-48vh',
        left: '-14vw',
        width: '128vw',
        height: '62vh',
        borderRadius: '50%',
        backgroundImage:
            'radial-gradient(ellipse at top, rgba(20, 200, 255, 0.16) 0%, rgba(255, 212, 38, 0.05) 36%, transparent 72%)',
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'rgba(20, 200, 255, 0.24)',
    },
});

export function FiberBackdrop() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animId = 0;
        let t = 0;
        let stars: Array<{ x: number; y: number; r: number; a: number }> = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            stars = Array.from({ length: 58 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.85,
                r: Math.random() * 1.3 + 0.35,
                a: Math.random() * 0.5 + 0.15,
            }));
        };

        resize();
        window.addEventListener('resize', resize);

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            t += 0.0055;

            for (const s of stars) {
                const alpha = s.a * (0.65 + 0.35 * Math.sin(t * 2 + s.x));
                ctx.fillStyle = `rgba(182, 201, 228, ${alpha})`;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            }

            for (let w = 0; w < 4; w++) {
                ctx.beginPath();
                const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
                grad.addColorStop(0, 'rgba(20, 200, 255, 0)');
                grad.addColorStop(0.35, `rgba(20, 200, 255, ${0.18 - w * 0.03})`);
                grad.addColorStop(0.7, `rgba(255, 212, 38, ${0.14 - w * 0.025})`);
                grad.addColorStop(1, 'rgba(255, 212, 38, 0)');
                ctx.strokeStyle = grad;
                ctx.lineWidth = w === 0 ? 1.8 : 1;

                for (let x = 0; x <= canvas.width; x += 36) {
                    const y =
                        canvas.height * (0.58 + w * 0.08) +
                        Math.sin(x * 0.0024 + t + w * 0.85) * (34 + w * 8) +
                        Math.cos(x * 0.0013 - t * 0.65) * 18;
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            animId = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div {...stylex.props(styles.wrapper)} aria-hidden="true">
            <canvas ref={canvasRef} {...stylex.props(styles.canvas)} />
            <div {...stylex.props(styles.horizonGlow)} />
        </div>
    );
}
