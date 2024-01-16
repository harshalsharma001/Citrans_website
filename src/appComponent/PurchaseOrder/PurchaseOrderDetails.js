import React, { useContext, useEffect, useState } from "react";
import Footer from "../Footer/Footer";
import styles from "./PurchaseOrderDetails.module.css";
import TopHeader from "../TopHeader/TopHeader";
import { Icon } from "@iconify/react";
import { Container, Row, Form, Col, Button } from "react-bootstrap";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import ShippingMethod from "./ShippingMethod";
import Shipment from "./Shipment";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import CitransApi from "../../helpers/Api";
import Toster from "../../Utils/Toster";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { LanguageContext } from "../../Context/LanguageContext";

import Loader from "../../Common/LoadingSpinner";
import { STATUS_MSG } from "../../Utils/StatusMsg";

export default function PurchaseOrderDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const order_id = location.state.orderid;

  const isAuthenticated = useSelector((state) => state.user.userToken);

  const { purchaseOrderList, setPurchaseOrderList, setPurchaseOrder_isedit } =
    useContext(LanguageContext);

  const dispatch = useDispatch();
  const { t } = useTranslation();

  const [showshiping, setshowshiping] = useState(false);
  const [showshipment, setshowShipment] = useState(false);
  const [selectMethods, setSelectMethods] = useState(["Sea"]);
  const handleMethodClose = () => setshowshiping(false);
  const handleShipmentClose = () => setshowShipment(false);
  const handleShow = () => setshowshiping(true);
  const handleShipmentShow = () => setshowShipment(true);
  const [shipmentCount, setshipmentCount] = useState(3);
  const [isloading, setIsloading] = useState(false);

  const getOrderDetail = () => {
    let res = CitransApi.getSingleOrderDetails(isAuthenticated, order_id);

    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setPurchaseOrderList(data.data);
        setPurchaseOrder_isedit(1);
      }
    });
  };

  useEffect(() => {
    getOrderDetail();
  }, []);

  const handleDeleteOrder = () => {
    setIsloading(true);
    let res = CitransApi.deleteOrderDetails(isAuthenticated, order_id);

    res.then((response) => {
      setIsloading(false);
      const ResponseCode = STATUS_MSG[response.data?.code];
      if (
        response.code == STATUS_CODES.INVALID_TOKEN ||
        response.data?.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        if (response.code === STATUS_CODES.SUCCESS) {
          Toster(t("ORDER_DELETED"), "success");
          navigate("/purchase");
        } else {
          if (
            response.code == STATUS_CODES.VALIDATION_ERROR ||
            response.data.code == STATUS_CODES.VALIDATION_ERROR
          ) {
            Toster(response.data.message, "error");
          } else {
            Toster(t(ResponseCode), "error");
          }
        }
      }
    });
  };

  const handleUpdateOrder = () => {
    setPurchaseOrder_isedit(1);
    navigate("/purchase-order");
  };

  return (
    <>
      {isloading ? <Loader /> : null}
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
                        {purchaseOrderList?.registered_user_company}.
                      </h6>
                      <p>
                        {t("APPLICANT_AREA")} :{" "}
                        <span>
                          {purchaseOrderList?.meta_applicant_area_desc}
                        </span>
                      </p>
                      {/* <p>
                        {t("QUANTITY_UNIT")} : <span>50 kg</span>
                      </p> */}
                      <p>
                        {t("TYPE_OF_ORDER")} :{" "}
                        <span>
                          {purchaseOrderList?.meta_type_of_order_desc}
                        </span>
                      </p>
                      <p>
                        {t("CURRENCY_OF_THE_ORDER")} :{" "}
                        <span>
                          {purchaseOrderList?.meta_currency_of_order_desc}
                        </span>
                      </p>
                    </div>
                    <div className={styles.pendingWrapper}>
                      {/* <div>
                        <span className={styles.pending}>{t("Pending")}</span>
                      </div> */}
                      <div className={styles.iconsClass}>
                        <p
                          className={styles.iconsClassEdit}
                          onClick={() => {
                            handleUpdateOrder();
                          }}
                        >
                          <Icon
                            icon="ic:round-edit"
                            color="#626262"
                            width="20"
                            height="20"
                          />
                        </p>
                        <p
                          className={styles.iconsClassDelete}
                          onClick={() => {
                            handleDeleteOrder();
                          }}
                        >
                          <Icon
                            icon="ic:baseline-delete"
                            color="red"
                            width="20"
                            height="20"
                          />
                        </p>
                      </div>
                      <div className={styles.orderAmount}>
                        {purchaseOrderList?.meta_currency_of_order_desc}{" "}
                        {purchaseOrderList?.order_amount}
                      </div>
                    </div>
                  </div>
                  <hr />
                  <h5 className={styles.inventorySectionHead}>
                    {t("INVENTORY_INFO")}
                  </h5>
                  <div className={styles.inventorySectionTop}>
                    {purchaseOrderList?.inventoryItems?.map((item, index) => {
                      return (
                        <Row key={index}>
                          <Col>
                            <div className={styles.productTitle}>
                              Product Name
                            </div>
                            <div className={styles.productValue}>
                              {item.product_use}
                            </div>
                          </Col>
                          <Col>
                            <div className={styles.productTitle}>
                              Product quantity
                            </div>
                            <div className={styles.productValue}>
                              {item.product_quantity}{" "}
                              {item.meta_unit_of_inventory_desc}
                            </div>
                          </Col>
                          <Col>
                            <div className={styles.productTitle}>
                              Per unit price
                            </div>
                            <div className={styles.productValue}>
                              {item.unit_price}
                            </div>
                          </Col>
                          <hr />
                        </Row>
                      );
                    })}
                  </div>
                  <div className={styles.SuppliersInfoTop}>
                    <h5 className={styles.SuppliersInfoHeader}>
                      {t("SUPPLIER_INFO")}
                    </h5>
                    <div className={styles.SuppliersInfo}>
                      <span>
                        {purchaseOrderList?.supplier_name &&
                          purchaseOrderList.supplier_name
                            .charAt(0)
                            .toUpperCase() +
                            purchaseOrderList.supplier_name.slice(1)}
                      </span>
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
