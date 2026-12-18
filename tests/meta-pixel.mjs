import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";

const source = stripTypeScriptTypes(readFileSync("src/lib/meta-pixel.ts","utf8").replace(/^export /gm,""));
function harness() {
  const data = new Map([["woatec-ad-consent-v1","accepted"]]);
  const scripts = [];
  const cookies = [];
  const window = { localStorage: {
    getItem: key => data.get(key) ?? null,
    setItem: (key,value) => data.set(key,value),
    removeItem: key => data.delete(key),
  }};
  const document = {
    createElement: () => ({dataset:{}}),
    head: {appendChild: element => scripts.push(element)},
    set cookie(value) { cookies.push(value); },
  };
  const tracker = new Function("window","document",source+"\nreturn {PIXEL_ID,STORAGE_KEY,readAdvertisingConsent,setAdvertisingConsent,trackPageView,trackConfirmedDiagnosticLead}")(window,document);
  return {tracker,window,data,scripts,cookies};
}
const {tracker:t,window:w,data,scripts,cookies} = harness();
const calls = () => w.fbq?.queue ?? [];
const events = name => calls().filter(args => args[0]==="trackSingle"&&args[2]===name);
let checks=0;
function check(fn) { fn(); checks++; }
check(()=>assert.equal(t.readAdvertisingConsent(),null)); // v1 consent not reused
check(()=>{t.trackPageView("/"); assert.equal(scripts.length,0);});
check(()=>assert.equal(t.trackConfirmedDiagnosticLead("fake-no-consent",201,true),false));
check(()=>{t.setAdvertisingConsent("rejected",true);t.trackPageView("/");assert.equal(scripts.length,0);assert.equal(data.get(t.STORAGE_KEY),"rejected");});
check(()=>assert.equal(t.trackConfirmedDiagnosticLead("fake-refused",201,true),false));
check(()=>{t.setAdvertisingConsent("accepted",true);t.trackPageView("/");assert.equal(scripts.length,1);assert.equal(events("PageView").length,1);assert.equal(t.readAdvertisingConsent(),"accepted");});
check(()=>{assert.ok(calls().some(a=>a[0]==="set"&&a[1]==="autoConfig"&&a[2]===false));assert.ok(calls().some(a=>a[0]==="init"&&a[1]===t.PIXEL_ID));});
check(()=>{t.trackPageView("/");assert.equal(events("PageView").length,1);});
check(()=>{t.trackPageView("/contato");assert.equal(events("PageView").length,2);assert.equal(scripts.length,1);});
check(()=>{for(const [status,ok] of [[400,false],[409,false],[503,false],[201,false],[200,true]])assert.equal(t.trackConfirmedDiagnosticLead("fake-error",status,ok),false);assert.equal(events("Lead").length,0);});
check(()=>{assert.equal(t.trackConfirmedDiagnosticLead("fake-saved",201,true),true);assert.equal(events("Lead").length,1);});
check(()=>{assert.equal(t.trackConfirmedDiagnosticLead("fake-saved",201,true),false);assert.equal(events("Lead").length,1);});
check(()=>assert.deepEqual(events("Lead")[0],["trackSingle",t.PIXEL_ID,"Lead",{content_name:"WOA TEC - Diagnostico Digital e Comercial",content_category:"WOA TEC"}]));
check(()=>{t.setAdvertisingConsent("rejected",true);assert.ok(calls().some(a=>a[0]==="consent"&&a[1]==="revoke"));assert.ok(cookies.some(c=>c.startsWith("_fbp=;")));});
check(()=>{t.trackPageView("/solucoes");assert.equal(t.trackConfirmedDiagnosticLead("fake-after-revoke",201,true),false);assert.equal(events("Lead").length,1);assert.equal(events("PageView").length,2);});
check(()=>{t.setAdvertisingConsent("accepted",true);t.trackPageView("/solucoes");assert.equal(events("PageView").length,3);assert.equal(scripts.length,1);assert.equal(t.trackConfirmedDiagnosticLead("fake-saved",201,true),false);});
check(()=>{w.fbq.callMethod=()=>{throw Error("blocked");};assert.equal(t.trackConfirmedDiagnosticLead("fake-blocked",201,true),false);});
const form=readFileSync("src/components/diagnostic.tsx","utf8");
check(()=>assert.match(form,/if\(response\.status!==201 \|\| data\.ok!==true\)\s*\{[\s\S]*?return;\s*\}\s*trackConfirmedDiagnosticLead\(id\.current,response\.status,data\.ok\);/));
console.log(checks,"Meta Pixel consent and conversion checks passed (mock, no network)");
