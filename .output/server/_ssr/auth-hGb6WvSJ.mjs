import { n as __toESM } from "../_runtime.mjs";
import { n as tokenStore, t as api } from "./api-Dlr1H6bl.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-hGb6WvSJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Ctx = (0, import_react.createContext)(null);
function AuthProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!tokenStore.get()) {
			setReady(true);
			return;
		}
		api("/auth/me").then((r) => setUser(r.user)).catch(() => tokenStore.clear()).finally(() => setReady(true));
	}, []);
	const value = {
		user,
		ready,
		async login(username, password) {
			const r = await api("/auth/login", {
				method: "POST",
				body: {
					username,
					password
				},
				auth: false
			});
			tokenStore.set(r.token);
			setUser(r.user);
		},
		logout() {
			tokenStore.clear();
			setUser(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value,
		children
	});
}
function useAuth() {
	const v = (0, import_react.useContext)(Ctx);
	if (!v) throw new Error("useAuth must be used within AuthProvider");
	return v;
}
//#endregion
export { useAuth as n, AuthProvider as t };
