import { n as __toESM } from "./_runtime.mjs";
import { t as api } from "./_ssr/api-Dlr1H6bl.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./_ssr/auth-hGb6WvSJ.mjs";
import { b as Baby, d as FileText, m as CircleAlert, n as UsersRound, p as CircleCheck, r as UserX, u as FolderOpen } from "./_libs/lucide-react.mjs";
import { i as CardTitle, n as CardContent, r as CardHeader, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.dashboard-D63CCP25.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Dashboard() {
	const { user } = useAuth();
	const [s, setS] = (0, import_react.useState)(null);
	const [err, setErr] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		api("/stats").then(setS).catch((e) => setErr(e.message));
	}, []);
	if (err) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive",
		children: err
	});
	if (!s) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "text-muted-foreground",
		children: "Loading…"
	});
	const t = s.totals;
	const cards = [
		{
			t: "Total cases",
			v: t.totalCases,
			icon: FolderOpen
		},
		{
			t: "Open",
			v: t.openCases,
			icon: CircleAlert
		},
		{
			t: "Closed",
			v: t.closedCases,
			icon: CircleCheck
		},
		{
			t: "Reports",
			v: t.reports,
			icon: FileText
		},
		{
			t: "Children",
			v: t.children,
			icon: Baby
		},
		{
			t: "Suspects",
			v: t.suspects,
			icon: UserX
		}
	];
	if (user?.role !== "izu") cards.push({
		t: "Pending accounts",
		v: t.pendingUsers,
		icon: UsersRound
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Dashboard"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [
					"Overview scoped to your ",
					user?.role === "izu" ? "cell" : user?.role === "sizu" ? "sector" : "entire system",
					"."
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
				children: cards.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardHeader, {
					className: "flex flex-row items-center justify-between pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "text-sm font-medium text-muted-foreground",
						children: c.t
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "size-4 text-muted-foreground" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-3xl font-semibold",
					children: c.v
				}) })] }, c.t))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cases by category" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: s.byCategory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No data yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: s.byCategory.map((r) => {
						const max = Math.max(...s.byCategory.map((x) => x.n), 1);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1 flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "capitalize",
								children: r.category.replaceAll("_", " ")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-medium",
								children: r.n
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2 overflow-hidden rounded bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-primary",
								style: { width: `${r.n / max * 100}%` }
							})
						})] }, r.category);
					})
				}) })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Cases by month" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: s.byMonth.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "No data yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-40 items-end gap-2",
					children: s.byMonth.map((r) => {
						const max = Math.max(...s.byMonth.map((x) => x.n), 1);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-full rounded-t bg-primary",
								style: { height: `${r.n / max * 100}%` },
								title: `${r.n} cases`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-[10px] text-muted-foreground",
								children: r.month.slice(5)
							})]
						}, r.month);
					})
				}) })] })]
			})
		]
	});
}
//#endregion
export { Dashboard as component };
