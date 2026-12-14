/**
 * 12 genuinely distinct composition blueprints.
 * Every blueprint includes a dedicated Photo Placeholder (`imagePlaceholder`)
 * proportioned to (w, h) so users can click once to add their photo into any of the 120 templates.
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
      letterSpacing: 40,
      editable: true,
    });
  };

  const addHeadline = (x, y, text, sizeMult = 0.075, align = "center", maxWidth = w * 0.82) => {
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
      lineHeight: 1.24,
      editable: true,
    });
  };

  const addSubtitle = (x, y, text, sizeMult = 0.034, align = "center", maxWidth = w * 0.78) => {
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
        y: Math.round(h * 0.34),
        radius: Math.round(minDim * 0.21),
        fill: palette.accent,
        opacity: 0.92,
      });
      layers.push({
        id: "photo-sun-slot",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.34),
        radius: Math.round(minDim * 0.165),
        fill: "#0E2D24",
        stroke: palette.secondary,
        strokeWidth: 4,
        label: "আপনার ছবি",
      });
      addBadge(cx, Math.round(h * 0.07), badge);
      addHeadline(cx, Math.round(h * 0.58), headline, 0.074);
      addSubtitle(cx, Math.round(h * 0.74), subtitle, 0.033);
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
          width: Math.round(w * 0.4),
          height: h,
          fill: palette.accent,
          opacity: 0.92,
        });
        layers.push({
          id: "photo-split-wide",
          type: "imagePlaceholder",
          shape: "circle",
          x: Math.round(w * 0.2),
          y: cy,
          radius: Math.round(minDim * 0.3),
          fill: "#0E2D24",
          stroke: palette.secondary,
          strokeWidth: 5,
          label: "আপনার ছবি",
        });
        addBadge(Math.round(w * 0.46), Math.round(h * 0.14), badge, "left");
        addHeadline(Math.round(w * 0.46), Math.round(h * 0.3), headline, 0.08, "left", w * 0.48);
        addSubtitle(Math.round(w * 0.46), Math.round(h * 0.6), subtitle, 0.036, "left", w * 0.48);
        addFooter(Math.round(w * 0.46), Math.round(h * 0.84), footerText, "left");
      } else {
        layers.push({
          id: "top-block",
          type: "rect",
          x: 0,
          y: 0,
          width: w,
          height: Math.round(h * 0.44),
          fill: palette.accent,
          opacity: 0.9,
        });
        const boxW = Math.round(w * 0.72);
        const boxH = Math.round(h * 0.32);
        layers.push({
          id: "photo-split-top",
          type: "imagePlaceholder",
          shape: "rect",
          x: Math.round((w - boxW) / 2),
          y: Math.round(h * 0.1),
          width: boxW,
          height: boxH,
          fill: "#0E2D24",
          stroke: palette.secondary,
          strokeWidth: 4,
          label: "আপনার ছবি",
        });
        addBadge(Math.round(w * 0.08), Math.round(h * 0.04), badge, "left");
        addHeadline(Math.round(w * 0.08), Math.round(h * 0.49), headline, 0.076, "left", w * 0.84);
        addSubtitle(Math.round(w * 0.08), Math.round(h * 0.68), subtitle, 0.034, "left", w * 0.84);
        addFooter(Math.round(w * 0.08), Math.round(h * 0.89), footerText, "left");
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
        id: "photo-crest",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.25),
        radius: Math.round(minDim * 0.14),
        fill: "#0E2D24",
        stroke: palette.secondary,
        strokeWidth: 4,
        label: "আপনার ছবি",
      });
      addBadge(cx, Math.round(h * 0.42), badge);
      addHeadline(cx, Math.round(h * 0.5), headline, 0.072);
      addSubtitle(cx, Math.round(h * 0.68), subtitle, 0.033);
      addFooter(cx, Math.round(h * 0.85), footerText);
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
        label: "আপনার ছবি",
      });
      addBadge(cx, Math.round(h * 0.08), badge);
      addHeadline(cx, Math.round(h * 0.62), headline, 0.072);
      addSubtitle(cx, Math.round(h * 0.76), subtitle, 0.033);
      addFooter(cx, Math.round(h * 0.9), footerText);
      break;
    }

    case "photo-poster-overlay": {
      const boxW = Math.round(w * 0.78);
      const boxH = Math.round(h * 0.42);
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
        label: "আপনার ছবি",
      });
      layers.push({
        id: "ribbon-tag",
        type: "rect",
        x: Math.round(w * 0.18),
        y: Math.round(h * 0.54),
        width: Math.round(w * 0.64),
        height: Math.round(h * 0.06),
        fill: palette.accent,
        rx: 10,
      });
      addBadge(cx, Math.round(h * 0.07), badge);
      addHeadline(cx, Math.round(h * 0.64), headline, 0.068);
      addSubtitle(cx, Math.round(h * 0.78), subtitle, 0.033);
      addFooter(cx, Math.round(h * 0.91), footerText);
      break;
    }

    case "diagonal-ribbon": {
      layers.push({
        id: "top-stripe",
        type: "rect",
        x: 0,
        y: Math.round(h * 0.05),
        width: w,
        height: Math.round(h * 0.025),
        fill: palette.accent,
      });
      layers.push({
        id: "bottom-stripe",
        type: "rect",
        x: 0,
        y: Math.round(h * 0.92),
        width: w,
        height: Math.round(h * 0.025),
        fill: palette.secondary,
      });
      layers.push({
        id: "photo-ribbon-circle",
        type: "imagePlaceholder",
        shape: "circle",
        x: Math.round(w * 0.8),
        y: Math.round(h * 0.28),
        radius: Math.round(minDim * 0.145),
        fill: "#0E2D24",
        stroke: palette.accent,
        strokeWidth: 6,
        label: "আপনার ছবি",
      });
      addBadge(Math.round(w * 0.08), Math.round(h * 0.14), badge, "left");
      addHeadline(Math.round(w * 0.08), Math.round(h * 0.32), headline, 0.078, "left", w * 0.56);
      addSubtitle(Math.round(w * 0.08), Math.round(h * 0.6), subtitle, 0.035, "left", w * 0.76);
      addFooter(Math.round(w * 0.08), Math.round(h * 0.83), footerText, "left");
      break;
    }

    case "minimal-typographic": {
      layers.push({
        id: "photo-minimal",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.2),
        radius: Math.round(minDim * 0.12),
        fill: "#0E2D24",
        stroke: palette.accent,
        strokeWidth: 5,
        label: "আপনার ছবি",
      });
      layers.push({
        id: "divider-top",
        type: "rect",
        x: Math.round(cx - w * 0.12),
        y: Math.round(h * 0.36),
        width: Math.round(w * 0.24),
        height: 4,
        fill: palette.secondary,
      });
      addBadge(cx, Math.round(h * 0.4), badge);
      addHeadline(cx, Math.round(h * 0.48), headline, 0.082);
      addSubtitle(cx, Math.round(h * 0.68), subtitle, 0.035);
      addFooter(cx, Math.round(h * 0.87), footerText);
      break;
    }

    case "quote-card-gold": {
      layers.push({
        id: "quote-box",
        type: "rect",
        x: Math.round(w * 0.08),
        y: Math.round(h * 0.12),
        width: Math.round(w * 0.84),
        height: Math.round(h * 0.76),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 3,
        rx: 24,
      });
      layers.push({
        id: "photo-quote",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.22),
        radius: Math.round(minDim * 0.115),
        fill: "#0E2D24",
        stroke: palette.accent,
        strokeWidth: 4,
        label: "আপনার ছবি",
      });
      addBadge(cx, Math.round(h * 0.36), badge);
      addHeadline(cx, Math.round(h * 0.45), headline, 0.066, "center", w * 0.72);
      addSubtitle(cx, Math.round(h * 0.68), subtitle, 0.033, "center", w * 0.7);
      addFooter(cx, Math.round(h * 0.81), footerText);
      break;
    }

    case "map-silhouette-feature": {
      layers.push({
        id: "map-motif",
        type: "motif",
        motifName: "bangladesh-map",
        x: Math.round(w * 0.78),
        y: Math.round(h * 0.54),
        scale: Math.round((minDim * 0.44) / 450 * 100) / 100,
        fill: palette.secondary,
        opacity: 0.25,
      });
      layers.push({
        id: "photo-map",
        type: "imagePlaceholder",
        shape: "circle",
        x: Math.round(w * 0.22),
        y: Math.round(h * 0.25),
        radius: Math.round(minDim * 0.135),
        fill: "#0E2D24",
        stroke: palette.accent,
        strokeWidth: 5,
        label: "আপনার ছবি",
      });
      addBadge(Math.round(w * 0.08), Math.round(h * 0.08), badge, "left");
      addHeadline(Math.round(w * 0.08), Math.round(h * 0.44), headline, 0.074, "left", w * 0.64);
      addSubtitle(Math.round(w * 0.08), Math.round(h * 0.65), subtitle, 0.034, "left", w * 0.64);
      addFooter(Math.round(w * 0.08), Math.round(h * 0.86), footerText, "left");
      break;
    }

    case "arch-frame": {
      layers.push({
        id: "arch-bg",
        type: "rect",
        x: Math.round(w * 0.11),
        y: Math.round(h * 0.09),
        width: Math.round(w * 0.78),
        height: Math.round(h * 0.82),
        fill: "transparent",
        stroke: palette.secondary,
        strokeWidth: 4,
        rx: 180,
      });
      layers.push({
        id: "arch-photo",
        type: "imagePlaceholder",
        shape: "circle",
        x: cx,
        y: Math.round(h * 0.27),
        radius: Math.round(minDim * 0.15),
        fill: "#12382D",
        stroke: palette.accent,
        strokeWidth: 6,
        label: "আপনার ছবি",
      });
      addBadge(cx, Math.round(h * 0.46), badge);
      addHeadline(cx, Math.round(h * 0.54), headline, 0.072, "center", w * 0.66);
      addSubtitle(cx, Math.round(h * 0.71), subtitle, 0.033, "center", w * 0.66);
      addFooter(cx, Math.round(h * 0.85), footerText);
      break;
    }

    case "timeline-vertical": {
      layers.push({
        id: "timeline-rail",
        type: "rect",
        x: Math.round(w * 0.12),
        y: Math.round(h * 0.2),
        width: 5,
        height: Math.round(h * 0.64),
        fill: palette.secondary,
      });
      [0.24, 0.46, 0.68].forEach((ratio, idx) => {
        layers.push({
          id: `tl-dot-${idx}`,
          type: "circle",
          x: Math.round(w * 0.122),
          y: Math.round(h * ratio),
          radius: 11,
          fill: palette.accent,
          stroke: "#FFFDF7",
          strokeWidth: 3,
        });
      });
      layers.push({
        id: "photo-timeline",
        type: "imagePlaceholder",
        shape: "circle",
        x: Math.round(w * 0.8),
        y: Math.round(h * 0.24),
        radius: Math.round(minDim * 0.13),
        fill: "#0E2D24",
        stroke: palette.secondary,
        strokeWidth: 4,
        label: "আপনার ছবি",
      });
      addBadge(Math.round(w * 0.12), Math.round(h * 0.09), badge, "left");
      addHeadline(Math.round(w * 0.19), Math.round(h * 0.24), headline, 0.068, "left", w * 0.48);
      addSubtitle(Math.round(w * 0.19), Math.round(h * 0.48), subtitle, 0.034, "left", w * 0.68);
      addFooter(Math.round(w * 0.19), Math.round(h * 0.82), footerText, "left");
      break;
    }

    case "cover-banner-split":
    default: {
      layers.push({
        id: "banner-glow",
        type: "circle",
        x: Math.round(w * 0.82),
        y: cy,
        radius: Math.round(minDim * 0.34),
        fill: palette.accent,
        opacity: 0.85,
      });
      layers.push({
        id: "photo-banner",
        type: "imagePlaceholder",
        shape: "circle",
        x: Math.round(w * 0.82),
        y: cy,
        radius: Math.round(minDim * 0.27),
        fill: "#0E2D24",
        stroke: palette.secondary,
        strokeWidth: 5,
        label: "আপনার ছবি",
      });
      layers.push({
        id: "banner-line",
        type: "rect",
        x: Math.round(w * 0.06),
        y: Math.round(h * 0.18),
        width: 8,
        height: Math.round(h * 0.64),
        fill: palette.secondary,
      });
      addBadge(Math.round(w * 0.1), Math.round(h * 0.18), badge, "left");
      addHeadline(Math.round(w * 0.1), Math.round(h * 0.32), headline, 0.076, "left", w * 0.54);
      addSubtitle(Math.round(w * 0.1), Math.round(h * 0.6), subtitle, 0.034, "left", w * 0.54);
      addFooter(Math.round(w * 0.1), Math.round(h * 0.81), footerText, "left");
      break;
    }
  }

  return layers;
}
