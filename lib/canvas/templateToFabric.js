import { BANGLADESH_MAP_PATH } from "@/components/ui/BangladeshArt";

export function applyBackgroundToFabric(fabricMod, canvas, bg, width, height) {
  if (!bg) return;
  if (bg.type === "gradient" && bg.gradientTo) {
    const grad = new fabricMod.Gradient({
      type: "linear",
      coords: { x1: 0, y1: 0, x2: width, y2: height },
      colorStops: [
        { offset: 0, color: bg.color || "#071A15" },
        { offset: 1, color: bg.gradientTo },
      ],
    });
    canvas.backgroundColor = grad;
  } else {
    canvas.backgroundColor = bg.color || "#071A15";
  }
}

export async function loadTemplateIntoFabric(fabricMod, canvas, template) {
  canvas.clear();
  canvas.setDimensions({ width: template.width, height: template.height });
  applyBackgroundToFabric(fabricMod, canvas, template.background, template.width, template.height);

  for (const el of template.elements || []) {
    if (el.type === "rect") {
      const rect = new fabricMod.Rect({
        left: el.x,
        top: el.y,
        width: el.width,
        height: el.height,
        rx: el.rx || 0,
        ry: el.rx || 0,
        fill: el.fill === "transparent" ? "rgba(0,0,0,0)" : el.fill,
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth || 0,
        opacity: el.opacity ?? 1,
        name: el.id || "আয়তক্ষেত্র",
      });
      canvas.add(rect);
    } else if (el.type === "circle") {
      const circle = new fabricMod.Circle({
        left: el.x,
        top: el.y,
        originX: "center",
        originY: "center",
        radius: el.radius,
        fill: el.fill === "transparent" ? "rgba(0,0,0,0)" : el.fill,
        stroke: el.stroke || undefined,
        strokeWidth: el.strokeWidth || 0,
        opacity: el.opacity ?? 1,
        name: el.id || "বৃত্ত",
      });
      canvas.add(circle);
    } else if (el.type === "imagePlaceholder") {
      if (el.shape === "circle") {
        const ph = new fabricMod.Circle({
          left: el.x,
          top: el.y,
          originX: "center",
          originY: "center",
          radius: el.radius,
          fill: el.fill || "#12382D",
          stroke: el.stroke || "#D6AD60",
          strokeWidth: el.strokeWidth || 3,
          name: "ফটো ফ্রেম (ছবি আপলোড করুন)",
          isPlaceholder: true,
        });
        canvas.add(ph);
      } else {
        const ph = new fabricMod.Rect({
          left: el.x,
          top: el.y,
          width: el.width,
          height: el.height,
          rx: 14,
          ry: 14,
          fill: el.fill || "#0E2D24",
          stroke: el.stroke || "#D6AD60",
          strokeWidth: el.strokeWidth || 3,
          name: "ফটো ফ্রেম (ছবি আপলোড করুন)",
          isPlaceholder: true,
        });
        canvas.add(ph);
      }
    } else if (el.type === "motif" && el.motifName === "bangladesh-map") {
      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 470"><path d="${BANGLADESH_MAP_PATH}" fill="${el.fill || "#D6AD60"}"/></svg>`;
      const parsed = await fabricMod.loadSVGFromString(svgStr);
      const group = fabricMod.util.groupSVGElements(parsed.objects, parsed.options);
      group.set({
        left: el.x,
        top: el.y,
        originX: "center",
        originY: "center",
        scaleX: el.scale || 1,
        scaleY: el.scale || 1,
        opacity: el.opacity ?? 0.3,
        name: "বাংলাদেশের মানচিত্র",
      });
      canvas.add(group);
    } else if (el.type === "text") {
      const align = el.textAlign || "center";
      const tb = new fabricMod.Textbox(el.text, {
        left: el.x,
        top: el.y,
        originX: align === "left" ? "left" : align === "right" ? "right" : "center",
        width: el.width || Math.round(template.width * 0.8),
        fontSize: el.fontSize || 42,
        fontFamily: el.fontFamily || "Hind Siliguri",
        fontWeight: el.fontWeight || "600",
        fill: el.fill || "#FFFDF7",
        textAlign: align,
        charSpacing: el.letterSpacing || 0,
        lineHeight: el.lineHeight || 1.25,
        name: el.text.slice(0, 22),
      });
      canvas.add(tb);
    }
  }

  canvas.renderAll();
}

export async function loadInfographicIntoFabric(fabricMod, canvas, info) {
  const w = 1200;
  const h = 1600;
  canvas.clear();
  canvas.setDimensions({ width: w, height: h });
  applyBackgroundToFabric(
    fabricMod,
    canvas,
    { type: "gradient", color: info.bg || "#071A15", gradientTo: "#003B2D" },
    w,
    h
  );

  // Header stripe
  canvas.add(
    new fabricMod.Rect({
      left: 0,
      top: 0,
      width: w,
      height: 18,
      fill: info.accent || "#E11D32",
      name: "শীর্ষ স্ট্রাইপ",
    })
  );

  // Title & Subtitle
  canvas.add(
    new fabricMod.Textbox(info.title, {
      left: 80,
      top: 72,
      width: w - 160,
      fontSize: 64,
      fontFamily: "Noto Serif Bengali",
      fontWeight: "700",
      fill: "#FFFDF7",
      name: "শিরোনাম",
    })
  );

  canvas.add(
    new fabricMod.Textbox(info.subtitle, {
      left: 80,
      top: 170,
      width: w - 160,
      fontSize: 30,
      fontFamily: "Hind Siliguri",
      fontWeight: "500",
      fill: "#D6AD60",
      name: "উপ-শিরোনাম",
    })
  );

  // Vertical rail
  canvas.add(
    new fabricMod.Rect({
      left: 108,
      top: 280,
      width: 4,
      height: info.items.length * 220 - 40,
      fill: "#D6AD60",
      name: "টাইমলাইন রেখা",
    })
  );

  // Items
  info.items.forEach((item, idx) => {
    const y = 275 + idx * 225;
    canvas.add(
      new fabricMod.Circle({
        left: 110,
        top: y + 26,
        originX: "center",
        originY: "center",
        radius: 16,
        fill: info.accent || "#E11D32",
        stroke: "#FFFDF7",
        strokeWidth: 4,
        name: `বিন্দু ${idx + 1}`,
      })
    );

    canvas.add(
      new fabricMod.Rect({
        left: 160,
        top: y,
        width: w - 240,
        height: 185,
        rx: 18,
        ry: 18,
        fill: "rgba(255,253,247,0.06)",
        stroke: "rgba(214,173,96,0.35)",
        strokeWidth: 2,
        name: `কার্ড ${idx + 1}`,
      })
    );

    canvas.add(
      new fabricMod.Textbox(`${item.date} — ${item.heading}`, {
        left: 195,
        top: y + 22,
        width: w - 310,
        fontSize: 32,
        fontFamily: "Hind Siliguri",
        fontWeight: "700",
        fill: "#D6AD60",
        name: item.heading,
      })
    );

    canvas.add(
      new fabricMod.Textbox(item.desc, {
        left: 195,
        top: y + 80,
        width: w - 310,
        fontSize: 26,
        fontFamily: "Hind Siliguri",
        fontWeight: "400",
        fill: "#E7F0EC",
        lineHeight: 1.38,
        name: `${item.heading} বিবরণ`,
      })
    );
  });

  // Footer source
  canvas.add(
    new fabricMod.Textbox(`তথ্যসূত্র: ${info.source} • বিজয়ের রঙে`, {
      left: 80,
      top: h - 85,
      width: w - 160,
      fontSize: 24,
      fontFamily: "Hind Siliguri",
      fontWeight: "500",
      fill: "#B9CCC4",
      name: "তথ্যসূত্র",
    })
  );

  canvas.renderAll();
}
