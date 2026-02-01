import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
import { useSSRContext } from "vue";
import { _ as _export_sfc } from "../server.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/hookable/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/unctx/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/radix3/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/defu/dist/defu.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/ufo/dist/index.mjs";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<blockquote${ssrRenderAttrs(_attrs)}>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</blockquote>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseBlockquote.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ProseBlockquote = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  ProseBlockquote as default
};
//# sourceMappingURL=ProseBlockquote-D9Xa8fwU.js.map
