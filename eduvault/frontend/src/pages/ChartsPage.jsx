import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { BarChart2 } from "lucide-react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area,
} from "recharts";
import { getCategoryColor } from "../utils/helpers";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2 text-sm"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border-bright)", color: "white" }}>
      {label && <p className="font-semibold mb-1">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "var(--accent-bright)" }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
};

const ChartCard = ({ title, subtitle, children }) => (
  <div className="card rounded-xl p-6 animate-fade-in-up">
    <h2 className="font-display font-semibold text-white mb-1">{title}</h2>
    {subtitle && <p className="text-xs mb-5" style={{ color: "var(--text-muted)" }}>{subtitle}</p>}
    {children}
  </div>
);

export default function ChartsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/analytics/summary")
      .then((r) => setAnalytics(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-64 rounded-xl shimmer" />
        ))}
      </div>
    );
  }

  const categoryData = analytics?.categories || [];
  const trendData = analytics?.uploadTrend || [];

  const RADIAN = Math.PI / 180;
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    if (percent < 0.05) return null;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="font-display text-2xl font-bold text-white flex items-center gap-2">
          <BarChart2 size={22} style={{ color: "var(--accent-bright)" }} />
          Analytics & Charts
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Visual breakdown of your EduVault document library.
        </p>
      </div>

      {/* Stat row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Docs", value: analytics?.total || 0, color: "#6366f1" },
          { label: "Favorites", value: analytics?.favorites || 0, color: "#ec4899" },
          { label: "Categories", value: categoryData.length, color: "#06b6d4" },
          { label: "This Month", value: trendData.slice(-1)[0]?.uploads || 0, color: "#10b981" },
        ].map(({ label, value, color }, i) => (
          <div key={label} className={`card rounded-xl p-5 animate-fade-in-up stagger-${i + 1}`}>
            <p className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--text-muted)" }}>{label}</p>
            <p className="font-display text-3xl font-bold" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie chart */}
        <ChartCard
          title="Category Distribution"
          subtitle="How your documents are classified by AI">
          {categoryData.length === 0 ? (
            <div className="flex items-center justify-center h-48"
              style={{ color: "var(--text-muted)" }}>
              <p className="text-sm">No data yet. Upload some documents!</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={50}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomLabel}>
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={getCategoryColor(entry.name)} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(value) => (
                    <span style={{ color: "var(--text-secondary)", fontSize: 12 }}>{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* Bar chart */}
        <ChartCard
          title="Documents per Category"
          subtitle="Absolute count breakdown">
          {categoryData.length === 0 ? (
            <div className="flex items-center justify-center h-48"
              style={{ color: "var(--text-muted)" }}>
              <p className="text-sm">No data yet.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={categoryData} barCategoryGap="30%">
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                  axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                  axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Documents" radius={[6, 6, 0, 0]}>
                  {categoryData.map((entry) => (
                    <Cell key={entry.name} fill={getCategoryColor(entry.name)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* Upload trend area chart */}
        <ChartCard
          title="Upload Trend"
          subtitle="Monthly document uploads over time">
          {trendData.length === 0 ? (
            <div className="flex items-center justify-center h-48"
              style={{ color: "var(--text-muted)" }}>
              <p className="text-sm">Not enough data yet.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                  axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                  axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="uploads"
                  name="Uploads"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#trendGrad)"
                  dot={{ fill: "#6366f1", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#818cf8" }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* Category detail table */}
        <ChartCard
          title="Category Breakdown"
          subtitle="Detailed stats for each category">
          <div className="space-y-3">
            {categoryData.length === 0 ? (
              <p className="text-sm text-center py-8" style={{ color: "var(--text-muted)" }}>
                No documents yet.
              </p>
            ) : (
              categoryData.map(({ name, value }) => {
                const pct = analytics?.total ? Math.round((value / analytics.total) * 100) : 0;
                const color = getCategoryColor(name);
                return (
                  <div key={name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-white">{name}</span>
                      <span className="text-xs font-mono" style={{ color: "var(--text-muted)" }}>
                        {value} doc{value !== 1 ? "s" : ""} · {pct}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden"
                      style={{ background: "var(--border)" }}>
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}
