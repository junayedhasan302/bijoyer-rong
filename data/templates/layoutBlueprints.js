/**
 * 12 genuinely distinct composition blueprints.
 * Each blueprint computes layer positions proportionally to (w, h)
 * so every format (Square, Portrait, Story, Landscape, FB Cover, Poster)
 * has a balanced, non-overlapping visual hierarchy.
 */

export function buildBlueprintLayers({
  blueprint,
  w,
  h,
  palette,
  headline,
  subtitle,
  badge,
  footerText,
  hasPhoto = false,
}) {
  const cx = Math.round(w / 2);
  const cy = Math.round(h / 2);
  const minDim = Math.min(w, h);
  const layers = [];

  const addBadge = (x, y, text, align = "center") => {
    layers.push({
      id: `badge-${layers.length}`,
      type: "text",
      text,
      x,
      y,
      fontSize: Math.round(minDim * 0.032),
      fontFamily: "Hind Siliguri",
      fontWeight: "600",
      fill: palette.secondary,
      textAlign: align,
      letterSpacing: 80,
      editable: true,
    });
  };

  const addHeadline = (x, y, text, sizeMult = 0.082, align = "center", maxWidth = w * 0.82) => {
    layers.push({
      id: `headline-${layers.length}`,
      type: "text",
      text,
      x,
      y,
      width: Math.round(maxWidth),
      fontSize: Math.round(minDim * sizeMult),
      fontFamily: "Noto Serif Bengali",
      fontWeight: "700",
      fill: palette.text,
      textAlign: align,
      lineHeight: 1.22,
      editable: true,
    });
  };

  const addSubtitle = (x, y, text, sizeMult = 0.036, align = "center", maxWidth = w * 0.78) => {
    layers.push({
      id: `subtitle-${layers.length}`,
      type: "text",
      text,
      x,
      y,
      width: Math.round(maxWidth),
      fontSize: Math.round(minDim * sizeMult),
      fontFamily: "Hind Siliguri",
      fontWeight: "500",
      fill: palette.mutedText,
      textAlign: align,
      lineHeight: 1.45,
      editable: true,
    });
  };

  const addFooter = (x, y, text, align = "center") => {
    layers.push({
      id: `footer-${layers.length}`,
      type: "text",
      text,
      x,
      y,
      fontSize: Math.round(minDim * 0.028),
      fontFamily: "Hind Siliguri",
      fontWeight: "600",
      fill: palette.secondary,
      textAlign: align,
      editable: true,
    });
  };

  switch (blueprint) {
    case "sun-centerpiece": {
      layers.push({
        id: "sun-main",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.36),
        radius: Math.round(minDim * 0.21),
        fill: palette.accent,
        opacity: 0.92,
      });
      layers.push({
        id: "gold-ring",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.36),
        radius: Math.round(minDim * 0.24),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 3,
        opacity: 0.7,
      });
      addBadge(cx, Math.round(h * 0.1), badge);
      addHeadline(cx, Math.round(h * 0.58), headline, 0.082);
      addSubtitle(cx, Math.round(h * 0.74), subtitle, 0.035);
      addFooter(cx, Math.round(h * 0.9), footerText);
      break;
    }

    case "editorial-split": {
      const isWide = w > h * 1.3;
      if (isWide) {
        layers.push({
          id: "left-panel",
          type: "rect",
          x: 0,
          y: 0,
          width: Math.round(w * 0.44),
          height: h,
          fill: palette.accent,
          opacity: 0.9,
        });
        layers.push({
          id: "sun-deco",
          type: "circle",
          x: Math.round(w * 0.22),
          y: cy,
          radius: Math.round(minDim * 0.22),
          fill: palette.secondary,
          opacity: 0.25,
        });
        addBadge(Math.round(w * 0.52), Math.round(h * 0.16), badge, "left");
        addHeadline(Math.round(w * 0.52), Math.round(h * 0.32), headline, 0.085, "left", w * 0.42);
        addSubtitle(Math.round(w * 0.52), Math.round(h * 0.62), subtitle, 0.038, "left", w * 0.42);
        addFooter(Math.round(w * 0.52), Math.round(h * 0.85), footerText, "left");
      } else {
        layers.push({
          id: "top-block",
          type: "rect",
          x: 0,
          y: 0,
          width: w,
          height: Math.round(h * 0.38),
          fill: palette.accent,
          opacity: 0.92,
        });
        layers.push({
          id: "accent-bar",
          type: "rect",
          x: Math.round(w * 0.08),
          y: Math.round(h * 0.36),
          width: Math.round(w * 0.24),
          height: 10,
          fill: palette.secondary,
        });
        addBadge(Math.round(w * 0.08), Math.round(h * 0.12), badge, "left");
        addHeadline(Math.round(w * 0.08), Math.round(h * 0.44), headline, 0.084, "left", w * 0.84);
        addSubtitle(Math.round(w * 0.08), Math.round(h * 0.66), subtitle, 0.036, "left", w * 0.84);
        addFooter(Math.round(w * 0.08), Math.round(h * 0.88), footerText, "left");
      }
      break;
    }

    case "double-border-crest": {
      layers.push({
        id: "outer-border",
        type: "rect",
        x: Math.round(w * 0.05),
        y: Math.round(h * 0.05),
        width: Math.round(w * 0.9),
        height: Math.round(h * 0.9),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 4,
      });
      layers.push({
        id: "inner-border",
        type: "rect",
        x: Math.round(w * 0.07),
        y: Math.round(h * 0.07),
        width: Math.round(w * 0.86),
        height: Math.round(h * 0.86),
        fill: "transparent",
        stroke: palette.accent,
        strokeWidth: 2,
      });
      layers.push({
        id: "crest-sun",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.22),
        radius: Math.round(minDim * 0.08),
        fill: palette.accent,
      });
      addBadge(cx, Math.round(h * 0.34), badge);
      addHeadline(cx, Math.round(h * 0.44), headline, 0.078);
      addSubtitle(cx, Math.round(h * 0.64), subtitle, 0.035);
      addFooter(cx, Math.round(h * 0.84), footerText);
      break;
    }

    case "photo-portrait-circle": {
      layers.push({
        id: "photo-ring",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.34),
        radius: Math.round(minDim * 0.23),
        fill: "transparent",
        stroke: palette.accent,
        strokeWidth: 10,
      });
      layers.push({
        id: "photo-slot",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.34),
        radius: Math.round(minDim * 0.205),
        fill: "#12382D",
        stroke: palette.secondary,
        strokeWidth: 3,
        label: "আপনার ছবি যোগ করুন",
      });
      addBadge(cx, Math.round(h * 0.08), badge);
      addHeadline(cx, Math.round(h * 0.62), headline, 0.072);
      addSubtitle(cx, Math.round(h * 0.76), subtitle, 0.033);
      addFooter(cx, Math.round(h * 0.9), footerText);
      break;
    }

    case "photo-poster-overlay": {
      const boxW = Math.round(w * 0.78);
      const boxH = Math.round(h * 0.44);
      layers.push({
        id: "photo-rect",
        type: "imagePlaceholder",
        shape: "rect",
        x: Math.round((w - boxW) / 2),
        y: Math.round(h * 0.14),
        width: boxW,
        height: boxH,
        fill: "#0E2D24",
        stroke: palette.secondary,
        strokeWidth: 4,
        label: "ছবি আপলোড করুন",
      });
      layers.push({
        id: "ribbon-tag",
        type: "rect",
        x: Math.round(w * 0.18),
        y: Math.round(h * 0.55),
        width: Math.round(w * 0.64),
        height: Math.round(h * 0.065),
        fill: palette.accent,
        rx: 10,
      });
      addBadge(cx, Math.round(h * 0.07), badge);
      addHeadline(cx, Math.round(h * 0.65), headline, 0.07);
      addSubtitle(cx, Math.round(h * 0.78), subtitle, 0.033);
      addFooter(cx, Math.round(h * 0.91), footerText);
      break;
    }

    case "diagonal-ribbon": {
      layers.push({
        id: "top-stripe",
        type: "rect",
        x: 0,
        y: Math.round(h * 0.06),
        width: w,
        height: Math.round(h * 0.025),
        fill: palette.accent,
      });
      layers.push({
        id: "bottom-stripe",
        type: "rect",
        x: 0,
        y: Math.round(h * 0.91),
        width: w,
        height: Math.round(h * 0.025),
        fill: palette.secondary,
      });
      layers.push({
        id: "side-sun",
        type: "circle",
        x: Math.round(w * 0.82),
        y: Math.round(h * 0.24),
        radius: Math.round(minDim * 0.13),
        fill: palette.accent,
        opacity: 0.85,
      });
      addBadge(Math.round(w * 0.1), Math.round(h * 0.16), badge, "left");
      addHeadline(Math.round(w * 0.1), Math.round(h * 0.34), headline, 0.088, "left", w * 0.75);
      addSubtitle(Math.round(w * 0.1), Math.round(h * 0.6), subtitle, 0.038, "left", w * 0.76);
      addFooter(Math.round(w * 0.1), Math.round(h * 0.82), footerText, "left");
      break;
    }

    case "minimal-typographic": {
      layers.push({
        id: "tiny-dot",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.18),
        radius: Math.round(minDim * 0.045),
        fill: palette.accent,
      });
      layers.push({
        id: "divider-top",
        type: "rect",
        x: Math.round(cx - w * 0.12),
        y: Math.round(h * 0.3),
        width: Math.round(w * 0.24),
        height: 4,
        fill: palette.secondary,
      });
      addBadge(cx, Math.round(h * 0.24), badge);
      addHeadline(cx, Math.round(h * 0.4), headline, 0.09);
      addSubtitle(cx, Math.round(h * 0.64), subtitle, 0.036);
      addFooter(cx, Math.round(h * 0.86), footerText);
      break;
    }

    case "quote-card-gold": {
      layers.push({
        id: "quote-box",
        type: "rect",
        x: Math.round(w * 0.09),
        y: Math.round(h * 0.14),
        width: Math.round(w * 0.82),
        height: Math.round(h * 0.72),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 3,
        rx: 24,
      });
      layers.push({
        id: "quote-mark",
        type: "text",
        text: "“",
        x: cx,
        y: Math.round(h * 0.19),
        fontSize: Math.round(minDim * 0.14),
        fontFamily: "Noto Serif Bengali",
        fontWeight: "700",
        fill: palette.accent,
        textAlign: "center",
      });
      addBadge(cx, Math.round(h * 0.31), badge);
      addHeadline(cx, Math.round(h * 0.42), headline, 0.068, "center", w * 0.72);
      addSubtitle(cx, Math.round(h * 0.66), subtitle, 0.034, "center", w * 0.7);
      addFooter(cx, Math.round(h * 0.8), footerText);
      break;
    }

    case "map-silhouette-feature": {
      layers.push({
        id: "map-motif",
        type: "motif",
        motifName: "bangladesh-map",
        x: Math.round(w * 0.72),
        y: Math.round(h * 0.5),
        scale: Math.round((minDim * 0.46) / 450 * 100) / 100,
        fill: palette.secondary,
        opacity: 0.28,
      });
      layers.push({
        id: "sun-behind",
        type: "circle",
        x: Math.round(w * 0.22),
        y: Math.round(h * 0.26),
        radius: Math.round(minDim * 0.11),
        fill: palette.accent,
        opacity: 0.9,
      });
      addBadge(Math.round(w * 0.09), Math.round(h * 0.12), badge, "left");
      addHeadline(Math.round(w * 0.09), Math.round(h * 0.42), headline, 0.08, "left", w * 0.68);
      addSubtitle(Math.round(w * 0.09), Math.round(h * 0.64), subtitle, 0.035, "left", w * 0.68);
      addFooter(Math.round(w * 0.09), Math.round(h * 0.86), footerText, "left");
      break;
    }

    case "arch-frame": {
      layers.push({
        id: "arch-bg",
        type: "rect",
        x: Math.round(w * 0.11),
        y: Math.round(h * 0.1),
        width: Math.round(w * 0.78),
        height: Math.round(h * 0.8),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 4,
        rx: 180,
      });
      layers.push({
        id: "arch-sun",
        type: "circle",
        x: cx,
        y: Math.round(h * 0.27),
        radius: Math.round(minDim * 0.12),
        fill: palette.accent,
      });
      if (hasPhoto) {
        layers.push({
          id: "arch-photo",
          type: "imagePlaceholder",
          shape: "circle",
          x: cx,
          y: Math.round(h * 0.27),
          radius: Math.round(minDim * 0.105),
          fill: "#12382D",
          stroke: "#FFFDF7",
          strokeWidth: 3,
          label: "ছবি",
        });
      }
      addBadge(cx, Math.round(h * 0.44), badge);
      addHeadline(cx, Math.round(h * 0.53), headline, 0.074, "center", w * 0.66);
      addSubtitle(cx, Math.round(h * 0.7), subtitle, 0.033, "center", w * 0.66);
      addFooter(cx, Math.round(h * 0.84), footerText);
      break;
    }

    case "timeline-vertical": {
      layers.push({
        id: "timeline-rail",
        type: "rect",
        x: Math.round(w * 0.14),
        y: Math.round(h * 0.22),
        width: 5,
        height: Math.round(h * 0.62),
        fill: palette.secondary,
      });
      [0.25, 0.45, 0.65, 0.82].forEach((ratio, idx) => {
        layers.push({
          id: `tl-dot-${idx}`,
          type: "circle",
          x: Math.round(w * 0.142),
          y: Math.round(h * ratio),
          radius: 12,
          fill: palette.accent,
          stroke: "#FFFDF7",
          strokeWidth: 3,
        });
      });
      addBadge(Math.round(w * 0.14), Math.round(h * 0.09), badge, "left");
      addHeadline(Math.round(w * 0.21), Math.round(h * 0.22), headline, 0.07, "left", w * 0.7);
      addSubtitle(Math.round(w * 0.21), Math.round(h * 0.44), subtitle, 0.035, "left", w * 0.68);
      addFooter(Math.round(w * 0.21), Math.round(h * 0.82), footerText, "left");
      break;
    }

    case "cover-banner-split":
    default: {
      layers.push({
        id: "banner-glow",
        type: "circle",
        x: Math.round(w * 0.84),
        y: cy,
        radius: Math.round(minDim * 0.3),
        fill: palette.accent,
        opacity: 0.85,
      });
      layers.push({
        id: "banner-line",
        type: "rect",
        x: Math.round(w * 0.07),
        y: Math.round(h * 0.2),
        width: 8,
        height: Math.round(h * 0.6),
        fill: palette.secondary,
      });
      addBadge(Math.round(w * 0.11), Math.round(h * 0.2), badge, "left");
      addHeadline(Math.round(w * 0.11), Math.round(h * 0.34), headline, 0.082, "left", w * 0.58);
      addSubtitle(Math.round(w * 0.11), Math.round(h * 0.62), subtitle, 0.036, "left", w * 0.56);
      addFooter(Math.round(w * 0.11), Math.round(h * 0.82), footerText, "left");
      break;
    }
  }

  return layers;
}
