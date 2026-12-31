// A picture level from Arrow Drift, playable: the unicorn, or the page's own window.ARROW_LEVEL. Same rule as the app: an arrow leaves when the
// straight line from its head to the edge touches no other arrow.
(function () {
  "use strict";
  const LEVEL = (typeof window !== "undefined" && window.ARROW_LEVEL) || {"w":50,"h":70,"pal":["#4b85ac","#5fae4c","#82ea68","#94d6eb","#a0703c","#c4faff","#d55192","#f568ae","#ff8fcc","#ffa54c","#ffbfe6","#ffea7b","#ffffff"],"c":[1,1,6,6,6,1,7,10,1,6,8,7,7,10,1,10,6,2,6,2,7,2,7,6,4,0,10,2,6,8,7,7,10,7,8,7,9,10,12,8,4,6,2,8,5,0,6,4,3,11,10,7,8,5,8,0,2,3,0,8,3,2,8,10,8,7,7,8,10,5,6,7,5,7,12,10,5,0,5,7,4,5,0,10,0,4,7,5,8,12,12,3,3,0,12,5,3,12,0,3,5,0,5,4,5,5,5,3,5,5,5,5,3,5,5,0,5,3,0,3,5,3,0,5,3,5,0,3,3,12,5,12,5,0,3,5,3,3,0,3,8,0,5,0,5,8,7,5,5,3,5,5,5,12,5,7],"a":[[33,83,82,132,131,231,230,280,279,229,227,277,275,225,226,176,174,124,123,73,71,171,170,220,219,269,264,214,213,163,162,113,114,164,165,215,218,168,166,116,115],[34,85,35,36,136,137,237,238,288,239,240,190,188,138,141,191,192,242,243,193,195,146,95,93,143,142,92,87,37,42],[1799,1999,2048,2098,2245,2240,2387,2437],[1200,1050,1001,951,853,854,805,810,861,862,964,1014],[3483,3476,3425,3424,3322,3272],[32,81],[1798,1796,1846,1845,1895,1894,1944,1942,1992,1990,2040,2038,1988],[3432,3383,3385,3335,3336,3287,3236,3235],[74,75,125,127,177,180,129,128,78,76],[3434,3435,3288,3237,3139,3089,3040,2640,2591,2541,2443,2444,2546],[1201,1152,1102,1104],[2042,2043,1993,1995,1945,1946,1896,1898,1848,1847],[1101,1051,1053,1003,1013,963,962,912,911,961,960,860,859,959,958,858,857,957,956,856,855,955,954,904,903,953,952,1002],[3426,3431],[117,118,169,69,70,120],[1998,1948],[1748,1698,1647,1696,1746,1893,1892,1941,1940,1989],[84,134],[1251,1153,1154,1256,1306,1357,1507,1605,1655,1704,1904,1955,2005,2107,2108,2159,2161,2112,2113,2064],[80,130],[3381,3380,3330,3329,3279,3278,3228,3223],[144,145],[3379,3378,3328,3327,3277,3274,3325,3326,3376,3377],[2397,2346,2296],[133,182,184,234,285,135,186,236],[3382,3333,3233],[2097,2195],[122,172],[2447,2497],[1997,2046,2045,2095,2093,2143,2142,2192,2188,2238,2237,2337,2239],[1947,1996],[1697,1747],[3323,3374,3375],[3334,3084,3085,2385,2386,2186,2187,2087,2088,2138,2139,2089],[3324,3222],[2396,2345,2339,2389,2388,2488,2486,2436],[3174,3172,3221,3219,3268,3266,3315,3313,3262,3213,3214,3165,3166,3117,3118,3069,3070],[3187,3138,3088,3039,2639,2590,2540,2393,2394,2496],[3332,3230],[2446,2395],[173,223,224,324,323,373],[1645,1545,1494,1444],[291,241],[2096,2145,2144,2194,2193],[3282,3180],[232,281,331,380,480,529,580,630,681,1281,1330,1380,1576,1676],[3286,3285],[221,222,272,273],[233,282,332,381,631],[3263,3264,3215,3217,3167,3169,3119,3121,3071,3122,3171,3170],[1745,1695],[2295,2290],[1054,1056],[284,283,383,382,982,983,1033,1032,1082,1084,1134,1133,1183,1185,1235,1234,1284],[1855,1856,1806,1805,1755,1756,1706,1707,1607,1608],[1016,966,917,717,619,369,320,270],[287,337],[2016,1965,1915,1864,1314,1265,1165,1116,1066,1017,967,918,718,620,370,321,271],[3229,3129,3178,3175,3124,3123,2970,2920,2614,2514,2416,2419,2572,2574,2374,2323,2173,2122,2072,2021,1971,1920,1870],[1694,1743,1793,1792,1842,1841,1891,1889,1939],[3232,3130],[278,328],[1794,1843],[1644,1544],[1905,1906,1956,1957,2007,2008,2059,2061],[1443,1493,1492,1542,1541,1441,1442,1392,1341,1391,1390,1340,1339,1439,1440,1590,1593,1643,1640,1690,1693,1791,1790,1740,1741],[2537,2536,3136,3135,3185],[3186,3137,3087,3038,2738,2737,2587,2538,2539,2489,2490,2440,2441,2391,2392],[2006,2057,2058,2109,2111,2062,2063,2013,2014],[322,372],[1393,1291,1289],[1057,1064,1114,1113,1263,1262,1112,1111,1311,1312,1862,1861,1361,1360,1110,1109,1159,1108],[3128,2778,2777,2727,2726,2676,2671,2621,2670,2720,2719,2770,2771,2721,2725,2775,2772,2822,2821,2872,2874,2923,2973,2971,3022,3024,2974,2977,2927],[2009,2012,1962,1958,1908,1907,1807,1808,1757,1760,1410],[3132,3082,3033,2383,2334,2184,2135,2085,2036,1986,1937,1887,1836,1686,1635,1535,1484,1434,1383],[2092,2041,2091,2090,2141],[3073,3075,3025,3026,3126,3127,3027],[422,672,721,921,970,1270,1273,1175,1176,1078,728,677],[3079,2929,2930,2830,2831,2381,2376,2326,2325,2125,2124,1324,1325,1275,1276,1376,1375,1825],[1709,1708,1658,1659,1609],[427,527,526,626,625,575,574,524,525,475,476,426],[3081,3032,2332,2327,2277,2276,2126,2127,2077,2078,2028,2029,1979,1980,1930,1879,1875,2075,2026,1926,1927,1977,1928],[640,790,1035,985,934,884,833,433,384,334],[1809,1860,1858],[3133,3083,3034,2384,2335,2185,2136,2086,2037,1987,1938,1888,1837,1687,1636,1536,1485,1435,1333,1332],[539,537,586,636,637,587,590,639,638],[3037,2787],[3080,3030,3031,2881],[2688,2638,2589],[521,671,720,920,969,1219],[739,789,838],[528,579,629,680],[935,885,886,836,837,787,788,688],[1839,1489,1438,1338],[2717,2718,2768,2769,2819,2820,2870,2871,2921,2922],[578,577,627,628,678,679,1179,1178,1228,1227,1427,1426,1476],[2877,2926,2925,2876,2875,2924],[883,933,984,1034,1085,1135,1186,1286,1337,1487,1538,1838],[1136,1086],[1637,1537,1486,1436,1283,1282,1132],[936,887],[687,737,835],[1936,1932,1882,1881,1831,1826,1726,1727,1577,1578,1528,1529,1479,1480,1580,1579,1629,1628,1778,1777],[2826,2823],[670,719,919,968,1268,1267,1067],[1630,1680,1679,1779,1782,1832,1833,1883,1886],[1386,1336,1335,1285],[2879,2829,2780],[2035,1985,1983,2032,2030,2080,2079,2129,2128,2178,2177,2227,2228,2278,2279,2179,2180,2130,2131,2081,2082,2182,2181,2231,2230,2280,2282,2232,2233,2083,2034],[1785,1734,1733],[1735,1684,1682,1432,1431,1331,1433,1633,1634,1534],[1835,1784,1783,1834],[2615,2617,2567,2568,2518,2519,2469,2467,2517,2516,2466,2515,2565,2566],[1815,1865,1869,1819,1823,1373],[1315,1365,1366,1316,1317,1266,1166],[2575,2576,2729],[1415,1765,1772,1472],[2666,2667,2618,2619,2569,2570,2520],[3331,3280],[1671,1471,1422,1372,1321,1319,1369,1368,1418,1417,1617,1616,1716],[1966,1970,2020,2017],[2679,2628,2528,2527,2477,2476,2426,2425,2375,2324,2174,2123,2073,2022,1972,1921,1871],[1269,1416,1566],[1519,1419,1420,1370],[2728,2626,2622,2571,2669,2668],[1721,1717,1667,1669,1569,1618,1468],[2121,2117,2015],[1681,1481],[2577,2526,2525,2475],[2067,2071],[2579,2529,2478,2428,2427],[1230,1280,1329,1379,1526],[1229,1279,1278,1378],[1371,1421,1470,1670],[1982,1880],[1922,1872,1873,2023],[1128,1226,1225],[2076,1929],[3182,3131],[2730,2430],[1557,1606,1656,1705],[1287,1187],[371,471],[1065,1115,1164,1264,1313,1863,1914,1964,1963,1912],[1732,1730],[1105,1107,1157,1158,1208,1209,1559,1558,1258,1257,1207,1206,1156,1155],[1910,1911],[1816,1818],[1916,1919],[1323,1274],[2776,2827],[2429,2479],[730,980],[1030,1180],[2283,2333],[2439,2390]]};
  const HALF = 0.125 + 1e-4; // arrow half width, in grid cells
  const HEARTS = 3;
  const W = LEVEL.w, H = LEVEL.h;

  const arrows = LEVEL.a.map((cells, id) => {
    const pts = cells.map((p) => [p % W, H - 1 - Math.floor(p / W)]); // head first, y down
    const dx = pts[0][0] - pts[1][0], dy = pts[0][1] - pts[1][1], l = Math.hypot(dx, dy);
    return { id, pts, dir: [dx / l, dy / l], color: LEVEL.pal[LEVEL.c[id]] };
  });

  // Distance from the head of [a] to where its path first touches [b], or null.
  function entry(a, b) {
    const [hx, hy] = a.pts[0], [dx, dy] = a.dir;
    let best = null;
    for (let i = 0; i + 1 < b.pts.length; i++) {
      const [p, q] = [b.pts[i], b.pts[i + 1]].map(([x, y]) =>
        [(x - hx) * dx + (y - hy) * dy, (y - hy) * dx - (x - hx) * dy]);
      let lo = 0, hi = 1;
      const ds = q[1] - p[1];
      if (Math.abs(ds) < 1e-9) { if (Math.abs(p[1]) > HALF) continue; }
      else {
        const u = (-HALF - p[1]) / ds, v = (HALF - p[1]) / ds;
        lo = Math.max(0, Math.min(u, v)); hi = Math.min(1, Math.max(u, v));
        if (lo > hi) continue;
      }
      const t1 = p[0] + (q[0] - p[0]) * lo, t2 = p[0] + (q[0] - p[0]) * hi;
      if (Math.max(t1, t2) < 0) continue;
      const t = Math.max(0, Math.min(t1, t2));
      if (best === null || t < best) best = t;
    }
    return best;
  }
  const blockers = arrows.map((a) => {
    const m = new Map();
    for (const b of arrows) if (b !== a) { const t = entry(a, b); if (t !== null) m.set(b.id, t); }
    return m;
  });

  function newGame() { return { idle: new Set(arrows.map((a) => a.id)), hearts: HEARTS }; }
  function hit(game, id) { // nearest arrow still in the way, or null when the path is clear
    let t = null;
    for (const [b, d] of blockers[id]) if (game.idle.has(b) && (t === null || d < t)) t = d;
    return t;
  }
  const core = { arrows, newGame, hit, movable: (g) => [...g.idle].filter((id) => hit(g, id) === null) };
  if (typeof module !== "undefined") { module.exports = core; return; }

  const root = document.getElementById("play");
  const canvas = document.createElement("canvas");
  if (!root || !canvas.getContext) return; // the picture stays
  const ctx = canvas.getContext("2d");
  const $ = (n) => root.querySelector(n);
  const bar = $(".bar"), left = $(".left"), hearts = $(".hearts"), end = $(".end"), endText = $(".end p"), hint = $(".hint");
  const T = window.ARROW_TEXT || { // the translated pages bring their own
    label: "Playable puzzle: a unicorn made of 156 arrows. The Show me one button marks an arrow that can leave.",
    one: "1 arrow left", many: "# arrows left", hearts: "# of 3 hearts left",
    won: "You cleared the unicorn. 499 more pictures are in the game.",
    lost: "Out of hearts, with # arrows to go.",
  };
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", T.label);
  if (window.ARROW_LEVEL) canvas.style.aspectRatio = `${W + 1} / ${H + 1}`;
  $("img, .wait").replaceWith(canvas);
  bar.hidden = false;

  let game, flying, marked, raf = 0, cell = 1, ox = 0, oy = 0;

  function trace(pts) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](ox + x * cell, oy + y * cell));
  }
  function draw(a, pts, color) {
    const w = Math.max(cell * 0.27, 1.9), [x, y] = pts[0], [dx, dy] = a.dir;
    ctx.strokeStyle = ctx.fillStyle = color;
    trace(pts);
    ctx.globalAlpha = 0.22; ctx.lineWidth = w * 2.6; ctx.stroke();
    ctx.globalAlpha = 1; ctx.lineWidth = w; ctx.stroke();
    const hx = ox + x * cell, hy = oy + y * cell, s = w * 1.55;
    ctx.beginPath();
    ctx.moveTo(hx + dx * s * 1.3, hy + dy * s * 1.3);
    ctx.lineTo(hx - dx * s * 0.6 - dy * s, hy - dy * s * 0.6 + dx * s);
    ctx.lineTo(hx - dx * s * 0.6 + dy * s, hy - dy * s * 0.6 - dx * s);
    ctx.fill();
  }
  // The arrow after its head moved [d] cells forward: the body follows its own bends.
  function moved(a, d) {
    const [x, y] = a.pts[0], out = [[x + a.dir[0] * d, y + a.dir[1] * d]];
    let rest = a.pts.reduce((s, p, i) => i ? s + Math.hypot(p[0] - a.pts[i - 1][0], p[1] - a.pts[i - 1][1]) : 0, 0);
    a.len = rest;
    let prev = out[0];
    for (const p of a.pts) {
      const l = Math.hypot(p[0] - prev[0], p[1] - prev[1]);
      if (l >= rest) { if (l > 0) out.push([prev[0] + (p[0] - prev[0]) * rest / l, prev[1] + (p[1] - prev[1]) * rest / l]); return out; }
      if (l > 0) out.push(p);
      rest -= l; prev = p;
    }
    return out;
  }
  function frame(now) {
    raf = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.fillStyle = "#4b4a86";
    const r = Math.max(cell * 0.09, 0.7);
    for (const a of arrows) if (!game.idle.has(a.id)) for (const [x, y] of a.pts) ctx.fillRect(ox + x * cell - r, oy + y * cell - r, r * 2, r * 2);
    for (const id of game.idle) if (!flying.has(id)) draw(arrows[id], arrows[id].pts, id === marked ? "#fff" : arrows[id].color);
    if (marked !== null) {
      const [x, y] = arrows[marked].pts[0];
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 2; ctx.globalAlpha = 1;
      ctx.beginPath(); ctx.arc(ox + x * cell, oy + y * cell, Math.max(cell * 2.2, 16), 0, 7); ctx.stroke();
    }
    for (const [id, f] of flying) {
      const a = arrows[id], t = (now - f.start) / 1000;
      if (f.stop === null) {
        const d = 48 * Math.max(0, t);
        if (calm.matches || d > W + H + (a.len || 0)) { flying.delete(id); continue; }
        draw(a, moved(a, d), "#5dff4d");
      } else { // bump into the arrow in the way and slide back
        const k = Math.min(1, Math.max(0, t) / 0.42);
        if (k >= 1) { flying.delete(id); draw(a, a.pts, a.color); continue; }
        draw(a, calm.matches ? a.pts : moved(a, f.stop * Math.sin(Math.PI * k)), "#ff5a5a");
      }
    }
    if (flying.size) paint();
  }
  function paint() { if (!raf) raf = requestAnimationFrame(frame); }

  function status() {
    left.textContent = game.idle.size === 1 ? T.one : T.many.replace("#", game.idle.size);
    hearts.textContent = "♥".repeat(game.hearts) + "♡".repeat(HEARTS - game.hearts);
    hearts.setAttribute("aria-label", T.hearts.replace("#", game.hearts));
    const won = !game.idle.size, lost = !game.hearts;
    end.hidden = !won && !lost;
    hint.disabled = won || lost;
    if (won) endText.textContent = T.won;
    if (lost) endText.textContent = T.lost.replace("#", game.idle.size);
    if (won || lost) root.dispatchEvent(new CustomEvent("finish", { detail: { won, hearts: game.hearts } }));
  }
  function tap(id) {
    marked = null;
    const t = hit(game, id);
    flying.set(id, { start: performance.now(), stop: t === null ? null : Math.max(0.35, t - 0.4) });
    if (t === null) game.idle.delete(id); else game.hearts--;
    status(); paint();
  }
  function start() { game = newGame(); flying = new Map(); marked = null; status(); paint(); }
  function size() {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(box.width * dpr); canvas.height = Math.round(box.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = Math.min(box.width / (W + 1), box.height / (H + 1));
    ox = (box.width - (W - 1) * cell) / 2; oy = (box.height - (H - 1) * cell) / 2;
    paint();
  }
  canvas.addEventListener("click", (e) => {
    if (!game.hearts) return;
    const box = canvas.getBoundingClientRect();
    const x = (e.clientX - box.left - ox) / cell, y = (e.clientY - box.top - oy) / cell;
    // Like the app: near a finger, an arrow that can leave wins over one that cannot.
    const reach = Math.max(0.9, 11 / cell);
    let pick = null, score = Infinity;
    for (const id of game.idle) {
      if (flying.has(id)) continue;
      const pts = arrows[id].pts;
      let d = Infinity;
      for (let i = 0; i + 1 < pts.length; i++) {
        const [ax, ay] = pts[i], bx = pts[i + 1][0] - ax, by = pts[i + 1][1] - ay;
        const k = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by) / (bx * bx + by * by)));
        d = Math.min(d, Math.hypot(x - ax - bx * k, y - ay - by * k));
      }
      if (d > reach) continue;
      if (hit(game, id) !== null) d += 1000;
      if (d < score) { score = d; pick = id; }
    }
    if (pick !== null) tap(pick);
  });
  hint.addEventListener("click", () => {
    const m = core.movable(game);
    marked = m.length ? m[Math.floor(Math.random() * m.length)] : null;
    paint();
  });
  $(".again").addEventListener("click", start);
  new ResizeObserver(size).observe(canvas);
  start(); size();
})();
