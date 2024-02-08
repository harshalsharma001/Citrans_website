import React from "react";
import { useState } from "react";
import styles from "./PaymentDetail.module.css";
import TopHeader from "../TopHeader/TopHeader";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import InputGroup from "react-bootstrap/InputGroup";
import { useLocation } from "react-router-dom";

import { Form } from "react-bootstrap";

import { useTranslation } from "react-i18next";
import {
  ShippingClerks,
  companyOptions,
  verificationDeposits,
} from "../../mockData";

function CustomsDetail() {
  const { t } = useTranslation();

  const location = useLocation();

  const shipment_id = location.state.shipment_id;

  const arr = [
    t("ARR_0"),
    t("ARR_1"),
    t("ARR_2"),
    t("ARR_3"),
    t("ARR_4"),
    t("ARR_5"),
  ];
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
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
              <p
                className={styles.iconsClassReload}
                onClick={() => navigate("/customs")}
              >
                <Icon icon="ep:back" color="white" width="24" height="24" />
              </p>
            </div>
            <div className={styles.HeadingLabel}>
              <p>{t("PAYMENT_DETAIL")}</p>
            </div>
          </div>

          <div className={styles.billing}>
            <div className={styles.billingBox}>
              <div className="transportationFields">
                <Form>
                  <Row>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Control
                          type="text"
                          name="order"
                          placeholder={t("ENTER_DECLARATION_NO")}
                          autoComplete="off"
                          style={{ width: "100%", height: "50px" }}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Control
                          type="text"
                          name="order"
                          placeholder={t("ENTER_SETTLEMENT_NO")}
                          autoComplete="off"
                          style={{ width: "100%", height: "50px" }}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Control
                          type="text"
                          name="order"
                          placeholder={t("ENTER_IGRA_NO_OR_ROUTING_LETTER")}
                          autoComplete="off"
                          style={{ width: "100%", height: "50px" }}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={6} style={{ marginTop: "28px" }}>
                      <Form.Group>
                        <Form.Control
                          type="date"
                          name="order"
                          placeholder="Enter Estimated verification date"
                          autoComplete="off"
                          style={{
                            width: "100%",
                            height: "50px",
                            color: "#828282",
                          }}
                        />
                        {/* <img src={DateImg} height="18px" width="18px"></img> */}
                      </Form.Group>
                    </Col>

                    {/* <Col lg={6} style={{ height: "40px", marginTop: "25px" }}>
                      <Form.Group className="RadioInputSection">
                        <div className="RadioLabel">{t("VUSE")}</div>
                        <div className="RadioInputs">
                          <Form.Check
                            inline
                            label="YES"
                            type={"radio"}
                            id={`reverse-yes`}
                            name={`reverse`}
                          />
                          <Form.Check
                            checked={true}
                            inline
                            label="NO"
                            type={"radio"}
                            id={`reverse-no`}
                            name={`reverse`}
                          />
                        </div>
                      </Form.Group>
                    </Col> */}

                    {/* <Col lg={6} style={{ height: "40px", marginTop: "25px" }}>
                      <Form.Group className="RadioInputSection">
                        <div className="RadioLabel" style={{ width: "200px" }}>
                          {t("APPLY_CHASSIS_AND_CONTAINER_MAN")}...
                        </div>
                        <div className="RadioInputs">
                          <Form.Check
                            inline
                            label="YES"
                            type={"radio"}
                            id={`reverse-yes`}
                            name={`reverse`}
                          />
                          <Form.Check
                            checked={true}
                            inline
                            label="NO"
                            type={"radio"}
                            id={`reverse-no`}
                            name={`reverse`}
                          />
                        </div>
                      </Form.Group>
                    </Col> */}
                  </Row>
                </Form>
              </div>
              <Row xs={1} md={2}>
                <Col lg={6} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_DECLARATION_NO")}
                      style={{ height: "45px" }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_SETTLEMENT_NO")}
                      style={{ height: "45px" }}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_IGRA_NO")}
                      style={{ height: "45px" }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 1 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_0")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 2 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_1")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={6}>
                  <Form.Select>
                    <option value="" disabled selected>
                      {t("SELECT_VERIFICATION_DEPOSIT")}
                    </option>
                    {verificationDeposits.map((val) => {
                      return <option value={val.value}>{val.label}</option>;
                    })}
                  </Form.Select>
                </Col>

                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 3 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_2")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={6}>
                  <Form.Select>
                    <option value="" disabled selected>
                      {t("SELECT_SHIPPING_CLERL")}
                    </option>
                    {ShippingClerks.map((val) => {
                      return <option value={val.value}>{val.label}</option>;
                    })}
                  </Form.Select>
                </Col>
                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 4 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_3")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={6}>
                  <Form.Select>
                    <option value="" disabled selected>
                      {t("SELECT_CONSOLIDATING_COMPANY")}
                    </option>
                    {companyOptions.map((val) => {
                      return <option value={val.value}>{val.label}</option>;
                    })}
                  </Form.Select>
                </Col>
                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 5 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_4")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* BREAKDOWN 6 ============================================== */}
              <div className={styles.labels}>
                <p>{t("ARR_5")}</p>
              </div>

              <Row xs={1} md={2}>
                <Col lg={3} className="mb-3">
                  <InputGroup
                    style={{ backgroundColor: "#FFF", height: "52px" }}
                  >
                    <Form.Control
                      aria-label="Dollar amount (with dot and two decimal places)"
                      placeholder={t("ENTER_AMOUNT")}
                      style={{
                        flex: "1", // Allow input to take maximum width
                        height: "45px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "10px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                        border: "none", // Remove input border
                        boxShadow: "none", // Remove input shadow if any
                      }}
                    />
                    <div
                      className="border-end border-2 mx-2"
                      style={{
                        height: "35px",
                        backgroundColor: "#DDDDDD",
                        opacity: "0.5",
                        width: "0.5px",
                        margin: "auto",
                      }}
                    ></div>
                    <Form.Select
                      aria-label="Default select example"
                      className="border-0"
                      style={{
                        width: "10px",
                        paddingRight: "0.5rem",
                        flex: "0.5",
                      }}
                    >
                      <option>$</option>
                      <option value="1">₹</option>
                    </Form.Select>
                  </InputGroup>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_PIN")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_QUOTATION")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>

                <Col lg={3} className="mb-3">
                  <Form.Group>
                    <Form.Control
                      type="text"
                      placeholder={t("ENTER_INVOICE")}
                      style={{
                        height: "52px",
                        color: "#828282",
                        fontFamily: "Poppins",
                        fontSize: "13px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Stack direction="horizontal">
                <div className="ms-auto">
                  <Button
                    style={{
                      width: "250px",
                      height: "49px",
                      borderRadius: "5px",
                      border: "0.5px solid #3270A0",
                      background: "#3270A0",
                      color: "#FFF",
                    }}
                  >
                    {t("PAYMENT_NOW")}
                  </Button>
                </div>
              </Stack>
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

export default CustomsDetail;
