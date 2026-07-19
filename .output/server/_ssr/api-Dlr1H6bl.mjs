//#region node_modules/.nitro/vite/services/ssr/assets/api-Dlr1H6bl.js
var API_BASE = "http://localhost/crs-api";
var TOKEN_KEY = "crs.token";
var tokenStore = {
	get: () => typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY),
	set: (t) => localStorage.setItem(TOKEN_KEY, t),
	clear: () => localStorage.removeItem(TOKEN_KEY)
};
var ApiError = class extends Error {
	status;
	constructor(message, status) {
		super(message);
		this.status = status;
	}
};
async function api(path, opts = {}) {
	const headers = { "Content-Type": "application/json" };
	const token = tokenStore.get();
	if (token && opts.auth !== false) headers.Authorization = `Bearer ${token}`;
	const res = await fetch(`${API_BASE}${path}`, {
		method: opts.method ?? "GET",
		headers,
		body: opts.body ? JSON.stringify(opts.body) : void 0
	});
	const text = await res.text();
	const data = text ? safeJson(text) : null;
	if (!res.ok) throw new ApiError(data && (data.error || data.message) || `Request failed (${res.status})`, res.status);
	return data;
}
function safeJson(t) {
	try {
		return JSON.parse(t);
	} catch {
		return null;
	}
}
//#endregion
export { tokenStore as n, api as t };
