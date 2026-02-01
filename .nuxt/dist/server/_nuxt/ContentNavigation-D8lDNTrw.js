import { toRef, isRef, defineComponent, useSlots, toRefs, computed, h, useSSRContext } from "vue";
import { hash } from "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/ohash/dist/index.mjs";
import { a as useContentDisabled, u as useAsyncData } from "./query-x1G3DcJD.js";
import { f as fetchContentNavigation } from "./navigation-DMbkYHOd.js";
import { b as useNuxtApp } from "../server.mjs";
import { _ as __nuxt_component_0 } from "./nuxt-link-B0OC4nal.js";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/perfect-debounce/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/hookable/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/ufo/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/klona/dist/index.mjs";
import "./preview-DMXGGCAd.js";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/cookie-es/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/h3/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/destr/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/nuxt/node_modules/ohash/dist/index.mjs";
import "ofetch";
import "#internal/nuxt/paths";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/unctx/dist/index.mjs";
import "vue-router";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/radix3/dist/index.mjs";
import "C:/Users/罗泽鑫/Desktop/myMarkdown/node_modules/defu/dist/defu.mjs";
import "vue/server-renderer";
const useStateKeyPrefix = "$s";
function useState(...args) {
  const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
  if (typeof args[0] !== "string") {
    args.unshift(autoKey);
  }
  const [_key, init] = args;
  if (!_key || typeof _key !== "string") {
    throw new TypeError("[nuxt] [useState] key must be a string: " + _key);
  }
  if (init !== void 0 && typeof init !== "function") {
    throw new Error("[nuxt] [useState] init must be a function: " + init);
  }
  const key = useStateKeyPrefix + _key;
  const nuxtApp = useNuxtApp();
  const state = toRef(nuxtApp.payload.state, key);
  if (state.value === void 0 && init) {
    const initialValue = init();
    if (isRef(initialValue)) {
      nuxtApp.payload.state[key] = initialValue;
      return initialValue;
    }
    state.value = initialValue;
  }
  return state;
}
const ContentNavigation = defineComponent({
  name: "ContentNavigation",
  props: {
    /**
     * A query to be passed to `fetchContentNavigation()`.
     */
    query: {
      type: Object,
      required: false,
      default: void 0
    }
  },
  async setup(props) {
    const {
      query
    } = toRefs(props);
    const queryBuilder = computed(() => {
      var _a;
      if (typeof ((_a = query.value) == null ? void 0 : _a.params) === "function") {
        return query.value.params();
      }
      return query.value;
    });
    if (!queryBuilder.value && useState("dd-navigation").value) {
      const { navigation: navigation2 } = useContentDisabled();
      return { navigation: navigation2 };
    }
    const { data: navigation } = await useAsyncData(
      `content-navigation-${hash(queryBuilder.value)}`,
      () => fetchContentNavigation(queryBuilder.value)
    );
    return { navigation };
  },
  /**
   * Navigation empty fallback
   * @slot empty
   */
  render(ctx) {
    const slots = useSlots();
    const { navigation } = ctx;
    const renderLink = (link) => h(__nuxt_component_0, { to: link._path }, () => link.title);
    const renderLinks = (data, level) => h(
      "ul",
      level ? { "data-level": level } : null,
      data.map((link) => {
        if (link.children) {
          return h("li", null, [renderLink(link), renderLinks(link.children, level + 1)]);
        }
        return h("li", null, renderLink(link));
      })
    );
    const defaultNode = (data) => renderLinks(data, 0);
    return (slots == null ? void 0 : slots.default) ? slots.default({ navigation, ...this.$attrs }) : defaultNode(navigation);
  }
});
const _sfc_main = ContentNavigation;
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/@nuxt/content/dist/runtime/components/ContentNavigation.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=ContentNavigation-D8lDNTrw.js.map
