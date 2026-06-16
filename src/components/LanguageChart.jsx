import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartPie } from "lucide-react";


function LanguageChart({ repos }) {
  const languageCount = {};

  repos.forEach((repo) => {
    if (!repo.language) return;

    languageCount[repo.language] =
      (languageCount[repo.language] || 0) + 1;
  });

  let chartData = Object.entries(languageCount)
    .map(([name, value]) => ({
      name,
      value,
    }))
    .sort((a, b) => b.value - a.value);

  if (chartData.length > 5) {
    const topFive = chartData.slice(0, 5);

    const otherValue = chartData
      .slice(5)
      .reduce(
        (sum, item) =>
          sum + item.value,
        0
      );

    chartData = [
      ...topFive,
      {
        name: "Other",
        value: otherValue,
      },
    ];
  }

  const total = chartData.reduce(
    (sum, item) =>
      sum + item.value,
    0
  );

  const COLORS = [
    "#3b82f6",
    "#eab308",
    "#f97316",
    "#06b6d4",
    "#8b5cf6",
    "#64748b",
  ];

  return (
    <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-6 h-full hover:scale-105
transition-all
duration-300">
      <div className="flex items-center gap-3 mb-6">
  <ChartPie
    size={28}
    className="text-sky-600"
  />

  <h2 className="text-2xl font-bold">
    Language Analytics
  </h2>
</div>

      {/* DONUT */}

      <div className="h-65 mb-8">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={125}
              innerRadius={60}
              paddingAngle={2}
            >
              {chartData.map(
                (_, index) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                          COLORS.length
                      ]
                    }
                  />
                )
              )}
            </Pie>

            <Tooltip />

            {/* CENTER LABEL */}

            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-white text-xl font-bold"
            >
              {chartData.length}
            </text>

            <text
              x="50%"
              y="58%"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-zinc-400 text-sm"
            >
              Languages
            </text>

          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* PROGRESS BARS */}

      <div className="space-y-5">

        {chartData.map(
          (item, index) => {
            const percentage =
              (
                (item.value /
                  total) *
                100
              ).toFixed(0);

            return (
              <div key={item.name}>

                <div
                  className="
                    flex
                    justify-between
                    items-center
                    mb-2
                  "
                >
                  <div className="flex items-center gap-3">

                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor:
                          COLORS[
                            index %
                              COLORS.length
                          ],
                      }}
                    />

                    <span className="font-medium">
                      {item.name}
                    </span>

                  </div>

                  <span className="font-bold text-white text-xl">
                    {percentage}%
                  </span>
                </div>

                <div
                  className="
                    w-full
                    h-3
                    bg-zinc-800
                    rounded-full
                    overflow-hidden
                  "
                >
                  <div
                    className="
                      h-full
                      rounded-full
                      transition-all
                      duration-700
                    "
                    style={{
                      width: `${percentage}%`,
                      backgroundColor:
                        COLORS[
                          index %
                            COLORS.length
                        ],
                    }}
                  />
                </div>

              </div>
            );
          }
        )}

      </div>
    </div>
  );
}

export default LanguageChart;