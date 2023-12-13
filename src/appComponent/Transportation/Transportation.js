import React from "react";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import styles from "./Transportation.module.css";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Transportation() {
  const { t } = useTranslation();
  const arr = [1, 2, 3, 4];
  const navigate = useNavigate();
  return (
    <section>
      <div>
        <TopHeader />
      </div>
      <div className="MainPageWrapper">
        <div>
          <Sidebar />
        </div>
        <div className="PageContent">
          <div className="PageContentHead">
            <h3>{t("TRANSPORTATION_LIST")}</h3>
          </div>
          <div className="ContentBody">
            {arr.map((item, index) => (
              <div key={index}>
                <div
                  onClick={() => navigate("/transportation-details")}
                  className={styles.transportCard}
                >
                  <div className={styles.transportCardHead}>
                    <h3>
                      {t("SHIPMENT")} {index + 1}
                    </h3>
                    <p>
                      {t("ORDER_ID")} : <span>CITNEW2233</span>
                    </p>
                    <p>
                      {t("APPLICANT_AREA")} : <span>Electronics</span>
                    </p>
                    <p>
                      {t("QUANTITY_UNIT")} : <span>55 kg</span>
                    </p>
                    <p>
                      {t("ORDER_NUMBER")} : <span>56254562RNEW</span>
                    </p>
                  </div>
                  <div className={`${styles.transportCardHead}`}>
                    <p>
                      {t("TYPE_OF_ORDER")} : <span>Laptop</span>
                    </p>
                    <p>
                      {t("ORDER_STATUS")} :{" "}
                      {item == 1 || item == 4 ? (
                        <span className={styles.orderStatusPending}>
                          Pending
                        </span>
                      ) : (
                        <span className={styles.orderStatusComplete}>
                          Complete
                        </span>
                      )}
                    </p>
                    <p>
                      {t("ORDER_AMOUNT")} : <span>$150.00</span>
                    </p>
                    <p>
                      {t("ARRIVING_DATE")} : <span>12/08/2023</span>
                    </p>
                  </div>
                </div>
                {index !== arr.length - 1 ? (
                  <div className={styles.divider}></div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </section>
  );
}
