import * as React from "react";
import { BarChart } from "@mui/x-charts/BarChart";
import { ThemeContext } from "../../context/ThemeContext";

const chartSetting = {
  yAxis: [
    {
      disableTicks: true,
      disableLine: true,
      width: 65,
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
    "& .MuiChartsAxis-bottom .MuiChartsAxis-line": {
      stroke: "#525256",
    },
    "& .MuiChartsAxis-bottom .MuiChartsAxis-tick": {
      stroke: "#525256",
    },
    "& .MuiBarElement-root": {
      maxWidth: 18,
    },
  },
  height: 300,
};

export function valueFormatter(value) {
  return `${value}mm`;
}

export default function BarsDataset(props) {
  const { dataset } = props;
  const { theme } = React.useContext(ThemeContext);

  const expensesSeries = dataset.series.map((item) =>
    item.dataKey === "amountLastWeek" ? { ...item, color: theme.color } : item
  );

  return (
    <BarChart
      dataset={dataset.data}
      xAxis={[
        {
          scaleType: "band",
          dataKey: dataset.dataKey,
          disableTicks: false,
          disableLine: false,
          categoryGapRatio: 0.6,
          barGapRatio: 0.15,
        },
      ]}
      series={expensesSeries}
      {...chartSetting}
    />
  );
}