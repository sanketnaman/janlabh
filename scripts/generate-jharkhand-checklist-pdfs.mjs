import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

function findBrowser() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('No Chromium/Chrome/Edge executable found. Set CHROMIUM_PATH.');
}

function escapeHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const DATA = {
  en: {
    lang: 'en',
    outFile: 'public/downloads/jharkhand-yojana-checklist-en.pdf',
    h1: 'Jharkhand Government Schemes: Who Gets What, and How to Apply',
    tableHeading: 'Which scheme is for you',
    colHeaders: ['If you are', 'Look at', 'Where to apply'],
    rows: [
      ['A woman aged 18 to 50', 'Maiya Samman Yojana', 'mmmsy.jharkhand.gov.in'],
      ['Living in a kutcha house in a village', 'Abua Awas Yojana', 'aay.jharkhand.gov.in'],
      ['Older, widowed or disabled', 'Sarvjan Pension Yojana', 'jharsewa.jharkhand.gov.in'],
      ['A student going for a diploma or degree', 'Guruji Student Credit Card', 'gscc.jharkhand.gov.in'],
      ['A farmer with a KCC loan', 'Krishi Rin Mafi Yojana', 'jkrmy.jharkhand.gov.in'],
      ['A farmer worried about crop loss', 'Birsa Fasal Bima Yojana', 'Your Block agriculture office'],
      ['A girl studying in Class 8 to 12', 'Savitribai Phule Kishori Samriddhi Yojana', 'Through your school'],
      ['Getting a daughter married', 'Mukhyamantri Kanyadan Yojana', 'swd.jharkhand.gov.in'],
      ['Short of ration', 'Green Ration Card', 'aahar.jharkhand.gov.in'],
      ['A student needing a scholarship', 'E-Kalyan', 'ekalyan.cgg.gov.in'],
    ],
    beforeHeading: 'Before you apply: get these ready',
    beforeIntro: 'Almost every scheme asks for the same set. Getting these first saves you two or three trips.',
    beforeItems: [
      'Aadhaar card, linked to a mobile number you use.',
      'A bank account in your own name, Aadhaar-seeded for DBT.',
      'Residential certificate (Niwas Praman Patra) from jharsewa.jharkhand.gov.in.',
      'Caste certificate and income certificate, if the scheme asks for them.',
      'Ration card.',
      'Passport-size photographs.',
    ],
    cautionHeading: 'A word of caution',
    cautionParas: [
      'Applying is free. No scheme on this page charges a fee to apply, and nobody has to be paid to "get your file passed". If someone asks for money, report it at the Block office.',
      'Scheme rules change. Amounts, age limits and cut-off dates are revised by the state from time to time. Check the official portal of the scheme, or your Block office, before you act on anything here.',
    ],
    footer: 'Prepared by JanLabh (janlabh.in) from official government portals. Last checked: December 2026. This is a summary, not a government document.',
  },
  hi: {
    lang: 'hi',
    outFile: 'public/downloads/jharkhand-yojana-checklist-hi.pdf',
    h1: 'झारखंड सरकारी योजना लिस्ट: किसे क्या मिलता है और आवेदन कैसे करें',
    tableHeading: 'कौन सी योजना आपके लिए है',
    colHeaders: ['आप कौन हैं', 'कौन सी योजना देखें', 'कहाँ आवेदन करें'],
    rows: [
      ['18 से 50 वर्ष की महिला', 'मंईयां सम्मान योजना', 'mmmsy.jharkhand.gov.in'],
      ['गाँव में कच्चे घर में रहने वाले', 'अबुआ आवास योजना', 'aay.jharkhand.gov.in'],
      ['बुज़ुर्ग, विधवा या दिव्यांग', 'सर्वजन पेंशन योजना', 'jharsewa.jharkhand.gov.in'],
      ['डिप्लोमा या डिग्री करने वाले छात्र', 'गुरुजी स्टूडेंट क्रेडिट कार्ड', 'gscc.jharkhand.gov.in'],
      ['KCC ऋण वाले किसान', 'कृषि ऋण माफी योजना', 'jkrmy.jharkhand.gov.in'],
      ['फसल नुकसान की चिंता वाले किसान', 'बिरसा फसल बीमा योजना', 'अपने प्रखंड का कृषि कार्यालय'],
      ['कक्षा 8 से 12 में पढ़ने वाली छात्रा', 'सावित्रीबाई फुले किशोरी समृद्धि योजना', 'अपने विद्यालय के माध्यम से'],
      ['बेटी की शादी करने वाले', 'मुख्यमंत्री कन्यादान योजना', 'swd.jharkhand.gov.in'],
      ['राशन की ज़रूरत वाले परिवार', 'हरा राशन कार्ड', 'aahar.jharkhand.gov.in'],
      ['छात्रवृत्ति चाहने वाले छात्र', 'ई-कल्याण', 'ekalyan.cgg.gov.in'],
    ],
    beforeHeading: 'आवेदन से पहले ये तैयार रखें',
    beforeIntro: 'लगभग हर योजना यही कागज़ माँगती है। ये पहले से बनवा लेने पर दो-तीन चक्कर बच जाते हैं।',
    beforeItems: [
      'आधार कार्ड, जिससे आपका चालू मोबाइल नंबर जुड़ा हो।',
      'अपने नाम का बैंक खाता, जो DBT के लिए आधार से सीड हो।',
      'आवासीय प्रमाण पत्र (निवास प्रमाण पत्र), jharsewa.jharkhand.gov.in से।',
      'जाति प्रमाण पत्र और आय प्रमाण पत्र, अगर योजना माँगे।',
      'राशन कार्ड।',
      'पासपोर्ट साइज फोटो।',
    ],
    cautionHeading: 'एक ज़रूरी सावधानी',
    cautionParas: [
      'आवेदन मुफ्त है। इस पेज की किसी भी योजना में आवेदन का कोई शुल्क नहीं है, और "फाइल पास करवाने" के लिए किसी को पैसे देने की ज़रूरत नहीं है। कोई पैसे माँगे तो प्रखंड कार्यालय में शिकायत करें।',
      'योजनाओं के नियम बदलते रहते हैं। राशि, उम्र सीमा और कट-ऑफ तारीख राज्य सरकार समय-समय पर संशोधित करती है। कुछ भी करने से पहले योजना के आधिकारिक पोर्टल या अपने प्रखंड कार्यालय से पुष्टि कर लें।',
    ],
    footer: 'JanLabh (janlabh.in) द्वारा आधिकारिक सरकारी पोर्टलों से तैयार। आखिरी बार जाँचा गया: दिसंबर 2026। यह एक सारांश है, कोई सरकारी दस्तावेज़ नहीं।',
  },
};

function buildHtml(d) {
  const isHi = d.lang === 'hi';
  const fontLink = isHi
    ? `<link rel="preconnect" href="https://fonts.googleapis.com">
       <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
       <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400&display=swap" rel="stylesheet">`
    : `<link rel="preconnect" href="https://fonts.googleapis.com">
       <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
       <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap" rel="stylesheet">`;

  const fontFamily = isHi
    ? `'Noto Sans Devanagari', 'Nirmala UI', sans-serif`
    : `'Inter', system-ui, -apple-system, sans-serif`;

  return `<!DOCTYPE html>
<html lang="${d.lang}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(d.h1)}</title>
${fontLink}
<style>
  @page {
    size: A4 portrait;
    margin: 11mm 12mm 13mm 12mm;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  body {
    font-family: ${fontFamily};
    color: #0f172a;
    font-size: ${isHi ? '9.6pt' : '9.4pt'};
    line-height: 1.42;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    display: flex;
    flex-direction: column;
    min-height: 271mm;
    justify-content: space-between;
  }
  .header-bar {
    border-bottom: 2px solid #047857;
    padding-bottom: 6px;
    margin-bottom: 10px;
  }
  h1 {
    font-size: ${isHi ? '13.5pt' : '14pt'};
    font-weight: 700;
    line-height: 1.25;
    color: #0f172a;
  }
  h2 {
    font-size: ${isHi ? '10.6pt' : '10.5pt'};
    font-weight: 700;
    color: #065f46;
    margin-bottom: 5px;
    margin-top: 9px;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 8px;
    font-size: ${isHi ? '8.8pt' : '8.7pt'};
  }
  th, td {
    border: 1px solid #cbd5e1;
    padding: 4.5px 7px;
    text-align: left;
    vertical-align: top;
  }
  th {
    background: #ecfdf5;
    color: #064e3b;
    font-weight: 700;
  }
  tr:nth-child(even) td {
    background: #f8fafc;
  }
  .portal {
    font-weight: 700;
    color: #0369a1;
    white-space: nowrap;
  }
  .box {
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 8px;
    background: #f8fafc;
  }
  .box p.intro {
    margin-bottom: 5px;
    color: #334155;
  }
  ul.checklist {
    list-style: none;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px 12px;
  }
  ul.checklist li {
    display: flex;
    align-items: flex-start;
    gap: 5px;
    font-size: ${isHi ? '8.8pt' : '8.7pt'};
  }
  .cb {
    display: inline-block;
    width: 9px;
    height: 9px;
    border: 1.2px solid #047857;
    border-radius: 2px;
    margin-top: 2.5px;
    flex-shrink: 0;
  }
  .caution {
    border: 1px solid #f59e0b;
    background: #fffbeb;
    border-radius: 6px;
    padding: 8px 10px;
    margin-bottom: 6px;
  }
  .caution h2 {
    color: #92400e;
    margin-top: 0;
    margin-bottom: 4px;
  }
  .caution p {
    font-size: ${isHi ? '8.7pt' : '8.6pt'};
    color: #451a03;
    margin-bottom: 4px;
  }
  .caution p:last-child {
    margin-bottom: 0;
  }
  .footer {
    border-top: 1px solid #cbd5e1;
    padding-top: 5px;
    margin-top: 6px;
    font-size: 8pt;
    color: #475569;
  }
</style>
</head>
<body>
<div class="page">
  <div class="content">
    <div class="header-bar">
      <h1>${escapeHtml(d.h1)}</h1>
    </div>

    <h2>${escapeHtml(d.tableHeading)}</h2>
    <table>
      <thead>
        <tr>
          <th style="width:36%">${escapeHtml(d.colHeaders[0])}</th>
          <th style="width:36%">${escapeHtml(d.colHeaders[1])}</th>
          <th style="width:28%">${escapeHtml(d.colHeaders[2])}</th>
        </tr>
      </thead>
      <tbody>
        ${d.rows
          .map(
            ([r1, r2, r3]) => `<tr>
          <td>${escapeHtml(r1)}</td>
          <td><strong>${escapeHtml(r2)}</strong></td>
          <td class="portal">${escapeHtml(r3)}</td>
        </tr>`
          )
          .join('\n')}
      </tbody>
    </table>

    <div class="box">
      <h2 style="margin-top:0">${escapeHtml(d.beforeHeading)}</h2>
      <p class="intro">${escapeHtml(d.beforeIntro)}</p>
      <ul class="checklist">
        ${d.beforeItems
          .map((item) => `<li><span class="cb"></span><span>${escapeHtml(item)}</span></li>`)
          .join('\n')}
      </ul>
    </div>

    <div class="caution">
      <h2>${escapeHtml(d.cautionHeading)}</h2>
      ${d.cautionParas.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')}
    </div>
  </div>

  <div class="footer">${escapeHtml(d.footer)}</div>
</div>
</body>
</html>`;
}

async function createCdpSession(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', reject, { once: true });
  });
  let nextId = 1;
  const pending = new Map();
  const waiters = [];

  ws.addEventListener('message', (evt) => {
    const msg = JSON.parse(evt.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method) {
      for (let i = waiters.length - 1; i >= 0; i--) {
        if (waiters[i].method === msg.method) {
          waiters[i].resolve(msg.params);
          waiters.splice(i, 1);
        }
      }
    }
  });

  function send(method, params = {}) {
    const id = nextId++;
    ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
    });
  }

  function waitForEvent(method) {
    return new Promise((resolve) => {
      waiters.push({ method, resolve });
    });
  }

  return { send, waitForEvent, close: () => ws.close() };
}

async function main() {
  const browserPath = findBrowser();
  const port = 9229;
  const userDataDir = path.resolve('.next/chrome-pdf-profile');
  fs.mkdirSync(userDataDir, { recursive: true });
  fs.mkdirSync('public/downloads', { recursive: true });

  const proc = spawn(
    browserPath,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    let targets;
    for (let i = 0; i < 40; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        targets = await res.json();
        if (targets.length) break;
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    if (!targets || !targets.length) throw new Error('Failed to connect to Chromium CDP');

    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = await createCdpSession(pageTarget.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    for (const key of ['en', 'hi']) {
      const d = DATA[key];
      const html = buildHtml(d);
      const tmpHtml = path.resolve(`.next/checklist-${key}.html`);
      fs.writeFileSync(tmpHtml, html, 'utf8');
      const fileUrl = 'file:///' + tmpHtml.replace(/\\/g, '/');

      const loadPromise = cdp.waitForEvent('Page.loadEventFired');
      await cdp.send('Page.navigate', { url: fileUrl });
      await loadPromise;
      await cdp.send('Runtime.evaluate', {
        expression: 'document.fonts.ready.then(() => Array.from(document.fonts).map(f => f.family + ":" + f.status))',
        awaitPromise: true,
        returnByValue: true,
      });

      const pdfRes = await cdp.send('Page.printToPDF', {
        printBackground: true,
        preferCSSPageSize: true,
        marginTop: 0,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0,
      });
      const buf = Buffer.from(pdfRes.data, 'base64');
      fs.writeFileSync(d.outFile, buf);
      fs.unlinkSync(tmpHtml);
      console.log(`Generated ${d.outFile}: ${buf.length} bytes (${(buf.length / 1024).toFixed(1)} KB)`);
      if (buf.length >= 300 * 1024) {
        throw new Error(`${d.outFile} exceeds 300 KB (${buf.length} bytes)`);
      }
    }
    cdp.close();
  } finally {
    proc.kill();
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
