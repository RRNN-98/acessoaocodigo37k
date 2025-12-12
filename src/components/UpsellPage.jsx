import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle, ShieldCheck, Play } from 'lucide-react';
import './UpsellPage.css';

export default function UpsellPage() {
    const [progress, setProgress] = useState(0);
    const [buttonDisabled, setButtonDisabled] = useState(true);
    const [countdown, setCountdown] = useState(6);
    const [showModal, setShowModal] = useState(false);
    const [videoPlaying, setVideoPlaying] = useState(false);
    const [loading, setLoading] = useState(false);

    // Circle properties
    const radius = 24; // Smaller for compact view
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    useEffect(() => {
        // Confetti on first visit (Intense 3s burst)
        const hasVisited = sessionStorage.getItem('upsell_visited_v3');
        if (!hasVisited) {
            const duration = 3000;
            const end = Date.now() + duration;
            const colors = ['#00E676', '#ffffff', '#00c86b'];

            setTimeout(() => {
                (function frame() {
                    // Left side cannon
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0, y: 0.6 },
                        colors: colors,
                        zIndex: 9999
                    });
                    // Right side cannon
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1, y: 0.6 },
                        colors: colors,
                        zIndex: 9999
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            }, 300);

            sessionStorage.setItem('upsell_visited_v3', 'true');
        }

        // Progress Animation
        const duration = 6000;
        const target = 80;
        const interval = 40;
        const steps = duration / interval;
        const increment = target / steps;

        let currentProgress = 0;
        const progressTimer = setInterval(() => {
            currentProgress += increment;
            if (currentProgress >= target) {
                currentProgress = target;
                clearInterval(progressTimer);
            }
            setProgress(Math.round(currentProgress));
        }, interval);

        // Button Countdown
        const countTimer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(countTimer);
                    setButtonDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            clearInterval(progressTimer);
            clearInterval(countTimer);
        };
    }, []);

    const handlePrimaryClick = () => {
        setLoading(true);
        // Simulate processing
        setTimeout(() => {
            // alert("Redirecionando para a área de membros...");
            setLoading(false);
            window.alert("Redirecionando para a área de membros...");
        }, 2500);
    };

    const handleNegativeClick = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    return (
        <div className="upsell-container">
            {/* Top Bar */}
            <div className="top-bar">
                <span>🔥 PARABÉNS — TU AINDA ESTÁS A UM PASSO DE CONCLUIR A COMPRA</span>
            </div>

            <main className="main-content">
                {/* NEW LAYOUT: Single Column Centered */}

                {/* Headline (promoted from subheadline) */}
                <h1 className="hero-title">
                    Assiste o vídeo abaixo para liberar um GRANDE PRESENTE. Não feches esta página — é aqui que tudo muda.
                </h1>

                {/* Compact Progress (Visuals Only) */}
                <div className="progress-box-compact">
                    {/* Only showing the bar and ring, minimized text */}
                    <div style={{ display: 'flex', width: '100%', alignItems: 'center', gap: '15px', justifyContent: 'center' }}>
                        <span style={{ color: '#fff', fontWeight: 700, fontSize: '1.5rem' }}>{progress}%</span>

                        <div className="progress-track-compact" style={{ maxWidth: '300px' }}>
                            <div
                                className="progress-fill-compact"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>

                        <div className="progress-ring-compact">
                            <svg width="60" height="60" viewBox="0 0 60 60" style={{ transform: 'rotate(-90deg)' }}>
                                <circle
                                    cx="30" cy="30" r={radius}
                                    fill="transparent"
                                    stroke="#202020"
                                    strokeWidth="5"
                                />
                                <circle
                                    cx="30" cy="30" r={radius}
                                    fill="transparent"
                                    stroke="#00E676"
                                    strokeWidth="5"
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    style={{ transition: 'stroke-dashoffset 0.1s linear', filter: 'drop-shadow(0 0 4px rgba(0,230,118,0.5))' }}
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Video Moved Here */}
                <div className={`video-container ${videoPlaying ? 'playing' : ''}`}>
                    {!videoPlaying ? (
                        <div
                            style={{
                                width: '100%',
                                height: '100%',
                                background: '#0a0a0a',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                position: 'relative'
                            }}
                            onClick={() => setVideoPlaying(true)}
                        >
                            <div style={{
                                position: 'absolute',
                                top: 0, left: 0, width: '100%', height: '100%',
                                background: 'radial-gradient(circle, rgba(0,230,118,0.1) 0%, rgba(0,0,0,0.8) 80%)'
                            }}></div>

                            <div style={{
                                width: '80px', height: '80px', borderRadius: '50%',
                                background: 'rgba(0, 230, 118, 0.1)',
                                border: '2px solid #00E676', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                zIndex: 2,
                                boxShadow: '0 0 30px rgba(0,230,118,0.4)',
                                transition: 'transform 0.2s',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <Play fill="#00E676" stroke="none" size={32} style={{ marginLeft: '4px' }} />
                            </div>
                            <span style={{ position: 'absolute', bottom: '30px', color: '#fff', zIndex: 2, fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.5px' }}>CLIQUE PARA INICIAR</span>
                        </div>
                    ) : (
                        <div style={{
                            width: '100%',
                            height: '100%',
                            background: '#000',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <span style={{ color: '#555' }}>VSL VIDEO PLAYER (Integration Required)</span>
                        </div>
                    )}
                </div>
                <div className="video-caption">
                    Duração: ~10–12 min — assiste até ao fim para desbloquear o acesso.
                </div>

                {/* CTA Section Moved Here */}
                <div className="cta-area">
                    <div className="scarcity-note">
                        Oferta especial de lançamento — vagas limitadas no grupo VIP.
                    </div>

                    <button
                        className="main-cta"
                        disabled={buttonDisabled || loading}
                        onClick={handlePrimaryClick}
                    >
                        {loading ? (
                            <>
                                <span style={{ marginBottom: 0 }}>A carregar o teu acesso...</span>
                            </>
                        ) : (
                            <>
                                <span>SIM — LIBERAR ACESSO AO CÓDIGO 37K</span>
                                {buttonDisabled && <span className="cta-timer">(Disponível em 0:0{countdown})</span>}
                            </>
                        )}
                    </button>
                    <div className="guarantee-text">
                        <ShieldCheck size={14} /> Garantia incondicional de 7 dias • Acesso vitalício
                    </div>

                    <a href="#" className="secondary-cta" onClick={handleNegativeClick}>
                        Não, obrigado — não quero dominar as vendas.
                    </a>
                </div>

                <div className="trust-badges">
                    Acesso imediato • Aulas práticas • Grupo VIP semanal (conteúdo não publicado no Instagram) • Pagamento seguro.
                </div>

            </main>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3 className="modal-title">Tem a certeza?</h3>
                        <p style={{ color: '#aaa', marginBottom: '30px', fontSize: '1rem', lineHeight: '1.5' }}>
                            Sem problema — se mudar de ideias, o botão está aqui. Enquanto isso, podes ver o material extra gratuito.
                        </p>
                        <div className="modal-actions">
                            <button className="btn-primary" onClick={() => setShowModal(false)}>
                                Ver Bónus Gratuito
                            </button>
                            <button className="btn-secondary" onClick={() => setShowModal(false)}>
                                Fechar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
