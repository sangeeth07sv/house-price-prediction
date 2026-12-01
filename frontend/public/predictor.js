(() => {
const model = {"base": [1600, 3, 20], "baseline": 351335.6425503229, "factors": [117.51046071015298, 9497.650195294467, -906.2473518742481], "offsets": {"Central": 0.0, "Suburban": -44437.101649799384, "Outer": -74436.63428041292}, "metrics": {"data": "Synthetic educational sample", "held_out_rows": 140, "models": {"linear": {"mae": 21761.776587364075, "r2": 0.9449630162461076}, "random forest": {"mae": 25059.198694757626, "r2": 0.924150885382521}, "gradient boosting": {"mae": 22640.14534825176, "r2": 0.9363784945550744}}, "linear_feature_importance": {"Floor area (sq ft)": 91345.81720201239, "Rooms": 6257.164791682765, "Property age (years)": 14339.018833361244, "Neighborhood": 19067.591698168333}, "typical_absolute_error_80th_percentile": 33816.254310750395, "unit": "synthetic USD"}};
const api = "https://sangeeth-house-price-prediction-api.onrender.com";
const form = document.querySelector('form');
const fields = [...form.querySelectorAll('input, select')];
const output = document.querySelector('#value');
const range = document.querySelector('#range');
const status = document.querySelector('#status');
const error = document.querySelector('#input-error');
const historyStatus = document.querySelector('#history-status');
const items = document.querySelector('#history-items');
const currency = model.metrics.unit === 'synthetic USD';
const format = new Intl.NumberFormat('en-US', currency
  ? {style: 'currency', currency: 'USD', maximumFractionDigits: 0}
  : {maximumFractionDigits: 1});
const sessionKey = 'prediction-session-v1';
let session;
try {
  session = localStorage.getItem(sessionKey);
  if (!session || !/^[a-f0-9]{64}$/.test(session)) {
    session = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2,'0')).join('');
    localStorage.setItem(sessionKey, session);
  }
} catch {
  error.textContent = 'Enable browser storage to save and retrieve predictions.';
}
async function request(path, body) {
  if (!session) throw Error('Browser storage is unavailable.');
  const response = await fetch(api + '/history' + path, {
    method: body ? 'POST' : 'GET',
    headers: body ? {'X-Prediction-Session': session, 'Content-Type': 'application/json'} : {'X-Prediction-Session': session},
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(95000)
  });
  if (!response.ok) throw Error('Prediction service returned ' + response.status + '.');
  return response.json();
}
function showHistory(rows) {
  items.replaceChildren(...rows.map(row => {
    const li = document.createElement('li');
    li.textContent = format.format(row.prediction.estimate) + ' · ' + row.inputs.join(' / ') + ' · ' + new Date(row.created_at).toLocaleString();
    return li;
  }));
  historyStatus.textContent = rows.length ? rows.length + ' saved predictions' : 'No saved predictions yet.';
}
async function refresh() {
  historyStatus.textContent = 'Loading saved predictions…';
  try { showHistory(await request('')); }
  catch { historyStatus.textContent = 'Could not load history. Try Refresh history.'; }
}
let waiting = false;
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (waiting) return;
  if (!form.checkValidity()) {
    error.textContent = 'Check the highlighted field and use a value within its allowed range.';
    form.reportValidity();
    return;
  }
  error.textContent = '';
  const submit = form.querySelector('button[type=submit]');
  submit.disabled = true;
  waiting = true;
  status.textContent = 'Calculating and saving prediction…';
  try {
    const values = fields.map(field => field.tagName === 'SELECT' ? field.value : field.valueAsNumber);
    const saved = await request('', values);
    const result = saved.prediction;
    output.textContent = format.format(result.estimate);
    range.textContent = format.format(result.estimate - result.typical_absolute_error) + ' to ' + format.format(result.estimate + result.typical_absolute_error);
    status.textContent = 'Prediction saved.';
    showHistory(saved.history);
  } catch {
    error.textContent = 'Could not save the prediction. Try again in a moment.';
    status.textContent = '';
  } finally {
    waiting = false;
    submit.disabled = false;
  }
});
document.querySelector('#retry-history').addEventListener('click',refresh);
document.querySelector('#sample').addEventListener('click', () => {form.reset(); error.textContent = ''; form.requestSubmit();});
document.querySelector('#metrics').addEventListener('click', () => {const section=document.querySelector('#evaluation');section.scrollIntoView({block:'start'});section.focus({preventScroll:true});});
refresh();
})();
