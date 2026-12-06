import { r as __exportAll } from "../_runtime.mjs";
import { WebPlugin, registerPlugin } from "./capacitor__core.mjs";
// node_modules/@capacitor/splash-screen/dist/esm/index.js
var esm_exports = /* @__PURE__ */ __exportAll({ SplashScreen: () => SplashScreen });
var SplashScreen = registerPlugin("SplashScreen", { web: () => Promise.resolve().then(() => web_exports).then((m) => new m.SplashScreenWeb()) });
// node_modules/@capacitor/splash-screen/dist/esm/web.js
var web_exports = /* @__PURE__ */ __exportAll({ SplashScreenWeb: () => SplashScreenWeb });
var SplashScreenWeb = class extends WebPlugin {
	async show(_options) {}
	async hide(_options) {}
};
export { esm_exports as t };
