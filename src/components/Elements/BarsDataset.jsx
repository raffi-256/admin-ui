
import { BarChart } from "@mui/x-charts/BarChart";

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
  const { data } = props;

  return (
    <BarChart
      dataset={data.data}
      xAxis={[{ dataKey: data.dataKey, categoryGapRatio: 0.5 }]}
      series={data.series.map((item) => ({
        ...item,
        valueFormatter,
      }))}
      {...chartSetting}
    />
  );
}
