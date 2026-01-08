// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import './styles/globals.css'
// import { Provider } from 'react-redux'
// import { store } from './app/store'

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </React.StrictMode>,
// )
// import SpeedTest from "@cloudflare/speedtest";
// // import "./style.css";

// const app = document.querySelector("#root");

// app.innerHTML = `
//   <div style="font-family: system-ui; padding: 16px;">
//     <h1>Cloudflare Speedtest</h1>
//     <p id="state">State: idle</p>
//     <pre id="out" style="background:#111; color:#0f0; padding:12px; border-radius:8px; overflow:auto;"></pre>
//     <button id="start">Start test</button>
//   </div>
// `;

// const stateEl = document.querySelector("#state");
// const outEl = document.querySelector("#out");
// const btn = document.querySelector("#start");

// btn.addEventListener("click", () => {
//   outEl.textContent = "";
//   stateEl.textContent = "State: starting...";

//   const test = new SpeedTest({
//     autoStart: false, 

//     downloadApiUrl: "https://speed.cloudflare.com/__down",
//     uploadApiUrl: "https://speed.cloudflare.com/__up",

//     //  Latency / Ping
//     latencyApiUrl: "https://speed.cloudflare.com/__ping",
//     latencyMeasurementCount: 20, //time 20s

//     //  Download test tuning
//     downloadMeasurementInterval: 200,
//     downloadMeasurementCount: 20,
//     downloadConcurrency: 4,

//       //  Upload test tuning
//     uploadMeasurementInterval: 200,
//     uploadMeasurementCount: 20,
//     uploadConcurrency: 2,

//       //  Packet loss 
//     turnServerUri: "turn:turn.cloudflare.com:3478",

//     // turnServerCredsApiUrl: "https://speed.cloudflare.com/turn-creds",

//     measurementDuration: 10000, // total test time (ms)
//     logLevel: "debug", 
//   });



//   test.onStateChange = (state) => {
//     stateEl.textContent = `State: ${state}`;
//   };

//   test.onFinish = (results) => {
//     outEl.textContent = JSON.stringify(results, null, 2);
//   };

//   test.onError = (err) => {
//     outEl.textContent = `ERROR: ${err?.message || err}`;
//     console.error(err);
//   };

//   test.play();
// });





/////////////////////////////////////////////////////
// import SpeedTest from "@cloudflare/speedtest";
// // import "./style.css";

// const app = document.querySelector("#root");

// app.innerHTML = `
//   <div style="font-family: system-ui; padding: 16px;">
//     <h1>Cloudflare Speedtest (Continuous)</h1>

//     <div style="display:flex; gap:12px; align-items:center; margin: 12px 0; flex-wrap: wrap;">
//       <label for="interval">Update every:</label>
//       <select id="interval">
//         <option value="15">15s</option>
//         <option value="20" selected>20s</option>
//         <option value="25">25s</option>
//       </select>

//       <button id="start">Start</button>
//       <button id="stop" disabled>Stop</button>
//     </div>

//     <p id="state">State: idle</p>
//     <p id="last">Last result: -</p>

//     <pre id="out" style="background:#111; color:#0f0; padding:12px; border-radius:8px; overflow:auto; min-height: 220px;"></pre>
//   </div>
// `;

// const stateEl = document.querySelector("#state");
// const lastEl = document.querySelector("#last");
// const outEl = document.querySelector("#out");
// const startBtn = document.querySelector("#start");
// const stopBtn = document.querySelector("#stop");
// const intervalSel = document.querySelector("#interval");

// let running = false;

// // ----- helpers -----
// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// const nowText = () => new Date().toLocaleString();

// function createSpeedTest() {
//   return new SpeedTest({
//     autoStart: false,

//     downloadApiUrl: "https://speed.cloudflare.com/__down",
//     uploadApiUrl: "https://speed.cloudflare.com/__up",

//     // Latency / Ping
//     latencyApiUrl: "https://speed.cloudflare.com/__ping",
//     latencyMeasurementCount: 20,

//     // Download tuning
//     downloadMeasurementInterval: 200,
//     downloadMeasurementCount: 20,
//     downloadConcurrency: 4,

//     // Upload tuning
//     uploadMeasurementInterval: 200,
//     uploadMeasurementCount: 20,
//     uploadConcurrency: 2,

//     turnServerUri: "turn:turn.cloudflare.com:3478",

//     measurementDuration: 10000,
//     logLevel: "debug",
//   });
// }

// function runOnce() {
//   return new Promise((resolve, reject) => {
//     const test = createSpeedTest();

//     test.onStateChange = (state) => {
//       stateEl.textContent = `State: ${state}`;
//     };

//     test.onFinish = (results) => resolve(results);

//     test.onError = (err) => {
//       const msg = String(err?.message || err);

//       if (msg.includes("packet loss") || msg.includes("turnServerUser")) {
//         console.warn("Packet loss skipped:", err);
//         return;
//       }

//       reject(err);
//     };

//     test.play();
//   });
// }

// // continuous loop
// async function loop() {
//   while (running) {
//     const intervalMs = Number(intervalSel.value) * 1000;
//     const startedAt = Date.now();

//     try {
//       stateEl.textContent = "State: running...";
//       const results = await runOnce();

//       outEl.textContent = JSON.stringify(results, null, 2);
//       lastEl.textContent = `Last result: ${nowText()}`;
//     } catch (e) {
//       console.error("Test failed:", e);
//       outEl.textContent = `ERROR: ${e?.message || e}\n\nRetrying...`;
//       lastEl.textContent = `Last result: ${nowText()} (failed)`;

//       stateEl.textContent = "State: retrying in 3s...";
//       await sleep(3000);
//       continue;
//     }

//     const elapsed = Date.now() - startedAt;
//     const waitMs = Math.max(0, intervalMs - elapsed);

//     stateEl.textContent = `State: waiting ${Math.round(waitMs / 1000)}s...`;
//     await sleep(waitMs);
//   }

//   stateEl.textContent = "State: stopped";
// }

// startBtn.addEventListener("click", () => {
//   if (running) return;

//   running = true;
//   startBtn.disabled = true;
//   stopBtn.disabled = false;
//   intervalSel.disabled = true;

//   outEl.textContent = "";
//   lastEl.textContent = "Last result: -";
//   stateEl.textContent = "State: starting...";

//   loop();
// });

// stopBtn.addEventListener("click", () => {
//   running = false;

//   startBtn.disabled = false;
//   stopBtn.disabled = true;
//   intervalSel.disabled = false;
// });








































// import React, { useCallback, useRef, useState } from "react";
// import ReactDOM from "react-dom/client";
// import SpeedTest from "@cloudflare/speedtest";

// const PARALLEL_STREAMS_ASSUMED = 6;
// const PACKETLOSS_PINGS = 20;
// const PACKETLOSS_TIMEOUT_MS = 1500;

// const VARIATION_SAMPLES = 20;
// const VARIATION_INTERVAL_MS = 80;
// const TIME_TO_MAX_INTERVAL_MS = 120;

// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// function toMbpsFromBps(bps) {
//   if (typeof bps !== "number" || !Number.isFinite(bps)) return null;
//   return +(bps / 1_000_000).toFixed(2);
// }

// function toMs(x) {
//   if (typeof x !== "number" || !Number.isFinite(x)) return null;
//   return +x.toFixed(2);
// }

// function clampNonNegative(x) {
//   if (typeof x !== "number" || !Number.isFinite(x)) return null;
//   return x < 0 ? 0 : x;
// }

// function safeNum(x, fallback = 0) {
//   return typeof x === "number" && Number.isFinite(x) ? x : fallback;
// }

// function shouldIgnoreError(err) {
//   const msg = String(err?.message || err);
//   return msg.includes("packet loss") || msg.includes("turnServerUser");
// }

// async function estimatePacketLossPercent() {
//   const urlBase = "https://speed.cloudflare.com/cdn-cgi/trace";

//   let fails = 0;

//   const one = async () => {
//     const controller = new AbortController();
//     const t = setTimeout(() => controller.abort(), PACKETLOSS_TIMEOUT_MS);

//     try {
//       const res = await fetch(`${urlBase}?pl=${Math.random()}`, {
//         cache: "no-store",
//         signal: controller.signal,
//       });
//       clearTimeout(t);
//       if (!res.ok) fails += 1;
//     } catch {
//       clearTimeout(t);
//       fails += 1;
//     }
//   };

//   for (let i = 0; i < PACKETLOSS_PINGS; i++) {
//     await one();
//     await sleep(30);
//   }

//   const loss = (fails / PACKETLOSS_PINGS) * 100;
//   return +loss.toFixed(2);
// }

// async function measureTraceTimingsEstimated() {
//   const base = "https://speed.cloudflare.com/cdn-cgi/trace";

//   const t0 = performance.now();
//   const res1 = await fetch(`${base}?ts=${Date.now()}`, { cache: "no-store" });
//   const t1 = performance.now();
//   const txt1 = await res1.text();

//   const t2 = performance.now();
//   const res2 = await fetch(`${base}?ts2=${Date.now()}`, { cache: "no-store" });
//   const t3 = performance.now();
//   await res2.text();

//   let colo = null;
//   try {
//     const lines = txt1.split("\n");
//     for (const line of lines) {
//       const [k, v] = line.split("=");
//       if (k === "colo") colo = v;
//     }
//   } catch {}

//   const firstMs = clampNonNegative(t1 - t0) ?? 0;
//   const secondMs = clampNonNegative(t3 - t2) ?? 0;

//   const dnsEstimate = clampNonNegative(firstMs - secondMs);

//   const ttfbEstimate = firstMs;

//   return {
//     dnsResolveMs: toMs(dnsEstimate ?? 0),
//     ttfbMs: toMs(ttfbEstimate ?? 0),
//     serverColo: colo ?? "",
//   };
// }

// function estimateRttLocalMs(rttInternetMs) {
//   const nav = navigator;
//   const conn = nav?.connection || nav?.mozConnection || nav?.webkitConnection;
//   const rtt = conn?.rtt;
//   if (typeof rtt === "number" && Number.isFinite(rtt) && rtt > 0)
//     return toMs(rtt);
//   const approx = Math.max(1, safeNum(rttInternetMs, 10) * 0.4);
//   return toMs(approx);
// }

// function estimateTransferredMB(avgMbps, durationSec) {
//   const mb = (safeNum(avgMbps, 0) * safeNum(durationSec, 0)) / 8;
//   return +mb.toFixed(2);
// }

// function percentile(sorted, p) {
//   if (!sorted.length) return 0;
//   const idx = Math.ceil((p / 100) * sorted.length) - 1;
//   return sorted[Math.min(Math.max(idx, 0), sorted.length - 1)];
// }

// async function measureLatencyVariation() {
//   const base = "https://speed.cloudflare.com/cdn-cgi/trace";
//   const samples = [];

//   for (let i = 0; i < VARIATION_SAMPLES; i++) {
//     const t0 = performance.now();
//     try {
//       await fetch(`${base}?lv=${Date.now()}_${i}`, { cache: "no-store" });
//       const t1 = performance.now();
//       samples.push(clampNonNegative(t1 - t0) ?? 0);
//     } catch {
//       samples.push(0);
//     }
//     await sleep(VARIATION_INTERVAL_MS);
//   }

//   const sorted = [...samples].sort((a, b) => a - b);
//   const minMs = sorted[0] ?? 0;
//   const maxMs = sorted[sorted.length - 1] ?? 0;
//   const avgMs =
//     samples.reduce((sum, v) => sum + safeNum(v, 0), 0) /
//     Math.max(1, samples.length);

//   return {
//     minMs: toMs(minMs) ?? 0,
//     maxMs: toMs(maxMs) ?? 0,
//     avgMs: toMs(avgMs) ?? 0,
//     p95Ms: toMs(percentile(sorted, 95)) ?? 0,
//     samples: samples.length,
//   };
// }

// function startTimeToMaxSampler(test, startedAtMs) {
//   let alive = true;
//   const series = [];

//   const tick = async () => {
//     while (alive) {
//       try {
//         const bps =
//           test?.results?.getDownloadBandwidth?.() ??
//           test?.getResults?.()?.getDownloadBandwidth?.();
//         const mbps = toMbpsFromBps(bps);
//         const tSec = (Date.now() - startedAtMs) / 1000;
//         if (typeof mbps === "number" && Number.isFinite(mbps)) {
//           series.push({ tSec: +tSec.toFixed(2), mbps });
//         }
//       } catch {
//         // ignore
//       }
//       await sleep(TIME_TO_MAX_INTERVAL_MS);
//     }
//   };

//   tick();

//   return {
//     stop: () => {
//       alive = false;
//     },
//     get: () => series,
//   };
// }

// function computeTimeToMaxSpeed(series, thresholdRatio = 0.95) {
//   if (!Array.isArray(series) || series.length < 2) return 0;

//   let peak = 0;
//   for (const p of series) peak = Math.max(peak, safeNum(p.mbps, 0));
//   if (peak <= 0) return 0;

//   const target = peak * thresholdRatio;
//   for (const p of series) {
//     if (safeNum(p.mbps, 0) >= target) return +safeNum(p.tSec, 0).toFixed(2);
//   }
//   return 0;
// }

// function buildSpeedPulseAndDataFlow(
//   results,
//   trace,
//   runMeta,
//   packetLossPercent,
//   latencyVariation,
//   timeToMaxSpeedSec
// ) {
//   const summary = results?.getSummary?.() || {};

//   const unloadedLatency = results?.getUnloadedLatency?.() ?? summary.latency;
//   const unloadedJitter = results?.getUnloadedJitter?.() ?? summary.jitter;

//   const dlLoadedLatency =
//     results?.getDownLoadedLatency?.() ?? summary.downLoadedLatency;
//   const dlLoadedJitter =
//     results?.getDownLoadedJitter?.() ?? summary.downLoadedJitter;

//   const ulLoadedLatency =
//     results?.getUpLoadedLatency?.() ?? summary.upLoadedLatency;
//   const ulLoadedJitter =
//     results?.getUpLoadedJitter?.() ?? summary.upLoadedJitter;

//   const downloadBps =
//     results?.getDownloadBandwidth?.() ?? summary.download ?? null;
//   const uploadBps = results?.getUploadBandwidth?.() ?? summary.upload ?? null;

//   const avgDownMbps = toMbpsFromBps(downloadBps) ?? 0;
//   const avgUpMbps = toMbpsFromBps(uploadBps) ?? 0;

//   const rttInternetMs = toMs(unloadedLatency) ?? 0;
//   const rttLocalMs = estimateRttLocalMs(rttInternetMs);

//   const bbDown = clampNonNegative(dlLoadedLatency - unloadedLatency) ?? 0;
//   const bbUp = clampNonNegative(ulLoadedLatency - unloadedLatency) ?? 0;

//   const durationSec = runMeta?.durationSec ?? 0;

//   return {
//     speedPulse: {
//       rttLocalMs,
//       rttInternetMs,
//       ttfbInternetMs: trace?.ttfbMs ?? 0,
//       jitterMs: toMs(unloadedJitter) ?? 0,

//       // rttDuringDownloadMs: toMs(dlLoadedLatency) ?? 0,
//       dnsResolveMs: trace?.dnsResolveMs ?? 0,
//       jitterDuringDownloadMs: toMs(dlLoadedJitter) ?? 0,

//       // rttDuringUploadMs: toMs(ulLoadedLatency) ?? 0,
//       // jitterDuringUploadMs: toMs(ulLoadedJitter) ?? 0,

//       bufferbloatDownloadMs: toMs(bbDown) ?? 0,
//       bufferbloatUploadMs: toMs(bbUp) ?? 0,
//       parallelStreams: PARALLEL_STREAMS_ASSUMED,
//       packetLossPercent: packetLossPercent ?? 0,

//       // --- NEW fields (PDF-aligned) ---
//       latencyVariationMs: {
//         min: latencyVariation?.minMs ?? 0,
//         max: latencyVariation?.maxMs ?? 0,
//         avg: latencyVariation?.avgMs ?? 0,
//         p95: latencyVariation?.p95Ms ?? 0,
//         samples: latencyVariation?.samples ?? 0,
//       },
//       timeToMaxSpeedSec: toMs(timeToMaxSpeedSec) ?? 0,
//     },

//     dataFlow: {
//       mediaDownloadAvgMbps: avgDownMbps,
//       mediaUploadAvgMbps: avgUpMbps,

//       // placeholder peak = avg (we can compute real peak later)
//       peakDownloadMbps: avgDownMbps,
//       peakUploadMbps: avgUpMbps,

//       totalTestDurationSec: toMs(durationSec) ?? 0,

//       transferredData: {
//         downloadMB: estimateTransferredMB(avgDownMbps, durationSec),
//         uploadMB: estimateTransferredMB(avgUpMbps, durationSec),
//       },
//     },

//     meta: {
//       finishedAtLocal: new Date().toLocaleString(),
//       cloudflareColo: trace?.serverColo ?? "",
//       notes:
//         "Web estimates used for: rttLocalMs, dnsResolveMs, packetLossPercent, transferredData, parallelStreams, latencyVariationMs, timeToMaxSpeedSec",
//     },
//   };
// }

// function createSpeedTest() {
//   return new SpeedTest({
//     autoStart: false,
//     downloadApiUrl: "https://speed.cloudflare.com/__down",
//     uploadApiUrl: "https://speed.cloudflare.com/__up",
//     measureDownloadLoadedLatency: true,
//     measureUploadLoadedLatency: true,
//     turnServerUri: "turn:turn.cloudflare.com:3478",
//   });
// }

// function App() {
//   const [state, setState] = useState("idle");
//   const [lastRun, setLastRun] = useState("-");
//   const [output, setOutput] = useState("");

//   const activeTestRef = useRef(null);

//   // --- NEW: streaming output helpers (keeps all logic; only adds UI streaming) ---
//   const appendOutput = useCallback((line) => {
//     setOutput((prev) => (prev ? prev + "\n" + line : line));
//   }, []);

//   const replaceOutput = useCallback((text) => {
//     setOutput(text);
//   }, []);

//   const safeString = (v) => {
//     try {
//       if (typeof v === "string") return v;
//       return JSON.stringify(v, null, 2);
//     } catch {
//       return String(v);
//     }
//   };

//   const latestSeriesRef = useRef([]);

//   const runOnce = useCallback(
//     (startedAtMs) => {
//       return new Promise((resolve, reject) => {
//         const test = createSpeedTest();
//         activeTestRef.current = test;

//         const sampler = startTimeToMaxSampler(test, startedAtMs);

//         // --- NEW: live ticker (updates output while running) ---
//         let live = true;
//         const liveTick = async () => {
//           while (live) {
//             try {
//               const series = sampler.get();
//               latestSeriesRef.current = series;

//               const last = series[series.length - 1];
//               const peak = series.reduce(
//                 (m, p) => Math.max(m, safeNum(p.mbps, 0)),
//                 0
//               );

//               if (last && typeof last.mbps === "number") {
//                 appendOutput(
//                   `[live] t=${last.tSec}s  dl=${last.mbps} Mbps  peak=${peak.toFixed(
//                     2
//                   )} Mbps`
//                 );
//               }
//             } catch {
//               // ignore
//             }
//             await sleep(500);
//           }
//         };
//         liveTick();

//         test.onStateChange = (s) => {
//           setState(s);
//           appendOutput(`[state] ${s}`);
//         };

//         test.onFinish = (results) => {
//           live = false;
//           sampler.stop();
//           activeTestRef.current = null;

//           appendOutput("[finish] speedtest finished, building final output...");
//           resolve({ results, series: sampler.get() });
//         };

//         test.onError = (err) => {
//           if (shouldIgnoreError(err)) {
//             console.warn("Non-fatal speedtest error ignored:", err);
//             appendOutput(`[warn] ignored error: ${String(err?.message || err)}`);
//             return;
//           }
//           live = false;
//           sampler.stop();
//           activeTestRef.current = null;

//           appendOutput(`[error] ${String(err?.message || err)}`);
//           reject(err);
//         };

//         test.play();
//       });
//     },
//     [appendOutput]
//   );

//   const runSingle = useCallback(async () => {
//     replaceOutput("");
//     setLastRun("-");
//     setState("running...");

//     appendOutput("[run] starting...");

//     const startedAt = Date.now();

//     try {
//       const tracePromise = measureTraceTimingsEstimated()
//         .then((trace) => {
//           appendOutput("[trace] " + safeString(trace));
//           return trace;
//         })
//         .catch(() => {
//           const fallback = { dnsResolveMs: 0, ttfbMs: 0, serverColo: "" };
//           appendOutput("[trace] failed; using fallback " + safeString(fallback));
//           return fallback;
//         });

//       const packetLossPromise = estimatePacketLossPercent()
//         .then((pl) => {
//           appendOutput(`[packetLoss] ${pl}%`);
//           return pl;
//         })
//         .catch(() => {
//           appendOutput("[packetLoss] failed; using fallback 0%");
//           return 0;
//         });

//       const latencyVarPromise = measureLatencyVariation()
//         .then((lv) => {
//           appendOutput("[latencyVariation] " + safeString(lv));
//           return lv;
//         })
//         .catch(() => {
//           const fallback = { minMs: 0, maxMs: 0, avgMs: 0, p95Ms: 0, samples: 0 };
//           appendOutput(
//             "[latencyVariation] failed; using fallback " + safeString(fallback)
//           );
//           return fallback;
//         });

//       appendOutput("[run] running speedtest core...");
//       const { results, series } = await runOnce(startedAt);

//       appendOutput("[run] core results snapshot (summary):");
//       try {
//         const summary = results?.getSummary?.() || {};
//         appendOutput("[summary] " + safeString(summary));
//       } catch {
//         appendOutput("[summary] unavailable");
//       }

//       const trace = await tracePromise;
//       const packetLossPercent = await packetLossPromise;
//       const latencyVariation = await latencyVarPromise;

//       const durationSec = (Date.now() - startedAt) / 1000;
//       appendOutput(`[run] durationSec=${durationSec.toFixed(2)}s`);

//       // compute time-to-max-speed (95% of peak)
//       const timeToMaxSpeedSec = computeTimeToMaxSpeed(series, 0.95);
//       appendOutput(`[timeToMax] ${timeToMaxSpeedSec}s (95% of peak)`);

//       const finalObj = buildSpeedPulseAndDataFlow(
//         results,
//         trace,
//         { durationSec },
//         packetLossPercent,
//         latencyVariation,
//         timeToMaxSpeedSec
//       );

//       console.log("SpeedTest Finished:", finalObj);
//       console.log("SpeedPulse:", finalObj.speedPulse);
//       console.log("DataFlow:", finalObj.dataFlow);
//       console.log("Meta:", finalObj.meta);
//       console.table([
//         {
//           downAvgMbps: finalObj.dataFlow.mediaDownloadAvgMbps,
//           upAvgMbps: finalObj.dataFlow.mediaUploadAvgMbps,
//           rttInternetMs: finalObj.speedPulse.rttInternetMs,
//           jitterMs: finalObj.speedPulse.jitterMs,
//           packetLossPercent: finalObj.speedPulse.packetLossPercent,
//           bufferbloatDownMs: finalObj.speedPulse.bufferbloatDownloadMs,
//           timeToMaxSpeedSec: finalObj.speedPulse.timeToMaxSpeedSec,
//         },
//       ]);

//       // UI: keep all streamed logs, then append final JSON at the end
//       appendOutput("\n=== FINAL RESULT (JSON) ===");
//       appendOutput(JSON.stringify(finalObj, null, 2));

//       setLastRun(new Date().toLocaleString());
//       setState("finished");
//     } catch (e) {
//       console.error(e);
//       appendOutput(`ERROR: ${e?.message || e}`);
//       setState("error");
//     }
//   }, [appendOutput, replaceOutput, runOnce]);

//   const start = useCallback(() => {
//     runSingle();
//   }, [runSingle]);

//   const stop = useCallback(() => {
//     try {
//       activeTestRef.current?.pause?.();
//       activeTestRef.current?.stop?.();
//     } catch {}
//     activeTestRef.current = null;
//     appendOutput("[run] stopped by user");
//     setState("stopped");
//   }, [appendOutput]);

//   return (
//     <div style={{ fontFamily: "system-ui", padding: 16 }}>
//       <h1>Cloudflare Speedtest</h1>

//       <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
//         <button onClick={start}>Start Test</button>
//         <button onClick={stop}>Stop</button>
//       </div>

//       <p>State: {state}</p>
//       <p>Last result: {lastRun}</p>

//       <pre
//         style={{
//           background: "#111",
//           color: "#0f0",
//           padding: 12,
//           borderRadius: 8,
//           overflow: "auto",
//           minHeight: 220,
//           whiteSpace: "pre-wrap",
//         }}
//       >
//         {output}
//       </pre>

//       <p style={{ marginTop: 8, opacity: 0.8 }}>
//         Download/Upload in <b>Mbps</b>, Latency/Jitter/DNS/TTFB in <b>ms</b>
//       </p>
//     </div>
//   );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(<App />);




// Latest one UI
// import React, { useCallback, useRef, useState } from "react";
// import ReactDOM from "react-dom/client";
// import SpeedTest from "@cloudflare/speedtest";

// const PARALLEL_STREAMS_ASSUMED = 6;
// const PACKETLOSS_PINGS = 20;
// const PACKETLOSS_TIMEOUT_MS = 1500;

// const VARIATION_SAMPLES = 20;
// const VARIATION_INTERVAL_MS = 80;
// const TIME_TO_MAX_INTERVAL_MS = 120;

// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// function toMbpsFromBps(bps) {
//   if (typeof bps !== "number" || !Number.isFinite(bps)) return null;
//   return +(bps / 1_000_000).toFixed(2);
// }

// function toMs(x) {
//   if (typeof x !== "number" || !Number.isFinite(x)) return null;
//   return +x.toFixed(2);
// }

// function clampNonNegative(x) {
//   if (typeof x !== "number" || !Number.isFinite(x)) return null;
//   return x < 0 ? 0 : x;
// }

// function safeNum(x, fallback = 0) {
//   return typeof x === "number" && Number.isFinite(x) ? x : fallback;
// }

// function shouldIgnoreError(err) {
//   const msg = String(err?.message || err);
//   return msg.includes("packet loss") || msg.includes("turnServerUser");
// }

// async function estimatePacketLossPercent() {
//   const urlBase = "https://speed.cloudflare.com/cdn-cgi/trace";

//   let fails = 0;

//   const one = async () => {
//     const controller = new AbortController();
//     const t = setTimeout(() => controller.abort(), PACKETLOSS_TIMEOUT_MS);

//     try {
//       const res = await fetch(`${urlBase}?pl=${Math.random()}`, {
//         cache: "no-store",
//         signal: controller.signal,
//       });
//       clearTimeout(t);
//       if (!res.ok) fails += 1;
//     } catch {
//       clearTimeout(t);
//       fails += 1;
//     }
//   };

//   for (let i = 0; i < PACKETLOSS_PINGS; i++) {
//     await one();
//     await sleep(30);
//   }

//   const loss = (fails / PACKETLOSS_PINGS) * 100;
//   return +loss.toFixed(2);
// }

// async function measureTraceTimingsEstimated() {
//   const base = "https://speed.cloudflare.com/cdn-cgi/trace";

//   const t0 = performance.now();
//   const res1 = await fetch(`${base}?ts=${Date.now()}`, { cache: "no-store" });
//   const t1 = performance.now();
//   const txt1 = await res1.text();

//   const t2 = performance.now();
//   const res2 = await fetch(`${base}?ts2=${Date.now()}`, { cache: "no-store" });
//   const t3 = performance.now();
//   await res2.text();

//   let colo = null;
//   try {
//     const lines = txt1.split("\n");
//     for (const line of lines) {
//       const [k, v] = line.split("=");
//       if (k === "colo") colo = v;
//     }
//   } catch {}

//   const firstMs = clampNonNegative(t1 - t0) ?? 0;
//   const secondMs = clampNonNegative(t3 - t2) ?? 0;

//   const dnsEstimate = clampNonNegative(firstMs - secondMs);
//   const ttfbEstimate = firstMs;

//   return {
//     dnsResolveMs: toMs(dnsEstimate ?? 0),
//     ttfbMs: toMs(ttfbEstimate ?? 0),
//     serverColo: colo ?? "",
//   };
// }

// function estimateRttLocalMs(rttInternetMs) {
//   const nav = navigator;
//   const conn = nav?.connection || nav?.mozConnection || nav?.webkitConnection;
//   const rtt = conn?.rtt;
//   if (typeof rtt === "number" && Number.isFinite(rtt) && rtt > 0)
//     return toMs(rtt);
//   const approx = Math.max(1, safeNum(rttInternetMs, 10) * 0.4);
//   return toMs(approx);
// }

// function estimateTransferredMB(avgMbps, durationSec) {
//   const mb = (safeNum(avgMbps, 0) * safeNum(durationSec, 0)) / 8;
//   return +mb.toFixed(2);
// }

// function percentile(sorted, p) {
//   if (!sorted.length) return 0;
//   const idx = Math.ceil((p / 100) * sorted.length) - 1;
//   return sorted[Math.min(Math.max(idx, 0), sorted.length - 1)];
// }

// async function measureLatencyVariation() {
//   const base = "https://speed.cloudflare.com/cdn-cgi/trace";
//   const samples = [];

//   for (let i = 0; i < VARIATION_SAMPLES; i++) {
//     const t0 = performance.now();
//     try {
//       await fetch(`${base}?lv=${Date.now()}_${i}`, { cache: "no-store" });
//       const t1 = performance.now();
//       samples.push(clampNonNegative(t1 - t0) ?? 0);
//     } catch {
//       samples.push(0);
//     }
//     await sleep(VARIATION_INTERVAL_MS);
//   }

//   const sorted = [...samples].sort((a, b) => a - b);
//   const minMs = sorted[0] ?? 0;
//   const maxMs = sorted[sorted.length - 1] ?? 0;
//   const avgMs =
//     samples.reduce((sum, v) => sum + safeNum(v, 0), 0) /
//     Math.max(1, samples.length);

//   return {
//     minMs: toMs(minMs) ?? 0,
//     maxMs: toMs(maxMs) ?? 0,
//     avgMs: toMs(avgMs) ?? 0,
//     p95Ms: toMs(percentile(sorted, 95)) ?? 0,
//     samples: samples.length,
//   };
// }

// function startTimeToMaxSampler(test, startedAtMs) {
//   let alive = true;
//   const series = [];

//   const tick = async () => {
//     while (alive) {
//       try {
//         const bps =
//           test?.results?.getDownloadBandwidth?.() ??
//           test?.getResults?.()?.getDownloadBandwidth?.();
//         const mbps = toMbpsFromBps(bps);
//         const tSec = (Date.now() - startedAtMs) / 1000;
//         if (typeof mbps === "number" && Number.isFinite(mbps)) {
//           series.push({ tSec: +tSec.toFixed(2), mbps });
//         }
//       } catch {
//         // ignore
//       }
//       await sleep(TIME_TO_MAX_INTERVAL_MS);
//     }
//   };

//   tick();

//   return {
//     stop: () => {
//       alive = false;
//     },
//     get: () => series,
//   };
// }

// function computeTimeToMaxSpeed(series, thresholdRatio = 0.95) {
//   if (!Array.isArray(series) || series.length < 2) return 0;

//   let peak = 0;
//   for (const p of series) peak = Math.max(peak, safeNum(p.mbps, 0));
//   if (peak <= 0) return 0;

//   const target = peak * thresholdRatio;
//   for (const p of series) {
//     if (safeNum(p.mbps, 0) >= target) return +safeNum(p.tSec, 0).toFixed(2);
//   }
//   return 0;
// }

// function buildSpeedPulseAndDataFlow(
//   results,
//   trace,
//   runMeta,
//   packetLossPercent,
//   latencyVariation,
//   timeToMaxSpeedSec
// ) {
//   const summary = results?.getSummary?.() || {};

//   const unloadedLatency = results?.getUnloadedLatency?.() ?? summary.latency;
//   const unloadedJitter = results?.getUnloadedJitter?.() ?? summary.jitter;

//   const dlLoadedLatency =
//     results?.getDownLoadedLatency?.() ?? summary.downLoadedLatency;
//   const dlLoadedJitter =
//     results?.getDownLoadedJitter?.() ?? summary.downLoadedJitter;

//   const ulLoadedLatency =
//     results?.getUpLoadedLatency?.() ?? summary.upLoadedLatency;
//   const ulLoadedJitter =
//     results?.getUpLoadedJitter?.() ?? summary.upLoadedJitter;

//   const downloadBps =
//     results?.getDownloadBandwidth?.() ?? summary.download ?? null;
//   const uploadBps = results?.getUploadBandwidth?.() ?? summary.upload ?? null;

//   const avgDownMbps = toMbpsFromBps(downloadBps) ?? 0;
//   const avgUpMbps = toMbpsFromBps(uploadBps) ?? 0;

//   const rttInternetMs = toMs(unloadedLatency) ?? 0;
//   const rttLocalMs = estimateRttLocalMs(rttInternetMs);

//   const bbDown = clampNonNegative(dlLoadedLatency - unloadedLatency) ?? 0;
//   const bbUp = clampNonNegative(ulLoadedLatency - unloadedLatency) ?? 0;

//   const durationSec = runMeta?.durationSec ?? 0;

//   return {
//     speedPulse: {
//       rttLocalMs,
//       rttInternetMs,
//       ttfbInternetMs: trace?.ttfbMs ?? 0,
//       jitterMs: toMs(unloadedJitter) ?? 0,

//       dnsResolveMs: trace?.dnsResolveMs ?? 0,
//       jitterDuringDownloadMs: toMs(dlLoadedJitter) ?? 0,

//       bufferbloatDownloadMs: toMs(bbDown) ?? 0,
//       bufferbloatUploadMs: toMs(bbUp) ?? 0,
//       parallelStreams: PARALLEL_STREAMS_ASSUMED,
//       packetLossPercent: packetLossPercent ?? 0,

//       latencyVariationMs: {
//         min: latencyVariation?.minMs ?? 0,
//         max: latencyVariation?.maxMs ?? 0,
//         avg: latencyVariation?.avgMs ?? 0,
//         p95: latencyVariation?.p95Ms ?? 0,
//         samples: latencyVariation?.samples ?? 0,
//       },
//       timeToMaxSpeedSec: toMs(timeToMaxSpeedSec) ?? 0,
//     },

//     dataFlow: {
//       mediaDownloadAvgMbps: avgDownMbps,
//       mediaUploadAvgMbps: avgUpMbps,

//       peakDownloadMbps: avgDownMbps,
//       peakUploadMbps: avgUpMbps,

//       totalTestDurationSec: toMs(durationSec) ?? 0,

//       transferredData: {
//         downloadMB: estimateTransferredMB(avgDownMbps, durationSec),
//         uploadMB: estimateTransferredMB(avgUpMbps, durationSec),
//       },
//     },

//     meta: {
//       finishedAtLocal: new Date().toLocaleString(),
//       cloudflareColo: trace?.serverColo ?? "",
//       notes:
//         "Web estimates used for: rttLocalMs, dnsResolveMs, packetLossPercent, transferredData, parallelStreams, latencyVariationMs, timeToMaxSpeedSec",
//     },
//   };
// }

// function createSpeedTest() {
//   return new SpeedTest({
//     autoStart: false,
//     downloadApiUrl: "https://speed.cloudflare.com/__down",
//     uploadApiUrl: "https://speed.cloudflare.com/__up",
//     measureDownloadLoadedLatency: true,
//     measureUploadLoadedLatency: true,
//     turnServerUri: "turn:turn.cloudflare.com:3478",
//   });
// }

// function App() {
//   const [state, setState] = useState("idle");
//   const [lastRun, setLastRun] = useState("-");
//   const [output, setOutput] = useState("");

//   const activeTestRef = useRef(null);

//   // --- NEW: a single JSON object that is continuously updated (matches your desired output style) ---
//   const progressRef = useRef({
//     latency: { started: false, finished: false, results: null },
//     download: { started: false, finished: false, results: null },
//     upload: { started: false, finished: false, results: null },
//     trace: null,
//     packetLossPercent: null,
//     latencyVariation: null,
//     timeToMaxSpeedSec: null,
//     summary: null,
//   });

//   const renderProgress = useCallback(() => {
//     setOutput(JSON.stringify(progressRef.current, null, 2));
//   }, []);

//   const resetProgress = useCallback(() => {
//     progressRef.current = {
//       latency: { started: false, finished: false, results: null },
//       download: { started: false, finished: false, results: null },
//       upload: { started: false, finished: false, results: null },
//       trace: null,
//       packetLossPercent: null,
//       latencyVariation: null,
//       timeToMaxSpeedSec: null,
//       summary: null,
//     };
//     renderProgress();
//   }, [renderProgress]);

//   const mergeTop = useCallback(
//     (patch) => {
//       progressRef.current = { ...progressRef.current, ...patch };
//       renderProgress();
//     },
//     [renderProgress]
//   );

//   const mergeSection = useCallback(
//     (section, patch) => {
//       progressRef.current = {
//         ...progressRef.current,
//         [section]: { ...(progressRef.current[section] || {}), ...patch },
//       };
//       renderProgress();
//     },
//     [renderProgress]
//   );

//   // This tries to extract the "raw" progress tree from Cloudflare speedtest at runtime.
//   // Different versions expose it in different properties; we probe safely.
//   const pullPartialResults = useCallback((test) => {
//     try {
//       const r = test?.results;
//       const candidate =
//         r?.raw ??
//         r?.all ??
//         r?.results ??
//         r?._results ??
//         r?.data ??
//         test?.rawResults ??
//         null;

//       if (candidate && typeof candidate === "object") return candidate;
//       return null;
//     } catch {
//       return null;
//     }
//   }, []);

//   const runOnce = useCallback(
//     (startedAtMs) => {
//       return new Promise((resolve, reject) => {
//         const test = createSpeedTest();
//         activeTestRef.current = test;

//         const sampler = startTimeToMaxSampler(test, startedAtMs);

//         // mark started at the beginning
//         mergeSection("latency", { started: true, finished: false });
//         mergeSection("download", { started: true, finished: false });
//         mergeSection("upload", { started: true, finished: false });

//         let alive = true;

//         // --- NEW: periodic JSON renderer to show partial latency/download/upload trees ---
//         const tick = async () => {
//           while (alive) {
//             try {
//               const raw = pullPartialResults(test);

//               // If your environment exposes the exact structure you pasted,
//               // this will be something like:
//               // { latency: {...}, download: {...}, upload: {...} }
//               if (raw && (raw.latency || raw.download || raw.upload)) {
//                 if (raw.latency) mergeSection("latency", { results: raw.latency?.results ?? raw.latency });
//                 if (raw.download) mergeSection("download", { results: raw.download?.results ?? raw.download });
//                 if (raw.upload) mergeSection("upload", { results: raw.upload?.results ?? raw.upload });

//                 // also try to mirror started/finished flags if present
//                 if (raw.latency?.started != null)
//                   mergeSection("latency", { started: !!raw.latency.started });
//                 if (raw.latency?.finished != null)
//                   mergeSection("latency", { finished: !!raw.latency.finished });

//                 if (raw.download?.started != null)
//                   mergeSection("download", { started: !!raw.download.started });
//                 if (raw.download?.finished != null)
//                   mergeSection("download", { finished: !!raw.download.finished });

//                 if (raw.upload?.started != null)
//                   mergeSection("upload", { started: !!raw.upload.started });
//                 if (raw.upload?.finished != null)
//                   mergeSection("upload", { finished: !!raw.upload.finished });
//               }

//               // Keep time-to-max sampling visible while running (optional but useful)
//               const series = sampler.get();
//               if (Array.isArray(series) && series.length) {
//                 const peak = series.reduce(
//                   (m, p) => Math.max(m, safeNum(p.mbps, 0)),
//                   0
//                 );
//                 mergeTop({
//                   timeToMaxSpeedSec: computeTimeToMaxSpeed(series, 0.95),
//                   _live: {
//                     last: series[series.length - 1],
//                     peak: +peak.toFixed(2),
//                     samples: series.length,
//                   },
//                 });
//               }
//             } catch {
//               // ignore
//             }
//             await sleep(250);
//           }
//         };
//         tick();

//         test.onStateChange = (s) => setState(s);

//         test.onFinish = (results) => {
//           alive = false;
//           sampler.stop();
//           activeTestRef.current = null;

//           // best-effort: mark as finished
//           mergeSection("download", { finished: true });
//           mergeSection("upload", { finished: true });
//           mergeSection("latency", { finished: true });

//           resolve({ results, series: sampler.get() });
//         };

//         test.onError = (err) => {
//           if (shouldIgnoreError(err)) {
//             console.warn("Non-fatal speedtest error ignored:", err);
//             return;
//           }
//           alive = false;
//           sampler.stop();
//           activeTestRef.current = null;
//           reject(err);
//         };

//         test.play();
//       });
//     },
//     [mergeSection, mergeTop, pullPartialResults]
//   );

//   const runSingle = useCallback(async () => {
//     resetProgress();
//     setLastRun("-");
//     setState("running...");

//     const startedAt = Date.now();

//     try {
//       const tracePromise = measureTraceTimingsEstimated()
//         .then((trace) => {
//           mergeTop({ trace });
//           return trace;
//         })
//         .catch(() => {
//           const fallback = { dnsResolveMs: 0, ttfbMs: 0, serverColo: "" };
//           mergeTop({ trace: fallback });
//           return fallback;
//         });

//       const packetLossPromise = estimatePacketLossPercent()
//         .then((pl) => {
//           mergeTop({ packetLossPercent: pl });
//           return pl;
//         })
//         .catch(() => {
//           mergeTop({ packetLossPercent: 0 });
//           return 0;
//         });

//       const latencyVarPromise = measureLatencyVariation()
//         .then((lv) => {
//           mergeTop({ latencyVariation: lv });
//           return lv;
//         })
//         .catch(() => {
//           const fallback = { minMs: 0, maxMs: 0, avgMs: 0, p95Ms: 0, samples: 0 };
//           mergeTop({ latencyVariation: fallback });
//           return fallback;
//         });

//       const { results, series } = await runOnce(startedAt);

//       const trace = await tracePromise;
//       const packetLossPercent = await packetLossPromise;
//       const latencyVariation = await latencyVarPromise;

//       const durationSec = (Date.now() - startedAt) / 1000;
//       const timeToMaxSpeedSec = computeTimeToMaxSpeed(series, 0.95);

//       mergeTop({ timeToMaxSpeedSec });

//       const finalObj = buildSpeedPulseAndDataFlow(
//         results,
//         trace,
//         { durationSec },
//         packetLossPercent,
//         latencyVariation,
//         timeToMaxSpeedSec
//       );

//       // ✅ after showing the running raw object, now show the summary
//       mergeTop({
//         summary: {
//           speedPulse: finalObj.speedPulse,
//           dataFlow: finalObj.dataFlow,
//           meta: finalObj.meta,
//         },
//       });

//       console.log("SpeedTest Finished:", finalObj);
//       console.log("SpeedPulse:", finalObj.speedPulse);
//       console.log("DataFlow:", finalObj.dataFlow);
//       console.log("Meta:", finalObj.meta);

//       setLastRun(new Date().toLocaleString());
//       setState("finished");
//     } catch (e) {
//       console.error(e);
//       mergeTop({ summary: { error: e?.message || String(e) } });
//       setState("error");
//     }
//   }, [mergeTop, resetProgress, runOnce]);

//   const start = useCallback(() => {
//     runSingle();
//   }, [runSingle]);

//   const stop = useCallback(() => {
//     try {
//       activeTestRef.current?.pause?.();
//       activeTestRef.current?.stop?.();
//     } catch {}
//     activeTestRef.current = null;
//     setState("stopped");

//     // keep UI consistent: mark as stopped/unfinished
//     mergeTop({ summary: { stopped: true } });
//   }, [mergeTop]);

//   return (
//     <div style={{ fontFamily: "system-ui", padding: 16 }}>
//       <h1>Cloudflare Speedtest</h1>

//       <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
//         <button onClick={start}>Start Test</button>
//         <button onClick={stop}>Stop</button>
//       </div>

//       <p>State: {state}</p>
//       <p>Last result: {lastRun}</p>

//       <pre
//         style={{
//           background: "#111",
//           color: "#0f0",
//           padding: 12,
//           borderRadius: 8,
//           overflow: "auto",
//           minHeight: 220,
//           whiteSpace: "pre-wrap",
//         }}
//       >
//         {output}
//       </pre>

//       <p style={{ marginTop: 8, opacity: 0.8 }}>
//         Download/Upload in <b>Mbps</b>, Latency/Jitter/DNS/TTFB in <b>ms</b>
//       </p>
//     </div>
//   );
// }

// ReactDOM.createRoot(document.getElementById("root")).render(<App />);





// latest two UI 
import React, { useCallback, useRef, useState } from "react";
import ReactDOM from "react-dom/client";
import SpeedTest from "@cloudflare/speedtest";

const PARALLEL_STREAMS_ASSUMED = 6;
const PACKETLOSS_PINGS = 20;
const PACKETLOSS_TIMEOUT_MS = 1500;

const VARIATION_SAMPLES = 20;
const VARIATION_INTERVAL_MS = 80;
const TIME_TO_MAX_INTERVAL_MS = 120;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function toMbpsFromBps(bps) {
  if (typeof bps !== "number" || !Number.isFinite(bps)) return null;
  return +(bps / 1_000_000).toFixed(2);
}

function toMs(x) {
  if (typeof x !== "number" || !Number.isFinite(x)) return null;
  return +x.toFixed(2);
}

function clampNonNegative(x) {
  if (typeof x !== "number" || !Number.isFinite(x)) return null;
  return x < 0 ? 0 : x;
}

function safeNum(x, fallback = 0) {
  return typeof x === "number" && Number.isFinite(x) ? x : fallback;
}

function shouldIgnoreError(err) {
  const msg = String(err?.message || err);
  return msg.includes("packet loss") || msg.includes("turnServerUser");
}

async function estimatePacketLossPercent() {
  const urlBase = "https://speed.cloudflare.com/cdn-cgi/trace";

  let fails = 0;

  const one = async () => {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), PACKETLOSS_TIMEOUT_MS);

    try {
      const res = await fetch(`${urlBase}?pl=${Math.random()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      clearTimeout(t);
      if (!res.ok) fails += 1;
    } catch {
      clearTimeout(t);
      fails += 1;
    }
  };

  for (let i = 0; i < PACKETLOSS_PINGS; i++) {
    await one();
    await sleep(30);
  }

  const loss = (fails / PACKETLOSS_PINGS) * 100;
  return +loss.toFixed(2);
}

async function measureTraceTimingsEstimated() {
  const base = "https://speed.cloudflare.com/cdn-cgi/trace";

  const t0 = performance.now();
  const res1 = await fetch(`${base}?ts=${Date.now()}`, { cache: "no-store" });
  const t1 = performance.now();
  const txt1 = await res1.text();

  const t2 = performance.now();
  const res2 = await fetch(`${base}?ts2=${Date.now()}`, { cache: "no-store" });
  const t3 = performance.now();
  await res2.text();

  let colo = null;
  try {
    const lines = txt1.split("\n");
    for (const line of lines) {
      const [k, v] = line.split("=");
      if (k === "colo") colo = v;
    }
  } catch { }

  const firstMs = clampNonNegative(t1 - t0) ?? 0;
  const secondMs = clampNonNegative(t3 - t2) ?? 0;

  const dnsEstimate = clampNonNegative(firstMs - secondMs);
  const ttfbEstimate = firstMs;

  return {
    dnsResolveMs: toMs(dnsEstimate ?? 0),
    ttfbMs: toMs(ttfbEstimate ?? 0),
    serverColo: colo ?? "",
  };
}

function estimateRttLocalMs(rttInternetMs) {
  const nav = navigator;
  const conn = nav?.connection || nav?.mozConnection || nav?.webkitConnection;
  const rtt = conn?.rtt;
  if (typeof rtt === "number" && Number.isFinite(rtt) && rtt > 0)
    return toMs(rtt);
  const approx = Math.max(1, safeNum(rttInternetMs, 10) * 0.4);
  return toMs(approx);
}

function estimateTransferredMB(avgMbps, durationSec) {
  const mb = (safeNum(avgMbps, 0) * safeNum(durationSec, 0)) / 8;
  return +mb.toFixed(2);
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.min(Math.max(idx, 0), sorted.length - 1)];
}

async function measureLatencyVariation() {
  const base = "https://speed.cloudflare.com/cdn-cgi/trace";
  const samples = [];

  for (let i = 0; i < VARIATION_SAMPLES; i++) {
    const t0 = performance.now();
    try {
      await fetch(`${base}?lv=${Date.now()}_${i}`, { cache: "no-store" });
      const t1 = performance.now();
      samples.push(clampNonNegative(t1 - t0) ?? 0);
    } catch {
      samples.push(0);
    }
    await sleep(VARIATION_INTERVAL_MS);
  }

  const sorted = [...samples].sort((a, b) => a - b);
  const minMs = sorted[0] ?? 0;
  const maxMs = sorted[sorted.length - 1] ?? 0;
  const avgMs =
    samples.reduce((sum, v) => sum + safeNum(v, 0), 0) /
    Math.max(1, samples.length);

  return {
    minMs: toMs(minMs) ?? 0,
    maxMs: toMs(maxMs) ?? 0,
    avgMs: toMs(avgMs) ?? 0,
    p95Ms: toMs(percentile(sorted, 95)) ?? 0,
    samples: samples.length,
  };
}

function startTimeToMaxSampler(test, startedAtMs) {
  let alive = true;
  const series = [];

  const tick = async () => {
    while (alive) {
      try {
        const bps =
          test?.results?.getDownloadBandwidth?.() ??
          test?.getResults?.()?.getDownloadBandwidth?.();
        const mbps = toMbpsFromBps(bps);
        const tSec = (Date.now() - startedAtMs) / 1000;
        if (typeof mbps === "number" && Number.isFinite(mbps)) {
          series.push({ tSec: +tSec.toFixed(2), mbps });
        }
      } catch {
      }
      await sleep(TIME_TO_MAX_INTERVAL_MS);
    }
  };

  tick();

  return {
    stop: () => {
      alive = false;
    },
    get: () => series,
  };
}

function computeTimeToMaxSpeed(series, thresholdRatio = 0.95) {
  if (!Array.isArray(series) || series.length < 2) return 0;

  let peak = 0;
  for (const p of series) peak = Math.max(peak, safeNum(p.mbps, 0));
  if (peak <= 0) return 0;

  const target = peak * thresholdRatio;
  for (const p of series) {
    if (safeNum(p.mbps, 0) >= target) return +safeNum(p.tSec, 0).toFixed(2);
  }
  return 0;
}

function buildSpeedPulseAndDataFlow(
  results,
  trace,
  runMeta,
  packetLossPercent,
  latencyVariation,
  timeToMaxSpeedSec
) {
  const summary = results?.getSummary?.() || {};

  const unloadedLatency = results?.getUnloadedLatency?.() ?? summary.latency;
  const unloadedJitter = results?.getUnloadedJitter?.() ?? summary.jitter;

  const dlLoadedLatency =
    results?.getDownLoadedLatency?.() ?? summary.downLoadedLatency;
  const dlLoadedJitter =
    results?.getDownLoadedJitter?.() ?? summary.downLoadedJitter;

  const ulLoadedLatency =
    results?.getUpLoadedLatency?.() ?? summary.upLoadedLatency;
  const ulLoadedJitter =
    results?.getUpLoadedJitter?.() ?? summary.upLoadedJitter;

  const downloadBps =
    results?.getDownloadBandwidth?.() ?? summary.download ?? null;
  const uploadBps = results?.getUploadBandwidth?.() ?? summary.upload ?? null;

  const avgDownMbps = toMbpsFromBps(downloadBps) ?? 0;
  const avgUpMbps = toMbpsFromBps(uploadBps) ?? 0;

  const rttInternetMs = toMs(unloadedLatency) ?? 0;
  const rttLocalMs = estimateRttLocalMs(rttInternetMs);

  const bbDown = clampNonNegative(dlLoadedLatency - unloadedLatency) ?? 0;
  const bbUp = clampNonNegative(ulLoadedLatency - unloadedLatency) ?? 0;

  const durationSec = runMeta?.durationSec ?? 0;

  return {
    speedPulse: {
      rttLocalMs,
      rttInternetMs,
      ttfbInternetMs: trace?.ttfbMs ?? 0,
      jitterMs: toMs(unloadedJitter) ?? 0,

      dnsResolveMs: trace?.dnsResolveMs ?? 0,
      jitterDuringDownloadMs: toMs(dlLoadedJitter) ?? 0,

      bufferbloatDownloadMs: toMs(bbDown) ?? 0,
      bufferbloatUploadMs: toMs(bbUp) ?? 0,
      parallelStreams: PARALLEL_STREAMS_ASSUMED,
      packetLossPercent: packetLossPercent ?? 0,

      latencyVariationMs: {
        min: latencyVariation?.minMs ?? 0,
        max: latencyVariation?.maxMs ?? 0,
        avg: latencyVariation?.avgMs ?? 0,
        p95: latencyVariation?.p95Ms ?? 0,
        samples: latencyVariation?.samples ?? 0,
      },
      timeToMaxSpeedSec: toMs(timeToMaxSpeedSec) ?? 0,
    },

    dataFlow: {
      mediaDownloadAvgMbps: avgDownMbps,
      mediaUploadAvgMbps: avgUpMbps,

      peakDownloadMbps: avgDownMbps,
      peakUploadMbps: avgUpMbps,

      totalTestDurationSec: toMs(durationSec) ?? 0,

      transferredData: {
        downloadMB: estimateTransferredMB(avgDownMbps, durationSec),
        uploadMB: estimateTransferredMB(avgUpMbps, durationSec),
      },
    },

    meta: {
      finishedAtLocal: new Date().toLocaleString(),
      cloudflareColo: trace?.serverColo ?? "",
      notes:
        "Web estimates used for: rttLocalMs, dnsResolveMs, packetLossPercent, transferredData, parallelStreams, latencyVariationMs, timeToMaxSpeedSec",
    },
  };
}

function createSpeedTest() {
  return new SpeedTest({
    autoStart: false,
    downloadApiUrl: "https://speed.cloudflare.com/__down",
    uploadApiUrl: "https://speed.cloudflare.com/__up",
    measureDownloadLoadedLatency: true,
    measureUploadLoadedLatency: true,
    turnServerUri: "turn:turn.cloudflare.com:3478",
  });
}

function App() {
  const [state, setState] = useState("idle");
  const [lastRun, setLastRun] = useState("-");
  const [progressOutput, setProgressOutput] = useState("");
  const [finalOutput, setFinalOutput] = useState("");

  const activeTestRef = useRef(null);

  const progressRef = useRef({
    latency: { started: false, finished: false, results: null },
    download: { started: false, finished: false, results: null },
    upload: { started: false, finished: false, results: null },
    trace: null,
    packetLossPercent: null,
    latencyVariation: null,
    timeToMaxSpeedSec: null,
  });

  const renderProgress = useCallback(() => {
    setProgressOutput(JSON.stringify(progressRef.current, null, 2));
  }, []);

  const resetProgress = useCallback(() => {
    progressRef.current = {
      latency: { started: false, finished: false, results: null },
      download: { started: false, finished: false, results: null },
      upload: { started: false, finished: false, results: null },
      trace: null,
      packetLossPercent: null,
      latencyVariation: null,
      timeToMaxSpeedSec: null,
    };
    renderProgress();
  }, [renderProgress]);

  const mergeTop = useCallback(
    (patch) => {
      progressRef.current = { ...progressRef.current, ...patch };
      renderProgress();
    },
    [renderProgress]
  );

  const mergeSection = useCallback(
    (section, patch) => {
      progressRef.current = {
        ...progressRef.current,
        [section]: { ...(progressRef.current[section] || {}), ...patch },
      };
      renderProgress();
    },
    [renderProgress]
  );

  const pullPartialResults = useCallback((test) => {
    try {
      const r = test?.results;
      const candidate =
        r?.raw ??
        r?.all ??
        r?.results ??
        r?._results ??
        r?.data ??
        test?.rawResults ??
        null;
      if (candidate && typeof candidate === "object") return candidate;
      return null;
    } catch {
      return null;
    }
  }, []);

  const runOnce = useCallback(
    (startedAtMs) => {
      return new Promise((resolve, reject) => {
        const test = createSpeedTest();
        activeTestRef.current = test;

        const sampler = startTimeToMaxSampler(test, startedAtMs);

        mergeSection("latency", { started: true, finished: false });
        mergeSection("download", { started: true, finished: false });
        mergeSection("upload", { started: true, finished: false });

        let alive = true;

        const tick = async () => {
          while (alive) {
            try {
              const raw = pullPartialResults(test);

              if (raw && (raw.latency || raw.download || raw.upload)) {
                if (raw.latency) {
                  mergeSection("latency", {
                    started:
                      raw.latency?.started != null
                        ? !!raw.latency.started
                        : progressRef.current.latency.started,
                    finished:
                      raw.latency?.finished != null
                        ? !!raw.latency.finished
                        : progressRef.current.latency.finished,
                    results: raw.latency?.results ?? raw.latency,
                  });
                }

                if (raw.download) {
                  mergeSection("download", {
                    started:
                      raw.download?.started != null
                        ? !!raw.download.started
                        : progressRef.current.download.started,
                    finished:
                      raw.download?.finished != null
                        ? !!raw.download.finished
                        : progressRef.current.download.finished,
                    results: raw.download?.results ?? raw.download,
                  });
                }

                if (raw.upload) {
                  mergeSection("upload", {
                    started:
                      raw.upload?.started != null
                        ? !!raw.upload.started
                        : progressRef.current.upload.started,
                    finished:
                      raw.upload?.finished != null
                        ? !!raw.upload.finished
                        : progressRef.current.upload.finished,
                    results: raw.upload?.results ?? raw.upload,
                  });
                }
              }

              const series = sampler.get();
              if (Array.isArray(series) && series.length) {
                const t2m = computeTimeToMaxSpeed(series, 0.95);
                mergeTop({ timeToMaxSpeedSec: t2m });
              }
            } catch {
            }
            await sleep(250);
          }
        };
        tick();

        test.onStateChange = (s) => setState(s);

        test.onFinish = (results) => {
          alive = false;
          sampler.stop();
          activeTestRef.current = null;

          mergeSection("latency", { finished: true });
          mergeSection("download", { finished: true });
          mergeSection("upload", { finished: true });

          resolve({ results, series: sampler.get() });
        };

        test.onError = (err) => {
          if (shouldIgnoreError(err)) {
            console.warn("Non-fatal speedtest error ignored:", err);
            return;
          }
          alive = false;
          sampler.stop();
          activeTestRef.current = null;
          reject(err);
        };

        test.play();
      });
    },
    [mergeSection, mergeTop, pullPartialResults]
  );

  const runSingle = useCallback(async () => {
    resetProgress();
    setFinalOutput(""); 
    setLastRun("-");
    setState("running...");

    const startedAt = Date.now();

    try {
      const tracePromise = measureTraceTimingsEstimated()
        .then((trace) => {
          mergeTop({ trace });
          return trace;
        })
        .catch(() => {
          const fallback = { dnsResolveMs: 0, ttfbMs: 0, serverColo: "" };
          mergeTop({ trace: fallback });
          return fallback;
        });

      const packetLossPromise = estimatePacketLossPercent()
        .then((pl) => {
          mergeTop({ packetLossPercent: pl });
          return pl;
        })
        .catch(() => {
          mergeTop({ packetLossPercent: 0 });
          return 0;
        });

      const latencyVarPromise = measureLatencyVariation()
        .then((lv) => {
          mergeTop({ latencyVariation: lv });
          return lv;
        })
        .catch(() => {
          const fallback = { minMs: 0, maxMs: 0, avgMs: 0, p95Ms: 0, samples: 0 };
          mergeTop({ latencyVariation: fallback });
          return fallback;
        });

      const { results, series } = await runOnce(startedAt);

      const trace = await tracePromise;
      const packetLossPercent = await packetLossPromise;
      const latencyVariation = await latencyVarPromise;

      const durationSec = (Date.now() - startedAt) / 1000;
      const timeToMaxSpeedSec = computeTimeToMaxSpeed(series, 0.95);

      mergeTop({ timeToMaxSpeedSec });

      const finalObj = buildSpeedPulseAndDataFlow(
        results,
        trace,
        { durationSec },
        packetLossPercent,
        latencyVariation,
        timeToMaxSpeedSec
      );

      const finalForUI = {
        speedPulse: finalObj.speedPulse,
        dataFlow: finalObj.dataFlow,
        meta: finalObj.meta,
        full: finalObj,
      };
      setFinalOutput(JSON.stringify(finalForUI, null, 2));

      console.log("SpeedTest Finished:", finalObj);
      console.log("SpeedPulse:", finalObj.speedPulse);
      console.log("DataFlow:", finalObj.dataFlow);
      console.log("Meta:", finalObj.meta);

      setLastRun(new Date().toLocaleString());
      setState("finished");
    } catch (e) {
      console.error(e);
      setFinalOutput(JSON.stringify({ error: e?.message || String(e) }, null, 2));
      setState("error");
    }
  }, [mergeTop, resetProgress, runOnce]);

  const start = useCallback(() => {
    runSingle();
  }, [runSingle]);

  const stop = useCallback(() => {
    try {
      activeTestRef.current?.pause?.();
      activeTestRef.current?.stop?.();
    } catch { }
    activeTestRef.current = null;
    setState("stopped");
    setFinalOutput(JSON.stringify({ stopped: true }, null, 2));
  }, []);

  return (
    <div style={{ fontFamily: "system-ui", padding: "0px 16px 16px 16px" }}>
      <h1>Cloudflare Speedtest</h1>

      <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
        <button onClick={start}>Start Test</button>
        <button onClick={stop}>Stop</button>
      </div>

      <p>State: {state}</p>
      <p>Last result: {lastRun}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          alignItems: "start",
        }}
      >
        <div style={{ maxHeight: "350px", overflow: "auto" }}>
          <h3 style={{ margin: "8px 0" }}>Progress (live)</h3>
          <pre
            style={{
              background: "#111",
              color: "#0f0",
              padding: 12,
              borderRadius: 8,
              minHeight: 260,
              whiteSpace: "pre-wrap",
            }}
          >
            {progressOutput}
          </pre>
        </div>


        <div>
          <h3 style={{ margin: "8px 0" }}>Final Result (after completion)</h3>
          <pre
            style={{
              background: "#0b1020",
              color: "#a6e3ff",
              padding: 12,
              borderRadius: 8,
              overflow: "auto",
              minHeight: 260,
              whiteSpace: "pre-wrap",
            }}
          >
            {finalOutput || "Waiting for test to finish..."}
          </pre>
        </div>
      </div>

      <p style={{ marginTop: 8, opacity: 0.8 }}>
        Download/Upload in <b>Mbps</b>, Latency/Jitter/DNS/TTFB in <b>ms</b>
      </p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
