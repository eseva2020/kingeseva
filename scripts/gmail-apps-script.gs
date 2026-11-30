/**
 * KING e-Seva Services - Daily Gmail Digest Ingestion & GitHub Auto-Push
 * Configured for sender: eseva4u2020@gmail.com
 * Target repo: eseva2020/kingeseva (public/updates.json)
 *
 * Setup:
 * 1. In Apps Script: Project Settings -> Script Properties -> Add property:
 *    Name: GITHUB_TOKEN   Value: <your GitHub fine-grained PAT with Contents Read/Write on kingeseva>
 * 2. Run syncAndPushToGitHub() once manually to test & authorize Gmail + External Request permissions.
 * 3. Run setupDailySchedule() once to auto-run daily between 11:00 AM - 12:00 PM IST.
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

function normalizeKey(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/https?:\/\/[^\s]+/g, '')
    .replace(/[^a-z0-9\u0C00-\u0C7F]+/g, ' ')
    .trim()
    .slice(0, 80);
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

function stripUrls(text) {
  return String(text || '').replace(/https?:\/\/[^\s<>]+|www\.[^\s<>]+/gi, '').replace(/\s{2,}/g, ' ').trim();
}

function inferCategory(text) {
  const lower = text.toLowerCase();
  if (lower.includes('hall ticket') || lower.includes('admit card')) return 'Hall Tickets';
  if (lower.includes('result') || lower.includes('merit list') || lower.includes('key')) return 'Results';
  if (lower.includes('scholarship') || lower.includes('epass') || lower.includes('nsp')) return 'Scholarships';
  if (lower.includes('admission') || lower.includes('aissee') || lower.includes('ph.d') || lower.includes('sainik')) return 'Admissions';
  if (lower.includes('counselling') || lower.includes('spot')) return 'Counselling';
  if (lower.includes('tet') || lower.includes('exam') || lower.includes('cbt')) return 'Exams';
  if (lower.includes('scheme') || lower.includes('bonus')) return 'Government Schemes';
  return 'Government Jobs';
}

function extractUpdatesFromGmail() {
  const seenKeys = new Set();
  const extracted = [];
  const todayIso = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd');

  const query = `from:${KING_SENDER} newer_than:1d -in:spam -in:trash`;
  const threads = GmailApp.search(query, 0, 15);

  threads.forEach(thread => {
    thread.getMessages().forEach(msg => {
      const subject = msg.getSubject();
      if (!DIGEST_SUBJECTS.some(s => subject.indexOf(s) !== -1)) return;

      const body = msg.getPlainBody();
      const blocks = body.split(/\n(?=[🔥🔴🚨📌]|Card \d|--- MESSAGE \d)/g);

      blocks.forEach(block => {
        const titleMatch = block.match(/(?:Alert|Notification|Post|Job)[^\n:]*[:–-]\s*([^\n]+)/i);
        if (!titleMatch) return;

        const cleanTitle = stripUrls(titleMatch[1].replace(/[*#]/g, '')).trim();
        const key = normalizeKey(cleanTitle);
        if (key.length < 6 || seenKeys.has(key)) return;
        seenKeys.add(key);

        const cleanSummary = stripUrls(block.replace(/[*#]/g, '')).slice(0, 400);
        if (!cleanSummary) return;

        const slug = `${makeSlug(cleanTitle)}-${todayIso}`;
        extracted.push({
          id: makeId(slug),
          slug: slug,
          category: inferCategory(cleanTitle + ' ' + cleanSummary),
          title: { en: cleanTitle, te: cleanTitle },
          summary: { en: cleanSummary, te: cleanSummary },
          eligibility: {
            en: 'Check official notification details for post-wise qualification and age limits.',
            te: 'పోస్టుల వారీగా అర్హతలు మరియు వయోపరిమితి కోసం అధికారిక నోటిఫికేషన్ వివరాలు చూడండి.'
          },
          lastDate: null,
          publishedAt: todayIso,
          verifiedAt: todayIso,
          documents: [
            { en: 'SSC / Educational Qualification Certificates', te: '10వ తరగతి / విద్యార్హత సర్టిఫికెట్లు' },
            { en: 'Aadhaar Card, Passport Photo & Signature', te: 'ఆధార్ కార్డు, పాస్‌పోర్ట్ ఫోటో & సంతకం' }
          ],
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
  Logger.log(`Extracted ${freshItems.length} unique items from today's emails.`);
  if (!freshItems.length) return;

  const apiUrl = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${UPDATES_PATH}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28'
  };

  // 1. Fetch existing updates.json from GitHub
  const getRes = UrlFetchApp.fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, { headers: headers });
  const fileInfo = JSON.parse(getRes.getContentText());
  const existingJson = Utilities.newBlob(Utilities.base64Decode(fileInfo.content)).getDataAsString('UTF-8');
  const existing = JSON.parse(existingJson);

  // 2. Deduplicate against existing live updates
  const existingIds = new Set(existing.map(u => u.id));
  const existingKeys = new Set(existing.map(u => normalizeKey(u.title && u.title.en)));

  const toAdd = freshItems.filter(item => {
    const key = normalizeKey(item.title.en);
    return !existingIds.has(item.id) && !existingKeys.has(key);
  });

  if (!toAdd.length) {
    Logger.log('No brand-new updates to push (all items already exist in updates.json).');
    return;
  }

  // 3. Prepend new updates and keep latest 40 records
  const merged = [...toAdd, ...existing].slice(0, 40);
  const encodedContent = Utilities.base64Encode(JSON.stringify(merged, null, 2), Utilities.Charset.UTF_8);

  const putPayload = {
    message: `Auto-sync ${toAdd.length} deduplicated updates from daily Gmail digest`,
    content: encodedContent,
    sha: fileInfo.sha,
    branch: GITHUB_BRANCH
  };

  const putRes = UrlFetchApp.fetch(apiUrl, {
    method: 'put',
    contentType: 'application/json',
    headers: headers,
    payload: JSON.stringify(putPayload)
  });

  Logger.log(`Pushed ${toAdd.length} new updates to GitHub. HTTP ${putRes.getResponseCode()}`);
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
