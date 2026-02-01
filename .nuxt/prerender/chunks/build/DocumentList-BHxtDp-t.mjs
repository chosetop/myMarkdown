import { _ as __nuxt_component_0 } from './nuxt-link-B0OC4nal.mjs';
import { defineComponent, mergeProps, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, useSSRContext } from 'file://C:/Users/%E7%BD%97%E6%B3%BD%E9%91%AB/Desktop/myMarkdown/node_modules/vue/index.mjs';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from 'file://C:/Users/%E7%BD%97%E6%B3%BD%E9%91%AB/Desktop/myMarkdown/node_modules/vue/server-renderer/index.mjs';
import { _ as _export_sfc } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "DocumentList",
  __ssrInlineRender: true,
  props: {
    docs: {}
  },
  setup(__props) {
    const formatDate = (date) => {
      if (!date) return "";
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "article-list" }, _attrs))} data-v-c9698867><!--[-->`);
      ssrRenderList(__props.docs, (article) => {
        _push(`<div class="article-card-wrapper" data-v-c9698867>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: article._path,
          class: "article-card"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="card-content" data-v-c9698867${_scopeId}><div class="card-meta" data-v-c9698867${_scopeId}>`);
              if (article.date) {
                _push2(`<span class="date" data-v-c9698867${_scopeId}>${ssrInterpolate(formatDate(article.date))}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`<span class="read-more" data-v-c9698867${_scopeId}>Read Article \u2192</span></div><h3 class="card-title" data-v-c9698867${_scopeId}>${ssrInterpolate(article.title)}</h3><p class="card-desc" data-v-c9698867${_scopeId}>${ssrInterpolate(article.description)}</p></div><div class="card-bg-decoration" data-v-c9698867${_scopeId}></div>`);
            } else {
              return [
                createVNode("div", { class: "card-content" }, [
                  createVNode("div", { class: "card-meta" }, [
                    article.date ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "date"
                    }, toDisplayString(formatDate(article.date)), 1)) : createCommentVNode("", true),
                    createVNode("span", { class: "read-more" }, "Read Article \u2192")
                  ]),
                  createVNode("h3", { class: "card-title" }, toDisplayString(article.title), 1),
                  createVNode("p", { class: "card-desc" }, toDisplayString(article.description), 1)
                ]),
                createVNode("div", { class: "card-bg-decoration" })
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</div>`);
      });
      _push(`<!--]-->`);
      if (((_a = __props.docs) == null ? void 0 : _a.length) === 0) {
        _push(`<div class="empty-state" data-v-c9698867><span class="icon" data-v-c9698867>\u{1F4ED}</span><p data-v-c9698867>\u6682\u65E0\u6587\u6863</p></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DocumentList.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const __nuxt_component_3 = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-c9698867"]]);

export { __nuxt_component_3 as _ };
//# sourceMappingURL=DocumentList-BHxtDp-t.mjs.map
