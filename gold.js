const byId = id => document.getElementById(id);
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

function compare(inputId, outputId, percentage) {
    const input = byId(inputId);
    const output = byId(outputId);
    input.oninput = () => {
        const raw = input.value.trim();
        const price = Number(raw.replace(/,/g, ''));
        const valid = /^(?:\d+|\d{1,3}(?:,\d{2})*,\d{3}|\d{1,3}(?:,\d{3})+)?(?:\.\d*)?$/.test(raw)
            && price > 0 && Number.isFinite(percentage(price));
        const error = raw !== '' && !valid;
        input.setAttribute('aria-invalid', String(error));
        output.classList.toggle('error', error);
        output.value = !raw ? '—' : error ? 'Enter a positive price' : percentage(price).toFixed(2) + '%';
    };
    input.oninput();
}

function refresh() {
    const now = new Date();
    byId('today').textContent = now.toLocaleDateString('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    });

    // Represent local calendar dates at UTC midnight to avoid daylight-saving offsets.
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    function project(id, start, base, factor) {
        const years = (today - Date.parse(start)) / 86400000 / 365.25;
        const value = base * factor ** years;
        byId(id).textContent = money.format(value);
        return value;
    }

    const low = project('low', '2025-02-17', 258.44, 1.1);
    project('high', '2024-09-23', 292.5, 1.1);
    compare('nifty', 'ratio', price => price / low * 100);

    const buy = project('buy', '1974-07-30', 506, 1.0994);
    project('hold', '1974-07-30', 506, 1.105);
    const sell = project('sell', '1974-07-30', 506, 1.112);
    compare('currentPrice', 'status', price => (price - buy) / (sell - buy) * 100);

    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    setTimeout(refresh, midnight - now);
}

refresh();
