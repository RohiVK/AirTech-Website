const SITE_HOST = 'airtechhitachi.in';
const INDEXNOW_KEY = '67d288cf91715b7548f0992d99b88b22';
const KEY_LOCATION = `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`;

const URL_LIST = [
  `https://${SITE_HOST}/`,
  `https://${SITE_HOST}/faq/`,
  `https://${SITE_HOST}/terms-and-conditions/`,
  `https://${SITE_HOST}/llms.txt`,
];

async function submitIndexNow() {
  const payload = {
    host: SITE_HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList: URL_LIST,
  };

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  console.log(`IndexNow response: HTTP ${response.status}`);
  if (!response.ok) {
    const text = await response.text();
    console.warn('IndexNow warning:', text);
  }
}

submitIndexNow().catch((err) => {
  console.warn('IndexNow ping skipped:', err.message);
});
