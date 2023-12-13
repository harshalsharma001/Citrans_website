import React from "react";
import styles from "./Traffic.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import IconComplete from "../../Assests/Images/IconComplete.svg";
import IconPending from "../../Assests/Images/IconPending.svg";
import { Form, Col, Row } from "react-bootstrap";
import { Stack } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { useTranslation } from "react-i18next";

function TrafficList() {
  const { t } = useTranslation();
  const arr = [1, 2, 3, 4, 5];
  const sortingCategory = ["order number", "container", "material easily"];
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
            <h3>{t("TRAFFIC_LIST")}</h3>
          </div>
          <Row>
            <Col xs={12} sm={4} md={6} lg={3}>
              <Form.Group className={styles.LoginInput}>
                <Form.Label>{t("CATEGORY")}</Form.Label>
                <Form.Control as="select" name="day">
                  <option value="">{t("SELECT_CATEGORY")}</option>
                  {sortingCategory.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </Form.Control>
                <Icon
                  icon="material-symbols:category-outline"
                  // color="rgba(130, 130, 130, 0.8509803921568627)"
                  width="22"
                  height="22"
                  // vFlip={true}
                />
              </Form.Group>
            </Col>
            <Col xs={12} sm={4} md={6} lg={3}>
              <Form.Group className={styles.LoginInput}>
                <Form.Label>{t("ARRIVING_DATE")}</Form.Label>
                <Form.Control
                  type="date"
                  name="product"
                  placeholder="Start date"
                />
              </Form.Group>
            </Col>
            <Col xs={12} sm={4} md={6} lg={3}>
              <Form.Group className={styles.LoginInput}>
                <Form.Label>{t("CLOSING_DATE")}</Form.Label>
                <Form.Control
                  type="date"
                  name="product"
                  placeholder="Start date"
                />
              </Form.Group>
            </Col>
            <Col xs={12} sm={4} md={6} lg={3}>
              <Button
                style={{
                  backgroundColor: "#3270a0",
                  borderColor: "#3270a0",

                  marginTop: "10%",
                  fontSize: "15px",
                  width: "100%",
                }}
              >
                {t("APPLY_SORTING")}
              </Button>
            </Col>
          </Row>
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
                    <p>
                      {t("ORDER_NUMBER")} : <span>56254562RNEW</span>
                    </p>
                    <p>
                      {t("CLOSING_DATE")} : <span>13/12/23</span>
                    </p>
                    <p>
                      {t("ARRIVING_DATE")} : <span>12/11/23</span>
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

                    <div className={styles.iconsClass}>
                      {item == 1 || item == 2 ? (
                        <p onClick={() => navigate("/traffic-detail")}>
                          <img
                            src={IconPending}
                            width="40px"
                            height="40px"
                          ></img>
                        </p>
                      ) : (
                        <p onClick={() => navigate("/traffic-detail")}>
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
  );
}

export default TrafficList;
