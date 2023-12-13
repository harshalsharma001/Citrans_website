import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import React from "react";
import { IoMdCloseCircle } from "react-icons/io";
import styles from "./Shipment.module.css";
import { Col, Form, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import { selectProducts } from "../../mockData";

export default function Shipment({ show, handleClose }) {
  const { t } = useTranslation();

  let array1 = [
    t("ENTER_BL_OR_BOOKING"),
    t("ENTER_POD"),
    t("ENTER_POL"),
    t("ENTER_SHIPPING_LINE"),
  ];
  let array2 = [
    t("ENTER_VESSEL"),
    t("ENTER_INVOICE_NUMBER"),
    t("ENTER_POD"),
    t("SELECT_ETD_DATE"),
  ];
  let array3 = [t("SELECT_ETA_DATE"), t("SELECT_DELIVERY_DATE")];

  let array4 = [
    t("ENTER_CONTAINER_NUMBER"),
    t("ENTER_BATCH_NUMBER"),
    `${t("ENTER")} ${t("LOCATION")}`,
  ];

  return (
    <Modal size="lg" show={show} onHide={handleClose}>
      <div className="ShipmentPopup">
        <Modal.Header>
          <Modal.Title>{t("NUMBER_OF_SHIPMENT")}</Modal.Title>
          <IoMdCloseCircle onClick={handleClose} />
        </Modal.Header>
        <Modal.Body>
          <div className={styles.shipmentWrapper}>
            <div className={styles.shipmentHeader}>{t("SHIPMENT")} 1</div>
            <Row className="">
              {array1.map((val) => {
                return (
                  <Col lg={3} className="mb-3">
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder={val}
                        style={{
                          height: "45px",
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
                );
              })}
            </Row>
            <Row className="">
              {array2.map((val) => {
                return (
                  <Col lg={3} className="mb-3">
                    <Form.Group>
                      <Form.Control
                        type={val === t("SELECT_ETD_DATE") ? "date" : "text"}
                        placeholder={val}
                        style={{
                          height: "45px",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                    </Form.Group>
                  </Col>
                );
              })}
            </Row>
            <Row className="">
              {array3.map((val) => {
                return (
                  <Col lg={3} className="mb-3">
                    <Form.Group>
                      <Form.Control
                        type="date"
                        placeholder={val}
                        style={{
                          height: "45px",
                          color: "#828282s",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                    </Form.Group>
                  </Col>
                );
              })}
            </Row>
            <hr />
            <div className={styles.addContainerSection}>
              <Button>Add Container</Button>
            </div>
            <Row className="mb-3">
              {array4.map((val) => {
                return (
                  <Col lg={val === "Enter Location" ? 6 : 3} className="mb-3">
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder={val}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "12px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                    </Form.Group>
                  </Col>
                );
              })}
            </Row>
            <div className={styles.shipmentProduct}>
              <div>
                <div className={styles.productCount}>{t("PRODUCT")}</div>
                <div className={styles.productCountsdd}>
                  <Form.Group className="LoginInputs">
                    <Form.Select style={{ height: "40px", marginTop: "12px" }}>
                      <option value="" disabled selected>
                        {`${t("Select")} ${t("PRODUCT")}`}
                      </option>
                      {selectProducts.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                  </Form.Group>
                </div>
              </div>
              <div className={styles.quantityWrapper}>
                <div className={styles.productQuantity}>
                  {t("PRODUCT")} 1 ({t("QUANTITY")})
                </div>
                <Form.Group>
                  <Form.Control
                    type="text"
                    placeholder={"20 kg"}
                    style={{
                      height: "40px",
                      width: "150px",
                      color: "#828282",
                      fontFamily: "Poppins",
                      fontSize: "15px",
                      fontStyle: "normal",
                      fontWeight: "400",
                      lineHeight: "normal",
                      marginTop: "12px",
                    }}
                  />
                </Form.Group>
              </div>
              <div className={styles.subQuantityWrapper}>
                <div className={styles.productQuantity}>
                  {t("PRODUCT")} 1 ({t("BALANCE")})
                </div>
                <div>5 Kg</div>
              </div>
              <div className={styles.deleteWrapper}>
                <p className={styles.iconsClassDelete}>
                  <Icon
                    icon="fluent:delete-12-filled"
                    color="red"
                    width="24"
                    height="24"
                    onClick={() => null}
                  />
                </p>
              </div>
            </div>
            <div className={styles.subShipmentProduct}>
              <Row lg={4}>
                <Col style={{ width: "31.3%" }}>
                  <div className={styles.productCount}>{t("PRODUCT")} 2</div>
                </Col>
                <Col>
                  <div>
                    <Form.Group>
                      <Form.Control
                        type="text"
                        placeholder={t("ENTER_QUANTITY")}
                        style={{
                          height: "40px",
                          width: "150px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "15px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                    </Form.Group>
                  </div>
                </Col>
              </Row>
            </div>
            <div className={styles.addMoreSection}>
              <Button>Add More</Button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className={styles.shipmentFooter}>
          <Button variant="secondary" onClick={handleClose} size="lg">
            {t("CLOSE")}
          </Button>
          <Button size="lg" variant="primary" onClick={handleClose}>
            {t("SUBMIT")}
          </Button>
        </Modal.Footer>
      </div>
    </Modal>
  );
}
