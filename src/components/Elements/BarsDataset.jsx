
import { BarChart } from "@mui/x-charts/BarChart";
import * as React from "react";
import { ThemeContext } from "../../context/themeContext";

const chartSetting = {
  height: 300,
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 50,
    },
  ],
  grid: {
    horizontal: true,
  },
  sx: {
    "& .MuiChartsAxis-left .MuiChartsAxis-tickLabel": {
      fill: "#9F9F9F",
    },
    "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
      fill: "#9F9F9F",
    },
  },
};

export function valueFormatter(value) {
  return `$${value}`;
}

export default function BarsDataset(props) {
  // Bisa menerima props data maupun dataset
  const chartData = props.data || props.dataset;

  const { theme } = React.useContext(ThemeContext);

  // Mencegah error jika data belum tersedia
  if (
    !chartData ||
    !chartData.data ||
    !Array.isArray(chartData.series)
  ) {
    return null;
  }

  const expensesSeries = chartData.series.map((item) => ({
    ...item,
    ...(item.dataKey === "amountLastWeek"
      ? { color: theme.color }
      : {}),
    valueFormatter,
  }));

  return (
    <BarChart
      dataset={chartData.data}
      xAxis={[
        {
          dataKey: chartData.dataKey,
          categoryGapRatio: 0.5,
        },
      ]}
      series={expensesSeries}
      {...chartSetting}
    />
  );
}
