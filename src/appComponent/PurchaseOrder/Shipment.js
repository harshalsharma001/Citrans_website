import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import React from "react";
import { IoMdCloseCircle } from "react-icons/io";
import styles from "./Shipment.module.css";
import { Col, Form, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import { selectProducts } from "../../mockData";
import { useForm } from "react-hook-form";
import { validation } from "./validation";

export default function Shipment({ show, handleClose }) {
  const { t } = useTranslation();
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  const handelSubmit = (formData) => {};
  const handelIconClose = () => {
    handleClose();
    reset();
  };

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
          <IoMdCloseCircle onClick={handelIconClose} />
        </Modal.Header>
        <Form noValidate onSubmit={handleSubmit(handelSubmit)}>
          <Modal.Body>
            <div className={styles.shipmentWrapper}>
              <div className={styles.shipmentHeader}>{t("SHIPMENT")} 1</div>
              <Row className="">
                <Col lg={3} className="mb-4">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_BL_OR_BOOKING")}</Form.Label>
                    <Form.Control
                      {...register("BL_BOOKING", validation.BL_BOOKING)}
                      isInvalid={!!formState.errors.BL_BOOKING}
                      type="text"
                      placeholder={t("ENTER_BL_OR_BOOKING")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.BL_BOOKING?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_POL")}</Form.Label>
                    <Form.Control
                      {...register("POL", validation.POL)}
                      isInvalid={!!formState.errors.POL}
                      placeholder={t("ENTER_POL")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.POL?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_SHIPPING_LINE")}</Form.Label>
                    <Form.Control
                      {...register("SHIPPING_LINE", validation.SHIPPING_LINE)}
                      isInvalid={!!formState.errors.SHIPPING_LINE}
                      placeholder={t("ENTER_SHIPPING_LINE")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.SHIPPING_LINE?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_VESSEL")}</Form.Label>
                    <Form.Control
                      {...register("VESSEL", validation.VESSEL)}
                      isInvalid={!!formState.errors.VESSEL}
                      placeholder={t("ENTER_VESSEL")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.VESSEL?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
              <Row className="">
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_INVOICE_NUMBER")}</Form.Label>
                    <Form.Control
                      {...register("INVOICE_NUMBER", validation.INVOICE_NUMBER)}
                      isInvalid={!!formState.errors.INVOICE_NUMBER}
                      placeholder={t("ENTER_INVOICE_NUMBER")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.INVOICE_NUMBER?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ENTER_POD")}</Form.Label>
                    <Form.Control
                      {...register("POD", validation.POD)}
                      isInvalid={!!formState.errors.POD}
                      placeholder={t("ENTER_POD")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.POD?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SELECT_ETD_DATE")}</Form.Label>
                    <Form.Control
                      type="date"
                      {...register("ETD_DATE", validation.ETD_DATE)}
                      isInvalid={!!formState.errors.ETD_DATE}
                      placeholder={t("SELECT_ETD_DATE")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.ETD_DATE?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
              <Row className="">
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SELECT_ETA_DATE")}</Form.Label>
                    <Form.Control
                      type="date"
                      {...register("ETA_DATE", validation.ETA_DATE)}
                      isInvalid={!!formState.errors.ETA_DATE}
                      placeholder={t("SELECT_ETA_DATE")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.ETA_DATE?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={3} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SELECT_DELIVERY_DATE")}</Form.Label>
                    <Form.Control
                      type="date"
                      {...register("DELIVERY_DATE", validation.DELIVERY_DATE)}
                      isInvalid={!!formState.errors.DELIVERY_DATE}
                      placeholder={t("SELECT_DELIVERY_DATE")}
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
                    <Form.Control.Feedback type="invalid">
                      {t(formState.errors.DELIVERY_DATE?.message)}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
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
                      <Form.Select
                        style={{ height: "40px", marginTop: "12px" }}
                      >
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
            <Button
              type="submit"
              size="lg"
              variant="primary"
              // onClick={handleClose}
            >
              {t("SUBMIT")}
            </Button>
          </Modal.Footer>
        </Form>
      </div>
    </Modal>
  );
}
