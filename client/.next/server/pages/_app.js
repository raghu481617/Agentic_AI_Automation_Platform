/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./src/components/RouteGuard.js":
/*!**************************************!*\
  !*** ./src/components/RouteGuard.js ***!
  \**************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GuestRoute: () => (/* binding */ GuestRoute),\n/* harmony export */   ProtectedRoute: () => (/* binding */ ProtectedRoute)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ \"./node_modules/next/router.js\");\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _state_useAuthStore__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../state/useAuthStore */ \"./src/state/useAuthStore.js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_state_useAuthStore__WEBPACK_IMPORTED_MODULE_3__]);\n_state_useAuthStore__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n\nfunction GuardShell({ title, message }) {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"main\", {\n        style: {\n            minHeight: \"100vh\",\n            display: \"grid\",\n            placeItems: \"center\",\n            background: \"linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)\",\n            color: \"#0f172a\"\n        },\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"section\", {\n            style: {\n                background: \"#fff\",\n                padding: 24,\n                border: \"1px solid #e2e8f0\",\n                borderRadius: 16,\n                boxShadow: \"0 20px 40px rgba(15, 23, 42, 0.08)\",\n                maxWidth: 520,\n                width: \"calc(100% - 32px)\"\n            },\n            children: [\n                /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"h1\", {\n                    style: {\n                        marginTop: 0\n                    },\n                    children: title\n                }, void 0, false, {\n                    fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n                    lineNumber: 9,\n                    columnNumber: 9\n                }, this),\n                /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"p\", {\n                    style: {\n                        marginBottom: 0\n                    },\n                    children: message\n                }, void 0, false, {\n                    fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n                    lineNumber: 10,\n                    columnNumber: 9\n                }, this)\n            ]\n        }, void 0, true, {\n            fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n            lineNumber: 8,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n        lineNumber: 7,\n        columnNumber: 5\n    }, this);\n}\nfunction ProtectedRoute({ children }) {\n    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();\n    const token = (0,_state_useAuthStore__WEBPACK_IMPORTED_MODULE_3__.useAuthStore)((state)=>state.token);\n    const [ready, setReady] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        setReady(true);\n    }, []);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (ready && !token) {\n            router.replace(\"/login\");\n        }\n    }, [\n        ready,\n        token,\n        router\n    ]);\n    if (!ready) return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(GuardShell, {\n        title: \"Loading session\",\n        message: \"Checking authentication state...\"\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n        lineNumber: 31,\n        columnNumber: 22\n    }, this);\n    if (!token) return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(GuardShell, {\n        title: \"Redirecting\",\n        message: \"You need to log in to continue.\"\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n        lineNumber: 32,\n        columnNumber: 22\n    }, this);\n    return children;\n}\nfunction GuestRoute({ children }) {\n    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();\n    const token = (0,_state_useAuthStore__WEBPACK_IMPORTED_MODULE_3__.useAuthStore)((state)=>state.token);\n    const [ready, setReady] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        setReady(true);\n    }, []);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (ready && token) {\n            router.replace(\"/dashboard\");\n        }\n    }, [\n        ready,\n        token,\n        router\n    ]);\n    if (!ready) return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(GuardShell, {\n        title: \"Loading session\",\n        message: \"Checking authentication state...\"\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n        lineNumber: 51,\n        columnNumber: 22\n    }, this);\n    if (token) return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(GuardShell, {\n        title: \"Redirecting\",\n        message: \"Opening your dashboard...\"\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\components\\\\RouteGuard.js\",\n        lineNumber: 52,\n        columnNumber: 21\n    }, this);\n    return children;\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29tcG9uZW50cy9Sb3V0ZUd1YXJkLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBa0Q7QUFDWDtBQUNhO0FBRXBELFNBQVNLLFdBQVcsRUFBRUMsS0FBSyxFQUFFQyxPQUFPLEVBQUU7SUFDcEMscUJBQ0UsOERBQUNDO1FBQUtDLE9BQU87WUFBRUMsV0FBVztZQUFTQyxTQUFTO1lBQVFDLFlBQVk7WUFBVUMsWUFBWTtZQUFxREMsT0FBTztRQUFVO2tCQUMxSiw0RUFBQ0M7WUFBUU4sT0FBTztnQkFBRUksWUFBWTtnQkFBUUcsU0FBUztnQkFBSUMsUUFBUTtnQkFBcUJDLGNBQWM7Z0JBQUlDLFdBQVc7Z0JBQXNDQyxVQUFVO2dCQUFLQyxPQUFPO1lBQW9COzs4QkFDM0wsOERBQUNDO29CQUFHYixPQUFPO3dCQUFFYyxXQUFXO29CQUFFOzhCQUFJakI7Ozs7Ozs4QkFDOUIsOERBQUNrQjtvQkFBRWYsT0FBTzt3QkFBRWdCLGNBQWM7b0JBQUU7OEJBQUlsQjs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFJeEM7QUFFTyxTQUFTbUIsZUFBZSxFQUFFQyxRQUFRLEVBQUU7SUFDekMsTUFBTUMsU0FBU3pCLHNEQUFTQTtJQUN4QixNQUFNMEIsUUFBUXpCLGlFQUFZQSxDQUFDLENBQUMwQixRQUFVQSxNQUFNRCxLQUFLO0lBQ2pELE1BQU0sQ0FBQ0UsT0FBT0MsU0FBUyxHQUFHOUIsK0NBQVFBLENBQUM7SUFFbkNELGdEQUFTQSxDQUFDO1FBQ1IrQixTQUFTO0lBQ1gsR0FBRyxFQUFFO0lBRUwvQixnREFBU0EsQ0FBQztRQUNSLElBQUk4QixTQUFTLENBQUNGLE9BQU87WUFDbkJELE9BQU9LLE9BQU8sQ0FBQztRQUNqQjtJQUNGLEdBQUc7UUFBQ0Y7UUFBT0Y7UUFBT0Q7S0FBTztJQUV6QixJQUFJLENBQUNHLE9BQU8scUJBQU8sOERBQUMxQjtRQUFXQyxPQUFNO1FBQWtCQyxTQUFROzs7Ozs7SUFDL0QsSUFBSSxDQUFDc0IsT0FBTyxxQkFBTyw4REFBQ3hCO1FBQVdDLE9BQU07UUFBY0MsU0FBUTs7Ozs7O0lBQzNELE9BQU9vQjtBQUNUO0FBRU8sU0FBU08sV0FBVyxFQUFFUCxRQUFRLEVBQUU7SUFDckMsTUFBTUMsU0FBU3pCLHNEQUFTQTtJQUN4QixNQUFNMEIsUUFBUXpCLGlFQUFZQSxDQUFDLENBQUMwQixRQUFVQSxNQUFNRCxLQUFLO0lBQ2pELE1BQU0sQ0FBQ0UsT0FBT0MsU0FBUyxHQUFHOUIsK0NBQVFBLENBQUM7SUFFbkNELGdEQUFTQSxDQUFDO1FBQ1IrQixTQUFTO0lBQ1gsR0FBRyxFQUFFO0lBRUwvQixnREFBU0EsQ0FBQztRQUNSLElBQUk4QixTQUFTRixPQUFPO1lBQ2xCRCxPQUFPSyxPQUFPLENBQUM7UUFDakI7SUFDRixHQUFHO1FBQUNGO1FBQU9GO1FBQU9EO0tBQU87SUFFekIsSUFBSSxDQUFDRyxPQUFPLHFCQUFPLDhEQUFDMUI7UUFBV0MsT0FBTTtRQUFrQkMsU0FBUTs7Ozs7O0lBQy9ELElBQUlzQixPQUFPLHFCQUFPLDhEQUFDeEI7UUFBV0MsT0FBTTtRQUFjQyxTQUFROzs7Ozs7SUFDMUQsT0FBT29CO0FBQ1QiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9hZ2VudGZsb3ctY2xpZW50Ly4vc3JjL2NvbXBvbmVudHMvUm91dGVHdWFyZC5qcz84ZjhlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBSZWFjdCwgeyB1c2VFZmZlY3QsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnXHJcbmltcG9ydCB7IHVzZVJvdXRlciB9IGZyb20gJ25leHQvcm91dGVyJ1xyXG5pbXBvcnQgeyB1c2VBdXRoU3RvcmUgfSBmcm9tICcuLi9zdGF0ZS91c2VBdXRoU3RvcmUnXHJcblxyXG5mdW5jdGlvbiBHdWFyZFNoZWxsKHsgdGl0bGUsIG1lc3NhZ2UgfSkge1xyXG4gIHJldHVybiAoXHJcbiAgICA8bWFpbiBzdHlsZT17eyBtaW5IZWlnaHQ6ICcxMDB2aCcsIGRpc3BsYXk6ICdncmlkJywgcGxhY2VJdGVtczogJ2NlbnRlcicsIGJhY2tncm91bmQ6ICdsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCAjZjhmYWZjIDAlLCAjZWVmMmZmIDEwMCUpJywgY29sb3I6ICcjMGYxNzJhJyB9fT5cclxuICAgICAgPHNlY3Rpb24gc3R5bGU9e3sgYmFja2dyb3VuZDogJyNmZmYnLCBwYWRkaW5nOiAyNCwgYm9yZGVyOiAnMXB4IHNvbGlkICNlMmU4ZjAnLCBib3JkZXJSYWRpdXM6IDE2LCBib3hTaGFkb3c6ICcwIDIwcHggNDBweCByZ2JhKDE1LCAyMywgNDIsIDAuMDgpJywgbWF4V2lkdGg6IDUyMCwgd2lkdGg6ICdjYWxjKDEwMCUgLSAzMnB4KScgfX0+XHJcbiAgICAgICAgPGgxIHN0eWxlPXt7IG1hcmdpblRvcDogMCB9fT57dGl0bGV9PC9oMT5cclxuICAgICAgICA8cCBzdHlsZT17eyBtYXJnaW5Cb3R0b206IDAgfX0+e21lc3NhZ2V9PC9wPlxyXG4gICAgICA8L3NlY3Rpb24+XHJcbiAgICA8L21haW4+XHJcbiAgKVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gUHJvdGVjdGVkUm91dGUoeyBjaGlsZHJlbiB9KSB7XHJcbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKClcclxuICBjb25zdCB0b2tlbiA9IHVzZUF1dGhTdG9yZSgoc3RhdGUpID0+IHN0YXRlLnRva2VuKVxyXG4gIGNvbnN0IFtyZWFkeSwgc2V0UmVhZHldID0gdXNlU3RhdGUoZmFsc2UpXHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBzZXRSZWFkeSh0cnVlKVxyXG4gIH0sIFtdKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKHJlYWR5ICYmICF0b2tlbikge1xyXG4gICAgICByb3V0ZXIucmVwbGFjZSgnL2xvZ2luJylcclxuICAgIH1cclxuICB9LCBbcmVhZHksIHRva2VuLCByb3V0ZXJdKVxyXG5cclxuICBpZiAoIXJlYWR5KSByZXR1cm4gPEd1YXJkU2hlbGwgdGl0bGU9XCJMb2FkaW5nIHNlc3Npb25cIiBtZXNzYWdlPVwiQ2hlY2tpbmcgYXV0aGVudGljYXRpb24gc3RhdGUuLi5cIiAvPlxyXG4gIGlmICghdG9rZW4pIHJldHVybiA8R3VhcmRTaGVsbCB0aXRsZT1cIlJlZGlyZWN0aW5nXCIgbWVzc2FnZT1cIllvdSBuZWVkIHRvIGxvZyBpbiB0byBjb250aW51ZS5cIiAvPlxyXG4gIHJldHVybiBjaGlsZHJlblxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gR3Vlc3RSb3V0ZSh7IGNoaWxkcmVuIH0pIHtcclxuICBjb25zdCByb3V0ZXIgPSB1c2VSb3V0ZXIoKVxyXG4gIGNvbnN0IHRva2VuID0gdXNlQXV0aFN0b3JlKChzdGF0ZSkgPT4gc3RhdGUudG9rZW4pXHJcbiAgY29uc3QgW3JlYWR5LCBzZXRSZWFkeV0gPSB1c2VTdGF0ZShmYWxzZSlcclxuXHJcbiAgdXNlRWZmZWN0KCgpID0+IHtcclxuICAgIHNldFJlYWR5KHRydWUpXHJcbiAgfSwgW10pXHJcblxyXG4gIHVzZUVmZmVjdCgoKSA9PiB7XHJcbiAgICBpZiAocmVhZHkgJiYgdG9rZW4pIHtcclxuICAgICAgcm91dGVyLnJlcGxhY2UoJy9kYXNoYm9hcmQnKVxyXG4gICAgfVxyXG4gIH0sIFtyZWFkeSwgdG9rZW4sIHJvdXRlcl0pXHJcblxyXG4gIGlmICghcmVhZHkpIHJldHVybiA8R3VhcmRTaGVsbCB0aXRsZT1cIkxvYWRpbmcgc2Vzc2lvblwiIG1lc3NhZ2U9XCJDaGVja2luZyBhdXRoZW50aWNhdGlvbiBzdGF0ZS4uLlwiIC8+XHJcbiAgaWYgKHRva2VuKSByZXR1cm4gPEd1YXJkU2hlbGwgdGl0bGU9XCJSZWRpcmVjdGluZ1wiIG1lc3NhZ2U9XCJPcGVuaW5nIHlvdXIgZGFzaGJvYXJkLi4uXCIgLz5cclxuICByZXR1cm4gY2hpbGRyZW5cclxufVxyXG4iXSwibmFtZXMiOlsiUmVhY3QiLCJ1c2VFZmZlY3QiLCJ1c2VTdGF0ZSIsInVzZVJvdXRlciIsInVzZUF1dGhTdG9yZSIsIkd1YXJkU2hlbGwiLCJ0aXRsZSIsIm1lc3NhZ2UiLCJtYWluIiwic3R5bGUiLCJtaW5IZWlnaHQiLCJkaXNwbGF5IiwicGxhY2VJdGVtcyIsImJhY2tncm91bmQiLCJjb2xvciIsInNlY3Rpb24iLCJwYWRkaW5nIiwiYm9yZGVyIiwiYm9yZGVyUmFkaXVzIiwiYm94U2hhZG93IiwibWF4V2lkdGgiLCJ3aWR0aCIsImgxIiwibWFyZ2luVG9wIiwicCIsIm1hcmdpbkJvdHRvbSIsIlByb3RlY3RlZFJvdXRlIiwiY2hpbGRyZW4iLCJyb3V0ZXIiLCJ0b2tlbiIsInN0YXRlIiwicmVhZHkiLCJzZXRSZWFkeSIsInJlcGxhY2UiLCJHdWVzdFJvdXRlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/components/RouteGuard.js\n");

/***/ }),

/***/ "./src/pages/_app.js":
/*!***************************!*\
  !*** ./src/pages/_app.js ***!
  \***************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ MyApp)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./src/styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _components_RouteGuard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/RouteGuard */ \"./src/components/RouteGuard.js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_components_RouteGuard__WEBPACK_IMPORTED_MODULE_3__]);\n_components_RouteGuard__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n\nfunction MyApp({ Component, pageProps }) {\n    const content = /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n        ...pageProps\n    }, void 0, false, {\n        fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\pages\\\\_app.js\",\n        lineNumber: 6,\n        columnNumber: 19\n    }, this);\n    if (Component.protected) {\n        return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_components_RouteGuard__WEBPACK_IMPORTED_MODULE_3__.ProtectedRoute, {\n            children: content\n        }, void 0, false, {\n            fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\pages\\\\_app.js\",\n            lineNumber: 9,\n            columnNumber: 12\n        }, this);\n    }\n    if (Component.guestOnly) {\n        return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_components_RouteGuard__WEBPACK_IMPORTED_MODULE_3__.GuestRoute, {\n            children: content\n        }, void 0, false, {\n            fileName: \"D:\\\\C_drive_Downloads\\\\Desktop_real_one\\\\Desktop\\\\Agentic_AI_Automation_Platform\\\\client\\\\src\\\\pages\\\\_app.js\",\n            lineNumber: 13,\n            columnNumber: 12\n        }, this);\n    }\n    return content;\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZXMvX2FwcC5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7QUFBOEI7QUFDTDtBQUM0QztBQUV0RCxTQUFTRyxNQUFNLEVBQUVDLFNBQVMsRUFBRUMsU0FBUyxFQUFFO0lBQ3BELE1BQU1DLHdCQUFVLDhEQUFDRjtRQUFXLEdBQUdDLFNBQVM7Ozs7OztJQUV4QyxJQUFJRCxVQUFVRyxTQUFTLEVBQUU7UUFDdkIscUJBQU8sOERBQUNOLGtFQUFjQTtzQkFBRUs7Ozs7OztJQUMxQjtJQUVBLElBQUlGLFVBQVVJLFNBQVMsRUFBRTtRQUN2QixxQkFBTyw4REFBQ04sOERBQVVBO3NCQUFFSTs7Ozs7O0lBQ3RCO0lBRUEsT0FBT0E7QUFDVCIsInNvdXJjZXMiOlsid2VicGFjazovL2FnZW50Zmxvdy1jbGllbnQvLi9zcmMvcGFnZXMvX2FwcC5qcz84ZmRhIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCAnLi4vc3R5bGVzL2dsb2JhbHMuY3NzJ1xyXG5pbXBvcnQgUmVhY3QgZnJvbSAncmVhY3QnXHJcbmltcG9ydCB7IFByb3RlY3RlZFJvdXRlLCBHdWVzdFJvdXRlIH0gZnJvbSAnLi4vY29tcG9uZW50cy9Sb3V0ZUd1YXJkJ1xyXG5cclxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gTXlBcHAoeyBDb21wb25lbnQsIHBhZ2VQcm9wcyB9KSB7XHJcbiAgY29uc3QgY29udGVudCA9IDxDb21wb25lbnQgey4uLnBhZ2VQcm9wc30gLz5cclxuXHJcbiAgaWYgKENvbXBvbmVudC5wcm90ZWN0ZWQpIHtcclxuICAgIHJldHVybiA8UHJvdGVjdGVkUm91dGU+e2NvbnRlbnR9PC9Qcm90ZWN0ZWRSb3V0ZT5cclxuICB9XHJcblxyXG4gIGlmIChDb21wb25lbnQuZ3Vlc3RPbmx5KSB7XHJcbiAgICByZXR1cm4gPEd1ZXN0Um91dGU+e2NvbnRlbnR9PC9HdWVzdFJvdXRlPlxyXG4gIH1cclxuXHJcbiAgcmV0dXJuIGNvbnRlbnRcclxufVxyXG4iXSwibmFtZXMiOlsiUmVhY3QiLCJQcm90ZWN0ZWRSb3V0ZSIsIkd1ZXN0Um91dGUiLCJNeUFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyIsImNvbnRlbnQiLCJwcm90ZWN0ZWQiLCJndWVzdE9ubHkiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/pages/_app.js\n");

/***/ }),

/***/ "./src/state/useAuthStore.js":
/*!***********************************!*\
  !*** ./src/state/useAuthStore.js ***!
  \***********************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   useAuthStore: () => (/* binding */ useAuthStore)\n/* harmony export */ });\n/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! zustand */ \"zustand\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zustand__WEBPACK_IMPORTED_MODULE_0__]);\nzustand__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\nconst useAuthStore = (0,zustand__WEBPACK_IMPORTED_MODULE_0__.create)((set)=>({\n        token:  false ? 0 : null,\n        user:  false ? 0 : null,\n        setAuth: (token, user)=>{\n            if (false) {}\n            set({\n                token,\n                user\n            });\n        },\n        clearAuth: ()=>{\n            if (false) {}\n            set({\n                token: null,\n                user: null\n            });\n        }\n    }));\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvc3RhdGUvdXNlQXV0aFN0b3JlLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7O0FBQWdDO0FBRXpCLE1BQU1DLGVBQWVELCtDQUFNQSxDQUFDLENBQUNFLE1BQVM7UUFDM0NDLE9BQU8sTUFBa0IsR0FBY0MsQ0FBcUIsR0FBYztRQUMxRUUsTUFBTSxNQUFrQixHQUFjQyxDQUE4QyxHQUFVO1FBQzlGRSxTQUFTLENBQUNOLE9BQU9HO1lBQ2YsSUFBSSxLQUFrQixFQUFhLEVBR2xDO1lBQ0RKLElBQUk7Z0JBQUVDO2dCQUFPRztZQUFLO1FBQ3BCO1FBQ0FNLFdBQVc7WUFDVCxJQUFJLEtBQWtCLEVBQWEsRUFHbEM7WUFDRFYsSUFBSTtnQkFBRUMsT0FBTztnQkFBTUcsTUFBTTtZQUFLO1FBQ2hDO0lBQ0YsSUFBRyIsInNvdXJjZXMiOlsid2VicGFjazovL2FnZW50Zmxvdy1jbGllbnQvLi9zcmMvc3RhdGUvdXNlQXV0aFN0b3JlLmpzP2QxZTYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlIH0gZnJvbSAnenVzdGFuZCdcclxuXHJcbmV4cG9ydCBjb25zdCB1c2VBdXRoU3RvcmUgPSBjcmVhdGUoKHNldCkgPT4gKHtcclxuICB0b2tlbjogdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgPyBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgnYWZfdG9rZW4nKSA6IG51bGwsXHJcbiAgdXNlcjogdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgPyBKU09OLnBhcnNlKGxvY2FsU3RvcmFnZS5nZXRJdGVtKCdhZl91c2VyJykgfHwgJ251bGwnKSA6IG51bGwsXHJcbiAgc2V0QXV0aDogKHRva2VuLCB1c2VyKSA9PiB7XHJcbiAgICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIHtcclxuICAgICAgbG9jYWxTdG9yYWdlLnNldEl0ZW0oJ2FmX3Rva2VuJywgdG9rZW4pO1xyXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgnYWZfdXNlcicsIEpTT04uc3RyaW5naWZ5KHVzZXIpKTtcclxuICAgIH1cclxuICAgIHNldCh7IHRva2VuLCB1c2VyIH0pXHJcbiAgfSxcclxuICBjbGVhckF1dGg6ICgpID0+IHtcclxuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJykge1xyXG4gICAgICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbSgnYWZfdG9rZW4nKTtcclxuICAgICAgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ2FmX3VzZXInKTtcclxuICAgIH1cclxuICAgIHNldCh7IHRva2VuOiBudWxsLCB1c2VyOiBudWxsIH0pXHJcbiAgfVxyXG59KSlcclxuIl0sIm5hbWVzIjpbImNyZWF0ZSIsInVzZUF1dGhTdG9yZSIsInNldCIsInRva2VuIiwibG9jYWxTdG9yYWdlIiwiZ2V0SXRlbSIsInVzZXIiLCJKU09OIiwicGFyc2UiLCJzZXRBdXRoIiwic2V0SXRlbSIsInN0cmluZ2lmeSIsImNsZWFyQXV0aCIsInJlbW92ZUl0ZW0iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/state/useAuthStore.js\n");

/***/ }),

/***/ "./src/styles/globals.css":
/*!********************************!*\
  !*** ./src/styles/globals.css ***!
  \********************************/
/***/ (() => {



/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react-dom":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-dom");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "zustand":
/*!**************************!*\
  !*** external "zustand" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = import("zustand");;

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@swc"], () => (__webpack_exec__("./src/pages/_app.js")));
module.exports = __webpack_exports__;

})();