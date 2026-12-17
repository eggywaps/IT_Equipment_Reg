// Paste your Apps Script Web app URL here (it ends with /exec).
const API_URL = 'https://script.google.com/macros/s/AKfycbyG1JOZ2p-Gh2px5DbY3rUiYThK0keyhHYl8mjwpqDx5feFTHVPWIxZhT3RVt2Rc5Ti/exec';

async function callApi(payload) {
  if (!API_URL.startsWith('https://')) throw new Error('Not connected yet. Set API_URL in config.js.');
  let res;
  try {
    // text/plain avoids a browser preflight request that Apps Script cannot answer
    res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
  } catch (e) { throw new Error('Could not reach Google Sheets. Check the internet connection and try again.'); }
  let data;
  try { data = await res.json(); } catch (e) { throw new Error('Unexpected reply. Check the web app is deployed with access set to Anyone.'); }
  if (!data.ok) throw new Error(data.error || 'Request failed.');
  return data;
}
function localToday() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}