(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [36228], {
        743581: t => {
            t.exports = {
                "css-value-copyright-transition-params": ".6s 0s cubic-bezier(.4, .01, .22, 1)",
                "css-value-copyright-transition-params-half-time": ".3s 0s cubic-bezier(.4, .01, .22, 1)",
                label: "label-viu2QKQw",
                logoWrap: "logoWrap-viu2QKQw",
                svgTextWrap: "svgTextWrap-viu2QKQw",
                expandedWithTransition: "expandedWithTransition-viu2QKQw",
                expandedByClick: "expandedByClick-viu2QKQw",
                start: "start-viu2QKQw",
                end: "end-viu2QKQw",
                snap: "snap-viu2QKQw",
                top: "top-viu2QKQw",
                bottom: "bottom-viu2QKQw",
                expanded: "expanded-viu2QKQw",
                label__link: "label__link-viu2QKQw"
            }
        },
        703094: (t, i, e) => {
            "use strict";
            e.r(i), e.d(i, {
                getTradingViewCopyrightData: () => v
            });
            var a = e(427072),
                h = e(743581),
                r = e(604140),
                s = e(626338);

            function v(t, i) {
                return { ...{
                        icon: r,
                        svgText: s
                    },
                    theme: h,
                    url: (0, a.getLocalizedTvHostWithUtm)(t, i)
                }
            }
        },
        427072: (t, i, e) => {
            "use strict";
            e.d(i, {
                getLocalizedTvHostWithUtm: () => r
            });
            var a = e(133887),
                h = e(283834);

            function r(t, i) {
                const e = (0, a.getTVHostFromLocale)(t || "en"),
                    r = i ? (0, h.buildUtmQueryString)(i) : "";
                return `https://${e}${r?"?"+r:""}`
            }
        },
        133887: (t, i, e) => {
            "use strict";

            function a(t) {
                return ({
                    ar_AE: "ar",
                    de_DE: "de",
                    en: "www",
                    es: "es",
                    ca_ES: "es",
                    fr: "fr",
                    he_IL: "il",
                    id: "id",
                    in: "in",
                    it: "it",
                    ja: "jp",
                    kr: "kr",
                    ms_MY: "my",
                    pl: "pl",
                    br: "br",
                    ru: "ru",
                    th_TH: "th",
                    tr: "tr",
                    uk: "uk",
                    vi_VN: "vn",
                    zh_CN: "cn",
                    zh_TW: "tw"
                }[t] || "www") + ".tradingview.com"
            }
            e.d(i, {
                getTVHostFromLocale: () => a
            })
        },
        626338: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 89 19" width="89" height="19"><path fill="#131722" d="M67.25 4.9c0 .73-.6 1.32-1.37 1.32-.73 0-1.36-.59-1.36-1.31 0-.72.63-1.31 1.36-1.31.76 0 1.37.59 1.37 1.3ZM66.98 15h-2.2V6.96h2.2V15ZM33.52 6.24c.77 0 1.37-.59 1.37-1.3 0-.73-.6-1.32-1.37-1.32-.73 0-1.35.59-1.35 1.31 0 .72.62 1.31 1.35 1.31ZM32.39 15h2.2V6.96h-2.2V15ZM5.15 15h-2.2V6.22H0v-2.2h8.1v2.2H5.15V15ZM10.3 15l-2.2.01V6.96h2.2v1.39c.27-.74 1-1.3 1.86-1.3h.03c.22 0 .44 0 .7.07v2.1c-.34-.1-.62-.15-.98-.15-1 0-1.6.74-1.6 1.99V15ZM38.27 15h-2.2V6.97l2.2-.01v.73c.43-.6 1.13-.89 2.14-.89 1.89 0 3.01 1.33 3.01 3.28V15h-2.2v-4.36c0-1.09-.42-1.96-1.3-1.96-1 0-1.65.68-1.65 2.13V15ZM59.47 15l4.57-10.99h-2.58l-2.94 7.73-3.32-7.73h-2.57L57.26 15h2.21ZM86.45 15h-2.16l-1.48-4.54L81.33 15h-2.15l-2.63-8.04h2.31l1.5 5.18 1.6-5.18h1.67l1.62 5.18 1.48-5.18h2.33L86.45 15ZM16.87 15.23c1.12 0 1.9-.56 2.27-1.08v.9h2.2v-8.1h-2.2v.92a2.78 2.78 0 0 0-2.27-1.09c-2.15 0-3.8 1.94-3.8 4.23 0 2.28 1.65 4.22 3.8 4.22Zm.47-2.02c-1.23 0-2.04-.92-2.04-2.2 0-1.28.8-2.2 2.04-2.2 1.23 0 2.04.92 2.04 2.2 0 1.28-.81 2.2-2.04 2.2ZM28.7 14.15a2.78 2.78 0 0 1-2.26 1.08c-2.16 0-3.8-1.94-3.8-4.22 0-2.29 1.64-4.23 3.8-4.23 1.11 0 1.9.57 2.27 1.09V4.02h2.2v11.03h-2.2v-.9ZM24.88 11c0 1.28.8 2.2 2.04 2.2 1.23 0 2.04-.92 2.04-2.2 0-1.28-.81-2.2-2.04-2.2s-2.04.92-2.04 2.2ZM48.75 18.6c2.47 0 4.25-1.26 4.25-4.18V6.96h-2.21v.9a2.65 2.65 0 0 0-2.25-1.08c-2.13 0-3.83 1.81-3.83 4.1 0 2.26 1.7 4.17 3.83 4.17a2.8 2.8 0 0 0 2.25-1.16v.55c0 1.3-.76 2.22-2.08 2.22-.9 0-1.81-.31-2.52-1l-1.22 1.64c.93.9 2.37 1.3 3.78 1.3Zm.26-5.65a2.02 2.02 0 0 1-2.06-2.07c0-1.25.94-2.08 2.05-2.08 1.12 0 2.06.83 2.06 2.08 0 1.23-.94 2.07-2.05 2.07ZM76.39 13.38a4.4 4.4 0 0 1-3.76 1.81c-2.41 0-4.29-1.67-4.29-4.22 0-2.4 1.8-4.23 4.26-4.23 2.12 0 3.98 1.34 3.98 3.98v.12c0 .19.01.44-.03.72H70.5c.13 1.08 1.09 1.6 2.16 1.6a2.4 2.4 0 0 0 2.09-1.01l1.65 1.23Zm-3.86-4.8c-.82 0-1.74.41-1.95 1.4h3.78c-.19-.97-1-1.4-1.83-1.4Z"/></svg>'
        },
        604140: t => {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 11" width="22" height="11"><path fill="#131722" d="M9 0H0v4h5v7h4V0Zm8 11h-5l4.5-11h5L17 11Zm-5-7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>'
        }
    }
]);