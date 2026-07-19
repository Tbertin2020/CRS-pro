import { n as __toESM } from "../_runtime.mjs";
import { t as api } from "./api-Dlr1H6bl.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as Button } from "./button-Bq5vK6RO.mjs";
import { _ as useNavigate, g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Label, t as Input } from "./label-B7oQAA24.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-Dg1urBTx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-DVUJO3S-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function RegisterPage() {
	const nav = useNavigate();
	const [locs, setLocs] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		full_name: "",
		username: "",
		email: "",
		phone: "",
		password: "",
		role: "izu",
		sector_id: "",
		cell_id: ""
	});
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		api("/locations", { auth: false }).then(setLocs).catch(() => {});
	}, []);
	const cells = (0, import_react.useMemo)(() => locs && form.sector_id ? locs.cells.filter((c) => c.sector_id === Number(form.sector_id)) : [], [locs, form.sector_id]);
	async function onSubmit(e) {
		e.preventDefault();
		setBusy(true);
		try {
			await api("/auth/register", {
				method: "POST",
				auth: false,
				body: {
					...form,
					sector_id: form.sector_id ? Number(form.sector_id) : null,
					cell_id: form.role === "izu" && form.cell_id ? Number(form.cell_id) : null
				}
			});
			toast.success("Account created — wait for approval before signing in.");
			nav({ to: "/login" });
		} catch (err) {
			toast.error(err.message ?? "Registration failed");
		} finally {
			setBusy(false);
		}
	}
	const set = (k) => (v) => setForm((f) => ({
		...f,
		[k]: v
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hidden lg:flex lg:w-1/2 relative bg-muted items-center justify-center p-12 overflow-hidden border-r",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-black/45 z-10" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/children_register.png",
					alt: "Children Rights",
					className: "absolute inset-0 w-full h-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-20 max-w-md text-white text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-bold tracking-tight",
						children: "Join the IZU Network"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg text-slate-200",
						children: "Help monitor, report, and safeguard child safety and welfare in your community."
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8 bg-muted/20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "w-full max-w-lg rounded-lg border bg-card p-6 shadow-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold tracking-tight",
						children: "Create IZU account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Your account will be reviewed before activation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Full name",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.full_name,
									onChange: (e) => set("full_name")(e.target.value),
									required: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Username",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.username,
									onChange: (e) => set("username")(e.target.value),
									required: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									value: form.email,
									onChange: (e) => set("email")(e.target.value),
									required: true
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: form.phone,
									onChange: (e) => set("phone")(e.target.value)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Password",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "password",
									value: form.password,
									onChange: (e) => set("password")(e.target.value),
									required: true,
									minLength: 6
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Role",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.role,
									onValueChange: (v) => setForm((f) => ({
										...f,
										role: v,
										cell_id: v === "sizu" ? "" : f.cell_id
									})),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "izu",
										children: "IZU (Cell)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "sizu",
										children: "SIZU (Sector)"
									})] })]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Sector",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.sector_id,
									onValueChange: (v) => setForm((f) => ({
										...f,
										sector_id: v,
										cell_id: ""
									})),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose sector" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: locs?.sectors.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: String(s.id),
										children: s.name
									}, s.id)) })]
								})
							}),
							form.role === "izu" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Cell",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: form.cell_id,
									onValueChange: set("cell_id"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Choose cell" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: cells.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: String(c.id),
										children: c.name
									}, c.id)) })]
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						className: "mt-6 w-full",
						disabled: busy,
						children: busy ? "Submitting…" : "Create account"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 text-center text-sm text-muted-foreground",
						children: ["Already have an account? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "text-primary hover:underline font-medium",
							children: "Sign in"
						})]
					})
				]
			})
		})]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-1.5",
		children
	})] });
}
//#endregion
export { RegisterPage as component };
