import { n as __toESM } from "./_runtime.mjs";
import { t as api } from "./_ssr/api-Dlr1H6bl.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { o as Printer, x as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as Route } from "./_authenticated.reports._id-zceauMa_.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.reports._id-IIThevP8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReportView() {
	const { id } = Route.useParams();
	const [r, setR] = (0, import_react.useState)(null);
	const [err, setErr] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		api(`/reports/${id}`).then(setR).catch((e) => setErr(e.message));
	}, [id]);
	if (err) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-destructive",
		children: err
	});
	if (!r) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-muted-foreground",
		children: "Loading…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "no-print flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/reports",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "mr-2 size-4" }), "Back"]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => window.print(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "mr-2 size-4" }), "Print / Save PDF"]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "rounded-lg border bg-card p-8 print:border-0 print:p-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "border-b pb-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-wider text-muted-foreground",
							children: "National Child Development Agency · Child Right System"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-bold",
							children: r.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 text-sm text-muted-foreground",
							children: [
								"Period: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.period_start }),
								" → ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.period_end }),
								" · Location: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [r.sector_name, r.cell_name ? ` / ${r.cell_name}` : ""] }),
								" · Author: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: r.author })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: "Cases recorded in period"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-3xl font-bold",
						children: r.cases_count
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-base font-semibold",
						children: "Summary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 whitespace-pre-wrap text-sm leading-relaxed",
						children: r.summary
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "mt-10 grid grid-cols-2 gap-8 border-t pt-6 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-10",
						children: "Prepared by"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t pt-1",
						children: r.author
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-10",
						children: "Approved by"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "border-t pt-1",
						children: "_____________________"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 text-right text-xs text-muted-foreground",
					children: ["Generated ", new Date(r.created_at).toLocaleString()]
				})
			]
		})]
	});
}
//#endregion
export { ReportView as component };
