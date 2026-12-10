// Service worker de InformePartido: convierte la web en una app local instalada.
// - La primera vez guarda en el dispositivo el motor completo (stlite + Python + librerias, unos 90 MB).
// - Despues la app arranca y funciona sin internet; con internet comprueba si hay una version nueva de la app.
// - Fotos de jugadores y escudos se piden a internet cuando hay conexion (no se guardan aqui).
const VERSION = "informe-v3";
const MOTOR = VERSION + "-motor";     // archivos con version fija: se guardan para siempre
const APP = VERSION + "-app";         // la pagina de la app: primero internet; si no hay, la guardada
const STLITE = ["ArrowVegaLiteChart-DAiWD1QE-CjzeYl8B.js", "Audio-IPgKvVFa-BDvQwgRs.js", "AudioInput-BhaHjeuW-BCVttvSz.js", "Autocomplete-yBl0QZl8-DBIues9r.js", "Balloons-CbyC4evc-BrBa8WYR.js", "BidiComponent-DJZPbSFv-B5nFB51y.js", "Button-D0qKTWx7-CSJI7Lvs.js", "ButtonGroup-BzF-1JGq-CVh9Qebw.js", "CameraInput-cYv4hbU9-Dpaazf6f.js", "Cancel.esm-VtljxdaS-CzTYF5Ba.js", "ChatInput-Dmmkv51q-D-cT9me2.js", "Checkbox-CgKbhUJ5-FGV6rAmW.js", "ColorPicker-dnMYv5Kl-D1G98-B3.js", "ComponentInstance-qIGNfzhj-B3uo-gPC.js", "DataFrame-C7CFuz8w-DXyWFP7V.js", "DateField-mq8dFJQt-D2YdsGzq.js", "DateInput-BnFrhFo6-Cjevz20V.js", "DateTimeInput--JsueEf9-Dg-Lmi4g.js", "DeckGlJsonChart-D5yF28rL-qAA_feiD.js", "Delete.esm-C9Gf0m69-BkgOcbRw.js", "DownloadButton-DG9XaPgC-cIPoTy1Z.js", "EChartsChart-DgLypdQF-rbp4DvSa.js", "ErrorOutline.esm-DgkXfyvZ-DZ-NrmPU.js", "Feedback-C-7X2H5Y-CHsMkhfK.js", "FileDownload.esm-D14g7EVb-B8VlMybz.js", "FileUploader-BzXMRKiV-kDk86bIy.js", "GraphVizChart-CKrPXw4l-Dh7G3Jvp.js", "Html-uZLgbNk1-CcHncEI-.js", "IFrame-D8R6LLgD-C4IiphDZ.js", "IFrameUtil-BYTcNZ4E-DairNgw9.js", "ImageList-Be4a9HNy-CY9Lk8SU.js", "Input-CSnJm87W-lXLIQstR.js", "InputInstructions-BU2IBzKb-CiX-TWbJ.js", "Json-imp9Wrsy-B_0BkgVz.js", "LinkButton-Y52hm3Jp-BjTLrgt6.js", "MenuButton-CjMEfa5m-Dfi9huYD.js", "MermaidChart-Bbhv1xZE-BaIvEvl6.js", "Metric-BAK6QwXJ-BQ50iUY_.js", "Multiselect-CEii6ANE-DMUuvdep.js", "NumberInput-RGzq-UHu-gWtx67bB.js", "PageLink-Bcgp_oWc-DPL72LkQ.js", "Pagination-DyLCeBWP-CvqcyP4O.js", "Particles-BAm-AjrH-C7XgxUkh.js", "PlotlyChart-DHWWw5ZK-D0QBxQ4w.js", "Progress-CXFN_n0c-C1Hgu1BT.js", "ProgressBar-Iuqm0LmX-C3dcRXbe.js", "Radio-DWgNlQY4-jFi6cVbL.js", "ReorderedSegments-DXKANb0s-BbeaARD5.js", "Selectbox-B-DsUP6d-DMTePcli.js", "Slider-uGKNvvgo-Bhoc6CK0.js", "Snow-Dl8OdnjA-qVSNJXFG.js", "Spinner-Dtpum6_f-CyMlcfap.js", "StreamlitSyntaxHighlighter-CHYFsyea-jqnPJh9C.js", "Table-_ykbQM8p-BIePQJgA.js", "TableChart.esm-D7-EV2Ed-mZlHMcg1.js", "TextArea-D5hiycgG-DxJQPO07.js", "TextField-D90EI7L--BXUl1Kdn.js", "TextInput-B2o1ExQo-BD8hHd6a.js", "TimeInput-CK1ffA82-DrCG6url.js", "Toast-B3ezdr5J-C5G1RjFz.js", "UploadFileInfo-DdcsXhjv-B_XRrItZ.js", "Video-D7olVyV3-Q20JZ_A9.js", "WidgetLabel-DVTzYsg1-DMMATxUa.js", "WidgetLabelHelpIcon-CbIO71Zt-Dyx_fyQ2.js", "WidgetLabelHelpIconInline-BzxP_aTn-BQajYX_4.js", "_baseAssignValue-BBB5p4sV-Da9AO6lX.js", "abnfDiagram-VCTEODGH-DMCHWa5t-BckRwxC3.js", "arc-HeWetYT6-_jvfZIXP.js", "architectureDiagram-5GKGNRK7-Cj8YL6tw-CUR_WbB0.js", "blockDiagram-I7D4REHJ-DB0Q7wgT-CYgtGTt-.js", "c4Diagram-7LVT6UL2-C78EqOZp-DEoZnCf5.js", "channel-CWyqDUxN-5yjP4KQ8.js", "checkboxIndicatorStyles-CTDYy1m0-Bw7nSoF_.js", "chunk-2Q5K7J3B-CaVEBF63-D-hKJiIP.js", "chunk-5VM5RSS4-B8IwSX70-BM5bzofS.js", "chunk-F27PBJKO-DL5mOmZm-CQq8YCMF.js", "chunk-IMKFNOWR-BnwO1v97-CdhGdQyT.js", "chunk-JWPE2WC7-D6JYmIVq-D3orrZ_t.js", "chunk-POPQ4Y6H-CrMRUxGv-DVARy28Y.js", "chunk-SHT3W25Y-Nt0jnMkO-C4zZ1673.js", "chunk-SVP7TREG-DUKf5EfC-Bal7Aeig.js", "chunk-TICWLB2K-Cq3dnnoi-NUAIaBqG.js", "chunk-XXDRQBXY-LAEqygyf-DKL_Th6d.js", "classDiagram-ZZMXUADV-Bw2Gd9f--C6gpPgP-.js", "classDiagram-v2-VYDZK3BY-Bw2Gd9f--BvAdfi5g.js", "colors-BD7LS4qt-JA4VA4CW.js", "cose-bilkent-JH36ORCC-CV9a-QOk-CIW15Gdm.js", "createDownloadLinkElement-DKeVIxZq-DmDNsC2L.js", "cubic-Dir1Ko---iATDxDrW.js", "cynefin-OW5HDTMX--IlWkCwH-CikONuxy.js", "cynefinDiagram-5FMLGOSQ-BuwN0cOn-9hkb1kEe.js", "cytoscape.esm-D9sK2QAR-LU66HXWW.js", "dagre-GXQ25YYZ-CH_oKnES-7sPYiXF1.js", "data-grid-overlay-editor-DjD-ugMr-CdGfho0T.js", "defaultLocale-2bEbhetO-BqTiyfKV.js", "diagram-S7CK7UJ4-CD5c7vhC-DvZVzn9z.js", "diagram-UQ7AKVKN-CbnRWSk_-CNb3OM-K.js", "diagram-VSXAHHWV-DJixHSUD-BnPofbxe.js", "diagram-VX7I27RA-CX1FRDFv-w8pfKMWd.js", "diagram-Z3DM3KII-BFs_JMUK-rn16TL-S.js", "downloadDataUrl-DWF0xXIp-C9R3YJqh.js", "downloader-CZ7qD7NY-BlyqSQ61.js", "ebnfDiagram-PWID7BFC-DIbKr-JW-C5Do_oaE.js", "erDiagram-RLTQ6QDP-B97NV7VU-CRIPecqx.js", "es6-BxevHr5y-DR-TKyET.js", "expression-BRUWrVmQ-C4qZtrBc.js", "flowDiagram-HODETNUW-DGFS2iKu-RoRWj6uA.js", "formatMoment-CSglijqE-CLNAZo60.js", "formatNumber-ZlH_QIwA-Cy8v1PJ9.js", "fuzzyFilterSelectOptions-CTFzyI1A-oS3bWjb6.js", "ganttDiagram-EL5Y4UJY-CyXxm3UD-BfKHXMSQ.js", "gitGraphDiagram-WWUBYQGX-B5UO2qMl-DI12gi5S.js", "iframeResizer.contentWindow-fMBrz7_U-DjCJhgL4.js", "index-BJKUFOuw-3FHyLN1A.js", "index-BnCpzMuO-CjHff9Hu.js", "index-Bxn2-oZX-BVDygLRJ.js", "index-CGSBTfuD-DF3iDvg9.js", "index-CVld_lKx-D8GrzwrJ.js", "index-CY8q-2Uy-CF3qTikf.js", "index-CgOk7yfB-CYxHaNq3.js", "index-CtOUUcfI-BNzcpCZH.js", "index-DEOVSfHq-Bv8yb3pY.js", "index-Df-1Z3LJ-CGDtm1u9.js", "index-X0aOpt4L-Nc-1tq2q.js", "index-bf30LxsU-BS4TGIIE.js", "infoDiagram-27XIBGKW-BBDpUnyJ-Cp9RnT-7.js", "init-5BClRdiB-RgfWGqOM.js", "inputUtils-DCYiajnz-CM0Rr0hA.js", "ishikawaDiagram-5VMMS53U-CxFdmxKm-wNpmvpOP.js", "journeyDiagram-3NMN7TZE-BUAX4u0H-BNu3tc1E.js", "kanban-definition-UXKFOSKX-D6PgvSmh-CMHBuifz.js", "katex-DoRnZ_sp-D6-GVol5.js", "layout-CpHIO8oU-DZay2IVl.js", "linear-CJvvCWKw-CScc6C1E.js", "memory-C-LDMFc2-Czom6f-Q.js", "mermaid.core-CB3CC2wY-DOnOYvM5.js", "mindmap-definition-YA3MSWOX-CLZhQMod-D-Ulb_Ie.js", "number-overlay-editor-CcLEI9TP-DA422A38.js", "numbro-CDdPhOTG-DxyjbVho.js", "ordinal-DkyryJlW-BjyqIXzL.js", "pandasStylerUtils-HOoumsuq-RqftBRSJ.js", "pegDiagram-XKGWAZYB-B-A_bTId-D6_ohlY_.js", "pieDiagram-E7YTZNPT-BW4RgLBB-BJvLZOvn.js", "quadrantDiagram-AXDQQJYC-CJB5LCXD-BSHQD9zI.js", "railroadDiagram-O6MQD6OU-DcG2_hBE-7hYu90vU.js", "range-B8xHJPDZ-C3AXSDLP.js", "range-DdOGybNB-C8q1xuHf.js", "reactJsonViewCompat-DW0zPvDo-IjNtYUWS.js", "record.esm-DOwSVePN-D-TPJ0dA.js", "requirementDiagram-BXWQKSXE-D7_si3UL-C4c8_lW8.js", "resolveDefaultExport-Cy5TTESD-DwtG3xcj.js", "rolldown-runtime-DfEuXgQw.js", "sandbox-DbnteG5V-CI1m-5mn.js", "sankeyDiagram-P5KCCOFB-D2So-Xlw-Dw6_Z_v5.js", "sequenceDiagram-WJ2MYXX4-BjbdyssW-ChWx42Q9.js", "serialization-BSMBF8e2-CF46f3aP.js", "sizeCapture-INFHLROL-C8XPFs6O-DaVSd60u.js", "sprintfjs-Yev1gwgM-DJhY9djn.js", "stateDiagram-D77RDMKH-EuRQFHHQ-BsUyPOAd.js", "stateDiagram-v2-MP3YSRHH-qVxQJMnC-KlO5nBDH.js", "stlite.css", "stlite.js", "string-BvOnLx8K-Bkf46svM.js", "styled-components-DBy0altS-CUmMzmik.js", "styled-components-DThckClL-C55Tfau3.js", "swimlanes-42K2YHIH-B-m22RP9-Cj0KSedI.js", "swimlanesDiagram-VR7AAH4N-CwDsuQKd-C9oKmoOy.js", "threshold-je-9V4hw-bcZ-haq3.js", "time-p2i1Qn9v-DHn9xThp.js", "timeline-definition-24CTP7MA-DLfTR_7u-Crzhr8EN.js", "toConsumableArray-GjPIrhAw-C1fz3JQ3.js", "transform-B2AI7qp--CpY1LtOq.js", "unzip-CrnPrne8-CCduOJPD.js", "urls-hxAPaE-_-CFqrWqK2.js", "useBasicWidgetState-CE6_cQTD-Cd8V1xPQ.js", "useCollator-BD4AbcoZ-rhwVDrkA.js", "useDebouncedCallback-BprvlOU6-CUFkbC0N.js", "useField-TZw-wv0L-GsVIQ5Oh.js", "useFilter-BeZE4-fu-Dm5QMLxb.js", "useFormReset-Bpc97yZ0-Dokv9ZYG.js", "useFormValidation-CanftyAO-DLFfwdTz.js", "useLoadMoreSentinel-Dk56c0ZD-87PnDHTR.js", "useMenuTrigger-DeCD3Q8q-CfaBm_On.js", "useSlot-B9T3KsPK-DGoKBmC5.js", "useTextField-soeyl5Qs-BSAtcbuG.js", "useTextInputAutoExpand-BJNUG9A_-DwykuHgs.js", "useUpdateUiValue-Bg_gIDUF-d_4PsZUJ.js", "useWaveformController-BeGCqODE-zpN6bVde.js", "utils-B7pkrdnF-E57DSfhu.js", "value-Fb9HFOxE-DFVErHT9.js", "vennDiagram-4TSXK5OY-CdwqWyuc-CPyc6LAe.js", "wardleyDiagram-VM6X3IG4-BgbuDQBz-BrRg9emj.js", "wavesurfer.esm-uh5mEd8d-CobaBLa2.js", "withCalculatedWidth-CwXp8YoV-cN51x3vF.js", "withFullScreenWrapper-CSu2Atg2-D2rkx4Na.js", "xychartDiagram-S5SC5T6Z-pLpTMYl1-CnJ4iHJf.js", "zip-B-4_35m9-DYNTJ_2A.js", "zoom-C9yGXsgU-dSlEJ8_u.js", "assets/03e9641d6f9e9223.woff2", "assets/0462f03bdf9d9e26.woff2", "assets/0750571032beef1a.woff", "assets/07ef19e7b06429d4.ttf", "assets/10d95fd3a2a3c8c5.woff2", "assets/1608a09b4aff30c2.woff", "assets/3b1e59b3ba055bda.woff2", "assets/3c140978545d93ab.woff2", "assets/47373d1e512354bb.ttf", "assets/4aafdb685c2bf1c9.ttf", "assets/512f7db3dabc21be.woff2", "assets/5295ba483ad9f51a.woff", "assets/55fac25845c12663.woff2", "assets/572d331f69425f62.woff2", "assets/577270225ea69a74.woff", "assets/5916a24fa3ab2b17.woff2", "assets/6258592bdc9387b6.woff", "assets/6f2bb1dff24614a5.woff2", "assets/70d8b0a530ab8484.ttf", "assets/740484788f643b19.woff", "assets/7792f25d7cfcf9ce.woff2", "assets/7a996c9da2ec18e6.woff", "assets/7c1871215eef4da8.woff", "assets/7c9bc82b17fa2586.woff", "assets/7f51fe034014000e.woff", "assets/8916142bec8821e7.woff2", "assets/8c5b5494b63adb73.woff2", "assets/8f3fbac23cf728b8.woff2", "assets/9024d815ba48fa55.woff", "assets/939bc64440a13865.ttf", "assets/94e1e8dc5ff5d517.ttf", "assets/9acaf01c6476f53a.woff", "assets/9f256b8593ce632e.woff", "assets/a076e6c278e8bf5c.woff2", "assets/a144ef5840bbd063.ttf", "assets/a79f1c3119cd700d.woff2", "assets/a804e71d97445f8d.woff2", "assets/a8709e36220dee77.woff2", "assets/a879cf8383e22737.ttf", "assets/b18f59e1d1359581.ttf", "assets/b4230e7e83f57db8.woff2", "assets/b4c20c84d8259773.ttf", "assets/b67709187bb0654a.woff", "assets/b74a1a8b2c5d73c2.ttf", "assets/b7f8fe9b5f78a977.ttf", "assets/ba21ed5f8468b2b7.woff2", "assets/bf59d231c34de257.woff", "assets/c3a85cb444e9bde7.woff2", "assets/c3fb5ac22fd413f2.woff2", "assets/cce5b8ecea35407a.ttf", "assets/d181c4650dd0c0fe.woff", "assets/d3c882a649b3f4fa.woff2", "assets/d42a5579b0283025.woff2", "assets/d4d7ba480428fe6e.ttf", "assets/d6b476ecd3949434.ttf", "assets/d97aaf4a1ebf38b0.ttf", "assets/dad44a7fc678e2ca.woff", "assets/e1e279cbdd2feecd.woff", "assets/e3f82f9d2724733a.woff", "assets/eae34984b3dc1874.woff2", "assets/ec17d132645b2c86.woff2", "assets/ed38e79f5799ceca.ttf", "assets/f1035d8d5d945108.woff", "assets/f28c23acad0b6d75.woff2", "assets/fabc004aab10cb40.ttf", "assets/fbccdabe0ae624b8.ttf", "assets/fe9cbbe1a0f37727.ttf"];   // todas las piezas de stlite (muchas solo se cargan al usarlas)

const ESPEJOS = /^(fastly|gcore|cdn)\.jsdelivr\.net$/;
const ESPEJO_PRUEBA = /^\/(fastly|gcore|cdn)\.jsdelivr\.net\//;   // copia local de los CDN en las pruebas

function clave(url) {
  // Cada pieza se guarda con su direccion exacta (cada espejo, por separado). Mezclar piezas de fastly / gcore /
  // cdn.jsdelivr.net hacia que Safari cargara el motor dos veces ("null is not an object ... useCallback").
  return url;
}
const ES_MOTOR = (u) => ESPEJOS.test(u.hostname) || u.hostname === "files.pythonhosted.org" ||
  (u.origin === location.origin && ESPEJO_PRUEBA.test(u.pathname));
const ES_INDICE_PYPI = (u) => u.hostname === "pypi.org";

self.addEventListener("install", (e) => e.waitUntil((async () => {
  // la propia app se guarda ya al instalar (la primera carga ocurre antes de que exista el service worker)
  const c = await caches.open(APP);
  for (const f of ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"]) {
    try { await c.add(f); } catch (err) { /* sin ese archivo no pasa nada */ }
  }
  await self.skipWaiting();
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    if (!k.startsWith(VERSION)) await caches.delete(k);   // caches de versiones antiguas
  }
  await self.clients.claim();
})()));

let completando = null;
async function completarStlite(base) {
  // al ver la primera pieza de stlite se descargan todas las demas desde el mismo servidor,
  // para que despues funcione sin internet cualquier boton (descargas, graficos, tablas...)
  const c = await caches.open(MOTOR);
  for (let i = 0; i < STLITE.length; i += 6) {
    await Promise.all(STLITE.slice(i, i + 6).map(async (f) => {
      const url = base + f;
      if (await c.match(clave(url))) return;
      try {
        const r = await fetch(url, { mode: "cors" });
        if (r.ok) await c.put(clave(url), r);
      } catch (err) { /* se reintentara la proxima vez */ }
    }));
  }
}

function comoPedida(g) {
  // Una pieza guardada pudo bajarse de otro espejo (fastly / gcore / cdn). Si se entrega tal cual, el navegador
  // toma la direccion de ese otro espejo como base de los modulos y carga el motor dos veces (React duplicado:
  // "null is not an object (evaluating ...useCallback)"). Una respuesta nueva sin direccion toma la de la peticion.
  return new Response(g.body, { status: g.status, statusText: g.statusText, headers: g.headers });
}

async function primeroCache(e, req) {
  const c = await caches.open(MOTOR);
  const k = clave(req.url);
  const m = /^(.*\/build\/)(?:assets\/)?[^/]+$/.exec(req.url.split("?")[0]);
  if (m && /stlite/.test(m[1]) && !completando) {
    completando = completarStlite(m[1]);
    e.waitUntil(completando);
  }
  const g = await c.match(k, { ignoreVary: true });
  if (g) return comoPedida(g);
  const r = await fetch(req);
  if (r && r.ok) c.put(k, r.clone()).catch(() => {});
  return r;
}

async function primeroRed(req, nombre) {
  const c = await caches.open(nombre);
  try {
    const r = await fetch(req);
    if (r && r.ok) c.put(req, r.clone()).catch(() => {});
    return r;
  } catch (err) {
    let g = await c.match(req, { ignoreVary: true, ignoreSearch: req.mode === "navigate" });
    if (!g && req.mode === "navigate") g = (await c.match("index.html")) || (await c.match("./"));
    if (g) return g;
    throw err;
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (ES_MOTOR(url)) {
    e.respondWith(primeroCache(e, req));
  } else if (url.origin === location.origin) {
    // la app (index.html, iconos, manifest): primero internet para recibir versiones nuevas
    e.respondWith(primeroRed(req, APP));
  } else if (ES_INDICE_PYPI(url)) {
    e.respondWith(primeroRed(req, MOTOR));
  }
  // todo lo demas (fotos, escudos...) va directo a internet
});
