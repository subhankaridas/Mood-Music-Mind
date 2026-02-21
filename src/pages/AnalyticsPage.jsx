import React, { useEffect, useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function AnalyticsPage() {

  const [chartData, setChartData] = useState([]);

  useEffect(() => {

    const history =
      JSON.parse(localStorage.getItem("history")) || [];

    const moodCount = {
      Happy: 0,
      Sad: 0,
      Focus: 0,
      Relax: 0,
      Angry: 0
    };

    history.forEach((item) => {
      if (moodCount[item.mood] !== undefined) {
        moodCount[item.mood]++;
      }
    });

    const formattedData = Object.keys(moodCount).map((mood) => ({
      mood,
      count: moodCount[mood]
    }));

    setChartData(formattedData);

  }, []);

  return (
    <div style={{ width: "100%", height: 300, marginTop: "30px" }}>

      <h2>Mood Analytics</h2>

      <ResponsiveContainer>
        <BarChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="mood" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}

export default AnalyticsPage;
