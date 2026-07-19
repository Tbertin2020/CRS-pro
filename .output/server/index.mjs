globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/badge-B2mp-wb2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"321-RzMUo0zPt+9PTevAP7OLmIsfHgQ\"",
		"mtime": "2026-07-19T09:24:23.644Z",
		"size": 801,
		"path": "../public/assets/badge-B2mp-wb2.js"
	},
	"/children_login.png": {
		"type": "image/png",
		"etag": "\"66fed-Vosdh7SzHJRwbICH3Gk8OXmeHWQ\"",
		"mtime": "2026-07-19T09:13:23.959Z",
		"size": 421869,
		"path": "../public/children_login.png"
	},
	"/children_register.png": {
		"type": "image/png",
		"etag": "\"6812e-m7mfMuW/wDGonwWJHl0yGLcwOes\"",
		"mtime": "2026-07-19T09:23:15.153Z",
		"size": 426286,
		"path": "../public/children_register.png"
	},
	"/assets/card-2XLQ4Sqm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"41c-EIHf7MpxGEMswQnbNlpJd7eyhd4\"",
		"mtime": "2026-07-19T09:24:23.648Z",
		"size": 1052,
		"path": "../public/assets/card-2XLQ4Sqm.js"
	},
	"/assets/file-text-ZyrQALT9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"181-kTLQI5MCNTntekNWsJv0H7U9GI8\"",
		"mtime": "2026-07-19T09:24:23.652Z",
		"size": 385,
		"path": "../public/assets/file-text-ZyrQALT9.js"
	},
	"/assets/circle-check-BMmbSs6l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-Tr/tvl1HqZ187ylYAWhDdazeiek\"",
		"mtime": "2026-07-19T09:24:23.650Z",
		"size": 178,
		"path": "../public/assets/circle-check-BMmbSs6l.js"
	},
	"/assets/createLucideIcon-DeQrcgrh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab-cR1PODv03KUfJz4HloEEypYngbs\"",
		"mtime": "2026-07-19T09:24:23.651Z",
		"size": 1195,
		"path": "../public/assets/createLucideIcon-DeQrcgrh.js"
	},
	"/assets/jsx-runtime-bzQ4Vb5N.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20d8-vMfP+4a4ykIjbw4InHkj3E5HWt0\"",
		"mtime": "2026-07-19T09:24:23.653Z",
		"size": 8408,
		"path": "../public/assets/jsx-runtime-bzQ4Vb5N.js"
	},
	"/assets/button-Cyyijwvo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"100d-EbdAklZ563L883fGYLEhetulzAY\"",
		"mtime": "2026-07-19T09:24:23.646Z",
		"size": 4109,
		"path": "../public/assets/button-Cyyijwvo.js"
	},
	"/assets/index-CyvzPSba.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"564b9-l/bEybUufxQF5tYZXtjA+JD++2U\"",
		"mtime": "2026-07-19T09:24:23.618Z",
		"size": 353465,
		"path": "../public/assets/index-CyvzPSba.js"
	},
	"/assets/label-FUShghUB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"640-TY/+GmyS12SPy1hkaICmBNWTQ+s\"",
		"mtime": "2026-07-19T09:24:23.655Z",
		"size": 1600,
		"path": "../public/assets/label-FUShghUB.js"
	},
	"/assets/plus-psvog1OK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-2H/bO/eVWNBX5A0ZChn5t+59CVA\"",
		"mtime": "2026-07-19T09:24:23.657Z",
		"size": 153,
		"path": "../public/assets/plus-psvog1OK.js"
	},
	"/assets/react-dom-DUKFG4MT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dda-2jwqka4uWIJMCW44vChkyRB+fA4\"",
		"mtime": "2026-07-19T09:24:23.658Z",
		"size": 3546,
		"path": "../public/assets/react-dom-DUKFG4MT.js"
	},
	"/assets/register-B4ea1hrt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"111d-ABFdLAmp/obz4Z6PeY090yh0W6I\"",
		"mtime": "2026-07-19T09:24:23.661Z",
		"size": 4381,
		"path": "../public/assets/register-B4ea1hrt.js"
	},
	"/assets/login-AAf4cAZA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"94c-MAxsZVhi8v2m3cAwWKG7s9C2qCk\"",
		"mtime": "2026-07-19T09:24:23.656Z",
		"size": 2380,
		"path": "../public/assets/login-AAf4cAZA.js"
	},
	"/assets/routes-DjSGQIvt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6d-sE8QUtwbSVKIekHPe5GVQxnK1DU\"",
		"mtime": "2026-07-19T09:24:23.662Z",
		"size": 3693,
		"path": "../public/assets/routes-DjSGQIvt.js"
	},
	"/assets/styles-Bp9HzuZC.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"134f5-W7DTtVME5aeEm8kuHw4AVexlNj4\"",
		"mtime": "2026-07-19T09:24:23.677Z",
		"size": 79093,
		"path": "../public/assets/styles-Bp9HzuZC.css"
	},
	"/assets/trash-2-9NSvvqgr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7b1-YdZOcDmb1mLFg7G3bOaHjN9EYxI\"",
		"mtime": "2026-07-19T09:24:23.669Z",
		"size": 1969,
		"path": "../public/assets/trash-2-9NSvvqgr.js"
	},
	"/assets/shield-gJsHrqqo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"110-XIYGRXHx71qUo14UcQ2snHpkqMk\"",
		"mtime": "2026-07-19T09:24:23.664Z",
		"size": 272,
		"path": "../public/assets/shield-gJsHrqqo.js"
	},
	"/assets/users-round-CG2-DMS8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"437-1Fs/RxQ6FcpmR9Paa6NTDzSfa7k\"",
		"mtime": "2026-07-19T09:24:23.673Z",
		"size": 1079,
		"path": "../public/assets/users-round-CG2-DMS8.js"
	},
	"/assets/textarea-h9sk1H2c.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"207-7JXNFzBEKgpnNFOB+sIEVA3ooSA\"",
		"mtime": "2026-07-19T09:24:23.667Z",
		"size": 519,
		"path": "../public/assets/textarea-h9sk1H2c.js"
	},
	"/assets/utils-B6KiDbIe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a7d-iNkBSvaSyIjvZOzWoTvEa49qwcI\"",
		"mtime": "2026-07-19T09:24:23.674Z",
		"size": 27261,
		"path": "../public/assets/utils-B6KiDbIe.js"
	},
	"/assets/select-BtUFQjHt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"128ed-RUmH8wvEFb2poZM8mFPEFbaTT9I\"",
		"mtime": "2026-07-19T09:24:23.662Z",
		"size": 76013,
		"path": "../public/assets/select-BtUFQjHt.js"
	},
	"/children_hero.png": {
		"type": "image/png",
		"etag": "\"c9a95-WaTVtOZ1pe3ptfUpn0gUhLhiQno\"",
		"mtime": "2026-07-19T09:13:10.881Z",
		"size": 826005,
		"path": "../public/children_hero.png"
	},
	"/assets/useStore-DWhJx06P.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4875-x2ERzopQ0r1+tbssHe5yhq/eRko\"",
		"mtime": "2026-07-19T09:24:23.669Z",
		"size": 18549,
		"path": "../public/assets/useStore-DWhJx06P.js"
	},
	"/assets/_authenticated-DRz3BTXv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc8-ti8q1SuEb+CNSPJL0pI/DrahfT0\"",
		"mtime": "2026-07-19T09:24:23.618Z",
		"size": 3528,
		"path": "../public/assets/_authenticated-DRz3BTXv.js"
	},
	"/assets/_authenticated.cases-Dbfe3OVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-8ds5eu1j8UpzZUxb/6DA4g4ySvI\"",
		"mtime": "2026-07-19T09:24:23.621Z",
		"size": 141,
		"path": "../public/assets/_authenticated.cases-Dbfe3OVi.js"
	},
	"/assets/_authenticated.cases.index-ebwtzkXS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf2-dPKFXXgHswfBDTWRXeofNN06H+g\"",
		"mtime": "2026-07-19T09:24:23.622Z",
		"size": 3058,
		"path": "../public/assets/_authenticated.cases.index-ebwtzkXS.js"
	},
	"/assets/_authenticated.dashboard-BGFIHnpx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"de2-tCmID0+Q/fFe305e+kdU2GPzpdg\"",
		"mtime": "2026-07-19T09:24:23.626Z",
		"size": 3554,
		"path": "../public/assets/_authenticated.dashboard-BGFIHnpx.js"
	},
	"/assets/_authenticated.cases.new-BgFC2Jem.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bef-EDpIZ9aee5lgUOqTjw830C9R4D0\"",
		"mtime": "2026-07-19T09:24:23.623Z",
		"size": 3055,
		"path": "../public/assets/_authenticated.cases.new-BgFC2Jem.js"
	},
	"/assets/_authenticated.children-syhPMhAX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f04-TZshn14+Hnwm9YO6msTA2eamY6A\"",
		"mtime": "2026-07-19T09:24:23.625Z",
		"size": 3844,
		"path": "../public/assets/_authenticated.children-syhPMhAX.js"
	},
	"/assets/_authenticated.reports-Dbfe3OVi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-8ds5eu1j8UpzZUxb/6DA4g4ySvI\"",
		"mtime": "2026-07-19T09:24:23.636Z",
		"size": 141,
		"path": "../public/assets/_authenticated.reports-Dbfe3OVi.js"
	},
	"/assets/_authenticated.reports.index-Blk1Iwd2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a19-zBGFU0luRAHJ0OdTU1GCmBem1+Y\"",
		"mtime": "2026-07-19T09:24:23.639Z",
		"size": 2585,
		"path": "../public/assets/_authenticated.reports.index-Blk1Iwd2.js"
	},
	"/assets/_authenticated.izus-ByXi--yG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ab2-6piIWXNrFTQ5KlOU1PObzWV9aaQ\"",
		"mtime": "2026-07-19T09:24:23.627Z",
		"size": 2738,
		"path": "../public/assets/_authenticated.izus-ByXi--yG.js"
	},
	"/assets/_authenticated.reports.new-CZv-FqgS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7d4-tZ9U964l6GxyBTePlfrvk1HfwFc\"",
		"mtime": "2026-07-19T09:24:23.640Z",
		"size": 2004,
		"path": "../public/assets/_authenticated.reports.new-CZv-FqgS.js"
	},
	"/assets/_authenticated.reports._id-DxpccMXl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bdc-XHSGYyQ7y1tEuQCF0UkZogq+Bcw\"",
		"mtime": "2026-07-19T09:24:23.638Z",
		"size": 3036,
		"path": "../public/assets/_authenticated.reports._id-DxpccMXl.js"
	},
	"/assets/_authenticated.suspects-RkRBYPq9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ee3-t+OTbsbYUw2t2McZUV0p6gGGPDk\"",
		"mtime": "2026-07-19T09:24:23.642Z",
		"size": 3811,
		"path": "../public/assets/_authenticated.suspects-RkRBYPq9.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_d4YNKE = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_d4YNKE
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
