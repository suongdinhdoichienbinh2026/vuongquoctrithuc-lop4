import React, { useEffect, useRef } from 'react';
import { Bot, Flag, Gauge, Zap } from 'lucide-react';
import { MiniGameStageRenderProps } from '../shared/MiniGameArenaShell';
import { MiniGameQuestionPad } from '../shared/MiniGameQuestionPad';

interface KnowledgeRacingGameProps {
  stage: MiniGameStageRenderProps;
}

/**
 * GAME 01 – ĐUA XE TRI THỨC
 * 3D-perspective animated cartoon highway rendered on HTML5 Canvas.
 * - Correct answers accelerate the warrior car; streaks trigger Turbo Boost.
 * - Wrong answers gently slow down and proceed to the next question (never restart).
 * - Optional AI Robot rival is explicitly labeled as a computer opponent (never impersonates a real student).
 * - Cleans up requestAnimationFrame cleanly on unmount and respects reduceMotion.
 */
const KnowledgeRacingGame: React.FC<KnowledgeRacingGameProps> = ({ stage }) => {
  const {
    run,
    currentQuestion,
    currentGrade,
    questionIndex,
    totalQuestions,
    correctCountSoFar,
    lastOutcomePulse,
    reduceMotion,
    onSubmitAnswer,
    onNextQuestion,
  } = stage;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerProgress =
    totalQuestions > 0 ? Math.min(100, Math.round((correctCountSoFar / totalQuestions) * 100)) : 0;
  const botProgress = Math.min(100, Math.round(run.botProgressPercent));
  const isTurbo = run.streak >= 2;

  // Store latest dynamic values in refs so the single rAF loop stays silky without restarts
  const animStateRef = useRef({
    displayPlayer: 0,
    displayBot: 0,
    targetPlayer: playerProgress,
    targetBot: botProgress,
    turbo: isTurbo,
    pulse: lastOutcomePulse,
    roadOffset: 0,
  });

  animStateRef.current.targetPlayer = playerProgress;
  animStateRef.current.targetBot = botProgress;
  animStateRef.current.turbo = isTurbo;
  animStateRef.current.pulse = lastOutcomePulse;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;

    const drawRaceCar = (
      x: number,
      y: number,
      bodyColor: string,
      roofColor: string,
      label: string,
      turboActive: boolean,
      wheelSpin: number,
    ) => {
      ctx.save();
      ctx.translate(x, y);

      // Soft ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 17, 36, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Turbo flame jet on correct streak
      if (turboActive) {
        const flameLen = 22 + Math.sin(wheelSpin * 2.5) * 6;
        const grad = ctx.createLinearGradient(-34 - flameLen, 4, -26, 4);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(0.5, '#38BDF8');
        grad.addColorStop(1, '#FDE047');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-30, -2);
        ctx.lineTo(-34 - flameLen, 5);
        ctx.lineTo(-30, 12);
        ctx.closePath();
        ctx.fill();
      }

      // Main chassis (3D cartoon bevel)
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.roundRect(-34, -8, 68, 22, 10);
      ctx.fill();

      // Hood highlight stripe
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.roundRect(-24, -6, 46, 6, 4);
      ctx.fill();

      // Cabin canopy
      ctx.fillStyle = roofColor;
      ctx.beginPath();
      ctx.roundRect(-18, -22, 34, 16, 8);
      ctx.fill();

      // Windshield gloss
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.roundRect(-4, -19, 16, 10, 4);
      ctx.fill();

      // Headlight beam
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(32, 1, 4, 0, Math.PI * 2);
      ctx.fill();

      // Wheels
      for (const wx of [-19, 19]) {
        ctx.fillStyle = '#0F172A';
        ctx.beginPath();
        ctx.arc(wx, 13, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#CBD5E1';
        ctx.beginPath();
        ctx.arc(wx, 13, 4.5, 0, Math.PI * 2);
        ctx.fill();
        // Rim spoke
        ctx.strokeStyle = '#475569';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(wx + Math.cos(wheelSpin) * 4, 13 + Math.sin(wheelSpin) * 4);
        ctx.lineTo(wx - Math.cos(wheelSpin) * 4, 13 - Math.sin(wheelSpin) * 4);
        ctx.stroke();
      }

      // Clear floating label above car
      ctx.font = '700 11px "Plus Jakarta Sans", system-ui, sans-serif';
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2 - 8, -42, tw + 16, 17, 6);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.fillText(label, 0, -30);

      ctx.restore();
    };

    const render = () => {
      const st = animStateRef.current;
      const w = canvas.width;
      const h = canvas.height;

      // Smoothly interpolate car distances
      st.displayPlayer += (st.targetPlayer - st.displayPlayer) * (reduceMotion ? 1 : 0.08);
      st.displayBot += (st.targetBot - st.displayBot) * (reduceMotion ? 1 : 0.08);
      if (!reduceMotion) {
        st.roadOffset = (st.roadOffset + (st.turbo ? 6.5 : 3.2)) % 64;
      }

      // 1. Vibrant Sky Gradient
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.48);
      sky.addColorStop(0, '#38BDF8');
      sky.addColorStop(1, '#E0F2FE');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h * 0.48);

      // Sun & floating cartoon clouds
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(w - 72, 42, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (const [cx, cy, r] of [
        [110, 36, 18],
        [320, 28, 22],
        [560, 40, 16],
      ]) {
        const driftedX = reduceMotion ? cx : ((cx - st.roadOffset * 0.4 + w) % (w + 80)) - 40;
        ctx.beginPath();
        ctx.arc(driftedX, cy, r, 0, Math.PI * 2);
        ctx.arc(driftedX + r * 0.9, cy + 4, r * 0.75, 0, Math.PI * 2);
        ctx.arc(driftedX - r * 0.85, cy + 5, r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Rolling green hills backdrop
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.48);
      ctx.quadraticCurveTo(w * 0.22, h * 0.26, w * 0.48, h * 0.45);
      ctx.quadraticCurveTo(w * 0.75, h * 0.28, w, h * 0.46);
      ctx.lineTo(w, h * 0.56);
      ctx.lineTo(0, h * 0.56);
      ctx.closePath();
      ctx.fill();

      // 3. 3D Perspective Racing Track Deck
      const trackTop = h * 0.45;
      const trackBottom = h;
      const trackGrad = ctx.createLinearGradient(0, trackTop, 0, trackBottom);
      trackGrad.addColorStop(0, '#334155');
      trackGrad.addColorStop(1, '#1E293B');
      ctx.fillStyle = trackGrad;
      ctx.fillRect(0, trackTop, w, trackBottom - trackTop);

      // Red-white racing curbs top & bottom
      for (let x = -64; x < w + 64; x += 32) {
        const sx = x - (st.roadOffset % 64);
        const isRed = Math.floor((x + 64) / 32) % 2 === 0;
        ctx.fillStyle = isRed ? '#EF4444' : '#FFFFFF';
        ctx.fillRect(sx, trackTop, 32, 7);
        ctx.fillRect(sx, h - 8, 32, 8);
      }

      // Center dashed divider between Lane 1 (Robot AI) and Lane 2 (Student Hero)
      const midLaneY = trackTop + (trackBottom - trackTop) * 0.5;
      ctx.fillStyle = '#FDE047';
      for (let x = -64; x < w + 64; x += 64) {
        ctx.fillRect(x - st.roadOffset, midLaneY - 2, 34, 4);
      }

      // Checkered Finish Line on right side
      const finishX = w - 68;
      for (let row = 0; row < 10; row++) {
        for (let col = 0; col < 2; col++) {
          ctx.fillStyle = (row + col) % 2 === 0 ? '#FFFFFF' : '#0F172A';
          ctx.fillRect(
            finishX + col * 10,
            trackTop + 8 + row * ((trackBottom - trackTop - 16) / 10),
            10,
            (trackBottom - trackTop - 16) / 10,
          );
        }
      }

      // Compute horizontal positions (from start pad 68px to finishX - 24px)
      const minX = 72;
      const maxX = finishX - 22;
      const botX = minX + ((maxX - minX) * st.displayBot) / 100;
      const playerX = minX + ((maxX - minX) * st.displayPlayer) / 100;

      const lane1Y = trackTop + (trackBottom - trackTop) * 0.27;
      const lane2Y = trackTop + (trackBottom - trackTop) * 0.74;

      // Draw Robot AI car (Lane 1)
      drawRaceCar(
        botX,
        lane1Y,
        '#64748B',
        '#475569',
        'Xe Robot máy (AI)',
        false,
        st.roadOffset * 0.2,
      );

      // Draw Student Hero car (Lane 2)
      drawRaceCar(
        playerX,
        lane2Y,
        '#0284C7',
        '#0369A1',
        st.turbo ? 'Xe Chiến binh · TURBO!' : 'Xe Chiến binh',
        st.turbo,
        st.roadOffset * 0.35,
      );

      if (!reduceMotion) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [reduceMotion, playerProgress, botProgress, isTurbo]);

  return (
    <div className="space-y-4">
      {/* 3D Cartoon Racing Canvas Stage */}
      <div className="rounded-3xl overflow-hidden border-2 border-sky-200 bg-slate-900 shadow-sm">
        <div className="px-4 py-2.5 bg-gradient-to-r from-sky-700 via-blue-700 to-indigo-700 text-white flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
          <div className="flex items-center gap-2">
            <Gauge className="w-4 h-4 text-amber-300" />
            <span>Đua xe Tri thức · Trả lời đúng để tăng tốc về đích</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="inline-flex items-center gap-1 text-sky-100">
              <Flag className="w-3.5 h-3.5 text-emerald-300" />
              Xe con: {playerProgress}%
            </span>
            <span className="inline-flex items-center gap-1 text-slate-200">
              <Bot className="w-3.5 h-3.5 text-amber-200" />
              Robot máy ({run.setup.botSpeed === 'slow' ? 'Chậm' : run.setup.botSpeed === 'fast' ? 'Nhanh' : 'Vừa'}): {botProgress}%
            </span>
            {isTurbo && (
              <span className="inline-flex items-center gap-1 text-amber-300">
                <Zap className="w-3.5 h-3.5" />
                Turbo x{run.streak}
              </span>
            )}
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={920}
          height={220}
          aria-label="Đường đua hoạt hình 3D Đua xe Tri thức"
          className="w-full h-[170px] sm:h-[210px] block"
        />
      </div>

      {/* Reusable Interactive Question Pad */}
      <MiniGameQuestionPad
        question={currentQuestion}
        questionIndex={questionIndex}
        totalQuestions={totalQuestions}
        lockedOptionOrder={run.optionOrderMap[currentQuestion.id]}
        savedAnswer={run.answers[currentQuestion.id]}
        grade={currentGrade}
        onSubmitAnswer={onSubmitAnswer}
        onNextQuestion={onNextQuestion}
      />
    </div>
  );
};

export default KnowledgeRacingGame;
