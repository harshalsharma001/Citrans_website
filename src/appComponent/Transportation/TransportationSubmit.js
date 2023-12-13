import React from "react";
import TopHeader from "../TopHeader/TopHeader";
import styles from "./TransportationSubmit.module.css";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { Button, Col, Form, Row } from "react-bootstrap";
import PhoneInput from "react-phone-input-2";
import {
  companyOptions,
  driverNames,
  locations,
  receiverNames,
} from "../../mockData";

import { useTranslation } from "react-i18next";

export default function TransportationSubmit() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  return (
    <section>
      <div>
        <TopHeader />
      </div>

      <div className={styles.mainBox}>
        <div className={styles.innerBox}>
          <div className={styles.heading}>
            <div className={styles.iconsClass}>
              <p className={styles.iconsClassBack} onClick={() => navigate(-1)}>
                <Icon icon="ep:back" color="white" width="24" height="24" />
              </p>
            </div>
            <div className={styles.HeadingLabel}>
              <p>{t("TRANSPORTATION_DETAILS")}</p>
            </div>
          </div>
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionContainer}>
              <div className="transportationFields">
                <Row>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Select>
                        <option value="" disabled selected>
                          {t("SELECT_COMPANY_NAME")}
                        </option>
                        {companyOptions.map((val) => {
                          return <option value={val.value}>{val.label}</option>;
                        })}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <PhoneInput
                        country={"us"}
                        // value={phone}
                        placeholder={t("ENTER_TELEPHONE_NO")}
                        onChange={(phone) => console.log({ phone })}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Select>
                        <option value="" disabled selected>
                          {t("SELECT_DRIVER_NAME")}
                        </option>
                        {driverNames.map((val) => {
                          return <option value={val.value}>{val.label}</option>;
                        })}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <PhoneInput
                        country={"in"}
                        // value={phone}
                        placeholder={t("ENTER_TELEPHONE_NO")}
                        onChange={(phone) => console.log({ phone })}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Control
                        type="text"
                        name="order"
                        placeholder={t("ENTER_VEHICLE_LICENSE_PLATE")}
                        autoComplete="off"
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Control
                        type="text"
                        name="order"
                        placeholder={t("ENTER_VEHICLE_LABEL")}
                        autoComplete="off"
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6} style={{ marginTop: "5px" }}>
                    <Form.Group>
                      <Form.Control
                        type="date"
                        name="order"
                        placeholder={t("SELECT_DELIVERY_DATE")}
                        autoComplete="off"
                        style={{ height: "50px", color: "#828282" }}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Select>
                        <option value="" disabled selected>
                          {t("SELECT_RECEIVER_NAME")}
                        </option>
                        {receiverNames.map((val) => {
                          return <option value={val.value}>{val.label}</option>;
                        })}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Select>
                        <option value="" disabled selected>
                          {t("SELECT_LOCATION")}
                        </option>
                        {locations.map((val) => {
                          return <option value={val.value}>{val.label}</option>;
                        })}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                  <div className="transportationButton">
                    <Button onClick={() => navigate(-1)}>{t("SUBMIT")}</Button>
                  </div>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </section>
  );
}
