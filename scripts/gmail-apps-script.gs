/**
 * KING e-Seva Services - Clean Gmail Digest Ingestion & GitHub Auto-Push
 * Configured for sender: eseva4u2020@gmail.com
 * Target repo: eseva2020/kingeseva (public/updates.json)
 *
 * Setup:
 * 1. Project Settings -> Script Properties -> GITHUB_TOKEN = <your GitHub fine-grained PAT>
 * 2. Run syncAndPushToGitHub() once to test.
 * 3. Run setupDailySchedule() once for automatic daily sync at 11:00 AM - 12:00 PM IST.
 */

const KING_SENDER = 'eseva4u2020@gmail.com';
const GITHUB_OWNER = 'eseva2020';
const GITHUB_REPO = 'kingeseva';
const GITHUB_BRANCH = 'main';
const UPDATES_PATH = 'public/updates.json';

const DIGEST_SUBJECTS = [
  'Daily Government Job & Schemes Digest',
  'Daily 33 Telangana Districts Local Jobs Digest',
  'Daily Admissions, Scholarships & Schemes Digest',
  'Customer Lead Pack'
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'are', 'was', 'will',
  'alert', 'notification', 'update', 'updates', 'notice', 'official', 'online',
  'application', 'applications', 'apply', 'recruitment', 'admissions', 'admission',
  'exam', 'exams', 'test', 'tests', 'job', 'jobs', 'post', 'posts', 'vacancies',
  'closing', 'closes', 'closed', 'today', 'tomorrow', 'days', 'left', 'last',
  'date', 'active', 'open', 'new', 'fresh', 'renewal', 'state', 'central',
  'government', 'govt', 'telangana', 'india', 'all', 'district', 'session',
  '2025', '2026', '2027', '2028', 'january', 'february', 'march', 'april',
  'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
  'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'
]);

function stripNoise(text) {
  return String(text || '')
    .replace(/<https?:\/\/[^>]*>/gi, '')
    .replace(/https?:\/\/[^\s<>]+|www\.[^\s<>]+/gi, '')
    .replace(/[🔥🔴🚨📌📢🎓💰⚙️🌾🗳️👑💻📋✅1️⃣2️⃣3️⃣4️⃣5️⃣🔹]+/g, ' ')
    .replace(/={3,}|-{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSignatureTokens(title) {
  return stripNoise(title)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !STOP_WORDS.has(w));
}

function isDuplicateTitle(newTitle, existingTitles) {
  const newNorm = stripNoise(newTitle).toLowerCase().replace(/[^a-z0-9]/g, '');
  const newTokens = getSignatureTokens(newTitle);
  if (newTokens.length === 0) return true;

  for (const oldTitle of existingTitles) {
    const oldNorm = stripNoise(oldTitle).toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!oldNorm) continue;
    if (newNorm === oldNorm || newNorm.includes(oldNorm) || oldNorm.includes(newNorm)) {
      return true;
    }
    const oldTokens = new Set(getSignatureTokens(oldTitle));
    const overlap = newTokens.filter(t => oldTokens.has(t));
    // Duplicate if 2+ distinctive keywords match, or 1st distinctive acronym matches (e.g. bhel, ecil, tgtet, aissee, epass, afcat, ctet, shreshta)
    if (overlap.length >= 2) return true;
    if (overlap.length === 1 && overlap[0].length >= 4 && ['bhel', 'ecil', 'tgtet', 'aissee', 'epass', 'afcat', 'ctet', 'shreshta', 'depwd', 'tgpsc', 'asifabad', 'cmat', 'uoh'].includes(overlap[0])) {
      return true;
    }
  }
  return false;
}

function isValidTitle(title) {
  if (!title || title.length < 10 || title.length > 110) return false;
  if (/http|source=|audit|matrix|whatsapp|king e-seva|ghanpur|8501810250|^[0-9\s\-\.\)]+$/i.test(title)) return false;
  const openParens = (title.match(/\(/g) || []).length;
  const closeParens = (title.match(/\)/g) || []).length;
  if (openParens !== closeParens) return false;
  return true;
}

function makeId(seed) {
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, seed);
  return bytes.map(b => ('0' + (b & 0xff).toString(16)).slice(-2)).join('').slice(0, 20);
}

function makeSlug(title) {
  return String(title || 'update')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'update';
}

function inferCategory(text) {
  const lower = text.toLowerCase();
  if (lower.includes('hall ticket') || lower.includes('admit card') || lower.includes('city intimation')) return 'Hall Tickets';
  if (lower.includes('result') || lower.includes('merit list') || lower.includes('preliminary key')) return 'Results';
  if (lower.includes('scholarship') || lower.includes('epass') || lower.includes('nsp ')) return 'Scholarships';
  if (lower.includes('admission') || lower.includes('aissee') || lower.includes('ph.d') || lower.includes('sainik') || lower.includes('shreshta') || lower.includes('cmat')) return 'Admissions';
  if (lower.includes('counselling') || lower.includes('spot admission')) return 'Counselling';
  if (lower.includes('tet') || lower.includes('exam') || lower.includes('cbt') || lower.includes('net ')) return 'Exams';
  if (lower.includes('scheme') || lower.includes('bonus')) return 'Government Schemes';
  return 'Government Jobs';
}

function parseDateIso(text) {
  const m = text.match(/\b(\d{2})[-/](\d{2})[-/](20\d{2})\b/);
  if (!m) return null;
  return `${m[3]}-${m[2]}-${m[1]}T23:59:59+05:30`;
}

function extractField(block, labels) {
  const pattern = new RegExp(`(?:${labels.join('|')})\\s*:\\s*([^\\n]+)`, 'i');
  const m = block.match(pattern);
  return m ? stripNoise(m[1]) : '';
}

function extractUpdatesFromGmail() {
  const extracted = [];
  const seenTitles = [];
  const todayIso = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');

  const query = `from:${KING_SENDER} newer_than:1d -in:spam -in:trash`;
  const threads = GmailApp.search(query, 0, 15);

  threads.forEach(thread => {
    thread.getMessages().forEach(msg => {
      const subject = msg.getSubject();
      if (!DIGEST_SUBJECTS.some(s => subject.indexOf(s) !== -1)) return;

      let body = msg.getPlainBody()
        .replace(/\r\n/g, '\n')
        // Unwrap lines broken mid-sentence by Gmail plain-text formatting
        .replace(/([^\n.!?])\n([a-z0-9(])/g, '$1 $2');

      // Remove internal audit matrix & social footer boilerplate
      body = body.replace(/OFFICIAL VERIFICATION & SOURCE MATRIX[\s\S]*?(?=PART \d|---|🔥|📌|$)/i, '');
      body = body.replace(/👑\s*KING e-SEVA SERVICES[\s\S]*?8501810250[^\n]*/gi, '');

      // Match ONLY structured Alert / Card / Part-B headers
      const sections = body.split(/\n(?=(?:🔥|📌)\s*[A-Z0-9\s]+ALERT\s*[–-]|Card \d+\s*\n|•\s*\[(?:CLOSES|SPOT|NEW))/g);

      sections.forEach(rawBlock => {
        const lines = rawBlock.split('\n').map(l => l.trim()).filter(Boolean);
        if (lines.length < 2) return;

        // Extract clean title from header line
        let titleLine = lines[0]
          .replace(/^Card \d+\s*/i, '')
          .replace(/^[•🔥🔴🚨📌📢]+\s*/, '')
          .replace(/^\[[^\]]+\]\s*/, '')
          .replace(/^[A-Z\s]+ALERT\s*[–-]\s*/i, '')
          .replace(/\s*\((?:CLOSES TODAY|CLOSES TOMORROW|\d+ DAYS LEFT)\)\s*$/i, '')
          .trim();

        titleLine = stripNoise(titleLine);
        if (!isValidTitle(titleLine)) return;
        if (isDuplicateTitle(titleLine, seenTitles)) return;

        const blockText = lines.slice(1).join('\n');
        const details = extractField(blockText, ['Course Details', 'Post Details', 'Update', 'Stage']);
        const eligibilityField = extractField(blockText, ['Eligibility', 'Target Group', 'Qualification']);
        const endDateField = extractField(blockText, ['End Date', 'Last Date', 'Deadline', 'Online Application']);
        const docsField = extractField(blockText, ['Required Documents', 'Documents']);
        const locationField = extractField(blockText, ['Location']);

        const summaryParts = [];
        if (details) summaryParts.push(details);
        if (locationField) summaryParts.push(`Location: ${locationField}.`);
        if (endDateField) summaryParts.push(`Timeline: ${endDateField}.`);

        let cleanSummary = summaryParts.join(' ').trim();
        if (!cleanSummary) {
          cleanSummary = stripNoise(lines.slice(1, 4).join(' ')).slice(0, 260);
        }
        if (cleanSummary.length < 25) return;

        const lastDate = parseDateIso(endDateField || blockText);
        const eligibilityText = eligibilityField || 'Check official notification details for post-wise qualification and age limits.';
        const docItems = docsField
          ? docsField.split(/[,;|]/).map(d => stripNoise(d)).filter(d => d.length > 2).slice(0, 6).map(d => ({ en: d, te: d }))
          : [
              { en: 'SSC / Educational Qualification Certificates', te: '10వ తరగతి / విద్యార్హత సర్టిఫికెట్లు' },
              { en: 'Aadhaar Card, Passport Photo & Signature', te: 'ఆధార్ కార్డు, పాస్‌పోర్ట్ ఫోటో & సంతకం' }
            ];

        seenTitles.push(titleLine);
        const slug = `${makeSlug(titleLine)}-${todayIso}`;

        extracted.push({
          id: makeId(slug),
          slug: slug,
          category: inferCategory(titleLine + ' ' + cleanSummary),
          title: { en: titleLine, te: titleLine },
          summary: { en: cleanSummary, te: cleanSummary },
          eligibility: { en: eligibilityText, te: eligibilityText },
          lastDate: lastDate,
          publishedAt: todayIso,
          verifiedAt: todayIso,
          documents: docItems,
          documentNote: {
            en: 'Visit KING e-Seva Services for verified checklist and online application assistance.',
            te: 'సరైన డాక్యుమెంట్ చెక్‌లిస్ట్ మరియు ఆన్‌లైన్ దరఖాస్తు సహాయం కోసం కింగ్ ఈ-సేవా కేంద్రాన్ని సంప్రదించండి.'
          },
          isFeatured: false
        });
      });
    });
  });

  return extracted;
}

function syncAndPushToGitHub() {
  const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  if (!token) {
    throw new Error('GITHUB_TOKEN missing in Script Properties. Add it in Project Settings.');
  }

  const freshItems = extractUpdatesFromGmail();
  Logger.log(`Extracted ${freshItems.length} clean deduplicated items from today's emails.`);
  if (!freshItems.length) return;

  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${UPDATES_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };

  const getRes = UrlFetchApp.fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, { headers: headers });
  const fileInfo = JSON.parse(getRes.getContentText());
  const existingJson = Utilities.newBlob(Utilities.base64Decode(fileInfo.content)).getDataAsString('UTF-8');
  const existing = JSON.parse(existingJson);

  const existingIds = new Set(existing.map(u => u.id));
  const existingTitles = existing.map(u => u.title && u.title.en).filter(Boolean);

  const toAdd = freshItems.filter(item => {
    return !existingIds.has(item.id) && !isDuplicateTitle(item.title.en, existingTitles);
  });

  if (!toAdd.length) {
    Logger.log('No brand-new updates to push (all items already exist in updates.json).');
    return;
  }

  const merged = [...toAdd, ...existing].slice(0, 40);
  const encodedContent = Utilities.base64Encode(JSON.stringify(merged, null, 2), Utilities.Charset.UTF_8);

  const putRes = UrlFetchApp.fetch(apiUrl, {
    method: 'put',
    contentType: 'application/json',
    headers: headers,
    payload: JSON.stringify({
      message: `Auto-sync ${toAdd.length} clean deduplicated updates from daily Gmail digest`,
      content: encodedContent,
      sha: fileInfo.sha,
      branch: GITHUB_BRANCH
    })
  });

  Logger.log(`Pushed ${toAdd.length} new clean updates to GitHub. HTTP ${putRes.getResponseCode()}`);
}

function setupDailySchedule() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'syncAndPushToGitHub')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('syncAndPushToGitHub')
    .timeBased()
    .everyDays(1)
    .atHour(11)
    .inTimezone('Asia/Kolkata')
    .create();

  Logger.log('Daily schedule set for 11:00 AM - 12:00 PM IST.');
}
