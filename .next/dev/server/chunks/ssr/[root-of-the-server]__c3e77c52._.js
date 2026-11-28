module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Downloads/wedding-seat-manager/wedding-seat-manager/data/guests.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GROUP_IDS",
    ()=>GROUP_IDS,
    "INITIAL_GUESTS",
    ()=>INITIAL_GUESTS
]);
const guests = [];
let nextId = 1;
function add(groupId, name, householdId, note) {
    guests.push({
        id: `guest-${nextId++}`,
        name,
        groupId,
        ...householdId ? {
            householdId
        } : {},
        ...note ? {
            note
        } : {}
    });
}
function addPair(groupId, first, second, householdId) {
    add(groupId, first, householdId);
    add(groupId, second, householdId);
}
function addRepeated(groupId, label, count, note) {
    for(let i = 1; i <= count; i++){
        add(groupId, `${label} #${i}`, undefined, note ?? "Invitation à identifier");
    }
}
// Groupe 1 — liens de couple non explicitement confirmés : entrées individuelles.
addPair(1, "Maman", "Papa", "g1-parents");
addPair(1, "Papa Dimi", "Femme Papa Dimi", "g1-papa-dimi");
[
    "Papa Narcisse",
    "Mama Merline",
    "Mama Micheline"
].forEach((name)=>add(1, name));
// Groupe 2
addPair(2, "Sistavi", "Mari Sistavi", "g2-sistavi");
add(2, "Grande Soeur Patricia");
addPair(2, "Paul Vincent", "Femme Paul Vincent", "g2-paul-vincent");
// Groupe 3
[
    "Eva",
    "Brandon",
    "Aurelle",
    "Mike",
    "Johanna",
    "Stive"
].forEach((n)=>add(3, n));
// Groupe 4
[
    "Tonton Mefire",
    "Tonton Petit paa",
    "Ami Tonton Petit paa",
    "Tonton Martin",
    "Tonton Credo",
    "Mere de tonton rock"
].forEach((n)=>add(4, n));
addPair(4, "Soeur de tonton rock", "Mari Soeur tonton rock", "g4-soeur-tonton-rock");
// Groupe 5
addRepeated(5, "Ami Papa Narcisse", 8);
// Groupe 6
addRepeated(6, "Ami Papa Dim", 8);
// Groupe 7
addPair(7, "Tonton rock", "Femme tonton rock", "g7-tonton-rock");
addPair(7, "Tonton Stephane", "Femme Tonton Stephane", "g7-tonton-stephane");
addPair(7, "Tonton Roger", "Femme Tonton Roger", "g7-tonton-roger");
add(7, "Grace");
add(7, "Diane");
// Groupes 8 et 9
addRepeated(8, "NKP", 9, "Nom individuel à confirmer");
addRepeated(9, "NKP", 9, "Nom individuel à confirmer");
// Groupe 10
addPair(10, "Tonton Eli", "Femme Tonton Eli", "g10-tonton-eli");
addPair(10, "Diop", "Femme de Diop", "g10-diop");
addPair(10, "Yve", "Femme de Yve", "g10-yve");
add(10, "Ami Mike");
// Groupe 11
[
    "Fabrice",
    "Sandra",
    "Ami Sandra",
    "Maryline",
    "Ami Maryline",
    "Ami de Lauriane",
    "Lauriane",
    "Ami de Maman"
].forEach((n)=>add(11, n));
// Groupe 12
add(12, "Steve");
addRepeated(12, "Invité Steve", 3);
add(12, "Julio");
add(12, "Invité Julio");
add(12, "Papi");
add(12, "Invité Papi");
add(12, "Ami Francine");
// Groupe 13
[
    "Naomi",
    "Poala",
    "Sise",
    "Invité Sise",
    "Prisca",
    "Invité Prisca",
    "Wilson",
    "Patricia"
].forEach((n)=>add(13, n));
// Groupe 14
addPair(14, "Rwan", "Femme de Rwan", "g14-rwan");
[
    "Ekom",
    "Daniel",
    "Fils de Daniel",
    "Kenelle",
    "Serge"
].forEach((n)=>add(14, n));
// Groupe 15
add(15, "Sony");
add(15, "Invité Sony");
add(15, "Aurelien");
add(15, "Invité Aurelien");
[
    "Loic",
    "Tata Caro",
    "Gisele",
    "Josephine",
    "Fils de Josephine"
].forEach((n)=>add(15, n));
// Groupe 16
[
    "Mirwais",
    "Frere Mirwais",
    "Daoud",
    "Arsene",
    "Cedric",
    "Gerard",
    "Donald"
].forEach((n)=>add(16, n));
const INITIAL_GUESTS = guests;
const GROUP_IDS = Array.from({
    length: 16
}, (_, i)=>i + 1);
}),
"[project]/Downloads/wedding-seat-manager/wedding-seat-manager/lib/storage.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EMPTY_STATE",
    ()=>EMPTY_STATE,
    "downloadBackup",
    ()=>downloadBackup,
    "loadState",
    ()=>loadState,
    "readBackup",
    ()=>readBackup,
    "saveState",
    ()=>saveState
]);
const STORAGE_KEY = "wedding-seat-manager:v1";
const EMPTY_STATE = {
    version: 1,
    checkIns: {}
};
function loadState() {
    if ("TURBOPACK compile-time truthy", 1) return EMPTY_STATE;
    //TURBOPACK unreachable
    ;
}
function saveState(state) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
function downloadBackup(state) {
    const payload = {
        exportedAt: new Date().toISOString(),
        app: "Wedding Seat Manager",
        state
    };
    const blob = new Blob([
        JSON.stringify(payload, null, 2)
    ], {
        type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wedding-checkins-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
}
async function readBackup(file) {
    const parsed = JSON.parse(await file.text());
    if (typeof parsed !== "object" || parsed === null || !("state" in parsed) || typeof parsed.state !== "object" || parsed.state === null || !("version" in parsed.state) || parsed.state.version !== 1 || !("checkIns" in parsed.state) || typeof parsed.state.checkIns !== "object" || parsed.state.checkIns === null) {
        throw new Error("Ce fichier n'est pas une sauvegarde Wedding Seat Manager valide.");
    }
    return parsed.state;
}
}),
"[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/users.js [app-ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$armchair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Armchair$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/armchair.js [app-ssr] (ecmascript) <export default as Armchair>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/rotate-ccw.js [app-ssr] (ecmascript) <export default as RotateCcw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/download.js [app-ssr] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/upload.js [app-ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/user-check.js [app-ssr] (ecmascript) <export default as UserCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/user-round.js [app-ssr] (ecmascript) <export default as UserRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/check.js [app-ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/heart.js [app-ssr] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [app-ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$party$2d$popper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PartyPopper$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/party-popper.js [app-ssr] (ecmascript) <export default as PartyPopper>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/node_modules/lucide-react/dist/esm/icons/clock-3.js [app-ssr] (ecmascript) <export default as Clock3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/data/guests.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/wedding-seat-manager/wedding-seat-manager/lib/storage.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function Home() {
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EMPTY_STATE"]);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("all");
    const [selectedGroup, setSelectedGroup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [notice, setNotice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [showReset, setShowReset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const fileInput = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setState((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["loadState"])());
        setReady(true);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (ready) {
            try {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["saveState"])(state);
            } catch  {
                setNotice("Stockage indisponible : exporte une sauvegarde avant de continuer.");
            }
        }
    }, [
        state,
        ready
    ]);
    const total = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].length;
    const arrivedIds = Object.keys(state.checkIns);
    const arrived = arrivedIds.length;
    const remaining = total - arrived;
    const progress = total ? Math.round(arrived / total * 100) : 0;
    const visibleGuests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const q = normalize(query);
        return __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((guest)=>{
            const matchesQuery = !q || normalize(`${guest.name} ${guest.groupId}`).includes(q);
            const isArrived = Boolean(state.checkIns[guest.id]);
            const matchesFilter = filter === "all" || (filter === "arrived" ? isArrived : !isArrived);
            const matchesGroup = selectedGroup === null || guest.groupId === selectedGroup;
            return matchesQuery && matchesFilter && matchesGroup;
        });
    }, [
        query,
        filter,
        selectedGroup,
        state.checkIns
    ]);
    const groupStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GROUP_IDS"].map((groupId)=>{
            const guests = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((g)=>g.groupId === groupId);
            const checked = guests.filter((g)=>Boolean(state.checkIns[g.id])).length;
            return {
                groupId,
                total: guests.length,
                arrived: checked
            };
        }), [
        state.checkIns
    ]);
    function toggleGuest(guestId) {
        setState((current)=>{
            const checkIns = {
                ...current.checkIns
            };
            if (checkIns[guestId]) delete checkIns[guestId];
            else checkIns[guestId] = {
                checkedInAt: new Date().toISOString()
            };
            return {
                ...current,
                checkIns
            };
        });
    }
    function toggleHousehold(guest) {
        if (!guest.householdId) return;
        const household = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((g)=>g.householdId === guest.householdId);
        const allArrived = household.every((g)=>Boolean(state.checkIns[g.id]));
        setState((current)=>{
            const checkIns = {
                ...current.checkIns
            };
            for (const member of household){
                if (allArrived) delete checkIns[member.id];
                else checkIns[member.id] = {
                    checkedInAt: new Date().toISOString()
                };
            }
            return {
                ...current,
                checkIns
            };
        });
    }
    function resetAll() {
        setState(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EMPTY_STATE"]);
        setShowReset(false);
        setNotice("Toutes les arrivées ont été réinitialisées.");
    }
    async function importFile(file) {
        if (!file) return;
        try {
            const restored = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["readBackup"])(file);
            const validIds = new Set(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].map((g)=>g.id));
            const safeCheckIns = Object.fromEntries(Object.entries(restored.checkIns).filter(([id])=>validIds.has(id)));
            setState({
                version: 1,
                checkIns: safeCheckIns
            });
            setNotice("Sauvegarde restaurée avec succès.");
        } catch (error) {
            setNotice(error instanceof Error ? error.message : "Impossible de lire ce fichier.");
        } finally{
            if (fileInput.current) fileInput.current.value = "";
        }
    }
    const groupedResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const map = new Map();
        for (const guest of visibleGuests){
            const list = map.get(guest.groupId) ?? [];
            list.push(guest);
            map.set(guest.groupId, list);
        }
        return [
            ...map.entries()
        ].sort(([a], [b])=>a - b);
    }, [
        visibleGuests
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen pb-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "border-b border-[#e9e9e2] bg-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex h-11 w-11 items-center justify-center rounded-2xl bg-[#315c45] text-white",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                        size: 21
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 126,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-semibold uppercase tracking-[.2em] text-[#758174]",
                                            children: "Réception"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                            lineNumber: 129,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-lg font-bold tracking-tight",
                                            children: "Wedding Seat Manager"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                            lineNumber: 130,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 128,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden items-center gap-2 rounded-full bg-[#f4f6f1] px-3 py-2 text-xs font-medium text-[#536455] sm:flex",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 w-2 rounded-full bg-emerald-500"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this),
                                "Mode accueil · 16 groupes"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-5 pt-8 md:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mb-2 text-xs font-semibold uppercase tracking-[.18em] text-[#718071]",
                                        children: "Tableau de bord"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-3xl font-bold tracking-tight md:text-4xl",
                                        children: "Accueil des invités"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-sm text-[#747b72]",
                                        children: "Recherche un invité, retrouve son groupe et confirme son arrivée."
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$lib$2f$storage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["downloadBackup"])(state),
                                        className: "inline-flex items-center gap-2 rounded-xl border border-[#dedfd7] bg-white px-3.5 py-2.5 text-sm font-semibold hover:bg-[#f7f8f4]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 149,
                                                columnNumber: 15
                                            }, this),
                                            " Exporter"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>fileInput.current?.click(),
                                        className: "inline-flex items-center gap-2 rounded-xl border border-[#dedfd7] bg-white px-3.5 py-2.5 text-sm font-semibold hover:bg-[#f7f8f4]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 152,
                                                columnNumber: 15
                                            }, this),
                                            " Importer"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 151,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        ref: fileInput,
                                        type: "file",
                                        accept: "application/json,.json",
                                        className: "hidden",
                                        onChange: (e)=>importFile(e.target.files?.[0])
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 154,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this),
                    notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-5 flex items-center justify-between rounded-xl border border-[#d9e7dc] bg-[#eff6f0] px-4 py-3 text-sm text-[#315c45]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: notice
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setNotice(""),
                                "aria-label": "Fermer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 16
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 161,
                                    columnNumber: 71
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 161,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 159,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                    size: 19
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 166,
                                    columnNumber: 27
                                }, void 0),
                                label: "Invités prévus",
                                value: total,
                                detail: "Sur les 16 groupes"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCheck$3e$__["UserCheck"], {
                                    size: 19
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 167,
                                    columnNumber: 27
                                }, void 0),
                                label: "Invités arrivés",
                                value: arrived,
                                detail: `${progress}% de l'effectif`,
                                accent: true
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2d$3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock3$3e$__["Clock3"], {
                                    size: 19
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 27
                                }, void 0),
                                label: "Encore attendus",
                                value: remaining,
                                detail: "Pas encore enregistrés"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(StatCard, {
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$armchair$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Armchair$3e$__["Armchair"], {
                                    size: 19
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 169,
                                    columnNumber: 27
                                }, void 0),
                                label: "Groupes",
                                value: "16",
                                detail: `${groupStats.reduce((n, g)=>n + (g.arrived === g.total ? 1 : 0), 0)} groupes complets`
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-7 rounded-2xl border border-[#e9e9e2] bg-white p-5 shadow-sm md:p-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-3 flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-bold",
                                                children: "Progression des arrivées"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 175,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-xs text-[#81877e]",
                                                children: [
                                                    arrived,
                                                    " sur ",
                                                    total,
                                                    " personnes enregistrées"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 176,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl font-bold text-[#315c45]",
                                        children: [
                                            progress,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 178,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-3 overflow-hidden rounded-full bg-[#edf0e9]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full rounded-full bg-[#477858] transition-all duration-500",
                                    style: {
                                        width: `${progress}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                    lineNumber: 181,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-7 lg:grid-cols-[minmax(0,1fr)_330px]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-xl font-bold",
                                                children: "Trouver un invité"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 188,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-sm text-[#747b72]",
                                                children: "Les résultats affichent tous les invités correspondant à ta recherche."
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 189,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                className: "absolute left-4 top-1/2 -translate-y-1/2 text-[#8a9187]",
                                                size: 19
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 192,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: query,
                                                onChange: (e)=>setQuery(e.target.value),
                                                placeholder: "Ex. : Patricia, Mike, NKP...",
                                                className: "h-14 w-full rounded-2xl border border-[#dfe2d9] bg-white pl-12 pr-4 text-base outline-none transition focus:border-[#78977e] focus:ring-4 focus:ring-[#315c45]/10"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 193,
                                                columnNumber: 15
                                            }, this),
                                            query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setQuery(""),
                                                className: "absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#718071]",
                                                children: "Effacer"
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 191,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-4 flex flex-wrap gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterButton, {
                                                active: filter === "all",
                                                onClick: ()=>setFilter("all"),
                                                children: [
                                                    "Tous (",
                                                    total,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 203,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterButton, {
                                                active: filter === "pending",
                                                onClick: ()=>setFilter("pending"),
                                                children: [
                                                    "À accueillir (",
                                                    remaining,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 204,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterButton, {
                                                active: filter === "arrived",
                                                onClick: ()=>setFilter("arrived"),
                                                children: [
                                                    "Déjà arrivés (",
                                                    arrived,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 205,
                                                columnNumber: 15
                                            }, this),
                                            selectedGroup !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setSelectedGroup(null),
                                                className: "rounded-full bg-[#315c45] px-3.5 py-2 text-xs font-semibold text-white",
                                                children: [
                                                    "Groupe ",
                                                    selectedGroup,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        className: "ml-1 inline",
                                                        size: 13
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 208,
                                                        columnNumber: 42
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 207,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 202,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            groupedResults.map(([groupId, guests])=>{
                                                const groupTotal = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((g)=>g.groupId === groupId).length;
                                                const groupArrived = __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((g)=>g.groupId === groupId && state.checkIns[g.id]).length;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "overflow-hidden rounded-2xl border border-[#e5e7df] bg-white shadow-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between border-b border-[#eff0eb] bg-[#fbfcf9] px-4 py-3.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-3",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2ec] text-sm font-bold text-[#315c45]",
                                                                            children: groupId
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                            lineNumber: 221,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                                    className: "font-bold",
                                                                                    children: [
                                                                                        "Groupe ",
                                                                                        groupId
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 223,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-xs text-[#858b81]",
                                                                                    children: [
                                                                                        groupArrived,
                                                                                        "/",
                                                                                        groupTotal,
                                                                                        " arrivés · ",
                                                                                        groupTotal,
                                                                                        " personnes"
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 224,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                            lineNumber: 222,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                    lineNumber: 220,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: `rounded-full px-2.5 py-1 text-[11px] font-semibold ${groupArrived === groupTotal ? "bg-[#eaf2ec] text-[#315c45]" : "bg-[#f2f3ef] text-[#687166]"}`,
                                                                    children: groupArrived === groupTotal ? "Complet" : `${groupTotal - groupArrived} attendu(s)`
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                    lineNumber: 227,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                            lineNumber: 219,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "divide-y divide-[#f0f1ec]",
                                                            children: guests.map((guest)=>{
                                                                const isArrived = Boolean(state.checkIns[guest.id]);
                                                                const household = guest.householdId ? __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$data$2f$guests$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["INITIAL_GUESTS"].filter((g)=>g.householdId === guest.householdId) : [];
                                                                const householdArrived = household.length > 0 && household.every((g)=>Boolean(state.checkIns[g.id]));
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex min-w-0 items-center gap-3",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isArrived ? "bg-[#eaf2ec] text-[#315c45]" : "bg-[#f2f3ef] text-[#788075]"}`,
                                                                                    children: isArrived ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                                                        size: 17
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                        lineNumber: 240,
                                                                                        columnNumber: 46
                                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__["UserRound"], {
                                                                                        size: 17
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                        lineNumber: 240,
                                                                                        columnNumber: 68
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 239,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "min-w-0",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: `truncate text-sm font-semibold ${isArrived ? "text-[#647067]" : "text-[#252a24]"}`,
                                                                                            children: guest.name
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                            lineNumber: 243,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "mt-0.5 flex flex-wrap items-center gap-2",
                                                                                            children: [
                                                                                                guest.householdId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    className: "inline-flex items-center gap-1 text-[11px] text-[#8a7150]",
                                                                                                    children: [
                                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                                                                            size: 11
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                                            lineNumber: 245,
                                                                                                            columnNumber: 133
                                                                                                        }, this),
                                                                                                        " Couple / foyer"
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                                    lineNumber: 245,
                                                                                                    columnNumber: 57
                                                                                                }, this),
                                                                                                guest.note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    className: "text-[11px] text-[#9a8060]",
                                                                                                    children: guest.note
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                                    lineNumber: 246,
                                                                                                    columnNumber: 50
                                                                                                }, this),
                                                                                                isArrived && state.checkIns[guest.id] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    className: "text-[11px] text-[#64806a]",
                                                                                                    children: [
                                                                                                        "Arrivé à ",
                                                                                                        new Date(state.checkIns[guest.id].checkedInAt).toLocaleTimeString("fr-CA", {
                                                                                                            hour: "2-digit",
                                                                                                            minute: "2-digit"
                                                                                                        })
                                                                                                    ]
                                                                                                }, void 0, true, {
                                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                                    lineNumber: 248,
                                                                                                    columnNumber: 37
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                            lineNumber: 244,
                                                                                            columnNumber: 33
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 242,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                            lineNumber: 238,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap items-center gap-2 sm:justify-end",
                                                                            children: [
                                                                                guest.householdId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    onClick: ()=>toggleHousehold(guest),
                                                                                    className: "rounded-lg border border-[#e5e1d7] px-3 py-2 text-xs font-semibold text-[#806b4d] hover:bg-[#faf7f0]",
                                                                                    children: householdArrived ? "Annuler le couple" : "Pointer le couple"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 255,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                    onClick: ()=>toggleGuest(guest.id),
                                                                                    className: `min-w-[116px] rounded-lg px-3 py-2 text-xs font-bold transition ${isArrived ? "border border-[#dfe2d9] bg-white text-[#697166] hover:bg-[#f7f8f4]" : "bg-[#315c45] text-white hover:bg-[#254936]"}`,
                                                                                    children: isArrived ? "Annuler arrivée" : "Confirmer arrivée"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                                    lineNumber: 262,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                            lineNumber: 253,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, guest.id, true, {
                                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                    lineNumber: 237,
                                                                    columnNumber: 27
                                                                }, this);
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                            lineNumber: 231,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, groupId, true, {
                                                    fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                    lineNumber: 218,
                                                    columnNumber: 19
                                                }, this);
                                            }),
                                            visibleGuests.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-2xl border border-dashed border-[#d9ddd3] bg-white px-5 py-12 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                        className: "mx-auto mb-3 text-[#a0a69c]",
                                                        size: 26
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 278,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-semibold",
                                                        children: "Aucun invité trouvé"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 279,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-sm text-[#858b81]",
                                                        children: "Essaie un autre nom ou change le filtre."
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 280,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 277,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: "space-y-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "rounded-2xl border border-[#e5e7df] bg-white p-5 shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-4 flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "font-bold",
                                                                children: "Vue des groupes"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 290,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-xs text-[#858b81]",
                                                                children: "Sélectionne un groupe pour filtrer"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 291,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$party$2d$popper$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__PartyPopper$3e$__["PartyPopper"], {
                                                        size: 19,
                                                        className: "text-[#66816a]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 293,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 288,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-4 gap-2",
                                                children: groupStats.map((group)=>{
                                                    const complete = group.arrived === group.total;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setSelectedGroup(selectedGroup === group.groupId ? null : group.groupId),
                                                        className: `rounded-xl border p-2 text-center transition ${selectedGroup === group.groupId ? "border-[#315c45] bg-[#eaf2ec] ring-2 ring-[#315c45]/10" : complete ? "border-[#dce9dd] bg-[#f2f7f1]" : "border-[#eceee8] bg-[#fbfcf9] hover:border-[#aab9a8]"}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "block text-sm font-bold",
                                                                children: group.groupId
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 304,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mt-0.5 block text-[10px] text-[#7b8378]",
                                                                children: [
                                                                    group.arrived,
                                                                    "/",
                                                                    group.total
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 305,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, group.groupId, true, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 299,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 295,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4 flex items-center gap-4 text-[11px] text-[#858b81]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-2 w-2 rounded-full bg-[#91b596]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 311,
                                                                columnNumber: 61
                                                            }, this),
                                                            " Complet"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "h-2 w-2 rounded-full bg-[#d8ddd3]"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 312,
                                                                columnNumber: 61
                                                            }, this),
                                                            " En attente"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 312,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 310,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 287,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "rounded-2xl border border-[#e5e7df] bg-white p-5 shadow-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-3 flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        size: 18,
                                                        className: "text-[#a47c3e]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 318,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "font-bold",
                                                        children: "Réinitialisation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 319,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 317,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mb-4 text-sm leading-6 text-[#747b72]",
                                                children: "Remet toutes les personnes en attente. La liste des invités et leurs groupes ne seront pas supprimés."
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this),
                                            !showReset ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setShowReset(true),
                                                className: "flex w-full items-center justify-center gap-2 rounded-xl border border-[#eadfd5] px-3 py-2.5 text-sm font-semibold text-[#956044] hover:bg-[#fff9f5]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$rotate$2d$ccw$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__RotateCcw$3e$__["RotateCcw"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 324,
                                                        columnNumber: 19
                                                    }, this),
                                                    " Réinitialiser les arrivées"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 323,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "rounded-xl border border-[#eadfd5] bg-[#fffaf6] p-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm font-semibold text-[#855b42]",
                                                        children: "Confirmer la remise à zéro ?"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 328,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1 text-xs text-[#947b6b]",
                                                        children: "Cette action ne peut pas être annulée."
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 329,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mt-3 flex gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: resetAll,
                                                                className: "flex-1 rounded-lg bg-[#9b6046] px-3 py-2 text-xs font-bold text-white",
                                                                children: "Oui, réinitialiser"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 331,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>setShowReset(false),
                                                                className: "flex-1 rounded-lg border border-[#eadfd5] px-3 py-2 text-xs font-semibold",
                                                                children: "Annuler"
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                                lineNumber: 332,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 330,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 327,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 316,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                        className: "rounded-2xl bg-[#315c45] p-5 text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-2 flex items-center gap-2 text-white/75",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                        size: 17
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 339,
                                                        columnNumber: 75
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-semibold uppercase tracking-wider",
                                                        children: "Conseil accueil"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                        lineNumber: 339,
                                                        columnNumber: 101
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 339,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm leading-6 text-white/90",
                                                children: "Recherche le nom, annonce le numéro du groupe, puis confirme l'arrivée lorsque les invités sont dirigés vers leur table."
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                                lineNumber: 340,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                        lineNumber: 338,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                                lineNumber: 286,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        className: "mt-10 border-t border-[#e5e7df] pt-5 text-center text-xs text-[#92988e]",
                        children: "Wedding Seat Manager · Les données sont enregistrées dans ce navigateur."
                    }, void 0, false, {
                        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                        lineNumber: 345,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 140,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
        lineNumber: 121,
        columnNumber: 5
    }, this);
}
function StatCard({ icon, label, value, detail, accent = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `rounded-2xl border p-4 shadow-sm ${accent ? "border-[#d8e6d9] bg-[#f0f6ef]" : "border-[#e9e9e2] bg-white"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${accent ? "bg-[#dcebdc] text-[#315c45]" : "bg-[#f1f3ee] text-[#6e796d]"}`,
                children: icon
            }, void 0, false, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs font-medium text-[#7d8579]",
                children: label
            }, void 0, false, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 359,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 text-2xl font-bold tracking-tight",
                children: value
            }, void 0, false, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 360,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1 text-[11px] text-[#92988e]",
                children: detail
            }, void 0, false, {
                fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
                lineNumber: 361,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
        lineNumber: 357,
        columnNumber: 5
    }, this);
}
function FilterButton({ active, onClick, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$wedding$2d$seat$2d$manager$2f$wedding$2d$seat$2d$manager$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onClick,
        className: `rounded-full px-3.5 py-2 text-xs font-semibold transition ${active ? "bg-[#315c45] text-white" : "border border-[#e2e5dc] bg-white text-[#687166] hover:bg-[#f4f6f1]"}`,
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/wedding-seat-manager/wedding-seat-manager/app/page.tsx",
        lineNumber: 370,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c3e77c52._.js.map