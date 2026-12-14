"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Download,
  RotateCcw,
  Save,
  Type,
  Image as ImageIcon,
  Shapes,
  Layers,
  LayoutTemplate,
  Palette,
  Trash2,
  Copy,
  Lock,
  Unlock,
  ArrowUp,
  ArrowDown,
  Eye,
  X,
  Upload,
  CheckCircle2,
  Crop,
  Sliders,
  FlipHorizontal,
  FlipVertical,
  Sparkles,
  Wrench,
} from "lucide-react";
import { TEMPLATES_DATA } from "@/data/templates/templates";
import { CANVAS_FORMATS } from "@/data/categories/categories";
import { INFOGRAPHIC_PRESETS } from "@/data/infographic-presets/infographics";
import { STUDIO_GRAPHICS, BACKGROUND_PRESETS } from "@/lib/canvas/graphicAssets";
import {
  applyBackgroundToFabric,
  loadTemplateIntoFabric,
  loadInfographicIntoFabric,
} from "@/lib/canvas/templateToFabric";
import { exportFabricCanvas } from "@/lib/export/canvasExport";
import { saveStudioDraft, loadStudioDraft, clearStudioDraft } from "@/lib/storage/localStore";
import { toBengaliDigits } from "@/lib/utils/bengali";
import TemplateThumbnail from "@/components/templates/TemplateThumbnail";

const FONT_FAMILIES = [
  { label: "হিন্দ শিলিগুড়ি (বাংলা)", value: "Hind Siliguri" },
  { label: "নোটো সেরিফ বাংলা (শিরোনাম)", value: "Noto Serif Bengali" },
  { label: "নোটো স্যান্স বাংলা", value: "Noto Sans Bengali" },
  { label: "ইন্টার (ইংরেজি)", value: "Inter" },
];

const LEFT_TABS = [
  { id: "templates", label: "টেমপ্লেট", icon: LayoutTemplate },
  { id: "uploads", label: "ছবি", icon: ImageIcon },
  { id: "text", label: "টেক্সট", icon: Type },
  { id: "elements", label: "গ্রাফিক্স", icon: Shapes },
  { id: "background", label: "পটভূমি", icon: Palette },
  { id: "layers", label: "লেয়ার", icon: Layers },
];

export default function DesignStudio() {
  const searchParams = useSearchParams();
  const templateIdParam = searchParams.get("template");
  const infographicIdParam = searchParams.get("infographic");
  const wishParam = searchParams.get("wish");
  const modeParam = searchParams.get("mode");

  const canvasElRef = useRef(null);
  const containerRef = useRef(null);
  const fabricRef = useRef(null);
  const historyRef = useRef({ stack: [], index: -1, paused: false });

  const [ready, setReady] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState(modeParam === "photo-frame" ? "uploads" : "templates");
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);

  const [currentTemplateTitle, setCurrentTemplateTitle] = useState("বিজয়ের রঙে ডিজাইন");
  const [simpleHeadline, setSimpleHeadline] = useState("");
  const [simpleSubtitle, setSimpleSubtitle] = useState("");
  const [hasUserPhoto, setHasUserPhoto] = useState(false);

  const [canvasSize, setCanvasSize] = useState({ width: 1080, height: 1080 });
  const [zoom, setZoom] = useState(0.42);
  const [layers, setLayers] = useState([]);
  const [selectedProps, setSelectedProps] = useState(null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [templateSearch, setTemplateSearch] = useState("");
  const [bgColor, setBgColor] = useState("#071A15");

  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState(null);

  const syncCanvasState = useCallback(() => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { canvas } = ctx;

    const allObjs = canvas.getObjects();
    const objs = allObjs.map((obj, idx) => ({
      idx,
      id: obj.id || `layer-${idx}`,
      name: obj.name || (obj.type === "textbox" ? obj.text?.slice(0, 20) : "উপাদান"),
      type: obj.type,
      locked: Boolean(obj.lockMovementX),
    }));
    setLayers([...objs].reverse());

    // Sync simple mode text fields from headline/subtitle layers
    const textObjs = allObjs.filter((o) => o.type === "textbox");
    if (textObjs[1]) setSimpleHeadline(textObjs[1].text || "");
    else if (textObjs[0]) setSimpleHeadline(textObjs[0].text || "");
    if (textObjs[2]) setSimpleSubtitle(textObjs[2].text || "");

    setHasUserPhoto(allObjs.some((o) => o.isUserPhoto));

    const active = canvas.getActiveObject();
    if (active) {
      setSelectedProps({
        type: active.type,
        name: active.name || "নির্বাচিত উপাদান",
        locked: Boolean(active.lockMovementX),
        opacity: Math.round((active.opacity ?? 1) * 100),
        angle: Math.round(active.angle ?? 0),
        fill: typeof active.fill === "string" ? active.fill : "#FFFDF7",
        stroke: typeof active.stroke === "string" ? active.stroke : "#D6AD60",
        strokeWidth: active.strokeWidth ?? 0,
        text: active.text ?? "",
        fontFamily: active.fontFamily ?? "Hind Siliguri",
        fontSize: active.fontSize ?? 40,
        fontWeight: String(active.fontWeight ?? "600"),
        textAlign: active.textAlign ?? "center",
        charSpacing: active.charSpacing ?? 0,
        lineHeight: active.lineHeight ?? 1.25,
        hasShadow: Boolean(active.shadow),
      });
    } else {
      setSelectedProps(null);
    }
  }, []);

  const pushHistory = useCallback(() => {
    const ctx = fabricRef.current;
    if (!ctx || historyRef.current.paused) return;
    const json = ctx.canvas.toJSON([
      "id",
      "name",
      "isPlaceholder",
      "isUserPhoto",
      "slotMeta",
      "lockMovementX",
      "lockMovementY",
      "lockScalingX",
      "lockScalingY",
      "lockRotation",
    ]);
    const h = historyRef.current;
    const nextStack = h.stack.slice(0, h.index + 1);
    nextStack.push(JSON.stringify(json));
    if (nextStack.length > 30) nextStack.shift();
    h.stack = nextStack;
    h.index = nextStack.length - 1;
    setCanUndo(h.index > 0);
    setCanRedo(false);
  }, []);

  const computeFitZoom = useCallback((w, h) => {
    if (!containerRef.current) return 0.42;
    const rect = containerRef.current.getBoundingClientRect();
    const padW = Math.max(220, rect.width - 40);
    const padH = Math.max(220, rect.height - 40);
    return Math.max(0.15, Math.min(0.95, Math.min(padW / w, padH / h)));
  }, []);

  useEffect(() => {
    const onResize = () => {
      setZoom(computeFitZoom(canvasSize.width, canvasSize.height));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [canvasSize.width, canvasSize.height, computeFitZoom]);

  useEffect(() => {
    setTimeout(() => {
      setZoom(computeFitZoom(canvasSize.width, canvasSize.height));
    }, 60);
  }, [editMode, canvasSize.width, canvasSize.height, computeFitZoom]);

  useEffect(() => {
    let disposed = false;

    async function init() {
      const fabricMod = await import("fabric");
      if (disposed || !canvasElRef.current) return;

      const canvas = new fabricMod.Canvas(canvasElRef.current, {
        width: 1080,
        height: 1080,
        preserveObjectStacking: true,
        backgroundColor: "#071A15",
      });

      fabricRef.current = { fabricMod, canvas };

      let initialTemplate = TEMPLATES_DATA[0];
      if (infographicIdParam) {
        const info = INFOGRAPHIC_PRESETS.find((x) => x.id === infographicIdParam);
        if (info) {
          await loadInfographicIntoFabric(fabricMod, canvas, info);
          setCanvasSize({ width: 1200, height: 1600 });
          setCurrentTemplateTitle(info.title);
          setZoom(computeFitZoom(1200, 1600));
        }
      } else if (templateIdParam) {
        const found = TEMPLATES_DATA.find((x) => x.id === templateIdParam);
        if (found) initialTemplate = found;
        await loadTemplateIntoFabric(fabricMod, canvas, initialTemplate);
        setCanvasSize({ width: initialTemplate.width, height: initialTemplate.height });
        setCurrentTemplateTitle(initialTemplate.title);
        setZoom(computeFitZoom(initialTemplate.width, initialTemplate.height));
      } else if (modeParam === "photo-frame") {
        const frameTpl = TEMPLATES_DATA.find((x) => x.category === "ফটো ফ্রেম") || TEMPLATES_DATA[0];
        await loadTemplateIntoFabric(fabricMod, canvas, frameTpl);
        setCanvasSize({ width: frameTpl.width, height: frameTpl.height });
        setCurrentTemplateTitle(frameTpl.title);
        setZoom(computeFitZoom(frameTpl.width, frameTpl.height));
      } else {
        const draft = loadStudioDraft();
        if (draft?.json && draft?.width && draft?.height) {
          canvas.setDimensions({ width: draft.width, height: draft.height });
          await canvas.loadFromJSON(draft.json);
          canvas.renderAll();
          setCanvasSize({ width: draft.width, height: draft.height });
          setCurrentTemplateTitle(draft.title || "সংরক্ষিত ডিজাইন");
          setZoom(computeFitZoom(draft.width, draft.height));
          toast.info("আপনার পূর্ববর্তী অসম্পূর্ণ ডিজাইন পুনরুদ্ধার করা হয়েছে।");
        } else {
          await loadTemplateIntoFabric(fabricMod, canvas, initialTemplate);
          setCanvasSize({ width: initialTemplate.width, height: initialTemplate.height });
          setCurrentTemplateTitle(initialTemplate.title);
          setZoom(computeFitZoom(initialTemplate.width, initialTemplate.height));
        }
      }

      if (wishParam) {
        const tb = new fabricMod.Textbox(wishParam, {
          left: canvas.getWidth() / 2,
          top: canvas.getHeight() * 0.58,
          originX: "center",
          width: Math.round(canvas.getWidth() * 0.78),
          fontSize: 36,
          fontFamily: "Hind Siliguri",
          fontWeight: "600",
          fill: "#FFFDF7",
          textAlign: "center",
          name: "শুভেচ্ছা বার্তা",
        });
        canvas.add(tb);
        canvas.setActiveObject(tb);
        canvas.renderAll();
      }

      const onChange = () => {
        syncCanvasState();
        pushHistory();
      };
      canvas.on("object:added", onChange);
      canvas.on("object:removed", onChange);
      canvas.on("object:modified", onChange);
      canvas.on("selection:created", syncCanvasState);
      canvas.on("selection:updated", syncCanvasState);
      canvas.on("selection:cleared", syncCanvasState);

      pushHistory();
      syncCanvasState();
      setReady(true);
    }

    init();

    return () => {
      disposed = true;
      if (fabricRef.current?.canvas) {
        fabricRef.current.canvas.dispose();
        fabricRef.current = null;
      }
    };
  }, [templateIdParam, infographicIdParam, wishParam, modeParam, computeFitZoom, pushHistory, syncCanvasState]);

  const handleUndo = useCallback(async () => {
    const ctx = fabricRef.current;
    const h = historyRef.current;
    if (!ctx || h.index <= 0) return;
    h.paused = true;
    h.index -= 1;
    await ctx.canvas.loadFromJSON(JSON.parse(h.stack[h.index]));
    ctx.canvas.renderAll();
    h.paused = false;
    setCanUndo(h.index > 0);
    setCanRedo(h.index < h.stack.length - 1);
    syncCanvasState();
  }, [syncCanvasState]);

  const handleRedo = useCallback(async () => {
    const ctx = fabricRef.current;
    const h = historyRef.current;
    if (!ctx || h.index >= h.stack.length - 1) return;
    h.paused = true;
    h.index += 1;
    await ctx.canvas.loadFromJSON(JSON.parse(h.stack[h.index]));
    ctx.canvas.renderAll();
    h.paused = false;
    setCanUndo(h.index > 0);
    setCanRedo(h.index < h.stack.length - 1);
    syncCanvasState();
  }, [syncCanvasState]);

  const deleteActiveObject = useCallback(() => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const active = ctx.canvas.getActiveObject();
    if (!active) return;
    ctx.canvas.remove(active);
    ctx.canvas.discardActiveObject();
    ctx.canvas.renderAll();
  }, []);

  const duplicateActiveObject = useCallback(async () => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const active = ctx.canvas.getActiveObject();
    if (!active) return;
    const cloned = await active.clone();
    cloned.set({
      left: (active.left || 0) + 28,
      top: (active.top || 0) + 28,
      name: `${active.name || "লেয়ার"} (কপি)`,
    });
    ctx.canvas.add(cloned);
    ctx.canvas.setActiveObject(cloned);
    ctx.canvas.renderAll();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!editMode) return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      const active = fabricRef.current?.canvas?.getActiveObject();
      if (active?.isEditing) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") {
        e.preventDefault();
        duplicateActiveObject();
      } else if (e.key === "Delete" || e.key === "Backspace") {
        if (active) {
          e.preventDefault();
          deleteActiveObject();
        }
      } else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && active) {
        e.preventDefault();
        const step = e.shiftKey ? 10 : 2;
        if (e.key === "ArrowUp") active.top -= step;
        if (e.key === "ArrowDown") active.top += step;
        if (e.key === "ArrowLeft") active.left -= step;
        if (e.key === "ArrowRight") active.left += step;
        active.setCoords();
        fabricRef.current.canvas.renderAll();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [editMode, handleUndo, handleRedo, duplicateActiveObject, deleteActiveObject]);

  // Automatic smart placement into the template's Photo Placeholder (or replacing previous user photo)
  const addImageToCanvas = async (dataUrl, name = "আপনার ছবি") => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { fabricMod, canvas } = ctx;
    const img = await fabricMod.FabricImage.fromURL(dataUrl);

    const allObjs = canvas.getObjects();
    const active = canvas.getActiveObject();
    const placeholder =
      (active?.isPlaceholder ? active : null) ||
      allObjs.find((o) => o.isPlaceholder);
    const previousUserPhoto = allObjs.find((o) => o.isUserPhoto && o.slotMeta);

    if (placeholder) {
      const isCircle = placeholder.type === "circle";
      const targetW = isCircle ? placeholder.radius * 2 : placeholder.width * (placeholder.scaleX || 1);
      const targetH = isCircle ? placeholder.radius * 2 : placeholder.height * (placeholder.scaleY || 1);
      const scale = Math.max(targetW / img.width, targetH / img.height);
      const center = placeholder.getCenterPoint();
      const phIndex = allObjs.indexOf(placeholder);

      const slotMeta = {
        shape: isCircle ? "circle" : "rect",
        targetW,
        targetH,
        radius: isCircle ? placeholder.radius : 0,
        centerX: center.x,
        centerY: center.y,
      };

      img.set({
        left: center.x,
        top: center.y,
        originX: "center",
        originY: "center",
        scaleX: scale,
        scaleY: scale,
        name,
        isUserPhoto: true,
        slotMeta,
      });

      if (isCircle) {
        img.clipPath = new fabricMod.Circle({
          radius: placeholder.radius / scale,
          originX: "center",
          originY: "center",
        });
      } else {
        img.clipPath = new fabricMod.Rect({
          width: targetW / scale,
          height: targetH / scale,
          rx: 14 / scale,
          ry: 14 / scale,
          originX: "center",
          originY: "center",
        });
      }

      canvas.remove(placeholder);
      canvas.insertAt(phIndex, img);
    } else if (previousUserPhoto && !editMode) {
      const meta = previousUserPhoto.slotMeta;
      const scale = Math.max(meta.targetW / img.width, meta.targetH / img.height);
      const idx = allObjs.indexOf(previousUserPhoto);

      img.set({
        left: meta.centerX,
        top: meta.centerY,
        originX: "center",
        originY: "center",
        scaleX: scale,
        scaleY: scale,
        name,
        isUserPhoto: true,
        slotMeta: meta,
      });

      if (meta.shape === "circle") {
        img.clipPath = new fabricMod.Circle({
          radius: meta.radius / scale,
          originX: "center",
          originY: "center",
        });
      } else {
        img.clipPath = new fabricMod.Rect({
          width: meta.targetW / scale,
          height: meta.targetH / scale,
          rx: 14 / scale,
          ry: 14 / scale,
          originX: "center",
          originY: "center",
        });
      }

      canvas.remove(previousUserPhoto);
      canvas.insertAt(idx, img);
    } else {
      const maxDim = Math.min(canvas.getWidth(), canvas.getHeight()) * 0.55;
      const scale = Math.min(maxDim / img.width, maxDim / img.height);
      img.set({
        left: canvas.getWidth() / 2,
        top: canvas.getHeight() / 2,
        originX: "center",
        originY: "center",
        scaleX: scale,
        scaleY: scale,
        name,
        isUserPhoto: true,
      });
      canvas.add(img);
    }

    canvas.discardActiveObject();
    if (editMode) canvas.setActiveObject(img);
    canvas.renderAll();
    syncCanvasState();
    pushHistory();
    toast.success("আপনার ছবি সুন্দরভাবে ফ্রেমে বসে গেছে!");
  };

  const handleImageFiles = (files) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    Array.from(files).forEach((file) => {
      if (!allowed.includes(file.type)) {
        toast.error("শুধুমাত্র JPG, PNG অথবা WEBP ছবি যোগ করা যাবে।");
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.error("ছবির আকার ১০ মেগাবাইটের কম হতে হবে।");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result;
        if (typeof dataUrl === "string") {
          setUploadedImages((prev) => [{ id: Date.now() + Math.random(), name: file.name, url: dataUrl }, ...prev]);
          addImageToCanvas(dataUrl, file.name);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSimpleTextChange = (which, value) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const textObjs = ctx.canvas.getObjects().filter((o) => o.type === "textbox");
    if (which === "headline") {
      setSimpleHeadline(value);
      const target = textObjs[1] || textObjs[0];
      if (target) {
        target.set("text", value);
        ctx.canvas.renderAll();
        pushHistory();
      }
    } else {
      setSimpleSubtitle(value);
      const target = textObjs[2] || textObjs[1];
      if (target) {
        target.set("text", value);
        ctx.canvas.renderAll();
        pushHistory();
      }
    }
  };

  const handleAddText = (preset = "heading") => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { fabricMod, canvas } = ctx;
    const configs = {
      heading: {
        text: "শুভ বিজয় দিবস",
        fontSize: 64,
        fontFamily: "Noto Serif Bengali",
        fontWeight: "700",
        fill: "#FFFDF7",
      },
      body: {
        text: "একটি পতাকা, একটি মানচিত্র, অগণিত আত্মত্যাগ।",
        fontSize: 34,
        fontFamily: "Hind Siliguri",
        fontWeight: "500",
        fill: "#E7F0EC",
      },
      english: {
        text: "HAPPY VICTORY DAY",
        fontSize: 28,
        fontFamily: "Inter",
        fontWeight: "600",
        fill: "#D6AD60",
      },
    };
    const cfg = configs[preset] || configs.heading;
    const tb = new fabricMod.Textbox(cfg.text, {
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      originX: "center",
      originY: "center",
      width: Math.round(canvas.getWidth() * 0.72),
      textAlign: "center",
      name: cfg.text.slice(0, 18),
      ...cfg,
    });
    canvas.add(tb);
    canvas.setActiveObject(tb);
    canvas.renderAll();
    toast.success("নতুন লেখা যোগ করা হয়েছে।");
  };

  const handleAddGraphic = async (graphic) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { fabricMod, canvas } = ctx;
    const parsed = await fabricMod.loadSVGFromString(graphic.svg);
    const group = fabricMod.util.groupSVGElements(parsed.objects, parsed.options);
    const targetSize = Math.min(canvas.getWidth(), canvas.getHeight()) * 0.25;
    const scale = targetSize / Math.max(group.width || 100, group.height || 100);
    group.set({
      left: canvas.getWidth() / 2,
      top: canvas.getHeight() / 2,
      originX: "center",
      originY: "center",
      scaleX: scale,
      scaleY: scale,
      name: graphic.name,
    });
    canvas.add(group);
    canvas.setActiveObject(group);
    canvas.renderAll();
    toast.success(`"${graphic.name}" যুক্ত করা হয়েছে।`);
  };

  const updateSelectedProp = (prop, value) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const active = ctx.canvas.getActiveObject();
    if (!active) return;

    if (prop === "shadowToggle") {
      if (value) {
        active.set("shadow", new ctx.fabricMod.Shadow({ color: "rgba(0,0,0,0.55)", blur: 14, offsetX: 3, offsetY: 5 }));
      } else {
        active.set("shadow", null);
      }
    } else if (prop === "opacity") {
      active.set("opacity", value / 100);
    } else if (prop === "mask") {
      if (value === "none") {
        active.set("clipPath", undefined);
      } else if (value === "circle") {
        const r = Math.min(active.width, active.height) / 2;
        active.set("clipPath", new ctx.fabricMod.Circle({ radius: r, originX: "center", originY: "center" }));
      } else if (value === "rounded") {
        active.set("clipPath", new ctx.fabricMod.Rect({
          width: active.width,
          height: active.height,
          rx: Math.min(active.width, active.height) * 0.12,
          ry: Math.min(active.width, active.height) * 0.12,
          originX: "center",
          originY: "center",
        }));
      }
    } else if (prop === "cropRatio" && active.type === "image") {
      const origW = active._element?.naturalWidth || active.width;
      const origH = active._element?.naturalHeight || active.height;
      if (value === "reset") {
        active.set({ cropX: 0, cropY: 0, width: origW, height: origH });
      } else {
        const targetRatio = value === "1:1" ? 1 : value === "4:3" ? 4 / 3 : 3 / 4;
        let cropW = origW;
        let cropH = origH;
        if (origW / origH > targetRatio) {
          cropW = Math.round(origH * targetRatio);
        } else {
          cropH = Math.round(origW / targetRatio);
        }
        active.set({
          cropX: Math.round((origW - cropW) / 2),
          cropY: Math.round((origH - cropH) / 2),
          width: cropW,
          height: cropH,
        });
      }
    } else if (prop === "flipX" || prop === "flipY") {
      active.set(prop, !active[prop]);
    } else {
      active.set(prop, value);
    }

    active.setCoords();
    ctx.canvas.renderAll();
    syncCanvasState();
    pushHistory();
  };

  const handleSelectTemplate = async (tpl) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    historyRef.current.paused = true;
    await loadTemplateIntoFabric(ctx.fabricMod, ctx.canvas, tpl);
    setCanvasSize({ width: tpl.width, height: tpl.height });
    setCurrentTemplateTitle(tpl.title);
    setZoom(computeFitZoom(tpl.width, tpl.height));
    historyRef.current.paused = false;
    pushHistory();
    syncCanvasState();
    toast.success(`"${tpl.title}" টেমপ্লেট প্রস্তুত।`);
  };

  const handleResizeCanvas = (formatKey) => {
    const fmt = CANVAS_FORMATS[formatKey];
    const ctx = fabricRef.current;
    if (!fmt || !ctx) return;
    ctx.canvas.setDimensions({ width: fmt.width, height: fmt.height });
    ctx.canvas.renderAll();
    setCanvasSize({ width: fmt.width, height: fmt.height });
    setZoom(computeFitZoom(fmt.width, fmt.height));
    pushHistory();
  };

  const handleApplyBgPreset = (preset) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    ctx.canvas.backgroundImage = null;
    applyBackgroundToFabric(ctx.fabricMod, ctx.canvas, preset, canvasSize.width, canvasSize.height);
    ctx.canvas.renderAll();
    setBgColor(preset.color);
    pushHistory();
  };

  const handleSetBgImage = async (dataUrl) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { fabricMod, canvas } = ctx;
    const img = await fabricMod.FabricImage.fromURL(dataUrl);
    const scale = Math.max(canvasSize.width / img.width, canvasSize.height / img.height);
    img.set({
      originX: "center",
      originY: "center",
      left: canvasSize.width / 2,
      top: canvasSize.height / 2,
      scaleX: scale,
      scaleY: scale,
    });
    canvas.backgroundImage = img;
    canvas.renderAll();
    pushHistory();
    toast.success("ছবিটি পটভূমি হিসেবে সেট করা হয়েছে।");
  };

  const handleApplyPatternOverlay = async (patternType) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const { fabricMod, canvas } = ctx;
    const existing = canvas.getObjects().find((o) => o.id === "pattern-overlay");
    if (existing) canvas.remove(existing);
    if (patternType === "none") {
      canvas.renderAll();
      pushHistory();
      return;
    }
    const w = canvasSize.width;
    const h = canvasSize.height;
    let patternSvg = "";
    if (patternType === "dots") {
      patternSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><pattern id="p" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="18" cy="18" r="2.2" fill="#D6AD60" opacity="0.22"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#p)"/></svg>`;
    } else if (patternType === "grid") {
      patternSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M 48 0 L 0 0 0 48" fill="none" stroke="#FFFDF7" stroke-width="1" opacity="0.1"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`;
    } else {
      patternSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><pattern id="d" width="28" height="28" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="28" stroke="#D6AD60" stroke-width="2" opacity="0.12"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#d)"/></svg>`;
    }
    const parsed = await fabricMod.loadSVGFromString(patternSvg);
    const group = fabricMod.util.groupSVGElements(parsed.objects, parsed.options);
    group.set({
      id: "pattern-overlay",
      name: "নকশা ওভারলে",
      left: 0,
      top: 0,
      selectable: true,
      evented: true,
    });
    canvas.add(group);
    canvas.sendObjectToBack(group);
    canvas.renderAll();
    pushHistory();
    toast.success("নকশা ওভারলে যুক্ত হয়েছে।");
  };

  const handleSaveDraft = () => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const json = ctx.canvas.toJSON(["id", "name", "isPlaceholder", "isUserPhoto", "slotMeta"]);
    saveStudioDraft({ json, width: canvasSize.width, height: canvasSize.height, title: currentTemplateTitle });
    toast.success("ডিজাইনটি আপনার ব্রাউজারে সংরক্ষিত হয়েছে।");
  };

  const handleResetCanvas = async () => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    clearStudioDraft();
    await handleSelectTemplate(TEMPLATES_DATA[0]);
    setShowResetConfirm(false);
    toast.success("ডিজাইন নতুন করে সাজানো হয়েছে।");
  };

  const handleExport = async (format) => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    setShowExportMenu(false);
    setExporting(true);
    setExportProgress(10);
    try {
      await exportFabricCanvas({
        canvas: ctx.canvas,
        width: canvasSize.width,
        height: canvasSize.height,
        format,
        fileName: `bijoyer-rong-${Date.now()}`,
        onProgress: setExportProgress,
      });
      toast.success("আপনার ডিজাইন ডাউনলোড সম্পন্ন হয়েছে!");
    } catch (err) {
      toast.error(err?.message || "ডাউনলোড করতে সমস্যা হয়েছে।");
    } finally {
      setTimeout(() => {
        setExporting(false);
        setExportProgress(0);
      }, 600);
    }
  };

  const handleOpenPreview = () => {
    const ctx = fabricRef.current;
    if (!ctx) return;
    const active = ctx.canvas.getActiveObject();
    ctx.canvas.discardActiveObject();
    ctx.canvas.renderAll();
    const url = ctx.canvas.toDataURL({ format: "png", multiplier: 0.75 });
    if (active) ctx.canvas.setActiveObject(active);
    ctx.canvas.renderAll();
    setPreviewDataUrl(url);
  };

  const selectLayerByIndex = (idx) => {
    const canvas = fabricRef.current?.canvas;
    const layerObj = canvas?.getObjects()[idx];
    if (!canvas || !layerObj) return;
    canvas.setActiveObject(layerObj);
    canvas.renderAll();
    syncCanvasState();
  };

  const toggleLayerLock = (idx) => {
    const canvas = fabricRef.current?.canvas;
    const layerObj = canvas?.getObjects()[idx];
    if (!canvas || !layerObj) return;
    const next = !layerObj.lockMovementX;
    layerObj.set({
      lockMovementX: next,
      lockMovementY: next,
      lockScalingX: next,
      lockScalingY: next,
      lockRotation: next,
    });
    canvas.renderAll();
    syncCanvasState();
  };

  const moveLayerOrder = (idx, dir) => {
    const canvas = fabricRef.current?.canvas;
    const layerObj = canvas?.getObjects()[idx];
    if (!canvas || !layerObj) return;
    if (dir === "up") canvas.bringObjectForward(layerObj);
    else canvas.sendObjectBackwards(layerObj);
    canvas.renderAll();
    syncCanvasState();
    pushHistory();
  };

  const deleteLayerByIndex = (idx) => {
    const canvas = fabricRef.current?.canvas;
    const layerObj = canvas?.getObjects()[idx];
    if (!canvas || !layerObj) return;
    canvas.remove(layerObj);
    canvas.renderAll();
  };

  const leftPanelContent = (() => {
    switch (activeTab) {
      case "templates": {
        const q = templateSearch.trim().toLowerCase();
        const visibleTemplates = q
          ? TEMPLATES_DATA.filter(
              (t) =>
                t.title.toLowerCase().includes(q) ||
                t.category.toLowerCase().includes(q)
            ).slice(0, 30)
          : TEMPLATES_DATA.slice(0, 24);
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#D6AD60] mb-1.5">
                ক্যানভাসের মাপ পরিবর্তন করুন
              </label>
              <select
                value={
                  Object.values(CANVAS_FORMATS).find(
                    (f) => f.width === canvasSize.width && f.height === canvasSize.height
                  )?.key || "Square"
                }
                onChange={(e) => handleResizeCanvas(e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
              >
                {Object.values(CANVAS_FORMATS).map((f) => (
                  <option key={f.key} value={f.key}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={templateSearch}
              onChange={(e) => setTemplateSearch(e.target.value)}
              placeholder="১২০টি টেমপ্লেট থেকে খুঁজুন..."
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2.5">
              {visibleTemplates.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectTemplate(t)}
                  className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 text-left hover:border-[#E11D32] transition-colors cursor-pointer"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-[#071A15] flex items-center justify-center">
                    <TemplateThumbnail template={t} />
                  </div>
                  <p className="mt-1 truncate text-[11px] font-medium">{t.title}</p>
                </button>
              ))}
            </div>
          </div>
        );
      }

      case "uploads":
        return (
          <div className="space-y-4">
            <label
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files?.length) handleImageFiles(e.dataTransfer.files);
              }}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#006A4E]/50 bg-[var(--bg-secondary)] p-6 text-center cursor-pointer hover:border-[#E11D32] transition-colors"
            >
              <Upload className="h-7 w-7 text-[#D6AD60]" />
              <span className="text-xs font-semibold">নিজের ছবি যোগ করুন বা টেনে আনুন</span>
              <span className="text-[11px] text-[var(--text-secondary)]">JPG, PNG, WEBP (সর্বোচ্চ ১০ মেগাবাইট)</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handleImageFiles(e.target.files)}
              />
            </label>
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
              আপনার ছবি সম্পূর্ণভাবে আপনার ব্রাউজারেই প্রসেস হয়; কোনো সার্ভারে পাঠানো হয় না।
            </p>
            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {uploadedImages.map((img) => (
                  <div
                    key={img.id}
                    className="relative group rounded-lg border border-[var(--border-subtle)] overflow-hidden bg-[#071A15]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.url} alt={img.name} className="w-full h-24 object-cover" />
                    <button
                      type="button"
                      aria-label="ছবি মুছে ফেলুন"
                      onClick={() =>
                        setUploadedImages((prev) => prev.filter((x) => x.id !== img.id))
                      }
                      className="absolute top-1 right-1 z-10 rounded-full bg-black/70 p-1 text-white hover:bg-[#E11D32] cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-black/75 p-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        type="button"
                        onClick={() => addImageToCanvas(img.url, img.name)}
                        className="flex-1 rounded bg-[#006A4E] py-1 text-[10px] font-semibold text-white cursor-pointer"
                      >
                        যোগ করুন
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSetBgImage(img.url)}
                        className="flex-1 rounded bg-[#D6AD60] py-1 text-[10px] font-semibold text-[#071A15] cursor-pointer"
                      >
                        পটভূমি
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case "text":
        return (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => handleAddText("heading")}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-left hover:border-[#E11D32] transition-colors cursor-pointer"
            >
              <div className="font-display-bn text-lg font-bold">বড় বাংলা শিরোনাম যোগ করুন</div>
              <div className="text-[11px] text-[var(--text-secondary)]">নোটো সেরিফ বাংলা • ৬৪ পিক্সেল</div>
            </button>
            <button
              type="button"
              onClick={() => handleAddText("body")}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-left hover:border-[#006A4E] transition-colors cursor-pointer"
            >
              <div className="text-sm font-medium">সাধারণ বাংলা বার্তা যোগ করুন</div>
              <div className="text-[11px] text-[var(--text-secondary)]">হিন্দ শিলিগুড়ি • ৩৪ পিক্সেল</div>
            </button>
            <button
              type="button"
              onClick={() => handleAddText("english")}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3.5 text-left hover:border-[#D6AD60] transition-colors cursor-pointer"
            >
              <div className="text-xs font-semibold">ইংরেজি লেখা যোগ করুন</div>
              <div className="text-[11px] text-[var(--text-secondary)]">ইন্টার • ২৮ পিক্সেল</div>
            </button>
          </div>
        );

      case "elements":
        return (
          <div className="grid grid-cols-2 gap-2.5">
            {STUDIO_GRAPHICS.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleAddGraphic(g)}
                className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 hover:border-[#D6AD60] transition-colors cursor-pointer"
              >
                <div
                  className="h-12 w-12 flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: g.svg }}
                />
                <span className="text-[11px] font-medium text-center line-clamp-1">{g.name}</span>
              </button>
            ))}
          </div>
        );

      case "background":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">পছন্দের একরঙা পটভূমি</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => {
                    const c = e.target.value;
                    setBgColor(c);
                    handleApplyBgPreset({ type: "solid", color: c });
                  }}
                  className="h-9 w-12 rounded cursor-pointer border-0 bg-transparent"
                />
                <span className="font-mono text-xs">{bgColor}</span>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#D6AD60] mb-2">বিজয় দিবস রঙের সেট</div>
              <div className="grid grid-cols-2 gap-2">
                {BACKGROUND_PRESETS.map((p) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => handleApplyBgPreset(p)}
                    className="rounded-xl border border-[var(--border-subtle)] p-2 text-left hover:border-[#FFFDF7] transition-colors cursor-pointer"
                  >
                    <div
                      className="h-10 w-full rounded-lg mb-1.5"
                      style={{
                        background:
                          p.type === "gradient"
                            ? `linear-gradient(135deg, ${p.color}, ${p.gradientTo})`
                            : p.color,
                      }}
                    />
                    <span className="text-[11px] font-medium">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#D6AD60] mb-2">নকশা ও টেক্সচার ওভারলে</div>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: "none", label: "কোনোটি না" },
                  { id: "dots", label: "সোনালি বিন্দু" },
                  { id: "grid", label: "হালকা গ্রিড" },
                  { id: "diagonal", label: "তির্যক রেখা" },
                ].map((pat) => (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => handleApplyPatternOverlay(pat.id)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-[11px] hover:border-[#D6AD60] cursor-pointer"
                  >
                    {pat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case "layers":
        return (
          <div className="space-y-2">
            {layers.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)] py-6 text-center">কোনো লেয়ার নেই।</p>
            ) : (
              layers.map((l) => (
                <div
                  key={l.id}
                  onClick={() => selectLayerByIndex(l.idx)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs cursor-pointer hover:border-[#D6AD60]"
                >
                  <span className="truncate font-medium">{l.name}</span>
                  <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => moveLayerOrder(l.idx, "up")}
                      aria-label="উপরে আনুন"
                      className="p-1 hover:text-[#D6AD60] cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveLayerOrder(l.idx, "down")}
                      aria-label="নিচে পাঠান"
                      className="p-1 hover:text-[#D6AD60] cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleLayerLock(l.idx)}
                      aria-label="লক পরিবর্তন"
                      className="p-1 hover:text-[#E11D32] cursor-pointer"
                    >
                      {l.locked ? <Lock className="h-3.5 w-3.5 text-[#E11D32]" /> : <Unlock className="h-3.5 w-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteLayerByIndex(l.idx)}
                      aria-label="লেয়ার মুছুন"
                      className="p-1 text-[#E11D32] hover:opacity-80 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        );

      default:
        return null;
    }
  })();

  const propertiesPanelContent = !selectedProps ? (
    <div className="h-full flex flex-col items-center justify-center text-center text-xs text-[var(--text-secondary)] space-y-2 py-8">
      <CheckCircle2 className="h-7 w-7 text-[#006A4E]/50" />
      <p>সম্পাদনা করতে ডিজাইনের যেকোনো লেখা, ছবি বা উপাদানে ক্লিক করুন।</p>
    </div>
  ) : (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <h2 className="text-xs font-bold text-[#D6AD60] truncate">{selectedProps.name}</h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={duplicateActiveObject}
            title="কপি করুন"
            className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={deleteActiveObject}
            title="মুছে ফেলুন"
            className="p-1.5 rounded-lg text-[#E11D32] hover:bg-[#E11D32]/10 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {selectedProps.type === "textbox" && (
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-medium mb-1">লেখা পরিবর্তন করুন</label>
            <textarea
              rows={3}
              value={selectedProps.text}
              onChange={(e) => updateSelectedProp("text", e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium mb-1">ফন্ট নির্বাচন</label>
            <select
              value={selectedProps.fontFamily}
              onChange={(e) => updateSelectedProp("fontFamily", e.target.value)}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 text-xs"
            >
              {FONT_FAMILIES.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-medium mb-1">আকার</label>
              <input
                type="number"
                min={12}
                max={220}
                value={selectedProps.fontSize}
                onChange={(e) => updateSelectedProp("fontSize", Number(e.target.value))}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium mb-1">পুরুত্ব</label>
              <select
                value={selectedProps.fontWeight}
                onChange={(e) => updateSelectedProp("fontWeight", e.target.value)}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1.5 text-xs"
              >
                <option value="400">সাধারণ</option>
                <option value="500">মাঝারি</option>
                <option value="600">গাঢ়</option>
                <option value="700">মোটা</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-medium mb-1">রঙ</label>
              <input
                type="color"
                value={selectedProps.fill}
                onChange={(e) => updateSelectedProp("fill", e.target.value)}
                className="h-8 w-full rounded cursor-pointer bg-transparent"
              />
            </div>
          </div>
          <div className="flex gap-1.5">
            {[
              { k: "left", l: "বামে" },
              { k: "center", l: "মাঝে" },
              { k: "right", l: "ডানে" },
            ].map((align) => (
              <button
                key={align.k}
                type="button"
                onClick={() => updateSelectedProp("textAlign", align.k)}
                className={`flex-1 rounded-lg py-1.5 text-xs border cursor-pointer ${
                  selectedProps.textAlign === align.k
                    ? "bg-[#006A4E] text-white border-[#006A4E]"
                    : "border-[var(--border-subtle)]"
                }`}
              >
                {align.l}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span>অক্ষর ফাঁকা</span>
                <span>{toBengaliDigits(selectedProps.charSpacing)}</span>
              </div>
              <input
                type="range"
                min={-50}
                max={300}
                step={10}
                value={selectedProps.charSpacing}
                onChange={(e) => updateSelectedProp("charSpacing", Number(e.target.value))}
                className="w-full accent-[#006A4E]"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1">
                <span>লাইন উচ্চতা</span>
                <span>{selectedProps.lineHeight}</span>
              </div>
              <input
                type="range"
                min={0.9}
                max={2.2}
                step={0.05}
                value={selectedProps.lineHeight}
                onChange={(e) => updateSelectedProp("lineHeight", Number(e.target.value))}
                className="w-full accent-[#006A4E]"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 items-center">
            <div>
              <label className="block text-[10px] mb-1">আউটলাইন রঙ</label>
              <input
                type="color"
                value={selectedProps.stroke}
                onChange={(e) => updateSelectedProp("stroke", e.target.value)}
                className="h-7 w-full rounded cursor-pointer bg-transparent"
              />
            </div>
            <div>
              <label className="block text-[10px] mb-1">আউটলাইন ({toBengaliDigits(selectedProps.strokeWidth)})</label>
              <input
                type="range"
                min={0}
                max={8}
                value={selectedProps.strokeWidth}
                onChange={(e) => updateSelectedProp("strokeWidth", Number(e.target.value))}
                className="w-full accent-[#E11D32]"
              />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span>লেখার ছায়া</span>
            <button
              type="button"
              onClick={() => updateSelectedProp("shadowToggle", !selectedProps.hasShadow)}
              className={`rounded-lg px-2.5 py-1 text-xs cursor-pointer ${
                selectedProps.hasShadow ? "bg-[#006A4E] text-white" : "bg-[var(--bg-secondary)]"
              }`}
            >
              {selectedProps.hasShadow ? "চালু" : "বন্ধ"}
            </button>
          </div>
        </div>
      )}

      {(selectedProps.type === "rect" || selectedProps.type === "circle") && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-medium mb-1">ভেতরের রঙ</label>
              <input
                type="color"
                value={selectedProps.fill.startsWith("#") ? selectedProps.fill : "#006A4E"}
                onChange={(e) => updateSelectedProp("fill", e.target.value)}
                className="h-8 w-full rounded cursor-pointer bg-transparent"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium mb-1">বর্ডার রঙ</label>
              <input
                type="color"
                value={selectedProps.stroke.startsWith("#") ? selectedProps.stroke : "#D6AD60"}
                onChange={(e) => updateSelectedProp("stroke", e.target.value)}
                className="h-8 w-full rounded cursor-pointer bg-transparent"
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span>বর্ডার পুরুত্ব</span>
              <span>{toBengaliDigits(selectedProps.strokeWidth)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              value={selectedProps.strokeWidth}
              onChange={(e) => updateSelectedProp("strokeWidth", Number(e.target.value))}
              className="w-full accent-[#D6AD60]"
            />
          </div>
        </div>
      )}

      {selectedProps.type === "image" && (
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-medium mb-1.5">ফটো ফ্রেম ও মাস্ক</label>
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { k: "none", l: "স্বাভাবিক" },
                { k: "circle", l: "বৃত্তাকার" },
                { k: "rounded", l: "কোণা গোল" },
              ].map((m) => (
                <button
                  key={m.k}
                  type="button"
                  onClick={() => updateSelectedProp("mask", m.k)}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-[11px] hover:border-[#006A4E] cursor-pointer"
                >
                  {m.l}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-medium mb-1.5 flex items-center gap-1">
              <Crop className="h-3 w-3" />
              <span>ছবি ক্রপ অনুপাত</span>
            </label>
            <div className="grid grid-cols-4 gap-1">
              {[
                { k: "1:1", l: "১:১" },
                { k: "4:3", l: "৪:৩" },
                { k: "3:4", l: "৩:৪" },
                { k: "reset", l: "আসল" },
              ].map((c) => (
                <button
                  key={c.k}
                  type="button"
                  onClick={() => updateSelectedProp("cropRatio", c.k)}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-[10px] hover:border-[#D6AD60] cursor-pointer"
                >
                  {c.l}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => updateSelectedProp("flipX", true)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-[11px] cursor-pointer"
            >
              <FlipHorizontal className="h-3 w-3" />
              <span>পাশ উল্টান</span>
            </button>
            <button
              type="button"
              onClick={() => updateSelectedProp("flipY", true)}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-1.5 text-[11px] cursor-pointer"
            >
              <FlipVertical className="h-3 w-3" />
              <span>উপর-নিচ</span>
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3 border-t border-[var(--border-subtle)] pt-3">
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span>স্বচ্ছতা</span>
            <span>{toBengaliDigits(selectedProps.opacity)}%</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            value={selectedProps.opacity}
            onChange={(e) => updateSelectedProp("opacity", Number(e.target.value))}
            className="w-full accent-[#E11D32]"
          />
        </div>
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span>ঘূর্ণন</span>
            <span>{toBengaliDigits(selectedProps.angle)}°</span>
          </div>
          <input
            type="range"
            min={-180}
            max={180}
            value={selectedProps.angle}
            onChange={(e) => updateSelectedProp("angle", Number(e.target.value))}
            className="w-full accent-[#006A4E]"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] bg-[var(--bg-primary)] text-[var(--text-primary)] lg:overflow-hidden">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 sm:px-5 py-2.5 shrink-0">
        {/* Mode Switcher */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5">
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                !editMode ? "bg-[#006A4E] text-[#FFFDF7]" : "text-[var(--text-secondary)]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>সহজ মোড</span>
            </button>
            <button
              type="button"
              onClick={() => setEditMode(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                editMode ? "bg-[#E11D32] text-[#FFFDF7]" : "text-[var(--text-secondary)]"
              }`}
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>অ্যাডভান্সড এডিট মোড</span>
            </button>
          </div>

          {editMode && (
            <div className="hidden md:flex items-center gap-1 border-l border-[var(--border-subtle)] pl-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={!canUndo}
                aria-label="পূর্বাবস্থা"
                title="পূর্বাবস্থা"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] disabled:opacity-40 hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Undo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleRedo}
                disabled={!canRedo}
                aria-label="পুনরায়"
                title="পুনরায়"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] disabled:opacity-40 hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Redo2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.15, +(z - 0.08).toFixed(2)))}
                aria-label="জুম কমান"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-xs">{toBengaliDigits(Math.round(zoom * 100))}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.08).toFixed(2)))}
                aria-label="জুম বাড়ান"
                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(computeFitZoom(canvasSize.width, canvasSize.height))}
                aria-label="স্ক্রিন অনুযায়ী ফিট"
                className="flex h-8 px-2 items-center justify-center rounded-lg text-xs hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5 mr-1" />
                ফিট
              </button>
            </div>
          )}
        </div>

        {/* Right Toolbar Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleOpenPreview}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>পূর্ণ প্রিভিউ</span>
          </button>

          {editMode && (
            <>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-2.5 sm:px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
              >
                <Save className="h-3.5 w-3.5 text-[#006A4E] dark:text-[#D6AD60]" />
                <span className="hidden sm:inline">সংরক্ষণ</span>
              </button>

              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                aria-label="রিসেট"
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs font-medium text-[#E11D32] hover:bg-[#E11D32]/10 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">রিসেট</span>
              </button>
            </>
          )}

          {/* Export Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowExportMenu((v) => !v)}
              disabled={exporting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D32] px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-[#FFFDF7] hover:bg-[#c81629] transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{exporting ? `${toBengaliDigits(exportProgress)}%` : "ডাউনলোড করুন"}</span>
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 shadow-xl z-40">
                <button
                  type="button"
                  onClick={() => handleExport("png")}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  PNG ডাউনলোড (স্বাভাবিক)
                </button>
                <button
                  type="button"
                  onClick={() => handleExport("png-hd")}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  উচ্চমানের PNG (২× প্রিন্ট মান)
                </button>
                <button
                  type="button"
                  onClick={() => handleExport("jpg")}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  JPG ডাউনলোড (সামাজিক মাধ্যম)
                </button>
                <button
                  type="button"
                  onClick={() => handleExport("pdf")}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium hover:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  PDF ডাউনলোড (প্রিন্টের জন্য)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-0 lg:overflow-hidden">
        {/* Edit Mode: Desktop Left Rail + Panel */}
        {editMode && (
          <aside className="hidden lg:flex border-r border-[var(--border-subtle)] bg-[var(--bg-card)] shrink-0">
            <div className="w-16 border-r border-[var(--border-subtle)] flex flex-col items-center py-3 gap-2">
              {LEFT_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl text-[10px] font-medium gap-1 transition-colors cursor-pointer ${
                      active
                        ? "bg-[#006A4E] text-[#FFFDF7]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="w-72 p-4 overflow-y-auto">{leftPanelContent}</div>
          </aside>
        )}

        {/* Center Canvas Workspace (Always mounted so switching modes never loses canvas!) */}
        <div
          ref={containerRef}
          className="relative flex-1 flex items-center justify-center bg-[#06130F] overflow-auto p-4 sm:p-6 min-h-[360px]"
        >
          {!ready && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#06130F]/80 z-10 text-sm text-[#D6AD60]">
              ডিজাইন ক্যানভাস প্রস্তুত হচ্ছে...
            </div>
          )}
          <div
            style={{
              width: canvasSize.width * zoom,
              height: canvasSize.height * zoom,
            }}
            className="relative shadow-2xl ring-1 ring-white/10 shrink-0 overflow-hidden"
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                transform: `scale(${zoom})`,
                transformOrigin: "top left",
                width: canvasSize.width,
                height: canvasSize.height,
              }}
            >
              <canvas ref={canvasElRef} />
            </div>
          </div>
        </div>

        {/* Simple Mode: 3-Step Right Guided Panel */}
        {!editMode && (
          <aside className="w-full lg:w-[400px] border-t lg:border-t-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6 overflow-y-auto shrink-0 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#D6AD60]">সহজ ৩ ধাপে কার্ড তৈরি করুন</span>
              <h1 className="font-display-bn text-xl font-bold">{currentTemplateTitle}</h1>
            </div>

            {/* Step 1: Template Quick Switcher */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#006A4E] dark:text-[#D6AD60]">
                  ১. পছন্দের টেমপ্লেট পরিবর্তন
                </span>
                <Link href="/templates" className="text-xs font-semibold text-[#E11D32] hover:underline">
                  সব ১২০টি দেখুন →
                </Link>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {TEMPLATES_DATA.slice(0, 10).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTemplate(t)}
                    title={t.title}
                    className="shrink-0 w-16 rounded-lg border border-[var(--border-subtle)] bg-[#071A15] p-1 hover:border-[#E11D32] transition-colors cursor-pointer"
                  >
                    <div className="aspect-square flex items-center justify-center overflow-hidden">
                      <TemplateThumbnail template={t} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: One-Click Photo Add + Optional Simple Text */}
            <div className="rounded-2xl border border-[#006A4E]/35 bg-[var(--bg-secondary)] p-4 space-y-4">
              <div className="text-xs font-bold text-[#006A4E] dark:text-[#D6AD60]">
                ২. এক ক্লিকে নিজের ছবি যোগ করুন
              </div>

              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files?.length) handleImageFiles(e.dataTransfer.files);
                }}
                className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#E11D32]/60 bg-[#E11D32]/10 p-5 text-center cursor-pointer hover:bg-[#E11D32]/15 transition-colors"
              >
                <Upload className="h-7 w-7 text-[#E11D32]" />
                <span className="text-sm font-bold text-[var(--text-primary)]">
                  {hasUserPhoto ? "অন্য ছবি পরিবর্তন করুন" : "এখানে ক্লিক করে নিজের ছবি যোগ করুন"}
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  ছবি যোগ করলেই স্বয়ংক্রিয়ভাবে ফ্রেমের ভেতর সুন্দরভাবে বসে যাবে
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => e.target.files && handleImageFiles(e.target.files)}
                />
              </label>

              <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
                <div>
                  <label className="block text-[11px] font-medium mb-1">শিরোনাম বা আপনার নাম (ঐচ্ছিক)</label>
                  <input
                    type="text"
                    value={simpleHeadline}
                    onChange={(e) => handleSimpleTextChange("headline", e.target.value)}
                    placeholder="যেমন: শুভ বিজয় দিবস"
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium mb-1">শুভেচ্ছা বার্তা (ঐচ্ছিক)</label>
                  <input
                    type="text"
                    value={simpleSubtitle}
                    onChange={(e) => handleSimpleTextChange("subtitle", e.target.value)}
                    placeholder="আপনার সংক্ষিপ্ত বার্তা লিখুন..."
                    className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Direct Download */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-3">
              <div className="text-xs font-bold text-[#006A4E] dark:text-[#D6AD60]">
                ৩. সরাসরি ডাউনলোড করুন
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => handleExport("png-hd")}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E11D32] px-4 py-3 text-sm font-semibold text-[#FFFDF7] hover:bg-[#c81629] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>PNG ডাউনলোড করুন</span>
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("jpg")}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5 text-xs font-semibold hover:border-[#006A4E] cursor-pointer"
                  >
                    JPG ডাউনলোড
                  </button>
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => handleExport("pdf")}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5 text-xs font-semibold hover:border-[#D6AD60] cursor-pointer"
                  >
                    PDF ডাউনলোড
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEditMode(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[#D6AD60] transition-colors cursor-pointer"
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>লেখা, রঙ বা ডিজাইন আরও বদলাতে অ্যাডভান্সড এডিট মোড চালু করুন</span>
            </button>
          </aside>
        )}

        {/* Edit Mode: Desktop Right Properties Sidebar */}
        {editMode && (
          <aside className="hidden lg:block w-72 border-l border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 overflow-y-auto shrink-0">
            {propertiesPanelContent}
          </aside>
        )}
      </div>

      {/* Edit Mode: Mobile Bottom Toolbar */}
      {editMode && (
        <div className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-1 py-1.5 flex items-center justify-around shrink-0">
          {LEFT_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = mobilePanelOpen && activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setMobilePanelOpen(true);
                }}
                className={`flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-lg text-[10px] cursor-pointer ${
                  active ? "text-[#E11D32] font-semibold" : "text-[var(--text-secondary)]"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setActiveTab("properties");
              setMobilePanelOpen(true);
            }}
            className={`flex flex-col items-center gap-0.5 px-1.5 py-1 rounded-lg text-[10px] cursor-pointer ${
              mobilePanelOpen && activeTab === "properties"
                ? "text-[#E11D32] font-semibold"
                : "text-[var(--text-secondary)]"
            }`}
          >
            <Sliders className="h-4 w-4" />
            <span>প্রপার্টি</span>
          </button>
        </div>
      )}

      {/* Edit Mode: Mobile Slide-Up Panel */}
      {editMode && mobilePanelOpen && (
        <div className="lg:hidden fixed inset-x-0 bottom-14 z-40 max-h-[55vh] rounded-t-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-2xl overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-[#D6AD60]">
              {activeTab === "properties"
                ? "নির্বাচিত উপাদানের বৈশিষ্ট্য"
                : LEFT_TABS.find((t) => t.id === activeTab)?.label}
            </span>
            <button
              type="button"
              onClick={() => setMobilePanelOpen(false)}
              className="p-1 rounded-lg bg-[var(--bg-secondary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {activeTab === "properties" ? propertiesPanelContent : leftPanelContent}
        </div>
      )}

      {/* Confirmation Dialog before Destructive Reset */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-sm rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 space-y-4 shadow-2xl">
            <h3 className="font-display-bn text-xl font-bold">ডিজাইন রিসেট করবেন?</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              বর্তমান ডিজাইনের সকল পরিবর্তন মুছে যাবে এবং প্রাথমিক টেমপ্লেট লোড হবে।
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-lg border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium cursor-pointer"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={handleResetCanvas}
                className="rounded-lg bg-[#E11D32] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                হ্যাঁ, রিসেট করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Preview Modal */}
      {previewDataUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal="true">
          <button
            type="button"
            onClick={() => setPreviewDataUrl(null)}
            aria-label="প্রিভিউ বন্ধ করুন"
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-[#E11D32] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewDataUrl}
            alt="ডিজাইন প্রিভিউ"
            className="max-h-[88vh] max-w-[92vw] rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
