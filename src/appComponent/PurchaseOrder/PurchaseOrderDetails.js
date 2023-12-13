import React, { useState } from "react";
import Footer from "../Footer/Footer";
import styles from "./PurchaseOrderDetails.module.css";
import TopHeader from "../TopHeader/TopHeader";
import { Icon } from "@iconify/react";
import { Container, Row, Form, Col, Button } from "react-bootstrap";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import ShippingMethod from "./ShippingMethod";
import Shipment from "./Shipment";

import { useTranslation } from "react-i18next";

export default function PurchaseOrderDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showshiping, setshowshiping] = useState(false);
  const [showshipment, setshowShipment] = useState(false);
  const [selectMethods, setSelectMethods] = useState(["Sea"]);
  const handleMethodClose = () => setshowshiping(false);
  const handleShipmentClose = () => setshowShipment(false);
  const handleShow = () => setshowshiping(true);
  const handleShipmentShow = () => setshowShipment(true);
  const [shipmentCount, setshipmentCount] = useState(3);

  const NumberSvgImage = ({ number }) => {
    // Convert the number to a string
    const numberString = number.toString();

    // Define SVG dimensions and styling
    const svgWidth = 50;
    const svgHeight = 30;
    const textStyle = {
      fontFamily: "Poppins",
      fontSize: "20px",
      fill: "black",
      textAnchor: "middle",
      dominantBaseline: "middle",
    };

    return (
      <svg
        width={svgWidth}
        height={svgHeight}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Example rectangle background */}
        {/* <rect width="100%" height="100%" fill="white" /> */}

        {/* Text element with the number */}
        <text x="50%" y="50%" style={textStyle}>
          {numberString}
        </text>
      </svg>
    );
  };

  return (
    <>
      <section>
        <div>
          <TopHeader />
        </div>
        <div className={styles.OrderDetailsWrapper}>
          <Container>
            <Row>
              <div className={styles.OrderDetailsSection}>
                <div className={styles.BackToList}>
                  <span className={styles.backSection}>
                    <IoArrowBackCircleSharp
                      onClick={() => {
                        navigate(-1);
                      }}
                    />
                    <span
                      className={styles.headerText}
                      onClick={() => {
                        navigate(-1);
                      }}
                    >
                      {t("PURCHASE_ORDER_DETAILS")}
                    </span>
                  </span>
                </div>

                <div className={styles.OrderDetails}>
                  <h5 className={styles.OrderDetailsHeader}>
                    {t("PURCHASE_ORDER_DETAILS")}
                  </h5>
                  <div className={styles.headerSection}>
                    <div className={styles.listHeader}>
                      <h6 className={styles.subHeader}>
                        {t("MINDIII_SYATEMS_PVT._LTD")}.
                      </h6>
                      <p>
                        {t("APPLICANT_AREA")} : <span>Electronics</span>
                      </p>
                      {/* <p>
                        {t("QUANTITY_UNIT")} : <span>50 kg</span>
                      </p> */}
                      <p>
                        {t("TYPE_OF_ORDER")} : <span>Laptop</span>
                      </p>
                      <p>
                        {t("CURRENCY_OF_THE_ORDER")} : <span>Dollars</span>
                      </p>
                    </div>
                    <div className={styles.pendingWrapper}>
                      {/* <div>
                        <span className={styles.pending}>{t("Pending")}</span>
                      </div> */}
                      <div className={styles.iconsClass}>
                        <p className={styles.iconsClassEdit}>
                          <Icon
                            icon="ic:round-edit"
                            color="#626262"
                            width="20"
                            height="20"
                          />
                        </p>
                        <p className={styles.iconsClassDelete}>
                          <Icon
                            icon="ic:baseline-delete"
                            color="red"
                            width="20"
                            height="20"
                          />
                        </p>
                      </div>
                      <div className={styles.orderAmount}>$150.00</div>
                    </div>
                  </div>
                  <hr />
                  <h5 className={styles.inventorySectionHead}>
                    {t("INVENTORY_INFO")}
                  </h5>
                  <div className={styles.inventorySectionTop}>
                    {/* <div className={styles.inventorySection}>
                      <span className={styles.infoPoints}>
                        {t("VARIATIONS_OF_PASSAGES")}
                      </span>
                      <span>{t("VARIATIONS_OF_PASSAGES")}</span>
                    </div>
                    <div className={styles.inventorySubSection}>
                      <span className={styles.infoPoints}>
                        {t("VARIATIONS_OF_PASSAGES")}
                      </span>
                    </div> */}
                    <Row>
                      <Col>
                        <div className={styles.productTitle}>Product Name</div>
                        <div className={styles.productValue}>Laptop</div>
                      </Col>
                      <Col>
                        <div className={styles.productTitle}>
                          Product quantity
                        </div>
                        <div className={styles.productValue}>10 Unit</div>
                      </Col>
                      <Col>
                        <div className={styles.productTitle}>
                          Per unit price
                        </div>
                        <div className={styles.productValue}>$15.00</div>
                      </Col>
                      <hr />
                    </Row>
                    <Row>
                      <Col>
                        <div className={styles.productTitle}>Product Name</div>
                        <div className={styles.productValue}>Rice</div>
                      </Col>
                      <Col>
                        <div className={styles.productTitle}>
                          Product quantity
                        </div>
                        <div className={styles.productValue}>25 Kg</div>
                      </Col>
                      <Col>
                        <div className={styles.productTitle}>
                          Per unit price
                        </div>
                        <div className={styles.productValue}>$2.00</div>
                      </Col>
                    </Row>
                  </div>
                  <div className={styles.SuppliersInfoTop}>
                    <h5 className={styles.SuppliersInfoHeader}>
                      {t("SUPPLIER_INFO")}
                    </h5>
                    <div className={styles.SuppliersInfo}>
                      <span>Adam smith</span>
                      {/* <span>Christopher taylor</span>
                      <span>Arthur brown</span> */}
                    </div>
                  </div>
                  <div className={styles.OrderTypeTop}>
                    <h5 className={styles.OrderTypeHeader}>
                      {t("ORDER_TYPE")}
                    </h5>
                    <div className={styles.OrderType}>
                      <span className={styles.orderComplete}>
                        {t("COMPLETE")}
                      </span>
                      <span className={styles.orderSplit}>{t("Split")}</span>
                    </div>
                  </div>
                  <div className={styles.variationSectionTop}>
                    <div className={styles.variationSectionContainer}>
                      <div className={styles.variationSection}>
                        <div>
                          <h6 className={styles.variationSubtitle}>
                            {t("VARIATIONS_OF_PASSAGES")}
                          </h6>
                          <p>
                            {t("QUANTITY")} : <span>40 kg</span>
                          </p>
                          <p>
                            {t("TOTAL_PRICE")} : <span>$355.00</span>
                          </p>
                        </div>
                        <div>
                          <p>
                            {t("PER_UNIT_PRICE")} : <span>$25.00</span>
                          </p>
                        </div>
                      </div>
                      <hr />
                      <div className={styles.InputSection}>
                        <div className="InputSectionField">
                          <Row>
                            <Col lg={6}>
                              <Form.Group
                                className="LoginInput"
                                onClick={() => handleShow()}
                              >
                                <p>
                                  {selectMethods.length === 0
                                    ? "Select Shipping Method"
                                    : selectMethods.join(", ")}
                                </p>
                                <Icon
                                  icon="bxs:up-arrow"
                                  color="rgba(130, 130, 130, 0.8509803921568627)"
                                  width="18"
                                  height="18"
                                  vFlip={true}
                                  onClick={() => handleShow()}
                                />
                              </Form.Group>
                            </Col>
                            <Col lg={6}>
                              <Form.Group className="LoginInput">
                                <Form.Control
                                  type="number"
                                  min={0}
                                  value={shipmentCount}
                                  onChange={(e) =>
                                    setshipmentCount(e.target.value)
                                  }
                                  name="quantity"
                                  placeholder={t("ENTER_NUMBER_OF_SHIPMENT")}
                                  autoComplete="off"
                                />
                                {/* <NumberSvgImage
                                  number={shipmentCount ? shipmentCount : 3}
                                /> */}
                                {/* <Icon
                                  icon="tabler:number-3"
                                  color="black"
                                  width="18"
                                  height="18"
                                  vFlip={true}
                                /> */}
                              </Form.Group>
                            </Col>
                          </Row>
                        </div>
                      </div>
                      <div className={styles.shipmentType}>
                        <span
                          className={styles.selectShipment}
                          onClick={() => handleShipmentShow()}
                        >
                          {t("SHIPMENT")} 1
                        </span>
                        <span className={styles.shipmentOption}>
                          {t("SHIPMENT")} 2
                        </span>
                        <span className={styles.shipmentOption}>
                          {t("SHIPMENT")} 3
                        </span>
                      </div>
                      <div className={styles.submitSection}>
                        <Button className={styles.submitButton}>
                          {t("SUBMIT")}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Row>
          </Container>
        </div>
        <div>
          <Footer />
        </div>
      </section>
      <ShippingMethod
        show={showshiping}
        handleClose={handleMethodClose}
        selectMethods={selectMethods}
        setSelectMethods={setSelectMethods}
      />
      <Shipment show={showshipment} handleClose={handleShipmentClose} />
    </>
  );
}
