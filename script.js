// ---------------------------------------------------------------
// Mental Health Score Predictor — frontend logic
// Swap API_BASE below when you deploy (e.g. to your Render URL).
// ---------------------------------------------------------------
const API_BASE = "https://mental-health-score-predictor-ipynb.onrender.com";

const form = document.getElementById('predict-form');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const resultCard = document.getElementById('result-card');
const scoreValueEl = document.getElementById('score-value');
const gaugeFg = document.getElementById('gauge-fg');
const resultDesc = document.getElementById('result-desc');
const resultBadge = document.getElementById('result-badge');
const errorBanner = document.getElementById('error-banner');
const errorText = document.getElementById('error-text');
const errorClose = document.getElementById('error-close');

const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 70; // r=70

// ---------------------------------------------------------------
// Validation
// ---------------------------------------------------------------

function clearErrors() {
  form.querySelectorAll('.error-msg').forEach((el) => {
    el.textContent = '';
    el.classList.remove('show');
  });
  form.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
}

function setFieldError(name, message) {
  const input = form.elements[name];
  const errorEl = form.querySelector(`.error-msg[data-for="${name}"]`);
  if (input) input.classList.add('invalid');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('show');
  }
}

function validate(payload) {
  const errors = [];

  if (!Number.isInteger(payload.age) || payload.age < 10 || payload.age > 100) {
    errors.push(['age', 'Age must be a whole number between 10 and 100.']);
  }
  if (!payload.gender) errors.push(['gender', 'Please select a gender.']);
  if (!payload.country || !payload.country.trim()) {
    errors.push(['country', 'Please enter a country.']);
  }
  if (!payload.academic_level) {
    errors.push(['academic_level', 'Please select an academic level.']);
  }
  if (!payload.most_used_platform) {
    errors.push(['most_used_platform', 'Please select a platform.']);
  }
  if (!payload.purpose_of_use) {
    errors.push(['purpose_of_use', 'Please select a purpose.']);
  }
  if (!Number.isFinite(payload.avg_daily_usage_hours) || payload.avg_daily_usage_hours < 0 || payload.avg_daily_usage_hours > 24) {
    errors.push(['avg_daily_usage_hours', 'Must be between 0 and 24.']);
  }
  if (!Number.isInteger(payload.daily_unlocks) || payload.daily_unlocks < 0) {
    errors.push(['daily_unlocks', 'Must be a whole number, 0 or more.']);
  }
  if (!Number.isFinite(payload.study_hours) || payload.study_hours < 0 || payload.study_hours > 24) {
    errors.push(['study_hours', 'Must be between 0 and 24.']);
  }
  if (!Number.isFinite(payload.physical_activity_hours) || payload.physical_activity_hours < 0 || payload.physical_activity_hours > 24) {
    errors.push(['physical_activity_hours', 'Must be between 0 and 24.']);
  }
  if (!Number.isFinite(payload.sleep_hours_per_night) || payload.sleep_hours_per_night < 0 || payload.sleep_hours_per_night > 24) {
    errors.push(['sleep_hours_per_night', 'Must be between 0 and 24.']);
  }
  if (!payload.stress_level) {
    errors.push(['stress_level', 'Please select a stress level.']);
  }

  return errors;
}

// ---------------------------------------------------------------
// Payload building — mirrors the StudentData pydantic model exactly
// ---------------------------------------------------------------

function buildPayload() {
  const data = new FormData(form);
  return {
    age: parseInt(data.get('age'), 10),
    gender: data.get('gender'),
    country: (data.get('country') || '').trim(),
    academic_level: data.get('academic_level'),
    most_used_platform: data.get('most_used_platform'),
    purpose_of_use: data.get('purpose_of_use'),
    avg_daily_usage_hours: parseFloat(data.get('avg_daily_usage_hours')),
    daily_unlocks: parseInt(data.get('daily_unlocks'), 10),
    study_hours: parseFloat(data.get('study_hours')),
    physical_activity_hours: parseFloat(data.get('physical_activity_hours')),
    sleep_hours_per_night: parseFloat(data.get('sleep_hours_per_night')),
    stress_level: data.get('stress_level'),
  };
}

// ---------------------------------------------------------------
// UI helpers
// ---------------------------------------------------------------

function showError(message) {
  errorText.textContent = message;
  errorBanner.classList.remove('hidden');
}

function hideError() {
  errorBanner.classList.add('hidden');
}

errorClose.addEventListener('click', hideError);

function setLoading(isLoading) {
  submitBtn.disabled = isLoading;
  submitBtn.classList.toggle('loading', isLoading);
}

function describeScore(score) {
  // Assumes a 0-10 scale, higher = better mental health.
  if (score >= 7) {
    return { label: 'Good', tone: 'good', text: 'This score suggests a relatively healthy balance across habits, sleep, and stress.' };
  }
  if (score >= 4) {
    return { label: 'Moderate', tone: 'warn', text: 'This score suggests some areas — like sleep, stress, or screen time — could use attention.' };
  }
  return { label: 'Needs Attention', tone: 'bad', text: 'This score suggests notable strain. Consider adjusting sleep, activity, or screen-time habits, and talk to someone you trust.' };
}

function renderResult(score) {
  resultCard.classList.remove('hidden');

  const clamped = Math.max(0, Math.min(10, score));
  const offset = GAUGE_CIRCUMFERENCE - (clamped / 10) * GAUGE_CIRCUMFERENCE;

  scoreValueEl.textContent = score.toFixed(2);

  const { label, tone, text } = describeScore(clamped);
  const colorMap = { good: '#2f9e6b', warn: '#d98c2b', bad: '#d4514b' };

  requestAnimationFrame(() => {
    gaugeFg.style.stroke = colorMap[tone];
    gaugeFg.style.strokeDashoffset = offset;
  });

  resultDesc.textContent = text;
  resultBadge.textContent = label;
  resultBadge.className = `badge ${tone}`;

  resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ---------------------------------------------------------------
// Submit handler
// ---------------------------------------------------------------

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideError();
  clearErrors();

  const payload = buildPayload();
  const errors = validate(payload);

  if (errors.length > 0) {
    errors.forEach(([name, message]) => setFieldError(name, message));
    const firstField = form.elements[errors[0][0]];
    if (firstField) firstField.focus();
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let detail = `Request failed with status ${response.status}.`;
      try {
        const errJson = await response.json();
        if (errJson && errJson.detail) {
          detail = Array.isArray(errJson.detail)
            ? errJson.detail.map((d) => d.msg || JSON.stringify(d)).join(' ')
            : String(errJson.detail);
        }
      } catch (_) { /* ignore parse failure, keep default message */ }
      throw new Error(detail);
    }

    const result = await response.json();
    const score = Number(result.predicted_mental_health_score);

    if (!Number.isFinite(score)) {
      throw new Error('The server returned an unexpected response.');
    }

    renderResult(score);
  } catch (err) {
    const isNetworkError = err instanceof TypeError;
    showError(
      isNetworkError
        ? `Couldn't reach the API at ${API_BASE}. Make sure the FastAPI server is running and CORS allows this page's origin.`
        : err.message || 'Something went wrong while predicting your score.'
    );
  } finally {
    setLoading(false);
  }
});

resetBtn.addEventListener('click', () => {
  form.reset();
  clearErrors();
  hideError();
  resultCard.classList.add('hidden');
});