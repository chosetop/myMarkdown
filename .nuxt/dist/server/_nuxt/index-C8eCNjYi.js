import { _ as __nuxt_component_3 } from "./DocumentList-BHxtDp-t.js";
import { defineComponent, withAsyncContext, computed, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from "vue/server-renderer";
import { u as useAsyncData } from "./query-x1G3DcJD.js";
import { f as fetchContentNavigation } from "./navigation-DMbkYHOd.js";
import { u as useHead } from "./v3-Bxy3oojv.js";
import { _ as _export_sfc } from "../server.mjs";
import "./nuxt-link-B0OC4nal.js";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/ufo/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/perfect-debounce/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/hookable/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/ohash/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/klona/dist/index.mjs";
import "./preview-DMXGGCAd.js";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/h3/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/destr/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/ohash/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/@unhead/vue/dist/index.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/unctx/dist/index.mjs";
import "vue-router";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/radix3/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/defu/dist/defu.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: navigation, pending, error } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(
      "home-navigation",
      () => fetchContentNavigation()
    )), __temp = await __temp, __restore(), __temp);
    const books = computed(() => {
      if (!navigation.value) return [];
      return navigation.value.filter((item) => item._path !== "/");
    });
    useHead({
      title: "Home - Documentation",
      meta: [
        { name: "description", content: "Personal Markdown Documentation Site" }
      ]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_DocumentList = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "home-page" }, _attrs))} data-v-fcbac1f7><div class="hero-section" data-v-fcbac1f7><h1 class="hero-title" data-v-fcbac1f7>Documentation</h1><p class="hero-subtitle" data-v-fcbac1f7>Explore guides, references, and technical notes.</p></div>`);
      if (unref(pending)) {
        _push(`<div class="loading-state" data-v-fcbac1f7><div class="spinner" data-v-fcbac1f7></div></div>`);
      } else if (unref(error)) {
        _push(`<div class="error-state" data-v-fcbac1f7>${ssrInterpolate(unref(error).message)}</div>`);
      } else {
        _push(ssrRenderComponent(_component_DocumentList, { docs: unref(books) }, null, _parent));
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fcbac1f7"]]);
export {
  index as default
};
//# sourceMappingURL=index-C8eCNjYi.js.map
