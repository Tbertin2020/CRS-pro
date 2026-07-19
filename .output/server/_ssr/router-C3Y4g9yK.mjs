import { n as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import { t as AuthProvider } from "./auth-hGb6WvSJ.mjs";
import { c as HeadContent, d as createRouter, f as Outlet, g as Link, h as createRootRouteWithContext, m as createFileRoute, p as lazyRouteComponent, s as Scripts, v as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as Route$15 } from "../_authenticated.reports._id-zceauMa_.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-C3Y4g9yK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-Bp9HzuZC.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: error.message
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$14 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Child Right System" },
			{
				name: "description",
				content: "Monitor and report child rights abuse cases across cells, sectors, and the NCDA."
			}
		],
		links: [{
			rel: "stylesheet",
			href: styles_default
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$14.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
			richColors: true,
			position: "top-right"
		})] })
	});
}
var $$splitComponentImporter$13 = () => import("./register-DVUJO3S-.mjs");
var Route$13 = createFileRoute("/register")({
	head: () => ({ meta: [{ title: "Create account — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./login-B7dQFDze.mjs");
var Route$12 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("../_authenticated-zl7rMHLw.mjs");
var Route$11 = createFileRoute("/_authenticated")({ component: lazyRouteComponent($$splitComponentImporter$11, "component") });
var $$splitComponentImporter$10 = () => import("./routes-Bz5jT0RK.mjs");
var Route$10 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Child Right System — NCDA" }, {
		name: "description",
		content: "Track, report, and manage child-rights abuse cases across Rwanda's IZU network."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("../_authenticated.suspects-B_9egyoP.mjs");
var Route$9 = createFileRoute("/_authenticated/suspects")({
	head: () => ({ meta: [{ title: "Suspects — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("../_authenticated.reports-SgqIxfBr.mjs");
var Route$8 = createFileRoute("/_authenticated/reports")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
var $$splitComponentImporter$7 = () => import("../_authenticated.izus-Df04tq2L.mjs");
var Route$7 = createFileRoute("/_authenticated/izus")({
	head: () => ({ meta: [{ title: "IZU accounts — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("../_authenticated.dashboard-D63CCP25.mjs");
var Route$6 = createFileRoute("/_authenticated/dashboard")({
	head: () => ({ meta: [{ title: "Dashboard — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("../_authenticated.children-BDhW7bKQ.mjs");
var Route$5 = createFileRoute("/_authenticated/children")({
	head: () => ({ meta: [{ title: "Children — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("../_authenticated.cases-C3vgph0c.mjs");
var Route$4 = createFileRoute("/_authenticated/cases")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("../_authenticated.reports.index-CqOJ9L06.mjs");
var Route$3 = createFileRoute("/_authenticated/reports/")({
	head: () => ({ meta: [{ title: "Reports — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("../_authenticated.cases.index-C36BJ_-c.mjs");
var Route$2 = createFileRoute("/_authenticated/cases/")({
	head: () => ({ meta: [{ title: "Cases — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_authenticated.reports.new-C0ackt5G.mjs");
var Route$1 = createFileRoute("/_authenticated/reports/new")({
	head: () => ({ meta: [{ title: "New report — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_authenticated.cases.new-DAv0Ac5m.mjs");
var Route = createFileRoute("/_authenticated/cases/new")({
	head: () => ({ meta: [{ title: "New case — CRS" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var RegisterRoute = Route$13.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$14
});
var LoginRoute = Route$12.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$14
});
var AuthenticatedRoute = Route$11.update({
	id: "/_authenticated",
	getParentRoute: () => Route$14
});
var IndexRoute = Route$10.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$14
});
var AuthenticatedSuspectsRoute = Route$9.update({
	id: "/suspects",
	path: "/suspects",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedReportsRoute = Route$8.update({
	id: "/reports",
	path: "/reports",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedIzusRoute = Route$7.update({
	id: "/izus",
	path: "/izus",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedDashboardRoute = Route$6.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedChildrenRoute = Route$5.update({
	id: "/children",
	path: "/children",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedCasesRoute = Route$4.update({
	id: "/cases",
	path: "/cases",
	getParentRoute: () => AuthenticatedRoute
});
var AuthenticatedReportsIndexRoute = Route$3.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedReportsRoute
});
var AuthenticatedCasesIndexRoute = Route$2.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedCasesRoute
});
var AuthenticatedReportsNewRoute = Route$1.update({
	id: "/new",
	path: "/new",
	getParentRoute: () => AuthenticatedReportsRoute
});
var AuthenticatedReportsIdRoute = Route$15.update({
	id: "/$id",
	path: "/$id",
	getParentRoute: () => AuthenticatedReportsRoute
});
var AuthenticatedCasesRouteChildren = {
	AuthenticatedCasesNewRoute: Route.update({
		id: "/new",
		path: "/new",
		getParentRoute: () => AuthenticatedCasesRoute
	}),
	AuthenticatedCasesIndexRoute
};
var AuthenticatedCasesRouteWithChildren = AuthenticatedCasesRoute._addFileChildren(AuthenticatedCasesRouteChildren);
var AuthenticatedReportsRouteChildren = {
	AuthenticatedReportsIdRoute,
	AuthenticatedReportsNewRoute,
	AuthenticatedReportsIndexRoute
};
var AuthenticatedRouteChildren = {
	AuthenticatedCasesRoute: AuthenticatedCasesRouteWithChildren,
	AuthenticatedChildrenRoute,
	AuthenticatedDashboardRoute,
	AuthenticatedIzusRoute,
	AuthenticatedReportsRoute: AuthenticatedReportsRoute._addFileChildren(AuthenticatedReportsRouteChildren),
	AuthenticatedSuspectsRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRoute: AuthenticatedRoute._addFileChildren(AuthenticatedRouteChildren),
	LoginRoute,
	RegisterRoute
};
var routeTree = Route$14._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
