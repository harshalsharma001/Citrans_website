import React from "react";
import styles from "./Dashboard.module.css";
import { Bar } from "react-chartjs-2";
import Chart from "chart.js/auto";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";

function BarChart() {
  const { t } = useTranslation();

  const [innerWidth, setInnerWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setInnerWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
  }, []);

  const getBarThickness = () => {
    if (innerWidth <= 465) {
      return 10;
    } else {
      return 35;
    }
  };

  const getFontSize = () => {
    if (innerWidth < 344) {
      return 8;
    } else if (innerWidth <= 465) {
      return 9;
    } else {
      return 16;
    }
  };

  const data = {
    labels: [
      t("CHARTLABEL_0"),
      t("CHARTLABEL_1"),
      t("CHARTLABEL_2"),
      t("CHARTLABEL_3"),
      t("CHARTLABEL_4"),
      t("CHARTLABEL_5"),
      t("CHARTLABEL_6"),
    ],
    datasets: [
      {
        label: "Sample Bar Chart",
        data: [12, 19, 3, 5, 2, 3, 5],
        backgroundColor: "#3270A0",
        borderColor: "#3270A0",
        borderWidth: 1,
        barThickness: getBarThickness(),
      },
    ],
  };

  return (
    <div>
      <div className={styles.barGraph}>
        <p
          style={{
            color: "#000",
            fontFamily: "Poppins",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: "normal",
          }}
        >
          {t("WEEK")}
        </p>
        <p
          style={{
            color: "#828282",
            fontFamily: "Poppins",
            fontSize: "16px",
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: "normal",
          }}
        >
          12 {t("SUPPLIERS")} - 2 {t("AUTHORIZED_PERSON")}
        </p>
        <Bar
          data={data}
          options={{
            plugins: {
              tooltip: {
                enabled: true,
              },
              legend: {
                display: false,
              },
            },
            scales: {
              x: {
                grid: {
                  display: false,
                },
                ticks: {
                  color: "#828282",
                  font: {
                    size: getFontSize(),
                  },
                },
              },
              y: {
                grid: {
                  display: false,
                },
                ticks: {
                  color: "#828282",
                },
              },
            },
          }}
        />
      </div>
    </div>
  );
}

export default BarChart;
