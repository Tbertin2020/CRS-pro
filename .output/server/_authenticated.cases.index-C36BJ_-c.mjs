import { n as __toESM } from "./_runtime.mjs";
import { t as api } from "./_ssr/api-Dlr1H6bl.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "./_libs/@radix-ui/react-arrow+[...].mjs";
import { n as useAuth } from "./_ssr/auth-hGb6WvSJ.mjs";
import { t as Button } from "./_ssr/button-Bq5vK6RO.mjs";
import { g as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as Trash2, s as Plus } from "./_libs/lucide-react.mjs";
import { t as Badge } from "./_ssr/badge-D1Dupn2y.mjs";
import { a as TableHeader, i as TableHead, n as TableBody, o as TableRow, r as TableCell, t as Table } from "./_ssr/table-C0WYWEQX.mjs";
import { n as CardContent, t as Card } from "./_ssr/card-BXjpJ96D.mjs";
import { n as toast } from "./_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_authenticated.cases.index-C36BJ_-c.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var statusVariant = {
	open: "destructive",
	under_investigation: "default",
	referred: "secondary",
	closed: "outline"
};
function CasesPage() {
	const { user } = useAuth();
	const [rows, setRows] = (0, import_react.useState)(null);
	async function load() {
		setRows(await api("/cases"));
	}
	(0, import_react.useEffect)(() => {
		load().catch((e) => toast.error(e.message));
	}, []);
	async function del(id) {
		if (!confirm("Delete this case?")) return;
		try {
			await api(`/cases/${id}`, { method: "DELETE" });
			toast.success("Deleted");
			load();
		} catch (e) {
			toast.error(e.message);
		}
	}
	async function setStatus(id, status) {
		try {
			await api(`/cases/${id}/status`, {
				method: "PATCH",
				body: { status }
			});
			load();
		} catch (e) {
			toast.error(e.message);
		}
	}
	const canManage = user?.role !== "izu";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-semibold",
				children: "Cases"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: [rows?.length ?? 0, " case(s) in your scope."]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/cases/new",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-2 size-4" }), "New case"] })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
			className: "p-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Table, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Title" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Category" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Status" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Date" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Child" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Suspect" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, { children: "Location" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableHead, {
					className: "text-right",
					children: "Actions"
				})
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableBody, { children: [rows && rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableRow, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
				colSpan: 8,
				className: "py-10 text-center text-muted-foreground",
				children: "No cases yet."
			}) }), rows?.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "font-medium",
					children: r.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "capitalize",
					children: r.category.replaceAll("_", " ")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: canManage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: "rounded border bg-background px-2 py-1 text-xs",
					value: r.status,
					onChange: (e) => setStatus(r.id, e.target.value),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "open",
							children: "open"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "under_investigation",
							children: "under investigation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "referred",
							children: "referred"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "closed",
							children: "closed"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: statusVariant[r.status] ?? "default",
					children: r.status.replaceAll("_", " ")
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.occurred_on }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.child_name ?? "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, { children: r.suspect_name ?? "—" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TableCell, {
					className: "text-xs",
					children: [
						r.sector_name,
						" / ",
						r.cell_name
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TableCell, {
					className: "text-right",
					children: canManage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "icon",
						variant: "ghost",
						onClick: () => del(r.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
					})
				})
			] }, r.id))] })] })
		}) })]
	});
}
//#endregion
export { CasesPage as component };
