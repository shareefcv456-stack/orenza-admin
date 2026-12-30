(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/admin/src/components/Field.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Field",
    ()=>Field
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/admin/src/components/api.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Field({ def, value, error, onChange }) {
    _s();
    const { key: id, label, type, hint } = def;
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [uploadError, setUploadError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const problem = error ?? uploadError;
    const shared = {
        id,
        'aria-invalid': !!problem,
        'aria-describedby': `${id}-note`
    };
    async function pick(file) {
        if (!file) return;
        setBusy(true);
        setUploadError('');
        const form = new FormData();
        form.set('image', file);
        try {
            onChange((await (0, __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"])('uploads', 'POST', form)).url);
        } catch (e) {
            setUploadError(e.message);
        }
        setBusy(false);
    }
    if (type === 'check') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "check",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: "checkbox",
                id: id,
                checked: !!value,
                onChange: (e)=>onChange(e.target.checked)
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 34,
                columnNumber: 37
            }, this),
            " ",
            label
        ]
    }, void 0, true, {
        fileName: "[project]/admin/src/components/Field.tsx",
        lineNumber: 34,
        columnNumber: 12
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "field",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: id,
                children: label
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            type === 'line' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...shared,
                value: String(value),
                list: def.suggest && `${id}-list`,
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 39,
                columnNumber: 27
            }, this),
            def.suggest && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("datalist", {
                id: `${id}-list`,
                children: def.suggest.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: s
                    }, s, false, {
                        fileName: "[project]/admin/src/components/Field.tsx",
                        lineNumber: 40,
                        columnNumber: 75
                    }, this))
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 40,
                columnNumber: 23
            }, this),
            type === 'number' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...shared,
                type: "number",
                step: "1",
                min: def.min,
                max: def.max,
                value: String(value),
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 41,
                columnNumber: 29
            }, this),
            type === 'text' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                ...shared,
                value: String(value),
                onChange: (e)=>onChange(e.target.value)
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 42,
                columnNumber: 27
            }, this),
            type === 'select' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                ...shared,
                value: String(value),
                onChange: (e)=>onChange(e.target.value),
                children: def.options?.map(([v, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: v,
                        children: l
                    }, v, false, {
                        fileName: "[project]/admin/src/components/Field.tsx",
                        lineNumber: 43,
                        columnNumber: 144
                    }, this))
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 43,
                columnNumber: 29
            }, this),
            type === 'image' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "image",
                children: [
                    value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: String(value),
                        alt: "Current image"
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/Field.tsx",
                        lineNumber: 47,
                        columnNumber: 20
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "No image"
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/Field.tsx",
                        lineNumber: 47,
                        columnNumber: 70
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                ...shared,
                                type: "file",
                                accept: "image/png,image/jpeg,image/webp",
                                disabled: busy,
                                onChange: (e)=>pick(e.target.files?.[0])
                            }, void 0, false, {
                                fileName: "[project]/admin/src/components/Field.tsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this),
                            busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                role: "status",
                                children: "Uploading"
                            }, void 0, false, {
                                fileName: "[project]/admin/src/components/Field.tsx",
                                lineNumber: 50,
                                columnNumber: 22
                            }, this),
                            value && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "plain",
                                onClick: ()=>onChange(''),
                                children: "Remove image"
                            }, void 0, false, {
                                fileName: "[project]/admin/src/components/Field.tsx",
                                lineNumber: 51,
                                columnNumber: 23
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/admin/src/components/Field.tsx",
                        lineNumber: 48,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: `${id}-note`,
                className: problem ? 'error' : 'hint',
                children: problem || hint
            }, void 0, false, {
                fileName: "[project]/admin/src/components/Field.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/admin/src/components/Field.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(Field, "7K1QGWk5f411HfvRhwSoaQoTJMw=");
_c = Field;
var _c;
__turbopack_context__.k.register(_c, "Field");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/admin/src/components/SettingsForm.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SettingsForm",
    ()=>SettingsForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/admin/src/components/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$Field$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/admin/src/components/Field.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$useLeaveGuard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/admin/src/components/useLeaveGuard.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
function SettingsForm({ group }) {
    _s();
    const [fields, setFields] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [edits, setEdits] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dirty = Object.keys(edits).length > 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$useLeaveGuard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveGuard"])(dirty);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SettingsForm.useEffect": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"])('settings/fields').then({
                "SettingsForm.useEffect": (all)=>setFields(all.filter({
                        "SettingsForm.useEffect": (f)=>f.group === group
                    }["SettingsForm.useEffect"]))
            }["SettingsForm.useEffect"], setError);
        }
    }["SettingsForm.useEffect"], [
        group
    ]);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        setError(undefined);
        try {
            const saved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["api"])('settings', 'PUT', edits);
            setFields((all)=>all.map((f)=>({
                        ...f,
                        value: saved[f.key]
                    })));
            setEdits({});
            setStatus('Saved. The site is updated.');
        } catch (err) {
            setError(err);
            const first = Object.keys(err.fields)[0];
            if (first) document.getElementById(first)?.focus();
        }
        setBusy(false);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        onSubmit: save,
        className: `settings ${group === 'Slider' ? 'slider' : ''}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
                disabled: busy,
                children: [
                    group === 'Slider' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                        children: group
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/SettingsForm.tsx",
                        lineNumber: 37,
                        columnNumber: 55
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
                        className: "sr-only",
                        children: group
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/SettingsForm.tsx",
                        lineNumber: 37,
                        columnNumber: 82
                    }, this),
                    fields.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$Field$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Field"], {
                            def: f,
                            value: f.type === 'check' ? (edits[f.key] ?? f.value) === 'true' : edits[f.key] ?? f.value,
                            error: error?.fields[f.key],
                            onChange: (v)=>{
                                setEdits((all)=>({
                                        ...all,
                                        [f.key]: String(v)
                                    }));
                                setStatus('');
                            }
                        }, f.key, false, {
                            fileName: "[project]/admin/src/components/SettingsForm.tsx",
                            lineNumber: 39,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/admin/src/components/SettingsForm.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy || !dirty,
                        children: "Save changes"
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/SettingsForm.tsx",
                        lineNumber: 43,
                        columnNumber: 28
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        role: "status",
                        children: status
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/SettingsForm.tsx",
                        lineNumber: 43,
                        columnNumber: 83
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        role: "alert",
                        className: "error",
                        children: error.message
                    }, void 0, false, {
                        fileName: "[project]/admin/src/components/SettingsForm.tsx",
                        lineNumber: 43,
                        columnNumber: 128
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/admin/src/components/SettingsForm.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/admin/src/components/SettingsForm.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(SettingsForm, "JLB6THQTY68FHmI8LY5ZP1ht66w=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$admin$2f$src$2f$components$2f$useLeaveGuard$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLeaveGuard"]
    ];
});
_c = SettingsForm;
var _c;
__turbopack_context__.k.register(_c, "SettingsForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/admin/src/components/useLeaveGuard.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useLeaveGuard",
    ()=>useLeaveGuard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function useLeaveGuard(dirty) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLeaveGuard.useEffect": ()=>{
            if (!dirty) return;
            const unload = {
                "useLeaveGuard.useEffect.unload": (e)=>e.preventDefault()
            }["useLeaveGuard.useEffect.unload"];
            const click = {
                "useLeaveGuard.useEffect.click": (e)=>{
                    const link = e.target.closest('header nav a');
                    if (link && !confirm('Leave without saving your changes?')) {
                        e.preventDefault();
                        e.stopPropagation();
                    }
                }
            }["useLeaveGuard.useEffect.click"];
            addEventListener('beforeunload', unload);
            document.addEventListener('click', click, true);
            return ({
                "useLeaveGuard.useEffect": ()=>{
                    removeEventListener('beforeunload', unload);
                    document.removeEventListener('click', click, true);
                }
            })["useLeaveGuard.useEffect"];
        }
    }["useLeaveGuard.useEffect"], [
        dirty
    ]);
}
_s(useLeaveGuard, "OD7bBpZva5O2jO+Puf00hKivP7c=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=admin_src_components_13eqo2scqylfl._.js.map