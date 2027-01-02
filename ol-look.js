// Options lists: switches no longer sit on top of names; each production section is its own card
(()=>{const css=document.createElement('style');css.textContent=`
.ol{grid-template-columns:auto minmax(0,1fr) auto}
html body .ol .x button{width:42px;height:42px;min-height:0;margin:0;padding:0;border-radius:14px}
html body #o-sg .ol{grid-template-columns:auto minmax(0,1fr);grid-template-areas:"on name" "ap ap" "btn btn";gap:12px;margin:12px 0 0;padding:14px;border:1px solid #0d4a4b1f;border-radius:20px;background:#fff;box-shadow:0 8px 20px #0d4a4b0f}
#o-sg .ol>input[type=checkbox]{grid-area:on;margin:0}#o-sg .ol>input:not([type=checkbox]){grid-area:name;width:100%;min-width:0;margin:0;font-weight:700}
#o-sg .ol>.y{grid-area:ap;padding:10px 12px;border-radius:14px;background:#f2f7f6}#o-sg .ol>.y .ck{margin:0}
#o-sg .ol>.x{grid-area:btn;justify-content:flex-end;gap:8px}html body #o-sg .ol>.x button{background:#eef4f3;color:#0d4a4b;border:0;box-shadow:none;font-size:18px}html body #o-sg .ol>.x button:last-child:nth-child(3){margin-left:auto;order:-1;margin-right:auto;margin-left:0;background:#fdeceb;color:#b3261e}
#o-sg .ol>.x button:disabled{opacity:.35}#o-sg .ol:has(>input[type=checkbox]:not(:checked))>input:not([type=checkbox]){opacity:.5}
html body #o-sg .ol:first-child{grid-template-areas:"on name"}
#o-sg .ol:first-child>.x{display:none}
html[data-theme=dark] body #o-sg .ol>.x button:last-child:nth-child(3){background:#ffffff12;color:#ff9a92}
html[data-theme=dark] body #o-sg .ol{background:var(--tile);border-color:var(--line);box-shadow:none}html[data-theme=dark] #o-sg .ol>.y,html[data-theme=dark] body #o-sg .ol>.x button{background:#ffffff12;color:var(--ink)}`;document.head.append(css)})();
