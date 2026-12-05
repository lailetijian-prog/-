// 美团 12.70.x 底部「小团」入口定点净化
const body = typeof $response !== "undefined" && $response ? $response.body : "";
if (typeof body !== "string" || !body) {
  $done({});
} else {
  try {
    const root = JSON.parse(body);
    let removed = 0;
    const found = [];

    function walk(node) {
      if (!node || typeof node !== "object") return;

      if (Array.isArray(node)) {
        for (let i = node.length - 1; i >= 0; i--) {
          const item = node[i];
          if (item && typeof item === "object" && !Array.isArray(item) &&
              String(item.tabName || "").toLowerCase() === "xiaotuan") {
            found.push(item.tabName);
            node.splice(i, 1);
            removed++;
          } else {
            walk(item);
          }
        }
        return;
      }

      Object.keys(node).forEach(key => walk(node[key]));
    }

    walk(root);
    console.log("[Meituan Tab] removed xiaotuan tabs: " + removed);

    if (removed > 0) {
      $done({ body: JSON.stringify(root) });
    } else {
      console.log("[Meituan Tab] no tabName=xiaotuan found; response schema may have changed");
      $done({});
    }
  } catch (e) {
    console.log("[Meituan Tab] JSON parse/error: " + e);
    $done({});
  }
}
