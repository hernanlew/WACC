'use client';

import { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts';
import { Building2, Gauge, ShieldCheck, SlidersHorizontal, TrendingUp } from 'lucide-react';

type Preset = {
  label: string;
  riskFreeRate: number;
  totalMarketReturn: number;
  beta: number;
  debtMargin: number;
  debtUplift: number;
  smallCompanyPremium: number;
  illiquidityPremium: number;
  gearing: number;
  taxRate: number;
  inflation: number;
};

type DisplayBasis = 'realVanilla' | 'nominalVanilla' | 'realPostTax' | 'nominalPostTax';

type FieldMeta = {
  key: keyof Omit<Preset, 'label'>;
  label: string;
  step: number;
  min: number;
  max: number;
};

const presets: Record<string, Preset> = {
  water: {
    label: 'Water utility',
    riskFreeRate: 1.8,
    totalMarketReturn: 6.8,
    beta: 0.7,
    debtMargin: 1.7,
    debtUplift: 0.15,
    smallCompanyPremium: 0,
    illiquidityPremium: 0.15,
    gearing: 60,
    taxRate: 25,
    inflation: 2.2
  },
  gas: {
    label: 'Gas network',
    riskFreeRate: 2,
    totalMarketReturn: 7,
    beta: 0.62,
    debtMargin: 1.5,
    debtUplift: 0.1,
    smallCompanyPremium: 0,
    illiquidityPremium: 0.1,
    gearing: 62,
    taxRate: 25,
    inflation: 2.1
  },
  airport: {
    label: 'Airport',
    riskFreeRate: 2.2,
    totalMarketReturn: 7.6,
    beta: 0.95,
    debtMargin: 2.1,
    debtUplift: 0.2,
    smallCompanyPremium: 0.2,
    illiquidityPremium: 0.2,
    gearing: 55,
    taxRate: 25,
    inflation: 2.3
  },
  rail: {
    label: 'Rail infrastructure',
    riskFreeRate: 1.9,
    totalMarketReturn: 6.9,
    beta: 0.8,
    debtMargin: 1.8,
    debtUplift: 0.15,
    smallCompanyPremium: 0.1,
    illiquidityPremium: 0.1,
    gearing: 58,
    taxRate: 25,
    inflation: 2.2
  },
  telecoms: {
    label: 'Telecoms',
    riskFreeRate: 2.1,
    totalMarketReturn: 7.4,
    beta: 0.9,
    debtMargin: 1.9,
    debtUplift: 0.15,
    smallCompanyPremium: 0.1,
    illiquidityPremium: 0.1,
    gearing: 50,
    taxRate: 25,
    inflation: 2
  }
};

const fieldMeta: FieldMeta[] = [
  { key: 'riskFreeRate', label: 'Risk-free rate', step: 0.1, min: -1, max: 8 },
  { key: 'totalMarketReturn', label: 'Total market return', step: 0.1, min: 1, max: 12 },
  { key: 'beta', label: 'Equity beta', step: 0.01, min: 0, max: 2 },
  { key: 'debtMargin', label: 'Debt margin', step: 0.05, min: 0, max: 6 },
  { key: 'debtUplift', label: 'Debt uplift', step: 0.05, min: 0, max: 3 },
  { key: 'smallCompanyPremium', label: 'Small company premium', step: 0.05, min: 0, max: 3 },
  { key: 'illiquidityPremium', label: 'Illiquidity premium', step: 0.05, min: 0, max: 3 },
  { key: 'gearing', label: 'Gearing', step: 1, min: 0, max: 90 },
  { key: 'taxRate', label: 'Tax rate', step: 1, min: 0, max: 40 },
  { key: 'inflation', label: 'Inflation', step: 0.1, min: -2, max: 10 }
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatPct(value: number, digits = 2) {
  return `${value.toFixed(digits)}%`;
}

function Toggle({ checked, onChange, label, helper }: { checked: boolean; onChange: (value: boolean) => void; label: string; helper: string }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className={`toggle-card ${checked ? 'toggle-card-on' : ''}`}>
      <div>
        <div className="toggle-title">{label}</div>
        <div className="toggle-helper">{helper}</div>
      </div>
      <div className={`switch ${checked ? 'switch-on' : ''}`}>
        <div className="switch-dot" />
      </div>
    </button>
  );
}

function NumberInput({
  label,
  value,
  setValue,
  step,
  min,
  max
}: {
  label: string;
  value: number;
  setValue: (value: number) => void;
  step: number;
  min: number;
  max: number;
}) {
  return (
    <label className="input-card">
      <div className="input-top">
        <span>{label}</span>
        <span className="pill">{formatPct(value)}</span>
      </div>
      <input type="range" value={value} min={min} max={max} step={step} onChange={(e) => setValue(Number(e.target.value))} />
      <div className="input-controls">
        <button type="button" onClick={() => setValue(clamp(Number((value - step).toFixed(4)), min, max))}>-</button>
        <input type="number" value={value} step={step} min={min} max={max} onChange={(e) => setValue(clamp(Number(e.target.value || 0), min, max))} />
        <button type="button" onClick={() => setValue(clamp(Number((value + step).toFixed(4)), min, max))}>+</button>
      </div>
    </label>
  );
}

function MetricCard({ title, value, subtitle, icon: Icon }: { title: string; value: string; subtitle: string; icon: typeof Gauge }) {
  return (
    <div className="metric-card">
      <div>
        <div className="metric-title">{title}</div>
        <div className="metric-value">{value}</div>
        <div className="metric-subtitle">{subtitle}</div>
      </div>
      <div className="metric-icon">
        <Icon size={20} />
      </div>
    </div>
  );
}

export default function HomePage() {
  const [presetKey, setPresetKey] = useState('water');
  const [inputs, setInputs] = useState<Preset>(presets.water);
  const [includeDebtUplift, setIncludeDebtUplift] = useState(true);
  const [includeSmallCo, setIncludeSmallCo] = useState(false);
  const [includeIlliquidity, setIncludeIlliquidity] = useState(true);
  const [displayBasis, setDisplayBasis] = useState<DisplayBasis>('realVanilla');

  const setField = (field: keyof Omit<Preset, 'label'>, value: number) => {
    setInputs((current) => ({ ...current, [field]: value }));
  };

  const applyPreset = (key: string) => {
    setPresetKey(key);
    setInputs(presets[key]);
  };

  const results = useMemo(() => {
    const equityShare = 1 - inputs.gearing / 100;
    const debtShare = inputs.gearing / 100;
    const erp = inputs.totalMarketReturn - inputs.riskFreeRate;
    const extraEquityPremium = (includeSmallCo ? inputs.smallCompanyPremium : 0) + (includeIlliquidity ? inputs.illiquidityPremium : 0);
    const costOfEquity = inputs.riskFreeRate + inputs.beta * erp + extraEquityPremium;
    const costOfDebt = inputs.riskFreeRate + inputs.debtMargin + (includeDebtUplift ? inputs.debtUplift : 0);
    const nominalVanilla = equityShare * costOfEquity + debtShare * costOfDebt;
    const nominalPostTax = equityShare * costOfEquity + debtShare * costOfDebt * (1 - inputs.taxRate / 100);
    const realVanilla = ((1 + nominalVanilla / 100) / (1 + inputs.inflation / 100) - 1) * 100;
    const realPostTax = ((1 + nominalPostTax / 100) / (1 + inputs.inflation / 100) - 1) * 100;

    const displayValue = {
      nominalVanilla,
      nominalPostTax,
      realVanilla,
      realPostTax
    }[displayBasis];

    return {
      equityShare,
      debtShare,
      erp,
      costOfEquity,
      costOfDebt,
      nominalVanilla,
      nominalPostTax,
      realVanilla,
      realPostTax,
      displayValue
    };
  }, [displayBasis, includeDebtUplift, includeIlliquidity, includeSmallCo, inputs]);

  const sensitivityData = useMemo(() => {
    const points: { beta: number; wacc: number }[] = [];
    for (let beta = 0.3; beta <= 1.3; beta += 0.05) {
      const erp = inputs.totalMarketReturn - inputs.riskFreeRate;
      const extraEquityPremium = (includeSmallCo ? inputs.smallCompanyPremium : 0) + (includeIlliquidity ? inputs.illiquidityPremium : 0);
      const costOfEquity = inputs.riskFreeRate + beta * erp + extraEquityPremium;
      const costOfDebt = inputs.riskFreeRate + inputs.debtMargin + (includeDebtUplift ? inputs.debtUplift : 0);
      const equityShare = 1 - inputs.gearing / 100;
      const debtShare = inputs.gearing / 100;
      const nominalVanilla = equityShare * costOfEquity + debtShare * costOfDebt;
      const nominalPostTax = equityShare * costOfEquity + debtShare * costOfDebt * (1 - inputs.taxRate / 100);
      const realVanilla = ((1 + nominalVanilla / 100) / (1 + inputs.inflation / 100) - 1) * 100;
      const realPostTax = ((1 + nominalPostTax / 100) / (1 + inputs.inflation / 100) - 1) * 100;
      const wacc = { nominalVanilla, nominalPostTax, realVanilla, realPostTax }[displayBasis];
      points.push({ beta: Number(beta.toFixed(2)), wacc: Number(wacc.toFixed(2)) });
    }
    return points;
  }, [displayBasis, includeDebtUplift, includeIlliquidity, includeSmallCo, inputs]);

  const sensitivityTable = useMemo(() => {
    const betaMoves = [-0.1, 0, 0.1];
    const debtMoves = [-0.25, 0, 0.25];

    return betaMoves.map((betaMove) => {
      const rowBeta = Math.max(0, inputs.beta + betaMove);
      const values = debtMoves.map((debtMove) => {
        const erp = inputs.totalMarketReturn - inputs.riskFreeRate;
        const extraEquityPremium = (includeSmallCo ? inputs.smallCompanyPremium : 0) + (includeIlliquidity ? inputs.illiquidityPremium : 0);
        const costOfEquity = inputs.riskFreeRate + rowBeta * erp + extraEquityPremium;
        const costOfDebt = inputs.riskFreeRate + Math.max(0, inputs.debtMargin + debtMove) + (includeDebtUplift ? inputs.debtUplift : 0);
        const equityShare = 1 - inputs.gearing / 100;
        const debtShare = inputs.gearing / 100;
        const nominalVanilla = equityShare * costOfEquity + debtShare * costOfDebt;
        const nominalPostTax = equityShare * costOfEquity + debtShare * costOfDebt * (1 - inputs.taxRate / 100);
        const realVanilla = ((1 + nominalVanilla / 100) / (1 + inputs.inflation / 100) - 1) * 100;
        const realPostTax = ((1 + nominalPostTax / 100) / (1 + inputs.inflation / 100) - 1) * 100;
        return Number(({ nominalVanilla, nominalPostTax, realVanilla, realPostTax }[displayBasis]).toFixed(2));
      });
      return { label: `${rowBeta.toFixed(2)} beta`, values };
    });
  }, [displayBasis, includeDebtUplift, includeIlliquidity, includeSmallCo, inputs]);

  return (
    <main className="page-shell">
      <section className="hero">
        <div>
          <div className="hero-badge"><Gauge size={14} /> Client-ready WACC playground</div>
          <h1>Interactive WACC explorer for client discussions</h1>
          <p>
            A minimal, deploy-ready calculator your clients can use to test assumptions, compare sectors, and see how the headline WACC moves.
          </p>
        </div>
        <div className="hero-summary">
          <div className="summary-label">Selected output</div>
          <div className="summary-value">{formatPct(results.displayValue)}</div>
          <div className="summary-note">{displayBasis === 'realVanilla' ? 'Real vanilla WACC' : displayBasis === 'nominalVanilla' ? 'Nominal vanilla WACC' : displayBasis === 'realPostTax' ? 'Real post-tax WACC' : 'Nominal post-tax WACC'}</div>
        </div>
      </section>

      <section className="content-grid">
        <aside className="sidebar">
          <div className="card">
            <div className="card-title"><Building2 size={18} /> Sector preset</div>
            <select value={presetKey} onChange={(e) => applyPreset(e.target.value)} className="select-box">
              {Object.entries(presets).map(([key, preset]) => (
                <option key={key} value={key}>{preset.label}</option>
              ))}
            </select>
            <p className="muted">Each preset provides a starting point. Users can then move each assumption independently.</p>
          </div>

          <div className="card">
            <div className="card-title"><SlidersHorizontal size={18} /> Switches</div>
            <div className="stack">
              <Toggle checked={includeDebtUplift} onChange={setIncludeDebtUplift} label="Include debt uplift" helper="Adds the debt uplift input into the cost of debt." />
              <Toggle checked={includeSmallCo} onChange={setIncludeSmallCo} label="Include small company premium" helper="Useful for smaller regulated entities or bespoke cases." />
              <Toggle checked={includeIlliquidity} onChange={setIncludeIlliquidity} label="Include illiquidity premium" helper="Applies the illiquidity premium in the cost of equity." />
            </div>
            <div className="segmented">
              {([
                ['realVanilla', 'Real vanilla'],
                ['nominalVanilla', 'Nominal vanilla'],
                ['realPostTax', 'Real post-tax'],
                ['nominalPostTax', 'Nominal post-tax']
              ] as [DisplayBasis, string][]).map(([key, label]) => (
                <button key={key} type="button" className={displayBasis === key ? 'segmented-on' : ''} onClick={() => setDisplayBasis(key)}>{label}</button>
              ))}
            </div>
          </div>

          <div className="card">
            <div className="card-title">Core inputs</div>
            <div className="stack">
              {fieldMeta.map((field) => (
                <NumberInput
                  key={field.key}
                  label={field.label}
                  value={inputs[field.key]}
                  setValue={(value) => setField(field.key, value)}
                  step={field.step}
                  min={field.min}
                  max={field.max}
                />
              ))}
            </div>
          </div>
        </aside>

        <div className="main-column">
          <div className="metrics-grid">
            <MetricCard title="Headline WACC" value={formatPct(results.displayValue)} subtitle="Based on the selected output view" icon={Gauge} />
            <MetricCard title="Cost of equity" value={formatPct(results.costOfEquity)} subtitle="Rf + beta × ERP + selected uplifts" icon={TrendingUp} />
            <MetricCard title="Cost of debt" value={formatPct(results.costOfDebt)} subtitle="Risk-free + debt margin + optional uplift" icon={ShieldCheck} />
            <MetricCard title="Equity risk premium" value={formatPct(results.erp)} subtitle="Total market return less risk-free rate" icon={TrendingUp} />
          </div>

          <div className="chart-grid">
            <div className="card chart-card">
              <div className="section-heading">
                <div>
                  <h2>Sensitivity to beta</h2>
                  <p>A quick visual for client conversations about risk calibration.</p>
                </div>
                <div className="pill">Current beta: {inputs.beta.toFixed(2)}</div>
              </div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sensitivityData} margin={{ top: 20, right: 10, bottom: 10, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="beta" />
                    <YAxis tickFormatter={(value) => `${value}%`} />
                    <Tooltip formatter={(value) => [`${value}%`, 'WACC']} labelFormatter={(label) => `Beta ${label}`} />
                    <ReferenceLine x={inputs.beta} stroke="#0f172a" strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="wacc" stroke="#0f172a" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card">
              <h2>Calculation view</h2>
              <div className="info-block">
                <div className="info-title">Capital structure</div>
                <div className="info-row"><span>Debt share</span><strong>{formatPct(results.debtShare * 100, 0)}</strong></div>
                <div className="info-row"><span>Equity share</span><strong>{formatPct(results.equityShare * 100, 0)}</strong></div>
              </div>
              <div className="info-block">
                <div className="info-title">Formula snapshot</div>
                <p>
                  Cost of equity = Rf + beta × ERP + selected uplifts<br />
                  Cost of debt = Rf + debt margin + selected debt uplift<br />
                  Vanilla WACC = E/V × Ke + D/V × Kd
                </p>
              </div>
              <div className="info-block">
                <div className="info-title">Methodology note</div>
                <p>
                  This prototype is set up as a client-friendly explainer rather than a formal regulatory model. Replace the assumptions and text with your own house methodology before sharing widely.
                </p>
              </div>
            </div>
          </div>

          <div className="card table-card">
            <div className="section-heading">
              <div>
                <h2>Mini sensitivity grid</h2>
                <p>Rows move beta by ±0.10. Columns move debt margin by ±0.25%.</p>
              </div>
              <div className="pill">{displayBasis.replace(/([A-Z])/g, ' $1').toLowerCase()}</div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Beta</th>
                    <th>Debt margin -0.25%</th>
                    <th>Base debt margin</th>
                    <th>Debt margin +0.25%</th>
                  </tr>
                </thead>
                <tbody>
                  {sensitivityTable.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      {row.values.map((value, index) => (
                        <td key={`${row.label}-${index}`}>{formatPct(value)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
