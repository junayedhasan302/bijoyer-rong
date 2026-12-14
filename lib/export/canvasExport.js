import { jsPDF } from "jspdf";

/**
 * Exports a Fabric.js canvas cleanly:
 * - Temporarily resets viewport zoom/pan to 1:1 so output matches exact canvas dimensions (width x height)
 * - Deselects active object so selection handles/controls never appear in export
 * - Supports: 'png', 'png-hd' (2x), 'jpg', 'pdf'
 */
export async function exportFabricCanvas({
  canvas,
  width,
  height,
  format = "png",
  fileName = "bijoyer-rong-design",
  onProgress,
}) {
  if (!canvas) throw new Error("ক্যানভাস পাওয়া যায়নি।");

  onProgress?.(20);

  const prevVpt = [...canvas.viewportTransform];
  const prevZoom = canvas.getZoom();
  const activeObj = canvas.getActiveObject();

  try {
    // Deselect & reset transform for exact 1:1 export
    canvas.discardActiveObject();
    canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    canvas.setZoom(1);
    canvas.renderAll();

    onProgress?.(50);

    const multiplier = format === "png-hd" ? 2 : 1;

    if (format === "jpg") {
      // Ensure opaque background for JPEG
      const dataUrl = canvas.toDataURL({
        format: "jpeg",
        quality: 0.95,
        multiplier: 1,
        width,
        height,
        left: 0,
        top: 0,
      });
      onProgress?.(85);
      triggerDownload(dataUrl, `${fileName}.jpg`);
      onProgress?.(100);
      return;
    }

    if (format === "pdf") {
      const dataUrl = canvas.toDataURL({
        format: "png",
        quality: 1,
        multiplier: 2,
        width,
        height,
        left: 0,
        top: 0,
      });
      onProgress?.(75);
      const orientation = width >= height ? "landscape" : "portrait";
      const pdf = new jsPDF({
        orientation,
        unit: "px",
        format: [width, height],
        hotfixes: ["px_scaling"],
      });
      pdf.addImage(dataUrl, "PNG", 0, 0, width, height);
      pdf.save(`${fileName}.pdf`);
      onProgress?.(100);
      return;
    }

    // PNG or High-Res PNG
    const dataUrl = canvas.toDataURL({
      format: "png",
      quality: 1,
      multiplier,
      width,
      height,
      left: 0,
      top: 0,
    });
    onProgress?.(85);
    triggerDownload(
      dataUrl,
      `${fileName}${format === "png-hd" ? "-HD" : ""}.png`
    );
    onProgress?.(100);
  } finally {
    // Restore previous viewport & selection
    canvas.setViewportTransform(prevVpt);
    canvas.setZoom(prevZoom);
    if (activeObj) {
      canvas.setActiveObject(activeObj);
    }
    canvas.renderAll();
  }
}

function triggerDownload(dataUrl, filename) {
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
