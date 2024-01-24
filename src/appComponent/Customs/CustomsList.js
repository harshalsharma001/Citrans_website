import React, { useEffect, useState } from "react";
import styles from "./CustomsList.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import IconComplete from "../../Assests/Images/IconComplete.svg";
import IconPending from "../../Assests/Images/IconPending.svg";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import CitransApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Loader from "../../Common/LoadingSpinner";

function CustomsList() {
  const { t } = useTranslation();
  const userDetail = useSelector((state) => state.user.currentUser);
  const [isLoading, setIsLoading] = useState(false);
  const [customList, setCustomList] = useState();

  useEffect(() => {
    getCustomList();
  }, []);

  const getCustomList = () => {
    setIsLoading(true);
    const response = CitransApi.getCustomList(userDetail.token);
    response.then((res) => {
      if (res.code === STATUS_CODES.SUCCESS) {
        setCustomList(res.data.customsList);
        setIsLoading(false);
      } else {
        setIsLoading(false);
      }
    });
  };

  const arr = [1, 2, 3, 4, 5];
  const navigate = useNavigate();
  return (
    <>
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
              <h3>{t("CUSTOM_LIST")}</h3>
            </div>
            <div className="ContentBody">
              {arr.map((item, index) => (
                <div key={index}>
                  <div className={styles.suppliersCard}>
                    <div className={styles.suppliersCardHead}>
                      <h3>
                        {t("SHIPMENT")} {index + 1}
                      </h3>
                      <p>
                        {t("ORDER_ID")} : <span>CITNEW2233</span>
                      </p>
                      <p>
                        {t("APPLICANT_AREA")} : <span>Electronics</span>
                      </p>
                      {/* <p>
                      {t("QUANTITY_UNIT")} : <span>55 kg</span>
                    </p> */}
                      <p>
                        {t("ORDER_NUMBER")} : <span>56254562RNEW</span>
                      </p>
                    </div>

                    <div className={`${styles.suppliersCardHead}`}>
                      <p>
                        {t("TYPE_OF_ORDER")} : <span>Laptop</span>
                      </p>
                      <p>
                        {t("ORDER_STATUS")} :{" "}
                        {item == 1 || item == 2 ? (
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
                        {t("ARRIVING_DATE")} : <span>12/11/23</span>
                      </p>
                      <div className={styles.iconsClass}>
                        {item == 1 || item == 2 ? (
                          <p onClick={() => navigate("/customs-detail")}>
                            <img
                              src={IconPending}
                              width="40px"
                              height="40px"
                            ></img>
                          </p>
                        ) : (
                          <p onClick={() => navigate("/customs-detail")}>
                            <img
                              src={IconComplete}
                              width="40px"
                              height="40px"
                            ></img>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  {index !== arr.length - 1 ? (
                    <div className={styles.devider}></div>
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
      {isLoading && <Loader />}
    </>
  );
}

export default CustomsList;
