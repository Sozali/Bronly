import React, { useState } from "react";

/* ═══════════════════════════════════════════════════════════════
   BRON  —  Rəqəmsal Bərbər Rezervasiya
   Theme: Pure White + Royal Blue + Sky Blue accent
   Font: Fraunces (display) + DM Sans (body)
   Vibe: Clean · crisp · trustworthy · modern
═══════════════════════════════════════════════════════════════ */

const G = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,700;0,9..144,800;0,9..144,900;1,9..144,700&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
:root{
  --blue:#1A56DB;
  --blue2:#1447C0;
  --blue3:#1039A8;
  --sky:#38BDF8;
  --skyl:rgba(56,189,248,0.12);
  --skyd:rgba(56,189,248,0.06);
  --white:#FFFFFF;
  --off:#F8FAFF;
  --off2:#EFF4FF;
  --off3:#E2EAFF;
  --ink:#0F172A;
  --ink2:#1E3A5F;
  --ink3:#4A6080;
  --ink4:#94A3B8;
  --red:#EF4444;
  --amber:#F59E0B;
  --green:#10B981;
  --bor:rgba(26,86,219,0.08);
  --bor2:rgba(26,86,219,0.15);
  --shadow:0 2px 16px rgba(26,86,219,0.07);
  --shadow2:0 8px 32px rgba(26,86,219,0.14);
}
body{background:#DCE8FF;font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased}

/* ── UNIVERSE ── */
.uni{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:28px 16px 40px;
  background:linear-gradient(160deg,#C8DEFF 0%,#DCE8FF 45%,#D0E2FF 100%)}
.switcher{display:flex;background:var(--white);border-radius:16px;padding:5px;margin-bottom:32px;width:100%;max-width:440px;box-shadow:var(--shadow2)}
.sw{flex:1;padding:11px 10px;border-radius:12px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all 0.2s;text-align:center;color:var(--ink3)}
.sw.on{background:var(--blue);color:var(--white);box-shadow:0 4px 14px rgba(26,86,219,0.3)}
.phones{display:flex;gap:24px;justify-content:center;flex-wrap:wrap}

/* ── PHONE ── */
.phone{width:375px;height:820px;background:var(--off);border-radius:52px;
  border:1px solid rgba(255,255,255,0.9);
  box-shadow:0 0 0 5px rgba(255,255,255,0.7),0 30px 80px rgba(26,86,219,0.2),0 8px 24px rgba(26,86,219,0.08),inset 0 1px 0 rgba(255,255,255,1);
  overflow:hidden;position:relative;display:flex;flex-direction:column;flex-shrink:0}
.di{position:absolute;top:11px;left:50%;transform:translateX(-50%);width:116px;height:32px;background:var(--ink);border-radius:18px;z-index:200}
.sb{height:50px;display:flex;align-items:flex-end;justify-content:space-between;padding:0 24px 9px;font-size:11px;font-weight:800;color:var(--ink);flex-shrink:0}
.scr{flex:1;overflow-y:auto;overflow-x:hidden;scrollbar-width:none}
.scr::-webkit-scrollbar{display:none}

/* ── TYPOGRAPHY ── */
.pf{font-family:'Fraunces',serif}
.logo-txt{font-family:'Fraunces',serif;font-weight:900;font-size:28px;color:var(--blue);letter-spacing:-0.5px;line-height:1;font-style:italic}
.logo-dot{color:var(--sky);font-style:normal}
.t1{font-family:'Fraunces',serif;font-weight:800;font-size:22px;color:var(--ink);letter-spacing:-0.3px;line-height:1.25}
.t2{font-family:'DM Sans',sans-serif;font-weight:800;font-size:16px;color:var(--ink);letter-spacing:-0.2px}
.t3{font-family:'DM Sans',sans-serif;font-weight:700;font-size:14px;color:var(--ink)}
.tb{font-size:13px;color:var(--ink3);line-height:1.55;font-weight:400}
.ts{font-size:11px;color:var(--ink4);font-weight:500}
.tlbl{font-size:10px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:var(--ink4)}

/* ── LAYOUT ── */
.px{padding-left:20px;padding-right:20px}
.sec{margin-bottom:24px}
.sec-head{display:flex;justify-content:space-between;align-items:center;padding:0 20px;margin-bottom:13px}
.seeall{font-size:12px;color:var(--blue);font-weight:800;cursor:pointer;background:var(--off2);padding:5px 12px;border-radius:20px}
.hscroll{display:flex;gap:12px;padding:0 20px;overflow-x:auto;scrollbar-width:none}
.hscroll::-webkit-scrollbar{display:none}
.divider{height:1px;background:var(--bor);margin:0 20px 20px}

/* ── BOTTOM NAV ── */
.bnav{display:flex;justify-content:space-around;align-items:center;padding:10px 8px 20px;background:var(--white);border-top:1px solid var(--bor);box-shadow:0 -4px 20px rgba(26,86,219,0.06);flex-shrink:0}
.ntab{display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:5px 14px;border-radius:12px;transition:background 0.15s}
.ntab.on{background:var(--off2)}
.nicon{font-size:20px;opacity:0.3;transition:opacity 0.15s}
.ntab.on .nicon{opacity:1}
.nlbl{font-size:9px;font-weight:800;letter-spacing:0.5px;color:var(--ink4);text-transform:uppercase}
.ntab.on .nlbl{color:var(--blue)}

/* ── BUTTONS ── */
.btn-blue{background:var(--blue);color:var(--white);border:none;border-radius:16px;padding:17px;width:100%;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:800;cursor:pointer;transition:all 0.15s;letter-spacing:0.2px;box-shadow:0 4px 16px rgba(26,86,219,0.3)}
.btn-blue:active{transform:scale(0.98)}
.btn-sky{background:var(--sky);color:var(--ink2);border:none;border-radius:16px;padding:17px;width:100%;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:800;cursor:pointer;box-shadow:0 4px 20px rgba(56,189,248,0.3)}
.btn-outline{background:transparent;color:var(--blue);border:2px solid var(--bor2);border-radius:16px;padding:15px;width:100%;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;cursor:pointer}
.btn-sm{padding:7px 15px;border-radius:10px;font-size:12px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;border:none}
.btn-sm-blue{background:var(--blue);color:var(--white);box-shadow:0 2px 8px rgba(26,86,219,0.25)}
.btn-sm-sky{background:var(--skyl);color:var(--blue);border:1px solid rgba(56,189,248,0.3)!important}
.btn-sm-red{background:rgba(239,68,68,0.08);color:var(--red);border:1px solid rgba(239,68,68,0.18)!important}
.btn-dis{background:var(--off2);color:var(--ink4);cursor:not-allowed}

/* ── CARD ── */
.card{background:var(--white);border-radius:20px;box-shadow:var(--shadow)}
.card-p{padding:16px}
.card-border{border:1px solid var(--bor)}

/* ── BADGE ── */
.badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:10px;font-weight:800;letter-spacing:0.5px}
.bg-blue{background:var(--blue);color:var(--white)}
.bg-sky{background:var(--skyl);color:#0369A1;border:1px solid rgba(56,189,248,0.3)}
.bg-red{background:rgba(239,68,68,0.08);color:var(--red);border:1px solid rgba(239,68,68,0.15)}
.bg-amber{background:rgba(245,158,11,0.1);color:#92400E;border:1px solid rgba(245,158,11,0.2)}
.bg-grey{background:var(--off2);color:var(--ink3)}
.bg-green{background:rgba(16,185,129,0.08);color:#065F46;border:1px solid rgba(16,185,129,0.2)}

/* ── SEARCH ── */
.srch{display:flex;align-items:center;gap:10px;background:var(--white);border:1.5px solid var(--bor2);border-radius:16px;padding:13px 16px;cursor:pointer;box-shadow:var(--shadow);transition:border-color 0.2s}
.srch:hover{border-color:var(--blue)}
.srch-ic{font-size:15px;color:var(--ink4)}
.srch-txt{font-size:13px;color:var(--ink4);flex:1;font-weight:500}
.srch-filter{width:30px;height:30px;background:var(--blue);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0}

/* ══════════ CLIENT ══════════ */
.c-top{display:flex;justify-content:space-between;align-items:center;padding:8px 20px 16px}
.c-ava{width:38px;height:38px;background:var(--blue);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;color:var(--white);border:2px solid var(--skyl)}

.hero-greet{padding:4px 20px 20px;background:linear-gradient(180deg,rgba(26,86,219,0.04) 0%,transparent 100%)}
.hero-sub{font-size:13px;color:var(--ink3);margin-bottom:6px;font-weight:500}
.hero-line{display:inline-block;width:32px;height:3px;background:var(--sky);border-radius:2px;margin-bottom:10px}

/* PROMO */
.promo{margin:0 20px 22px;background:linear-gradient(135deg,var(--blue) 0%,var(--blue3) 100%);border-radius:22px;padding:20px;display:flex;justify-content:space-between;align-items:center;position:relative;overflow:hidden;cursor:pointer;box-shadow:0 8px 30px rgba(26,86,219,0.3)}
.promo::before{content:'✂';position:absolute;right:-10px;top:50%;transform:translateY(-50%) rotate(-20deg);font-size:90px;opacity:0.07;line-height:1}
.promo::after{content:'';position:absolute;top:-30px;left:-30px;width:100px;height:100px;background:var(--sky);opacity:0.08;border-radius:50%}
.promo-kicker{font-size:9px;font-weight:800;letter-spacing:2px;color:rgba(56,189,248,0.9);text-transform:uppercase;margin-bottom:5px}
.promo-big{font-family:'Fraunces',serif;font-size:20px;font-weight:900;color:var(--white);letter-spacing:-0.3px;line-height:1.2}
.promo-sub{font-size:11px;color:rgba(255,255,255,0.5);margin-top:4px}
.promo-btn{background:var(--white);color:var(--blue);font-size:12px;font-weight:800;padding:10px 16px;border-radius:12px;flex-shrink:0;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.15);z-index:1}

/* UPCOMING */
.upc{margin:0 20px 22px;background:var(--white);border:1.5px solid var(--off3);border-radius:22px;padding:16px;box-shadow:var(--shadow);position:relative;overflow:hidden}
.upc::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--sky);border-radius:4px 0 0 4px}
.upc-tag{font-size:10px;font-weight:800;color:var(--blue);letter-spacing:1.2px;text-transform:uppercase;margin-bottom:10px}
.upc-shop{font-family:'Fraunces',serif;font-size:16px;font-weight:800;color:var(--ink);margin-bottom:3px}
.upc-svc{font-size:12px;color:var(--ink3);margin-bottom:14px;font-weight:500}
.upc-foot{display:flex;justify-content:space-between;align-items:center}
.upc-when{font-size:12px;color:var(--ink);font-weight:700;display:flex;align-items:center;gap:5px}

/* SHOP CARD */
.shc{background:var(--white);border-radius:20px;overflow:hidden;cursor:pointer;flex-shrink:0;width:195px;box-shadow:var(--shadow);transition:transform 0.15s,box-shadow 0.15s;border:1px solid var(--bor)}
.shc:active{transform:scale(0.97)}
.shc:hover{box-shadow:var(--shadow2)}
.shc-img{height:118px;background:linear-gradient(135deg,var(--blue) 0%,var(--blue3) 100%);display:flex;align-items:center;justify-content:center;font-size:42px;position:relative}
.shc-img-grad{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(20,71,192,0.5) 100%)}
.shc-open{position:absolute;top:10px;right:10px;display:flex;align-items:center;gap:4px;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);border-radius:20px;padding:3px 8px;font-size:9px;font-weight:800;color:#065F46;backdrop-filter:blur(4px)}
.shc-open::before{content:'';width:4px;height:4px;background:#10B981;border-radius:50%}
.shc-body{padding:12px}
.shc-name{font-family:'Fraunces',serif;font-size:13px;font-weight:800;color:var(--ink);margin-bottom:5px;line-height:1.3}
.shc-stars{display:flex;align-items:center;gap:3px;margin-bottom:8px}
.star{color:var(--amber);font-size:11px}
.rn{font-size:12px;color:var(--ink);font-weight:700}
.rc{font-size:11px;color:var(--ink4)}
.shc-meta{display:flex;gap:8px;margin-bottom:10px}
.meta{font-size:11px;color:var(--ink3);display:flex;align-items:center;gap:3px;font-weight:500}
.shc-bookbtn{width:100%;padding:9px;background:var(--blue);border-radius:11px;font-size:11px;font-weight:800;color:var(--white);cursor:pointer;text-align:center;box-shadow:0 2px 8px rgba(26,86,219,0.25)}

/* BARBER SCHEDULE */
.bsched{display:flex;flex-direction:column;gap:10px}
.bcard{background:var(--white);border:1.5px solid var(--bor2);border-radius:18px;padding:14px;cursor:pointer;transition:all 0.15s;box-shadow:var(--shadow)}
.bcard.sel{border-color:var(--sky);box-shadow:0 0 0 3px rgba(56,189,248,0.15),var(--shadow)}
.bcard-top{display:flex;align-items:center;gap:11px;margin-bottom:12px}
.bcard-ava{width:44px;height:44px;border-radius:50%;background:var(--off2);border:2px solid var(--bor2);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;transition:border-color 0.15s}
.bcard.sel .bcard-ava{border-color:var(--sky);background:var(--skyl)}
.bcard-name{font-weight:800;font-size:14px;color:var(--ink)}
.bcard-role{font-size:11px;color:var(--ink4);margin-top:1px;font-weight:500}
.bcard-slots{display:flex;flex-wrap:wrap;gap:6px}
.slot{padding:5px 10px;border-radius:9px;font-size:11px;font-weight:700;cursor:pointer;transition:all 0.12s;border:1.5px solid}
.slot-free{background:var(--off);border-color:var(--off3);color:var(--ink2)}
.slot-free:hover{border-color:var(--sky);color:var(--blue);background:var(--skyl)}
.slot-taken{background:var(--off2);border-color:var(--off3);color:var(--ink4);opacity:0.45;cursor:not-allowed;text-decoration:line-through}
.slot-sel{background:var(--blue);border-color:var(--blue);color:var(--white);box-shadow:0 2px 8px rgba(26,86,219,0.3)}
.bcard-check{position:absolute;top:-8px;right:-8px;width:22px;height:22px;background:var(--sky);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--ink2);font-weight:900;box-shadow:0 2px 6px rgba(56,189,248,0.4)}

/* APPLY SHEET */
.overlay{position:fixed;inset:0;background:rgba(15,23,42,0.45);z-index:500;display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(4px);animation:fi 0.2s}
@keyframes fi{from{opacity:0}to{opacity:1}}
.sheet{background:var(--white);border-radius:28px 28px 0 0;padding:24px 22px 36px;width:375px;animation:su 0.3s cubic-bezier(0.34,1.1,0.64,1)}
@keyframes su{from{transform:translateY(100%)}to{transform:translateY(0)}}
.sheet-handle{width:36px;height:4px;background:var(--off3);border-radius:2px;margin:0 auto 20px}
.sum-tbl{background:var(--off);border-radius:16px;overflow:hidden;margin-bottom:18px;border:1px solid var(--bor)}
.sum-row{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--bor)}
.sum-row:last-child{border-bottom:none}
.sk{font-size:12px;color:var(--ink3);font-weight:500}
.sv{font-size:13px;color:var(--ink);font-weight:700}
.sv-b{font-size:16px;color:var(--blue);font-weight:900;font-family:'Fraunces',serif}

/* BOOK HERO */
.book-hero{height:200px;background:linear-gradient(135deg,var(--blue) 0%,var(--blue3) 100%);display:flex;align-items:flex-end;position:relative;overflow:hidden}
.book-hero-em{position:absolute;top:50%;left:50%;transform:translate(-50%,-65%);font-size:68px}
.book-hero-dots{position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,0.12) 1px,transparent 1px);background-size:20px 20px}
.book-hero-grad{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 25%,var(--blue3) 100%)}
.book-hero-info{position:relative;z-index:2;padding:0 20px 18px;flex:1}

/* SERVICE */
.svc{display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1.5px solid var(--bor2);border-radius:16px;padding:14px 16px;cursor:pointer;margin-bottom:9px;transition:all 0.15s;box-shadow:var(--shadow)}
.svc.sel{border-color:var(--sky);background:rgba(56,189,248,0.03);box-shadow:0 0 0 3px rgba(56,189,248,0.12),var(--shadow)}
.svc-name{font-weight:800;font-size:14px;color:var(--ink)}
.svc-dur{font-size:11px;color:var(--ink4);margin-top:2px;font-weight:500}
.svc-price{font-size:16px;font-weight:900;color:var(--blue);font-family:'Fraunces',serif}
.svc-chk{width:22px;height:22px;background:var(--sky);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;color:var(--ink2);font-weight:900;margin-left:10px;flex-shrink:0;box-shadow:0 2px 8px rgba(56,189,248,0.35)}

/* DATE CHIPS */
.dc{display:flex;flex-direction:column;align-items:center;padding:10px 13px;background:var(--white);border:1.5px solid var(--bor2);border-radius:14px;cursor:pointer;flex-shrink:0;min-width:46px;transition:all 0.15s;box-shadow:var(--shadow)}
.dc.sel{background:var(--blue);border-color:var(--blue);box-shadow:0 4px 14px rgba(26,86,219,0.35)}
.dc-d{font-size:9px;color:var(--ink4);font-weight:800;letter-spacing:0.8px}
.dc-n{font-size:18px;font-weight:900;color:var(--ink);margin-top:2px;font-family:'Fraunces',serif}
.dc.sel .dc-d,.dc.sel .dc-n{color:var(--white)}

/* STICKY */
.sticky{padding:14px 20px 22px;background:var(--white);border-top:1px solid var(--bor);box-shadow:0 -4px 20px rgba(26,86,219,0.07);flex-shrink:0}
.conf-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.conf-total{font-family:'Fraunces',serif;font-size:24px;font-weight:900;color:var(--blue)}

/* SUCCESS */
.succ{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100%;padding:40px 20px;text-align:center;background:var(--off)}
.succ-ring{width:88px;height:88px;border-radius:50%;background:var(--skyl);border:2.5px solid var(--sky);display:flex;align-items:center;justify-content:center;font-size:38px;margin-bottom:22px;animation:pop 0.5s cubic-bezier(0.34,1.56,0.64,1);box-shadow:0 0 30px rgba(56,189,248,0.2)}
@keyframes pop{from{transform:scale(0) rotate(-30deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}
.succ-card{width:100%;background:var(--white);border-radius:20px;overflow:hidden;margin-bottom:22px;text-align:left;box-shadow:var(--shadow2)}
.succ-head{background:var(--blue);padding:14px 18px;font-size:11px;font-weight:800;color:rgba(255,255,255,0.8);letter-spacing:1.4px;text-transform:uppercase}
.succ-row{display:flex;justify-content:space-between;align-items:center;padding:13px 18px;border-bottom:1px solid var(--bor)}
.succ-row:last-child{border-bottom:none}

/* ══════════ BIZNES ══════════ */
.biz-head{background:linear-gradient(135deg,var(--blue) 0%,var(--blue3) 100%);padding:8px 20px 18px}
.biz-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.biz-shop-row{display:flex;align-items:center;gap:10px}
.biz-ava{width:40px;height:40px;background:var(--sky);border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.biz-sname{font-family:'Fraunces',serif;font-size:15px;font-weight:800;color:var(--white)}
.biz-plan{font-size:9px;color:rgba(56,189,248,0.9);font-weight:800;letter-spacing:1px;text-transform:uppercase;margin-top:1px}
.biz-bell{width:36px;height:36px;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.15);border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;position:relative}
.biz-bell-dot{position:absolute;top:6px;right:6px;width:7px;height:7px;background:var(--red);border-radius:50%;border:1.5px solid var(--blue)}

.biz-stats{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.biz-stats::-webkit-scrollbar{display:none}
.biz-stat{background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.12);border-radius:16px;padding:14px;flex-shrink:0;min-width:92px;backdrop-filter:blur(10px)}
.biz-sn{font-family:'Fraunces',serif;font-size:22px;font-weight:900;color:var(--white)}
.biz-sn.b{color:var(--sky)}
.biz-sl{font-size:10px;color:rgba(255,255,255,0.55);margin-top:2px;font-weight:600;letter-spacing:0.3px}

/* CALENDAR */
.cal-days{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}
.cal-days::-webkit-scrollbar{display:none}
.cal-day{display:flex;flex-direction:column;align-items:center;padding:10px 12px;background:var(--white);border:1.5px solid var(--bor2);border-radius:14px;cursor:pointer;flex-shrink:0;min-width:46px;transition:all 0.15s;box-shadow:var(--shadow)}
.cal-day.on{background:var(--blue);border-color:var(--blue);box-shadow:0 4px 14px rgba(26,86,219,0.35)}
.cal-d{font-size:9px;color:var(--ink4);font-weight:800;letter-spacing:0.8px}
.cal-n{font-size:17px;font-weight:900;color:var(--ink);margin-top:2px;font-family:'Fraunces',serif}
.cal-dot{width:4px;height:4px;border-radius:50%;background:var(--sky);margin-top:3px}
.cal-day.on .cal-d,.cal-day.on .cal-n{color:var(--white)}

/* TIMELINE */
.tl{display:flex;flex-direction:column;gap:8px}
.tl-item{display:flex;gap:10px}
.tl-time{width:40px;text-align:right;padding-top:14px;flex-shrink:0}
.tl-t{font-size:10px;color:var(--ink4);font-weight:700}
.tl-block{flex:1;background:var(--white);border-radius:16px;padding:13px;border-left:3px solid var(--sky);box-shadow:var(--shadow);transition:box-shadow 0.15s}
.tl-block:hover{box-shadow:var(--shadow2)}
.tl-block.pend{border-left-color:var(--amber)}
.tl-block.free{background:var(--off);border:1.5px dashed var(--off3);border-left:1.5px dashed var(--off3);box-shadow:none}
.tl-name{font-weight:800;font-size:13px;color:var(--ink)}
.tl-svc{font-size:11px;color:var(--ink3);margin-top:2px;font-weight:500}
.tl-foot{display:flex;justify-content:space-between;align-items:center;margin-top:9px}

/* CLIENTS */
.cl-row{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid var(--bor);cursor:pointer}
.cl-row:last-child{border-bottom:none}
.cl-ava{width:42px;height:42px;border-radius:50%;background:var(--blue);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0}
.cl-name{font-weight:800;font-size:13px;color:var(--ink)}
.cl-meta{font-size:11px;color:var(--ink4);margin-top:2px;font-weight:500}
.cl-cnt{font-weight:900;font-size:14px;color:var(--blue);font-family:'Fraunces',serif}

/* CHART */
.chart-wrap{display:flex;align-items:flex-end;gap:6px;height:80px}
.bar{flex:1;border-radius:8px 8px 0 0;background:var(--off3);transition:background 0.2s;cursor:pointer;min-width:0}
.bar.hi{background:var(--blue)}
.bar:hover{background:var(--sky)}
.bar-lbl{text-align:center;font-size:9px;color:var(--ink4);font-weight:700;margin-top:5px}

/* PLANS */
.plan-wrap{padding:0 20px;display:flex;flex-direction:column;gap:12px;margin-bottom:24px}
.plan{background:var(--white);border:2px solid var(--bor2);border-radius:22px;padding:18px;cursor:pointer;transition:all 0.2s;position:relative;overflow:hidden;box-shadow:var(--shadow)}
.plan.sel{border-color:var(--sky);box-shadow:0 0 0 3px rgba(56,189,248,0.12),var(--shadow2)}
.plan.gold{border-color:rgba(245,158,11,0.35);background:linear-gradient(135deg,rgba(245,158,11,0.04),var(--white))}
.plan.prem{border-color:rgba(26,86,219,0.3);background:linear-gradient(135deg,rgba(26,86,219,0.04),var(--white))}
.plan-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:14px}
.plan-name{font-family:'Fraunces',serif;font-weight:900;font-size:18px;color:var(--ink)}
.plan-amt{font-family:'Fraunces',serif;font-size:22px;font-weight:900}
.plan-per{font-size:10px;color:var(--ink4);font-weight:600;margin-top:1px}
.plan-feats{display:flex;flex-direction:column;gap:8px}
.feat{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink4);font-weight:500}
.feat.ok{color:var(--ink2);font-weight:600}
.plan-cta{margin-top:14px;width:100%;padding:12px;border-radius:13px;font-weight:800;font-size:13px;cursor:pointer;text-align:center;border:none;font-family:'DM Sans',sans-serif}
.plan-sel-check{position:absolute;top:14px;right:14px;width:22px;height:22px;background:var(--sky);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--ink2);font-weight:900;box-shadow:0 2px 8px rgba(56,189,248,0.35)}

/* MENU */
.biz-menu{padding:0 20px;display:flex;flex-direction:column;gap:8px;margin-bottom:24px}
.biz-mi{display:flex;align-items:center;justify-content:space-between;background:var(--white);border:1px solid var(--bor);border-radius:16px;padding:15px;cursor:pointer;box-shadow:var(--shadow);transition:all 0.15s}
.biz-mi:hover{border-color:var(--sky);box-shadow:0 0 0 2px rgba(56,189,248,0.12),var(--shadow)}
.biz-ml{display:flex;align-items:center;gap:12px}
.biz-mic{font-size:18px}
.biz-mit{font-size:13px;color:var(--ink);font-weight:600}
.biz-mar{font-size:16px;color:var(--ink4)}
`;

// ── DATA ──────────────────────────────────────────────────────
const SHOPS=[
  {id:1,e:"✂️",name:"Qəhrəman Barbershop",loc:"Nizami küç. 42",r:4.9,rv:318,dist:"0.3 km",t:"5 min",badge:"TOP",open:true,from:"12"},
  {id:2,e:"💈",name:"Royal Cuts Baku",loc:"Neftçilər pr. 10",r:4.8,rv:214,dist:"0.8 km",t:"10 min",badge:"HOT",open:true,from:"10"},
  {id:3,e:"🪒",name:"Barber Club AZ",loc:"İstiqlaliyyət 5",r:4.7,rv:107,dist:"1.2 km",t:"14 min",badge:"NEW",open:false,from:"8"},
  {id:4,e:"💺",name:"Gentleman's Cut",loc:"R.Behbudov 20",r:4.6,rv:89,dist:"1.5 km",t:"18 min",badge:null,open:true,from:"15"},
];
const BARBERS=[
  {id:1,e:"👨‍🦱",name:"Rauf",role:"Senior Barber",slots:["09:00","09:30","10:00","11:00","13:00","14:00","15:30"],taken:["09:30","11:00","14:00"]},
  {id:2,e:"🧔",name:"Tural",role:"Fade Specialist",slots:["09:00","10:30","11:30","13:30","15:00","16:00"],taken:["10:30","13:30"]},
  {id:3,e:"👨",name:"Elvin",role:"Beard Expert",slots:["09:30","10:00","12:00","14:30","16:30"],taken:["10:00"]},
  {id:4,e:"👨‍🦳",name:"Kamran",role:"Classic Cuts",slots:["09:00","10:00","11:00","14:00","15:00"],taken:["09:00","15:00"]},
];
const SVCS=[
  {id:1,name:"Classic Haircut",dur:"30 min",price:15},
  {id:2,name:"Fade + Line-up",dur:"40 min",price:20},
  {id:3,name:"Haircut & Beard",dur:"50 min",price:25},
  {id:4,name:"Beard Shaping",dur:"25 min",price:12},
  {id:5,name:"Hot Towel Shave",dur:"35 min",price:18},
];
const DATES=[{d:"MON",n:"24"},{d:"TUE",n:"25"},{d:"WED",n:"26"},{d:"THU",n:"27"},{d:"FRI",n:"28"},{d:"SAT",n:"29"}];
const BIZ_DAYS=[{d:"SUN",n:"23",dot:true},{d:"MON",n:"24",dot:true},{d:"TUE",n:"25",dot:true},{d:"WED",n:"26",dot:true},{d:"THU",n:"27",dot:false},{d:"FRI",n:"28",dot:true},{d:"SAT",n:"29",dot:true}];
const APPTS=[
  {time:"09:00",name:"Əli Məmmədov",svc:"Fade + Line-up",barber:"Rauf",dur:"40 min",price:"20",status:"confirmed"},
  {time:"09:30",name:"",svc:"Available slot",barber:"",dur:"30 min",price:"",status:"free"},
  {time:"10:00",name:"Kamran Hüseynov",svc:"Haircut & Beard",barber:"Rauf",dur:"50 min",price:"25",status:"confirmed"},
  {time:"11:00",name:"Nicat Əliyev",svc:"Classic Haircut",barber:"Elvin",dur:"30 min",price:"15",status:"pending"},
  {time:"13:00",name:"Orxan Babayev",svc:"Hot Towel Shave",barber:"Kamran",dur:"35 min",price:"18",status:"confirmed"},
  {time:"14:30",name:"Rəşad Quliyev",svc:"Beard Shaping",barber:"Rauf",dur:"25 min",price:"12",status:"confirmed"},
];
const CLIENTS=[
  {e:"👤",name:"Əli Məmmədov",meta:"Last: Feb 20 · Classic Haircut",v:12},
  {e:"🧑",name:"Kamran Hüseynov",meta:"Last: Feb 18 · Haircut & Beard",v:8},
  {e:"👦",name:"Nicat Əliyev",meta:"Last: Feb 15 · Fade",v:5},
  {e:"🙍",name:"Orxan Babayev",meta:"Last: Feb 10 · Shave",v:3},
  {e:"👨",name:"Rəşad Quliyev",meta:"Last: Feb 8 · Beard",v:7},
];
const WDATA=[55,70,45,85,60,95,40];
const WDAYS=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const PLANS=[
  {id:"basic",name:"Basic",price:"Free",color:"#4A6080",feats:[["Listing on Bron",true],["Up to 2 barbers",true],["Calendar",true],["Notifications",false],["Analytics",false],["Priority support",false]],cta:"Current Plan",ctaStyle:{background:"#EFF4FF",color:"#4A6080"}},
  {id:"gold",name:"Gold ⭐",price:"29 AZN",color:"#92400E",cls:"gold",feats:[["Everything in Basic",true],["Up to 8 barbers",true],["Notifications",true],["Analytics",true],["Priority listing",true],["Custom branding",false]],cta:"Upgrade to Gold",ctaStyle:{background:"#F59E0B",color:"#fff"}},
  {id:"prem",name:"Premium 💎",price:"59 AZN",color:"#1A56DB",cls:"prem",feats:[["Everything in Gold",true],["Unlimited barbers",true],["Priority support",true],["Custom branding",true],["Featured on homepage",true],["Loyalty rewards",true]],cta:"Upgrade to Premium",ctaStyle:{background:"#1A56DB",color:"#fff"}},
];

// ── CLIENT APP ────────────────────────────────────────────────
function ClientApp(){
  const [tab,setTab]=useState("home");
  const [shop,setShop]=useState(null);
  const [prevTab,setPrevTab]=useState("home");
  const [svc,setSvc]=useState(null);
  const [barber,setBarber]=useState(null);
  const [slot,setSlot]=useState(null);
  const [dateIdx,setDateIdx]=useState(0);
  const [showSheet,setShowSheet]=useState(false);
  const [done,setDone]=useState(false);

  const openShop=s=>{setPrevTab(tab);setShop(s);setSvc(null);setBarber(null);setSlot(null);setDone(false);setTab("book");};
  const goBack=()=>{setTab(prevTab||"home");setShop(null);setShowSheet(false);};
  const canBook=svc&&barber&&slot;

  return(
    <div className="phone">
      <div className="di"/>
      <div className="sb"><span style={{fontFamily:"'Fraunces',serif",fontWeight:900,fontStyle:"italic"}}>9:41</span><span>▲▲ 🔋</span></div>
      <div className="scr">

        {tab==="home"&&<>
          <div className="c-top">
            <div className="logo-txt">Bron<span className="logo-dot">.</span></div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <div style={{fontSize:20,cursor:"pointer"}}>🔔</div>
              <div className="c-ava">Ə</div>
            </div>
          </div>
          <div className="hero-greet">
            <div className="hero-sub">Good morning 👋</div>
            <div className="hero-line"/>
            <div className="t1">Find your perfect<br/>cut in Bakı</div>
          </div>
          <div className="px" style={{marginBottom:18}}>
            <div className="srch"><div className="srch-ic">🔍</div><div className="srch-txt">Barbershop, barber…</div><div className="srch-filter">⚙</div></div>
          </div>
          <div className="promo" onClick={()=>openShop(SHOPS[0])}>
            <div><div className="promo-kicker">New Member Offer</div><div className="promo-big">20% OFF<br/>First Booking</div><div className="promo-sub">Ends Feb 28 · New users only</div></div>
            <div className="promo-btn">Book →</div>
          </div>
          <div className="upc">
            <div className="upc-tag">⏰ Upcoming Appointment</div>
            <div className="upc-shop">Qəhrəman Barbershop</div>
            <div className="upc-svc">Rauf · Fade + Line-up · Nizami küç.</div>
            <div className="upc-foot">
              <div className="upc-when">📅 Feb 22 · 14:30</div>
              <div style={{display:"flex",gap:6}}><div className="btn-sm btn-sm-sky">Reschedule</div><div className="btn-sm btn-sm-red">Cancel</div></div>
            </div>
          </div>
          <div className="sec">
            <div className="sec-head"><div className="t2">Top Barbershops</div><div className="seeall" onClick={()=>setTab("explore")}>See all</div></div>
            <div className="hscroll">
              {SHOPS.map(s=>(
                <div key={s.id} className="shc" onClick={()=>openShop(s)}>
                  <div className="shc-img"><span>{s.e}</span><div className="shc-img-grad"/>{s.badge&&<div style={{position:"absolute",top:10,left:10}}><span className="badge bg-blue">{s.badge}</span></div>}{s.open&&<div className="shc-open">Open</div>}</div>
                  <div className="shc-body">
                    <div className="shc-name">{s.name}</div>
                    <div className="shc-stars"><span className="star">★</span><span className="rn">{s.r}</span><span className="rc">({s.rv})</span></div>
                    <div className="shc-meta"><div className="meta">📍 {s.dist}</div><div className="meta">💰 {s.from} AZN</div></div>
                    <div className="shc-bookbtn">Book Now</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="sec" style={{paddingBottom:8}}>
            <div className="sec-head"><div className="t2">Recently Visited</div></div>
            <div className="px" style={{display:"flex",flexDirection:"column",gap:9}}>
              {SHOPS.slice(0,2).map(s=>(
                <div key={s.id} className="card card-border" style={{display:"flex",overflow:"hidden",cursor:"pointer"}} onClick={()=>openShop(s)}>
                  <div style={{width:76,background:`linear-gradient(135deg,var(--blue),var(--blue3))`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}}>{s.e}</div>
                  <div style={{flex:1,padding:"12px 14px"}}>
                    <div className="t3" style={{marginBottom:3}}>{s.name}</div>
                    <div className="shc-stars" style={{marginBottom:6}}><span className="star">★</span><span className="rn">{s.r}</span><span className="rc">({s.rv})</span></div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div className="meta">📍 {s.loc}</div>
                      <div className="btn-sm btn-sm-blue">Book</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{height:16}}/>
        </>}

        {tab==="explore"&&<>
          <div className="px" style={{paddingTop:10,marginBottom:14}}>
            <div className="logo-txt" style={{marginBottom:14}}>Bron<span className="logo-dot">.</span></div>
            <div className="srch" style={{marginBottom:14}}><div className="srch-ic">🔍</div><div className="srch-txt">Search by name or area…</div><div className="srch-filter">🗺</div></div>
            <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto",scrollbarWidth:"none"}}>
              {["All","Nearest","Top Rated","Open Now"].map((f,i)=>(
                <div key={f} style={{padding:"7px 15px",borderRadius:100,background:i===0?"var(--blue)":"var(--white)",border:"1.5px solid var(--bor2)",fontSize:12,fontWeight:700,color:i===0?"var(--white)":"var(--ink3)",cursor:"pointer",flexShrink:0,boxShadow:"var(--shadow)"}}>{f}</div>
              ))}
            </div>
            <div style={{height:100,background:"var(--white)",borderRadius:18,display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",border:"1.5px solid var(--bor2)",boxShadow:"var(--shadow)",marginBottom:14,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",inset:0,backgroundImage:"radial-gradient(var(--blue) 1px,transparent 1px)",backgroundSize:"20px 20px",opacity:0.04}}/>
              <span style={{fontSize:24}}>📍</span><span className="tb">Open map view</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
              <div className="t2">{SHOPS.length} Barbershops</div><div className="ts">Near you</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {SHOPS.map(s=>(
                <div key={s.id} className="card card-border" style={{display:"flex",overflow:"hidden",cursor:"pointer"}} onClick={()=>openShop(s)}>
                  <div style={{width:80,background:`linear-gradient(135deg,var(--blue),var(--blue3))`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0,position:"relative"}}>
                    {s.e}
                    {!s.open&&<div style={{position:"absolute",bottom:4,left:"50%",transform:"translateX(-50%)",fontSize:8,background:"rgba(239,68,68,0.12)",border:"1px solid rgba(239,68,68,0.25)",color:"var(--red)",padding:"2px 6px",borderRadius:10,whiteSpace:"nowrap",fontWeight:800}}>CLOSED</div>}
                  </div>
                  <div style={{flex:1,padding:"13px 14px"}}>
                    <div className="t3" style={{marginBottom:4}}>{s.name}</div>
                    <div className="shc-stars" style={{marginBottom:6}}><span className="star">★</span><span className="rn">{s.r}</span><span className="rc">({s.rv} reviews)</span></div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                      <div className="meta">📍 {s.loc}</div>
                      <div className="btn-sm btn-sm-blue">Book</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {tab==="book"&&shop&&!done&&<>
          <div onClick={goBack} style={{display:"flex",alignItems:"center",gap:6,padding:"10px 20px 4px",color:"var(--blue)",fontSize:13,fontWeight:800,cursor:"pointer"}}>← Back</div>
          <div className="book-hero">
            <div className="book-hero-dots"/>
            <div className="book-hero-em">{shop.e}</div>
            <div className="book-hero-grad"/>
            <div className="book-hero-info">
              <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}>
                <span className="star">★</span><span style={{fontSize:12,color:"var(--white)",fontWeight:700}}>{shop.r}</span><span style={{fontSize:11,color:"rgba(255,255,255,0.5)"}}>({shop.rv})</span>
                <span style={{fontSize:10,color:shop.open?"var(--sky)":"var(--red)",fontWeight:800,marginLeft:4}}>{shop.open?"● OPEN":"● CLOSED"}</span>
              </div>
              <div className="t1" style={{color:"var(--white)",fontSize:18,marginBottom:4}}>{shop.name}</div>
              <div style={{fontSize:12,color:"rgba(255,255,255,0.6)",fontWeight:500}}>📍 {shop.loc} · 🕐 {shop.t} away</div>
            </div>
          </div>

          <div className="px" style={{marginTop:18,marginBottom:16}}>
            <div className="t2" style={{marginBottom:12}}>1. Choose Service</div>
            {SVCS.map(s=>(
              <div key={s.id} className={`svc${svc?.id===s.id?" sel":""}`} onClick={()=>setSvc(s)}>
                <div><div className="svc-name">{s.name}</div><div className="svc-dur">{s.dur}</div></div>
                <div style={{display:"flex",alignItems:"center"}}>
                  <div className="svc-price">{s.price} AZN</div>
                  {svc?.id===s.id&&<div className="svc-chk">✓</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="divider"/>

          <div className="px" style={{marginBottom:16}}>
            <div className="t2" style={{marginBottom:12}}>2. Pick a Date</div>
            <div style={{display:"flex",gap:7,overflowX:"auto",scrollbarWidth:"none"}}>
              {DATES.map((d,i)=>(
                <div key={i} className={`dc${dateIdx===i?" sel":""}`} onClick={()=>setDateIdx(i)}>
                  <span className="dc-d">{d.d}</span><span className="dc-n">{d.n}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="divider"/>

          <div className="px" style={{marginBottom:18}}>
            <div className="t2" style={{marginBottom:4}}>3. Choose Barber & Time</div>
            <div className="ts" style={{marginBottom:14,color:"var(--ink3)"}}>Select a barber then tap an available slot</div>
            <div className="bsched">
              {BARBERS.map(b=>(
                <div key={b.id} className={`bcard${barber?.id===b.id?" sel":""}`} style={{position:"relative"}} onClick={()=>{setBarber(b);setSlot(null);}}>
                  {barber?.id===b.id&&<div className="bcard-check">✓</div>}
                  <div className="bcard-top">
                    <div className="bcard-ava">{b.e}</div>
                    <div><div className="bcard-name">{b.name}</div><div className="bcard-role">{b.role}</div></div>
                  </div>
                  <div className="bcard-slots">
                    {b.slots.map(sl=>{
                      const taken=b.taken.includes(sl);
                      const isSel=barber?.id===b.id&&slot===sl;
                      return <div key={sl} className={`slot ${taken?"slot-taken":isSel?"slot-sel":"slot-free"}`} onClick={e=>{e.stopPropagation();if(!taken){setBarber(b);setSlot(sl);}}}>{sl}</div>;
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{height:100}}/>
        </>}

        {tab==="book"&&done&&(
          <div className="succ">
            <div className="succ-ring">✓</div>
            <div className="t1" style={{marginBottom:8}}>Confirmed!</div>
            <div className="tb" style={{marginBottom:24,textAlign:"center"}}>Your appointment is booked.<br/>See you at the chair! 💈</div>
            <div className="succ-card">
              <div className="succ-head">BOOKING SUMMARY</div>
              {[["Shop",shop?.name],["Service",svc?.name],["Barber",barber?.name],["Date",`Feb ${DATES[dateIdx].n}`],["Time",slot],["Total",`${svc?.price} AZN`]].map(([k,v])=>(
                <div className="succ-row" key={k}>
                  <span className="sk">{k}</span>
                  <span className={k==="Total"?"sv-b sv":"sv"}>{v}</span>
                </div>
              ))}
            </div>
            <button className="btn-blue" style={{marginBottom:10}} onClick={()=>{setTab("home");setShop(null);setDone(false);}}>Back to Home</button>
          </div>
        )}

        {tab==="bookings"&&<>
          <div className="px" style={{paddingTop:12,marginBottom:18}}>
            <div className="logo-txt" style={{marginBottom:16}}>Bron<span className="logo-dot">.</span></div>
            <div className="t1" style={{marginBottom:16}}>My Bookings</div>
            {[{shop:"Qəhrəman Barbershop",svc:"Fade + Line-up · Rauf",date:"Feb 22 · 14:30",status:"upcoming",price:"20 AZN"},
              {shop:"Royal Cuts Baku",svc:"Classic Haircut · Tural",date:"Feb 15 · 11:00",status:"completed",price:"15 AZN"},
              {shop:"Barber Club AZ",svc:"Beard Shaping · Elvin",date:"Feb 8 · 09:30",status:"completed",price:"12 AZN"},
            ].map((b,i)=>(
              <div key={i} className="card card-border card-p" style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                  <div className="t3">{b.shop}</div>
                  <span className={`badge ${b.status==="upcoming"?"bg-sky":"bg-grey"}`}>{b.status.toUpperCase()}</span>
                </div>
                <div className="ts" style={{marginBottom:8}}>{b.svc}</div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div className="ts">📅 {b.date}</div>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:16,fontWeight:900,color:"var(--blue)"}}>{b.price}</div>
                </div>
                {b.status==="upcoming"&&<div style={{display:"flex",gap:8,marginTop:12}}>
                  <div className="btn-sm btn-sm-sky" style={{flex:1,textAlign:"center"}}>Reschedule</div>
                  <div className="btn-sm btn-sm-red" style={{flex:1,textAlign:"center"}}>Cancel</div>
                </div>}
              </div>
            ))}
          </div>
        </>}

        {tab==="profile"&&<>
          <div style={{background:`linear-gradient(160deg,var(--blue) 0%,var(--blue3) 100%)`,padding:"14px 20px 24px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center"}}>
            <div style={{width:74,height:74,background:"var(--white)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Fraunces',serif",fontSize:28,fontWeight:900,color:"var(--blue)",marginBottom:12,border:"3px solid rgba(255,255,255,0.3)",boxShadow:"0 0 24px rgba(56,189,248,0.25)"}}>Ə</div>
            <div className="t1" style={{fontSize:18,marginBottom:4,color:"var(--white)"}}>Əli Məmmədov</div>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",fontWeight:500}}>Member since January 2025</div>
          </div>
          <div style={{display:"flex",gap:8,padding:"16px 20px"}}>
            {[["12","Visits",false],["4.8","Rating",true],["2","Upcoming",false]].map(([n,l,b])=>(
              <div key={l} className="card card-border" style={{flex:1,padding:14,textAlign:"center"}}>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:900,color:b?"var(--sky)":"var(--blue)"}}>{n}</div>
                <div className="ts" style={{marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
          <div className="biz-menu">
            {[["📅","My Bookings"],["❤️","Favourites"],["🔔","Notifications"],["💳","Payment"],["⭐","Reviews"],["🎁","Referral"],["⚙️","Settings"]].map(([ic,tx])=>(
              <div key={tx} className="biz-mi"><div className="biz-ml"><span className="biz-mic">{ic}</span><span className="biz-mit">{tx}</span></div><span className="biz-mar">›</span></div>
            ))}
          </div>
        </>}
      </div>

      {showSheet&&(
        <div className="overlay" onClick={()=>setShowSheet(false)}>
          <div className="sheet" onClick={e=>e.stopPropagation()}>
            <div className="sheet-handle"/>
            <div className="t2" style={{marginBottom:16}}>Confirm Appointment</div>
            <div className="sum-tbl">
              {[["Shop",shop?.name],["Barber",barber?.name+" · "+barber?.role],["Service",svc?.name+" ("+svc?.dur+")"],["Date","Feb "+DATES[dateIdx].n+", 2025"],["Time",slot],["Total",`${svc?.price} AZN`]].map(([k,v])=>(
                <div className="sum-row" key={k}><span className="sk">{k}</span><span className={k==="Total"?"sv-b":"sv"}>{v}</span></div>
              ))}
            </div>
            <div className="tb" style={{textAlign:"center",marginBottom:16}}>Payment at the shop · No card needed</div>
            <button className="btn-blue" style={{marginBottom:10}} onClick={()=>{setShowSheet(false);setDone(true);}}>✓ Confirm Booking</button>
            <button className="btn-outline" onClick={()=>setShowSheet(false)}>Go Back</button>
          </div>
        </div>
      )}

      {tab==="book"&&shop&&!done&&(
        <div className="sticky">
          {canBook&&<div className="conf-row"><div><div className="ts">Total to pay at shop</div></div><div className="conf-total">{svc?.price} AZN</div></div>}
          <button className={`${canBook?"btn-blue":"btn-blue btn-dis"}`} style={!canBook?{background:"var(--off2)",color:"var(--ink4)",boxShadow:"none"}:{}} onClick={()=>canBook&&setShowSheet(true)}>
            {canBook?`Apply to Book · ${svc.price} AZN`:"Pick service, date & barber"}
          </button>
        </div>
      )}

      {tab!=="book"&&<div className="bnav">
        {[{icon:"🏠",lbl:"Home",id:"home"},{icon:"🔍",lbl:"Explore",id:"explore"},{icon:"📅",lbl:"Bookings",id:"bookings"},{icon:"👤",lbl:"Profile",id:"profile"}].map(n=>(
          <div key={n.id} className={`ntab${tab===n.id?" on":""}`} onClick={()=>setTab(n.id)}>
            <span className="nicon">{n.icon}</span><span className="nlbl">{n.lbl}</span>
          </div>
        ))}
      </div>}
    </div>
  );
}

// ── BIZNES APP ────────────────────────────────────────────────
function BiznesApp(){
  const [tab,setTab]=useState("dash");
  const [day,setDay]=useState(1);
  const [plan,setPlan]=useState("gold");
  const max=Math.max(...WDATA);

  return(
    <div className="phone">
      <div className="di"/>
      <div className="sb" style={{background:"var(--blue)",color:"var(--white)"}}><span style={{fontFamily:"'Fraunces',serif",fontWeight:900,fontStyle:"italic"}}>9:41</span><span>▲▲ 🔋</span></div>
      <div className="scr">

        {tab==="dash"&&<>
          <div className="biz-head">
            <div className="biz-top">
              <div className="biz-shop-row">
                <div className="biz-ava">✂️</div>
                <div><div className="biz-sname">Qəhrəman Barbershop</div><div className="biz-plan">⭐ Gold Plan</div></div>
              </div>
              <div className="biz-bell">🔔<div className="biz-bell-dot"/></div>
            </div>
            <div className="biz-stats">
              {[["14","Today",""],["340 AZN","Revenue","b"],["94%","Fill Rate",""],["4.9","Rating","b"]].map(([n,l,c])=>(
                <div key={l} className="biz-stat">
                  <div className={`biz-sn${c?" "+c:""}`}>{n}</div>
                  <div className="biz-sl">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="px" style={{marginTop:20,marginBottom:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:13}}>
              <div className="t2">Schedule</div>
              <div className="btn-sm btn-sm-blue" style={{fontSize:12}}>+ New Booking</div>
            </div>
            <div className="cal-days" style={{marginBottom:16}}>
              {BIZ_DAYS.map((d,i)=>(
                <div key={i} className={`cal-day${day===i?" on":""}`} onClick={()=>setDay(i)}>
                  <div className="cal-d">{d.d}</div>
                  <div className="cal-n">{d.n}</div>
                  {d.dot&&<div className="cal-dot" style={day===i?{background:"rgba(255,255,255,0.7)"}:{}}/>}
                </div>
              ))}
            </div>
            <div className="tl">
              {APPTS.map((a,i)=>(
                <div key={i} className="tl-item">
                  <div className="tl-time"><span className="tl-t">{a.time}</span></div>
                  <div className={`tl-block${a.status==="free"?" free":a.status==="pending"?" pend":""}`}>
                    {a.status==="free"
                      ?<div className="ts" style={{textAlign:"center",padding:"2px 0",color:"var(--ink4)"}}>+ Available slot</div>
                      :<>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                          <div><div className="tl-name">{a.name}</div><div className="tl-svc">{a.svc} · {a.barber}</div></div>
                          <span className={`badge ${a.status==="confirmed"?"bg-green":a.status==="pending"?"bg-amber":"bg-grey"}`}>{a.status}</span>
                        </div>
                        <div className="tl-foot">
                          <div className="ts">⏱ {a.dur}</div>
                          {a.price&&<div style={{fontFamily:"'Fraunces',serif",fontSize:14,fontWeight:900,color:"var(--blue)"}}>{a.price} AZN</div>}
                        </div>
                      </>
                    }
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {tab==="clients"&&<>
          <div className="px" style={{paddingTop:12,marginBottom:16}}>
            <div className="t1" style={{marginBottom:16}}>Clients</div>
            <div className="srch" style={{marginBottom:14}}><div className="srch-ic">🔍</div><div className="srch-txt">Search clients…</div></div>
            <div style={{display:"flex",gap:7,marginBottom:16}}>
              {["All","Regulars","New","VIP"].map((f,i)=>(
                <div key={f} style={{padding:"6px 14px",borderRadius:100,background:i===0?"var(--blue)":"var(--white)",border:"1.5px solid var(--bor2)",fontSize:12,fontWeight:700,color:i===0?"var(--white)":"var(--ink3)",cursor:"pointer",flexShrink:0,boxShadow:"var(--shadow)"}}>{f}</div>
              ))}
            </div>
            <div className="card card-border card-p">
              {CLIENTS.map((c,i)=>(
                <div key={i} className="cl-row">
                  <div className="cl-ava">{c.e}</div>
                  <div style={{flex:1}}><div className="cl-name">{c.name}</div><div className="cl-meta">{c.meta}</div></div>
                  <div className="cl-cnt">{c.v}×</div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {tab==="analytics"&&<>
          <div className="px" style={{paddingTop:12,marginBottom:20}}>
            <div className="t1" style={{marginBottom:16}}>Analytics</div>
            <div style={{display:"flex",gap:7,marginBottom:16}}>
              {["This Week","Month","Year"].map((p,i)=>(
                <div key={p} style={{padding:"6px 14px",borderRadius:100,background:i===0?"var(--blue)":"var(--white)",border:"1.5px solid var(--bor2)",fontSize:12,fontWeight:700,color:i===0?"var(--white)":"var(--ink3)",cursor:"pointer",boxShadow:"var(--shadow)"}}>{p}</div>
              ))}
            </div>
            <div className="card card-border card-p" style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                <div className="t3">Weekly Revenue</div>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:"var(--blue)"}}>2,140 AZN</div>
              </div>
              <div className="chart-wrap">
                {WDATA.map((v,i)=><div key={i} className={`bar${v===max?" hi":""}`} style={{height:`${(v/max)*100}%`}}/>)}
              </div>
              <div style={{display:"flex",gap:6,marginTop:5}}>
                {WDAYS.map(d=><div key={d} style={{flex:1,textAlign:"center"}}><span className="bar-lbl">{d}</span></div>)}
              </div>
            </div>
            <div style={{display:"flex",gap:8,marginBottom:16}}>
              {[["86","Appointments",""],["47","New Clients",""],["4.9","Avg Rating","b"]].map(([n,l,c])=>(
                <div key={l} className="card card-border" style={{flex:1,padding:14,textAlign:"center"}}>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:c==="b"?"var(--sky)":"var(--blue)"}}>{n}</div>
                  <div className="ts" style={{marginTop:2}}>{l}</div>
                </div>
              ))}
            </div>
            <div className="t2" style={{marginBottom:12}}>Recent Reviews</div>
            {[{n:"Əli M.",s:"★★★★★",d:"Feb 20",t:"Rauf is amazing, perfect fade!"},
              {n:"Nicat Ə.",s:"★★★★★",d:"Feb 18",t:"Best barbershop in Bakı!"},
              {n:"Kamran H.",s:"★★★★☆",d:"Feb 15",t:"Great service, a bit busy on weekends."}].map((r,i)=>(
              <div key={i} className="card card-border card-p" style={{marginBottom:9}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <div><div className="t3">{r.n}</div><div className="ts">{r.d}</div></div>
                  <div style={{color:"var(--amber)",fontSize:12}}>{r.s}</div>
                </div>
                <div className="tb">{r.t}</div>
              </div>
            ))}
          </div>
        </>}

        {tab==="plans"&&<>
          <div className="px" style={{paddingTop:12,marginBottom:4}}>
            <div className="tlbl" style={{marginBottom:8}}>Bron Biznes</div>
            <div className="t1" style={{marginBottom:6}}>Choose Your Plan</div>
            <div className="tb" style={{marginBottom:20}}>Unlock more clients, analytics & visibility across Bakı.</div>
          </div>
          <div className="plan-wrap">
            {PLANS.map(p=>(
              <div key={p.id} className={`plan${p.cls?" "+p.cls:""}${plan===p.id?" sel":""}`} onClick={()=>setPlan(p.id)}>
                {plan===p.id&&<div className="plan-sel-check">✓</div>}
                <div className="plan-top">
                  <div className="plan-name" style={{color:p.color}}>{p.name}</div>
                  <div><div className="plan-amt" style={{color:p.color}}>{p.price}</div>{p.price!=="Free"&&<div className="plan-per">/month</div>}</div>
                </div>
                <div className="plan-feats">
                  {p.feats.map(([f,ok])=>(
                    <div key={f} className={`feat${ok?" ok":""}`}><span style={{fontSize:12}}>{ok?"✅":"⬜"}</span>{f}</div>
                  ))}
                </div>
                <div className="plan-cta" style={p.ctaStyle||{background:"var(--off2)",color:"var(--ink3)"}}>{plan===p.id?"✓ Selected":p.cta}</div>
              </div>
            ))}
          </div>
          {plan!=="basic"&&<div className="px" style={{marginBottom:30}}>
            <button className="btn-blue">Continue with {PLANS.find(p=>p.id===plan)?.name} →</button>
            <div className="ts" style={{textAlign:"center",marginTop:10,color:"var(--ink4)"}}>Cancel anytime · Secure · AZN billing</div>
          </div>}
        </>}

        {tab==="settings"&&<>
          <div style={{background:`linear-gradient(160deg,var(--blue) 0%,var(--blue3) 100%)`,padding:"14px 20px 24px",display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center"}}>
            <div style={{width:68,height:68,background:"rgba(255,255,255,0.15)",borderRadius:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,marginBottom:10,border:"3px solid rgba(255,255,255,0.25)",boxShadow:"0 0 24px rgba(56,189,248,0.2)"}}>✂️</div>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:18,fontWeight:900,color:"var(--white)",marginBottom:5}}>Qəhrəman Barbershop</div>
            <span className="badge bg-sky" style={{marginBottom:5}}>⭐ GOLD PLAN</span>
            <div style={{fontSize:12,color:"rgba(255,255,255,0.5)",fontWeight:500}}>Nizami küç. 42 · Member since Dec 2024</div>
          </div>
          <div style={{display:"flex",gap:8,padding:"14px 20px"}}>
            {[["4","Barbers",""],["318","Reviews",""],["4.9","Rating","b"]].map(([n,l,c])=>(
              <div key={l} className="card card-border" style={{flex:1,padding:14,textAlign:"center"}}>
                <div style={{fontFamily:"'Fraunces',serif",fontSize:20,fontWeight:900,color:c==="b"?"var(--sky)":"var(--blue)"}}>{n}</div>
                <div className="ts" style={{marginTop:2}}>{l}</div>
              </div>
            ))}
          </div>
          <div className="biz-menu">
            {[["✂️","Manage Barbers"],["🗓","Working Hours"],["💈","Services & Pricing"],["📸","Shop Photos"],["🔔","Notifications"],["💳","Billing & Plan"],["📊","Export Reports"],["❓","Help & Support"]].map(([ic,tx])=>(
              <div key={tx} className="biz-mi"><div className="biz-ml"><span className="biz-mic">{ic}</span><span className="biz-mit">{tx}</span></div><span className="biz-mar">›</span></div>
            ))}
          </div>
          <div className="px" style={{marginBottom:28}}>
            <button className="btn-outline" style={{color:"var(--red)",borderColor:"rgba(239,68,68,0.2)"}}>Log Out</button>
          </div>
        </>}
      </div>

      <div className="bnav">
        {[{icon:"📊",lbl:"Dash",id:"dash"},{icon:"👥",lbl:"Clients",id:"clients"},{icon:"📈",lbl:"Analytics",id:"analytics"},{icon:"💎",lbl:"Plans",id:"plans"},{icon:"⚙️",lbl:"Settings",id:"settings"}].map(n=>(
          <div key={n.id} className={`ntab${tab===n.id?" on":""}`} onClick={()=>setTab(n.id)}>
            <span className="nicon">{n.icon}</span><span className="nlbl">{n.lbl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ROOT ─────────────────────────────────────────────────────
export default function BronApp(){
  const [app,setApp]=useState("client");
  return(
    <>
      <style>{G}</style>
      <div className="uni">
        <div className="switcher">
          <div className={`sw${app==="client"?" on":""}`} onClick={()=>setApp("client")}>📱 Bron — Client App</div>
          <div className={`sw${app==="biz"?" on":""}`} onClick={()=>setApp("biz")}>💼 Bron Biznes</div>
        </div>
        <div className="phones">
          {app==="client"?<ClientApp/>:<BiznesApp/>}
        </div>
        <div style={{marginTop:20,fontSize:12,color:"#4A6080",fontFamily:"'DM Sans',sans-serif"}}>Bron © 2025 · Bakı, Azərbaycan</div>
      </div>
    </>
  );
}
