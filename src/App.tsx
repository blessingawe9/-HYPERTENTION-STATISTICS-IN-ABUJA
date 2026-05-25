import React, { useState, useMemo } from 'react';

// ==========================================
// TYPINGS & INTERFACES
// ==========================================
type RegionKey = 'All FCT' | 'AMAC' | 'Bwari' | 'Gwagwalada/Kuje';
type GenderKey = 'All' | 'Male' | 'Female';
type RiskKey = 'All' | 'High' | 'Moderate';

interface PatientRecord {
  id: string;
  region: RegionKey;
  subDistrict: string;
  gender: 'Male' | 'Female';
  ageGroup: '25-30' | '31-35' | '36-40';
  riskSeverity: 'High' | 'Moderate';
  riskDriver: string;
  compliant: boolean;
  cases2023: number;
  cases2024: number;
  cases2026: number; // Current Year
  sampleWeight: number;
}

// ==========================================
// MOCK DATASET (FCT Abuja Context: 2023 - 2026)
// ==========================================
const MOCK_PATIENT_DATA: PatientRecord[] = [
  { id: '1', region: 'AMAC', subDistrict: 'Garki II', gender: 'Male', ageGroup: '25-30', riskSeverity: 'High', riskDriver: 'Sedentary/Stress', compliant: true, cases2023: 140, cases2024: 210, cases2026: 380, sampleWeight: 1.2 },
  { id: '2', region: 'AMAC', subDistrict: 'Wuse II', gender: 'Female', ageGroup: '31-35', riskSeverity: 'High', riskDriver: 'Sedentary/Stress', compliant: false, cases2023: 195, cases2024: 290, cases2026: 510, sampleWeight: 1.4 },
  { id: '3', region: 'AMAC', subDistrict: 'Asokoro', gender: 'Male', ageGroup: '36-40', riskSeverity: 'Moderate', riskDriver: 'Dietary (Processed)', compliant: true, cases2023: 110, cases2024: 160, cases2026: 290, sampleWeight: 1.1 },
  { id: '4', region: 'Bwari', subDistrict: 'Kubwa', gender: 'Female', ageGroup: '25-30', riskSeverity: 'High', riskDriver: 'Dietary (Processed)', compliant: true, cases2023: 180, cases2024: 280, cases2026: 490, sampleWeight: 1.3 },
  { id: '5', region: 'Bwari', subDistrict: 'Dutse-Alhaji', gender: 'Male', ageGroup: '31-35', riskSeverity: 'Moderate', riskDriver: 'Sedentary/Stress', compliant: false, cases2023: 90, cases2024: 140, cases2026: 230, sampleWeight: 1.0 },
  { id: '6', region: 'Gwagwalada/Kuje', subDistrict: 'University Area', gender: 'Male', ageGroup: '25-30', riskSeverity: 'Moderate', riskDriver: 'Substance/Alcohol', compliant: true, cases2023: 130, cases2024: 195, cases2026: 340, sampleWeight: 1.25 },
  { id: '7', region: 'Gwagwalada/Kuje', subDistrict: 'Kuje Central', gender: 'Female', ageGroup: '36-40', riskSeverity: 'High', riskDriver: 'Dietary (Processed)', compliant: false, cases2023: 150, cases2024: 240, cases2026: 420, sampleWeight: 1.35 },
  { id: '8', region: 'AMAC', subDistrict: 'Maitama', gender: 'Female', ageGroup: '36-40', riskSeverity: 'High', riskDriver: 'Sedentary/Stress', compliant: true, cases2023: 115, cases2024: 185, cases2026: 310, sampleWeight: 1.15 },
  { id: '9', region: 'Bwari', subDistrict: 'Ushafa', gender: 'Male', ageGroup: '31-35', riskSeverity: 'Moderate', riskDriver: 'Substance/Alcohol', compliant: true, cases2023: 70, cases2024: 110, cases2026: 195, sampleWeight: 0.95 }
];

// AI Insights Generator Dictionary
const REGION_AI_INSIGHTS: Record<RegionKey, string> = {
  'All FCT': "CRITICAL ALERT: Across FCT Abuja, juvenile hypertension exhibits an aggressive 3-year vector spike exceeding +110%. The primary nexus maps to rapid urban migration, high occupational stressors in AMAC corporate sectors, and shifts to hyper-processed westernized dietary regimes in outlying satellite hubs like Kubwa. Immediate localized screening policy updates recommended.",
  'AMAC': "METROPOLITAN INSIGHT: AMAC leads the territory in absolute volume. The data flags a significant cluster correlation among young professionals (aged 31-35) in Wuse II and Garki. The prevailing catalyst is documented as high workplace mental stress combined with acute sedentary routines. Clinical non-compliance sits at a volatile threshold.",
  'Bwari': "SATELLITE INSIGHT: Bwari Municipal area (anchored heavily by Kubwa) reveals an alarming surge driven primarily by changing dietary habits and poor preventative awareness. The 2026 metric trajectory highlights a specific threat vector among young women aged 25-30.",
  'Gwagwalada/Kuje': "PERI-URBAN INSIGHT: The Gwagwalada/Kuje axis reveals a multi-factorial spike. In University residential sectors, secondary lifestyle habits (alcohol/substance stress coping mechanisms) are highly prevalent. Hospital structures report late-stage clinical presentations among young males."
};

export default function App() {
  // 1. SLICER MUTABLE STATES
  const [selectedRegion, setSelectedRegion] = useState<RegionKey>('All FCT');
  const [selectedGender, setSelectedGender] = useState<GenderKey>('All');
  const [selectedRisk, setSelectedRisk] = useState<RiskKey>('All');

  // ==========================================
  // PIPELINE DATA FILTERING & MATRIX PROCESSING
  // ==========================================
  const filteredData = useMemo(() => {
    return MOCK_PATIENT_DATA.filter((item) => {
      const matchRegion = selectedRegion === 'All FCT' || item.region === selectedRegion;
      const matchGender = selectedGender === 'All' || item.gender === selectedGender;
      const matchRisk = selectedRisk === 'All' || item.riskSeverity === selectedRisk;
      return matchRegion && matchGender && matchRisk;
    });
  }, [selectedRegion, selectedGender, selectedRisk]);

  // ==========================================
  // METRIC COMPUTATIONS (KPIs & Charts)
  // ==========================================
  const aggregatedMetrics = useMemo(() => {
    let total2023 = 0;
    let total2024 = 0;
    let total2026 = 0;
    let compliantCount = 0;
    
    const driverCounts: Record<string, number> = {};
    const ageDemographics = { '25-30': 0, '31-35': 0, '36-40': 0 };

    filteredData.forEach(d => {
      total2023 += d.cases2023;
      total2024 += d.cases2024;
      total2026 += d.cases2026;
      
      if (d.compliant) compliantCount++;
      
      driverCounts[d.riskDriver] = (driverCounts[d.riskDriver] || 0) + d.cases2026;
      ageDemographics[d.ageGroup] += d.cases2026;
    });

    // Calculate percentage spike (2023 to 2026)
    const netPercentageSpike = total2023 > 0 ? ((total2026 - total2023) / total2023) * 100 : 0;
    
    // Find dominant risk driver
    let dominantDriver = 'N/A';
    let maxDriverVal = -1;
    Object.entries(driverCounts).forEach(([driver, val]) => {
      if (val > maxDriverVal) {
        maxDriverVal = val;
        dominantDriver = driver;
      }
    });

    // Compliance Rate
    const complianceRate = filteredData.length > 0 ? (compliantCount / filteredData.length) * 100 : 0;

    return {
      total2023,
      total2024,
      total2026,
      netPercentageSpike,
      dominantDriver,
      complianceRate,
      ageDemographics
    };
  }, [filteredData]);

  // Max value calculation for auto-scaling chart columns dynamically
  const maxChartValue = Math.max(
    aggregatedMetrics.total2023,
    aggregatedMetrics.total2024,
    aggregatedMetrics.total2026,
    1 // fallback prevent division by zero
  );

  const totalDemoCases = Object.values(aggregatedMetrics.ageDemographics).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="min-h-screen bg-[#0F111A] text-slate-100 font-sans antialiased p-4 md:p-6 lg:p-8 selection:bg-cyan-500 selection:text-slate-900">
      
      {/* HEADER BAR */}
      <header className="border-b border-slate-800 pb-5 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-red-500/10 text-red-400 text-xs font-semibold rounded border border-red-500/20 uppercase tracking-wider">
              Epidemiological Surveillance
            </span>
            <span className="text-slate-500 text-xs">| FCT Health Management Board</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 bg-clip-text text-transparent">
            Hypertension Progression Matrix <span className="text-cyan-400 font-medium font-mono text-xl md:text-2xl">(25-40 Yrs)</span>
          </h1>
          <p className="text-xs md:text-sm text-slate-400 mt-1">
            Research Vector: Longitudinal incidence spike monitoring inside Federal Capital Territory, Abuja (2023 – 2026 Tracking Window).
          </p>
        </div>
        <div className="text-right flex flex-row md:flex-col items-center md:items-end gap-3 md:gap-0 bg-slate-900/50 p-3 rounded-lg border border-slate-800/80">
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block">System Status</span>
          <span className="text-emerald-400 font-mono text-xs md:text-sm font-semibold flex items-center gap-1.5 mt-0.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse inline-block"></span>
            Live Data Feed (2026)
          </span>
        </div>
      </header>

      {/* 1. INTERACTIVE BI SLICERS BAR */}
      <section className="bg-[#141824] border border-slate-800/90 rounded-xl p-4 mb-6 shadow-2xl shadow-black/40">
        <div className="flex items-center gap-2 mb-3 text-xs font-bold text-slate-400 uppercase tracking-wider">
          <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Interactive Cross-Filtering Engine (Power BI Slicers)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* PRIMARY SLICER: FCT REGIONS */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-400">Territory Area (Primary Slice)</label>
            <div className="relative">
              <select 
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as RegionKey)}
                className="w-full bg-[#1C2234] border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent cursor-pointer transition-all appearance-none"
              >
                <option value="All FCT">All FCT (Combined Matrix)</option>
                <option value="AMAC">AMAC (Abuja Municipal Council)</option>
                <option value="Bwari">Bwari Area Council</option>
                <option value="Gwagwalada/Kuje">Gwagwalada / Kuje Cluster</option>
              </select>
              <div className="absolute right-3 top-3 pointer-events-none text-slate-400 text-xs">▼</div>
            </div>
          </div>

          {/* SECONDARY SLICER: GENDER */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-400">Demographic Stratification (Gender)</label>
            <div className="flex bg-[#1C2234] p-1 rounded-lg border border-slate-700">
              {(['All', 'Male', 'Female'] as GenderKey[]).map((gender) => (
                <button
                  key={gender}
                  onClick={() => setSelectedGender(gender)}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all ${
                    selectedGender === gender 
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>

          {/* SECONDARY SLICER: RISK LEVEL */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-400">Clinical Risk Classification</label>
            <div className="flex bg-[#1C2234] p-1 rounded-lg border border-slate-700">
              {(['All', 'High', 'Moderate'] as RiskKey[]).map((risk) => (
                <button
                  key={risk}
                  onClick={() => setSelectedRisk(risk)}
                  className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all ${
                    selectedRisk === risk 
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  {risk}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 2. EXECUTIVE SUMMARY KPI CARDS ROW */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        {/* KPI 1: Active Log Count */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Patient Log</p>
            <span className="text-xs bg-cyan-500/10 text-cyan-400 px-1.5 py-0.5 font-mono rounded border border-cyan-500/20">2026</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight font-mono">
              {aggregatedMetrics.total2026.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400">Est. Volume</span>
          </div>
          <div className="mt-2 text-xs text-slate-500 border-t border-slate-800/60 pt-2 flex items-center justify-between">
            <span>Baseline (2023):</span>
            <span className="font-mono text-slate-300">{aggregatedMetrics.total2023.toLocaleString()}</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600"></div>
        </div>

        {/* KPI 2: 3-Year Percentage Spike */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">3-Year Net Net Growth</p>
            <span className="text-xs bg-red-500/10 text-red-400 px-1.5 py-0.5 font-mono rounded border border-red-500/20">Delta %</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-red-400 tracking-tight font-mono">
              +{aggregatedMetrics.netPercentageSpike.toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 border-t border-slate-800/60 pt-2 flex items-center justify-between">
            <span>Trend Vector:</span>
            <span className="text-red-400 font-semibold uppercase tracking-wider text-[10px]">Accelerating</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 to-rose-600"></div>
        </div>

        {/* KPI 3: Dominant Risk Driver */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dominant Lifestyle Driver</p>
            <span className="text-xs bg-amber-500/10 text-amber-400 px-1.5 py-0.5 font-mono rounded border border-amber-500/20">Impact</span>
          </div>
          <div className="mt-2">
            <span className="text-lg font-bold text-white tracking-tight block truncate text-amber-400">
              {aggregatedMetrics.dominantDriver}
            </span>
          </div>
          <div className="mt-[14px] text-xs text-slate-500 border-t border-slate-800/60 pt-2 flex items-center justify-between">
            <span>Primary Catalyst Flag</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600"></div>
        </div>

        {/* KPI 4: Treatment Compliance Rate */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 relative overflow-hidden group hover:border-slate-700 transition-all">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinical Compliance Rate</p>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 font-mono rounded border border-emerald-500/20">Adherence</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-400 tracking-tight font-mono">
              {aggregatedMetrics.complianceRate.toFixed(1)}%
            </span>
          </div>
          <div className="mt-2 text-xs text-slate-500 border-t border-slate-800/60 pt-2 flex items-center justify-between">
            <span>Target Threshold:</span>
            <span className="font-mono text-slate-400">&gt;85.0%</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
        </div>

      </section>

      {/* 5. AI INTEGRATED KPI INSIGHTS (PLACED PROMINENTLY PER SPECIFICATIONS) */}
      <section className="mb-6 bg-gradient-to-r from-slate-900 via-[#131929] to-slate-900 border border-cyan-500/30 rounded-xl p-4 shadow-xl">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          Gen-AI Automated Summary Gist (Dynamic Context)
        </div>
        <p className="text-sm text-slate-300 leading-relaxed font-sans italic">
          "{REGION_AI_INSIGHTS[selectedRegion]}"
        </p>
        <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>Active Filter Segment: <strong className="text-slate-400 font-mono">{selectedRegion}</strong></span>
          <span>Analytic Certainty Weight: 94.2%</span>
        </div>
      </section>

      {/* 3. VISUALIZATION CHARTS MATRIX */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        
        {/* CHART 1: NATIVE HISTORICAL TREND COLUMN CHART */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Historical Growth Trajectory</h3>
            <p className="text-xs text-slate-400 mb-6">Aggregated clinical diagnostic numbers tracking timeline shifts (2023 vs 2024 vs 2026 Current Stack).</p>
          </div>
          
          {/* Chart Core Body */}
          <div className="h-56 flex items-end justify-around gap-4 px-2 relative pt-6 border-b border-slate-800">
            
            {/* Background Grid Lines Mock */}
            <div className="absolute inset-x-0 top-6 border-t border-slate-800/60 text-[10px] text-slate-600 font-mono pt-0.5">Max Grid Bound</div>
            <div className="absolute inset-x-0 top-1/2 border-t border-slate-800/30"></div>
            
            {/* Column 2023 */}
            <div className="w-full flex flex-col items-center group z-10">
              <span className="text-xs font-mono font-bold text-slate-400 mb-1.5 transition-all group-hover:text-cyan-400">
                {aggregatedMetrics.total2023}
              </span>
              <div 
                className="w-12 sm:w-16 bg-gradient-to-t from-slate-800 to-slate-600 rounded-t group-hover:from-slate-700 group-hover:to-cyan-600 transition-all duration-500 shadow-lg shadow-black/20"
                style={{ height: `${(aggregatedMetrics.total2023 / maxChartValue) * 160}px` }}
              ></div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-2 block">2023 Base</span>
            </div>

            {/* Column 2024 */}
            <div className="w-full flex flex-col items-center group z-10">
              <span className="text-xs font-mono font-bold text-slate-400 mb-1.5 transition-all group-hover:text-cyan-400">
                {aggregatedMetrics.total2024}
              </span>
              <div 
                className="w-12 sm:w-16 bg-gradient-to-t from-slate-700 to-slate-400 rounded-t group-hover:from-slate-600 group-hover:to-cyan-500 transition-all duration-500 shadow-lg shadow-black/20"
                style={{ height: `${(aggregatedMetrics.total2024 / maxChartValue) * 160}px` }}
              ></div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 mt-2 block">2024 Mid</span>
            </div>

            {/* Column 2026 (Current) */}
            <div className="w-full flex flex-col items-center group z-10">
              <span className="text-xs font-mono font-bold text-cyan-400 mb-1.5 animate-pulse">
                {aggregatedMetrics.total2026}
              </span>
              <div 
                className="w-12 sm:w-16 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t group-hover:from-cyan-500 group-hover:to-teal-400 transition-all duration-500 shadow-lg shadow-cyan-500/10"
                style={{ height: `${(aggregatedMetrics.total2026 / maxChartValue) * 160}px` }}
              ></div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 mt-2 block">2026 Current</span>
            </div>

          </div>
          <div className="mt-3 text-[11px] text-slate-500 text-center italic">
            *Visual representation scales relative to the maximum subset value dynamically.
          </div>
        </div>

        {/* CHART 2: DEMOGRAPHIC DISTRIBUTION PERCENTAGE SHARE BAR CHART */}
        <div className="bg-[#141824] border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-1">Age Bracket Share Split</h3>
            <p className="text-xs text-slate-400 mb-4">Stratified view showing breakdown weights across targeted youth generational horizons (2026 Data).</p>
          </div>

          <div className="space-y-4 py-2">
            {Object.entries(aggregatedMetrics.ageDemographics).map(([ageGroup, value]) => {
              const percentage = (value / totalDemoCases) * 100;
              return (
                <div key={ageGroup} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-slate-300 font-medium">Age Group Bracket {ageGroup} Yrs</span>
                    <span className="font-mono font-bold text-slate-400">
                      {value} cases ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden p-0.5">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 grid grid-cols-3 text-center text-[10px] text-slate-500 font-mono">
            <div>25-30: Early Career</div>
            <div>31-35: Mid-Career</div>
            <div>36-40: Established</div>
          </div>
        </div>

      </section>

      {/* 4. GRANULAR DRILL-DOWN REPORT TABLE GRID */}
      <section className="bg-[#141824] border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 bg-slate-900/60 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Granular District Hotspot Audit</h3>
            <p className="text-xs text-slate-400">Deep tabular breakdown of epidemiological micro-logs across sampled regional zones.</p>
          </div>
          <span className="text-[11px] bg-slate-800 text-slate-400 font-mono px-2.5 py-1 rounded border border-slate-700">
            Showing {filteredData.length} active row entries
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#1A2032] border-b border-slate-800 text-slate-400 uppercase font-mono tracking-wider">
                <th className="p-3 font-semibold">Area Council</th>
                <th className="p-3 font-semibold">Neighborhood Hotspot</th>
                <th className="p-3 font-semibold text-center">Age/Gender</th>
                <th className="p-3 font-semibold text-right">2023 Cases</th>
                <th className="p-3 font-semibold text-right">2026 Cases</th>
                <th className="p-3 font-semibold text-right">Sample Weight</th>
                <th className="p-3 font-semibold text-center">Primary Catalyst</th>
                <th className="p-3 font-semibold text-center">Clinical Flag Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
              {filteredData.length > 0 ? (
                filteredData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-3 font-sans font-semibold text-slate-200">{row.region}</td>
                    <td className="p-3 font-sans text-white">{row.subDistrict}</td>
                    <td className="p-3 text-center">
                      <span className="px-1.5 py-0.5 bg-slate-800 rounded text-slate-400 text-[11px]">
                        {row.ageGroup} / {row.gender[0]}
                      </span>
                    </td>
                    <td className="p-3 text-right text-slate-400">{row.cases2023}</td>
                    <td className="p-3 text-right text-cyan-400 font-bold">{row.cases2026}</td>
                    <td className="p-3 text-right text-slate-400">{row.sampleWeight.toFixed(2)}x</td>
                    <td className="p-3 text-center font-sans text-xs text-amber-400/90">{row.riskDriver}</td>
                    <td className="p-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide inline-block ${
                        row.riskSeverity === 'High' 
                          ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {row.riskSeverity} Priority
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500 font-sans italic text-sm">
                    No records correspond to the current slice configurations. Adjust filters in the upper slicer dock.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* TABULAR FOOTER SUMMARY FIELD */}
        <div className="p-3 bg-slate-900/40 border-t border-slate-800 text-[11px] text-slate-500 font-sans flex flex-col sm:flex-row justify-between gap-2">
          <span>* Primary incident weights map directly to local clinical intake records.</span>
          <span className="font-mono text-slate-400">FCT Matrix Engine v1.4.2 (React Native Render)</span>
        </div>
      </section>

    </div>
  );
}