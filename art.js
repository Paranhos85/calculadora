// Procedural illustrated image generator for calculator keys and backdrop
window.CalcArt = (() => {
  const BACKDROP_THEMES = [
    "radial-gradient(circle at 15% 15%, rgba(236,72,153,0.42) 0%, transparent 48%), radial-gradient(circle at 85% 20%, rgba(56,189,248,0.4) 0%, transparent 48%), radial-gradient(circle at 50% 90%, rgba(249,115,22,0.34) 0%, transparent 52%), linear-gradient(145deg, #0b1026 0%, #241447 50%, #0e3854 100%)",
    "radial-gradient(circle at 20% 25%, rgba(16,185,129,0.42) 0%, transparent 48%), radial-gradient(circle at 80% 75%, rgba(245,158,11,0.38) 0%, transparent 50%), linear-gradient(155deg, #071e22 0%, #113537 52%, #1d263b 100%)",
    "radial-gradient(circle at 80% 15%, rgba(244,63,94,0.42) 0%, transparent 45%), radial-gradient(circle at 15% 85%, rgba(168,85,247,0.45) 0%, transparent 50%), linear-gradient(140deg, #1b0c24 0%, #3b1236 52%, #161b33 100%)",
    "radial-gradient(circle at 50% 10%, rgba(250,204,21,0.34) 0%, transparent 45%), radial-gradient(circle at 15% 75%, rgba(14,165,233,0.45) 0%, transparent 50%), linear-gradient(160deg, #0c192c 0%, #163a5f 55%, #1d2d50 100%)",
    "radial-gradient(circle at 25% 20%, rgba(251,146,60,0.45) 0%, transparent 48%), radial-gradient(circle at 80% 80%, rgba(139,92,246,0.42) 0%, transparent 50%), linear-gradient(135deg, #1c1018 0%, #36192a 48%, #182040 100%)"
  ];

  const ART_STYLES = [
    // 1. Starry Galaxy
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#0f0c29"); g.addColorStop(0.5, "#302b63"); g.addColorStop(1, "#24243e");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const neb = ctx.createRadialGradient(w * 0.65, h * 0.4, 4, w * 0.65, h * 0.4, w * 0.55);
      neb.addColorStop(0, "rgba(236,72,153,0.75)"); neb.addColorStop(0.5, "rgba(139,92,246,0.35)"); neb.addColorStop(1, "transparent");
      ctx.fillStyle = neb; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 32; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.4 + Math.random() * 0.6})`;
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, 0.7 + Math.random() * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    // 2. Synthwave Sunset
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2d1457"); g.addColorStop(0.55, "#d946ef"); g.addColorStop(1, "#f97316");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.55, h * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(0, h * 0.66, w, h * 0.34);
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 1.5;
      for (let y = h * 0.72; y < h; y += 9) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    },
    // 3. Ocean Waves
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#0284c7"); g.addColorStop(1, "#0f172a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const colors = ["rgba(56,189,248,0.65)", "rgba(14,165,233,0.75)", "rgba(3,105,161,0.9)"];
      colors.forEach((c, idx) => {
        ctx.fillStyle = c;
        ctx.beginPath(); ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 6) {
          const y = h * (0.35 + idx * 0.2) + Math.sin(x * 0.06 + idx * 2) * 11;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      });
    },
    // 4. Mountain Peaks
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#f97316"); g.addColorStop(0.55, "#fb7185"); g.addColorStop(1, "#312e81");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(w * 0.75, h * 0.28, 15, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#4338ca";
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.3, h * 0.38); ctx.lineTo(w * 0.65, h); ctx.fill();
      ctx.fillStyle = "#1e1b4b";
      ctx.beginPath(); ctx.moveTo(w * 0.25, h); ctx.lineTo(w * 0.68, h * 0.32); ctx.lineTo(w, h); ctx.fill();
    },
    // 5. Emerald Forest
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#064e3b"); g.addColorStop(1, "#10b981");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const trees = [0.15, 0.38, 0.62, 0.85];
      trees.forEach((t, i) => {
        ctx.fillStyle = i % 2 === 0 ? "#065f46" : "#047857";
        const x = w * t;
        ctx.beginPath(); ctx.moveTo(x, h * 0.2); ctx.lineTo(x - 24, h); ctx.lineTo(x + 24, h); ctx.closePath(); ctx.fill();
      });
    },
    // 6. Cyber Circuit
    (ctx, w, h) => {
      ctx.fillStyle = "#042f2e"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#2dd4bf"; ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const x1 = (i * 22) % w, y1 = (i * 19) % h;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + 32, y1); ctx.lineTo(x1 + 48, y1 + 22); ctx.stroke();
        ctx.fillStyle = "#5eead4";
        ctx.beginPath(); ctx.arc(x1 + 48, y1 + 22, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    },
    // 7. Golden Honeycomb
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#78350f"); g.addColorStop(1, "#f59e0b");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(254, 240, 138, 0.55)"; ctx.lineWidth = 2;
      const r = 16;
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 7; col++) {
          const cx = col * r * 1.6 + (row % 2 ? r * 0.8 : 0);
          const cy = row * r * 1.4;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (Math.PI / 3) * s;
            const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a);
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.stroke();
        }
      }
    },
    // 8. Sakura Blossoms
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#831843"); g.addColorStop(1, "#f472b6");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++) {
        ctx.save();
        ctx.translate(Math.random() * w, Math.random() * h);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillStyle = "rgba(255, 228, 230, 0.85)";
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    },
    // 9. Lava Magma
    (ctx, w, h) => {
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.7);
      g.addColorStop(0, "#fde047"); g.addColorStop(0.45, "#ea580c"); g.addColorStop(1, "#450a0a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(254, 240, 138, 0.55)"; ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 14 + Math.random() * 24, 0, Math.PI * 1.4); ctx.stroke();
      }
    },
    // 10. Aurora Borealis
    (ctx, w, h) => {
      ctx.fillStyle = "#090d16"; ctx.fillRect(0, 0, w, h);
      const ribbons = [
        ["rgba(34,197,94,0.7)", 0.3],
        ["rgba(56,189,248,0.65)", 0.5],
        ["rgba(168,85,247,0.6)", 0.7]
      ];
      ribbons.forEach(([col, yf]) => {
        ctx.strokeStyle = col; ctx.lineWidth = 22;
        ctx.beginPath();
        for (let x = -10; x <= w + 10; x += 12) {
          const y = h * yf + Math.sin(x * 0.045 + yf * 8) * 18;
          if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    },
    // 11. Bauhaus Geometric
    (ctx, w, h) => {
      ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(w * 0.25, h * 0.3, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#eab308"; ctx.fillRect(w * 0.52, h * 0.12, 46, 46);
      ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.moveTo(w * 0.2, h); ctx.lineTo(w * 0.6, h * 0.45); ctx.lineTo(w, h); ctx.fill();
    },
    // 12. Pop Art Dots
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#7c3aed"); g.addColorStop(1, "#ec4899");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(254, 240, 138, 0.55)";
      for (let y = 10; y < h; y += 18) {
        for (let x = 10; x < w; x += 18) {
          ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
    },
    // 13. Desert Dunes
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#38bdf8"); g.addColorStop(0.5, "#fed7aa"); g.addColorStop(1, "#c2410c");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#ea580c";
      ctx.beginPath(); ctx.moveTo(0, h); ctx.quadraticCurveTo(w * 0.35, h * 0.35, w, h * 0.72); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = "#9a3412";
      ctx.beginPath(); ctx.moveTo(0, h * 0.78); ctx.quadraticCurveTo(w * 0.65, h * 0.48, w, h * 0.85); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
    },
    // 14. Rainbow Prism
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#ef4444"); g.addColorStop(0.25, "#f59e0b"); g.addColorStop(0.5, "#10b981");
      g.addColorStop(0.75, "#3b82f6"); g.addColorStop(1, "#8b5cf6");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * 0.65, 0); ctx.lineTo(w * 0.25, h); ctx.lineTo(0, h); ctx.fill();
    },
    // 15. Underwater Bubbles
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#06b6d4"); g.addColorStop(1, "#1e3a8a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 14; i++) {
        const r = 5 + Math.random() * 14;
        const x = Math.random() * w, y = Math.random() * h;
        ctx.strokeStyle = "rgba(224,242,254,0.75)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.35)";
        ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.25, 0, Math.PI * 2); ctx.fill();
      }
    },
    // 16. Pixel Mosaic
    (ctx, w, h) => {
      const pal = ["#0ea5e9", "#6366f1", "#ec4899", "#f97316", "#14b8a6", "#1e1b4b"];
      const step = 16;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          ctx.fillStyle = pal[Math.floor(Math.random() * pal.length)];
          ctx.fillRect(x, y, step, step);
        }
      }
    },
    // 17. Confetti Party
    (ctx, w, h) => {
      ctx.fillStyle = "#172554"; ctx.fillRect(0, 0, w, h);
      const pal = ["#f43f5e", "#facc15", "#4ade80", "#38bdf8", "#c084fc"];
      for (let i = 0; i < 28; i++) {
        ctx.save();
        ctx.translate(Math.random() * w, Math.random() * h);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillStyle = pal[i % pal.length];
        ctx.fillRect(-6, -3, 12, 6);
        ctx.restore();
      }
    },
    // 18. Neon City Skyline
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#1e1b4b"); g.addColorStop(1, "#701a75");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const buildings = [[4, 48, 26], [34, 30, 30], [68, 52, 24], [96, 24, 32], [132, 42, 28]];
      buildings.forEach(([x, y, bw]) => {
        ctx.fillStyle = "#090d16"; ctx.fillRect(x, y, bw, h - y);
        ctx.fillStyle = "#38bdf8";
        for (let wy = y + 6; wy < h - 6; wy += 10) {
          ctx.fillRect(x + 5, wy, 5, 5);
          ctx.fillRect(x + bw - 10, wy, 5, 5);
        }
      });
    },
    // 19. Emerald & Gold Marble
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#022c22"); g.addColorStop(0.5, "#115e59"); g.addColorStop(1, "#0f172a");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(251, 191, 36, 0.72)"; ctx.lineWidth = 2.5;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(0, i * 24);
        ctx.bezierCurveTo(w * 0.35, i * 18 + 28, w * 0.65, i * 26 - 20, w, i * 20 + 10);
        ctx.stroke();
      }
    },
    // 20. Candy Stripes
    (ctx, w, h) => {
      ctx.fillStyle = "#be123c"; ctx.fillRect(0, 0, w, h);
      const cols = ["#fb7185", "#fdba74", "#fde047", "#38bdf8"];
      ctx.lineWidth = 14;
      for (let i = -h; i < w + h; i += 28) {
        ctx.strokeStyle = cols[Math.abs(i / 28) % cols.length | 0];
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke();
      }
    },
    // 21. Tropical Sunset Palms
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#f43f5e"); g.addColorStop(0.6, "#fb923c"); g.addColorStop(1, "#fde047");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(w * 0.2, h); ctx.quadraticCurveTo(w * 0.28, h * 0.5, w * 0.35, h * 0.28); ctx.stroke();
      ctx.lineWidth = 3;
      [-0.8, -0.3, 0.2, 0.7, 1.3].forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(w * 0.35, h * 0.28);
        ctx.lineTo(w * 0.35 + Math.cos(ang) * 32, h * 0.28 + Math.sin(ang) * 20);
        ctx.stroke();
      });
    },
    // 22. Indigo Concentric Rings
    (ctx, w, h) => {
      ctx.fillStyle = "#1e1b4b"; ctx.fillRect(0, 0, w, h);
      for (let r = 80; r > 6; r -= 12) {
        ctx.strokeStyle = r % 24 === 8 ? "#818cf8" : "#c084fc";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2); ctx.stroke();
      }
    }
  ];

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderArtTile(drawFn, width = 160, height = 100) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "";
    drawFn(ctx, width, height);
    return canvas.toDataURL("image/png");
  }

  function applyRandomImages(buttons, changeBackdrop = false) {
    const picked = shuffle(ART_STYLES);
    buttons.forEach((btn, idx) => {
      const fn = picked[idx % picked.length];
      const isWide = btn.classList.contains("key-zero");
      const dataUrl = renderArtTile(fn, isWide ? 240 : 150, 96);
      if (dataUrl) {
        btn.style.backgroundImage = `url("${dataUrl}")`;
      }
    });

    if (changeBackdrop) {
      const nextTheme = BACKDROP_THEMES[Math.floor(Math.random() * BACKDROP_THEMES.length)];
      document.body.style.background = nextTheme;
    }
  }

  return { applyRandomImages };
})();
