// Dumps the selected node (or whole page) as a detailed JSON tree.
(async () => {
  function color(c) {
    if (!c) return null;
    if (c.type === "SOLID") return { type: "SOLID", hex: rgbToHex(c.color), a: c.opacity == null ? 1 : c.opacity };
    if (c.type && c.type.indexOf("GRADIENT") === 0) {
      return {
        type: c.type,
        stops: (c.gradientStops || []).map(s => ({ hex: rgbToHex(s.color), a: s.color.a, pos: s.position })),
      };
    }
    if (c.type === "IMAGE") return { type: "IMAGE", scaleMode: c.scaleMode };
    return { type: c.type };
  }
  function rgbToHex(c) {
    const h = v => Math.round(v * 255).toString(16).padStart(2, "0");
    return "#" + h(c.r) + h(c.g) + h(c.b);
  }
  function paintList(arr) {
    return (arr || []).map(p => {
      const o = color(p);
      if (o) o.visible = p.visible !== false;
      return o;
    }).filter(Boolean);
  }
  function effectsList(arr) {
    return (arr || []).map(e => ({
      type: e.type, visible: e.visible !== false, radius: e.radius,
      offset: e.offset ? { x: e.offset.x, y: e.offset.y } : null,
      spread: e.spread == null ? null : e.spread,
      color: e.color ? { hex: rgbToHex(e.color), a: e.color.a } : null,
    }));
  }
  function lineHeight(lh) {
    if (!lh || lh.unit === "AUTO") return "AUTO";
    return lh.value + lh.unit;
  }
  function node(n, depth) {
    if (depth > 40) return { name: n.name, type: n.type, truncated: true };
    const o = { name: n.name, type: n.type, visible: n.visible !== false };
    try { o.rect = { x: n.x, y: n.y, w: n.width, h: n.height }; } catch (e) {}
    try { if (n.absoluteBoundingBox) o.abs = { x: n.absoluteBoundingBox.x, y: n.absoluteBoundingBox.y, w: n.absoluteBoundingBox.width, h: n.absoluteBoundingBox.height }; } catch (e) {}
    try { if ("opacity" in n) o.opacity = n.opacity; } catch (e) {}
    try { if (n.fills && n.fills.length) o.fills = paintList(n.fills); } catch (e) {}
    try { if (n.strokes && n.strokes.length) { o.strokes = paintList(n.strokes); o.strokeWeight = n.strokeWeight; } } catch (e) {}
    try { if (n.effects && n.effects.length) o.effects = effectsList(n.effects); } catch (e) {}
    try { if ("cornerRadius" in n && typeof n.cornerRadius === "number") o.radius = n.cornerRadius; } catch (e) {}
    try { if (n.type === "TEXT") {
      o.characters = n.characters;
      o.font = { family: n.fontName && n.fontName.family, style: n.fontName && n.fontName.style };
      o.fontSize = n.fontSize;
      o.lineHeight = lineHeight(n.lineHeight);
      o.letterSpacing = n.letterSpacing ? (n.letterSpacing.value + n.letterSpacing.unit) : null;
      o.align = n.textAlignHorizontal;
      o.autoResize = n.textAutoResize;
    } } catch (e) {}
    try { if (n.type === "FRAME" || n.type === "COMPONENT" || n.type === "INSTANCE" || n.type === "SECTION") {
      o.layout = n.layoutMode;
      o.padding = { t: n.paddingTop, r: n.paddingRight, b: n.paddingBottom, l: n.paddingLeft };
      o.itemSpacing = n.itemSpacing;
      o.primaryAxisSizingMode = n.primaryAxisSizingMode;
      o.counterAxisSizingMode = n.counterAxisSizingMode;
      o.clipsContent = n.clipsContent;
    } } catch (e) {}
    try { if (n.type === "INSTANCE" && n.mainComponent) o.mainComponent = { name: n.mainComponent.name, id: n.mainComponent.id }; } catch (e) {}
    try { if (n.type === "COMPONENT_SET") o.variantGroupProperties = n.variantGroupProperties; } catch (e) {}
    try { if (n.type === "VECTOR") o.vectorPaths = (n.vectorPaths || []).map(p => p.data); } catch (e) {}
    const kids = n.children;
    if (kids && kids.length) o.children = kids.map(c => node(c, depth + 1));
    return o;
  }

  const sel = figma.currentPage.selection;
  const target = sel.length ? sel[0] : figma.currentPage;
  const data = { page: figma.currentPage.name, file: figma.root.name, root: node(target, 0) };
  figma.showUI(__html__, { width: 480, height: 320, visible: true });
  figma.ui.postMessage({ type: "json", name: target.name, json: JSON.stringify(data) });
  figma.ui.onmessage = (msg) => { if (msg && msg.type === "close") figma.closePlugin(); };
  figma.notify("Exported " + target.name);
})();
