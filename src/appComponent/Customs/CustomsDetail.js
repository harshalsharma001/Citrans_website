import React from "react";
import { useState } from "react";
import styles from "./CustomsDetail.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Stack from "react-bootstrap/Stack";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import FileImg from "../../Assests/Images/Rectangle56.png";
import DateImg from "../../Assests/Images/DateImg.svg";
import RightImg from "../../Assests/Images/RightImg.svg";
import CrossImg from "../../Assests/Images/CrossImg.svg";

import Modal from "react-bootstrap/Modal";
import { Form } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";

import Alert from "./Alert";
import {
  ShippingClerks,
  companyOptions,
  verificationDeposits,
} from "../../mockData";

import { useTranslation } from "react-i18next";

function CustomsDetail() {
  const { t } = useTranslation();
  const arr = [1, 2, 3, 4, 5];
  const documents_arr = [
    t("DOCUMENT_ARR_0"),
    t("DOCUMENT_ARR_1"),
    t("DOCUMENT_ARR_2"),
    t("DOCUMENT_ARR_3"),
    t("DOCUMENT_ARR_4"),
    t("DOCUMENT_ARR_5"),
    t("DOCUMENT_ARR_6"),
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
              <p>{t("CUSTOMS_DETAILS")}</p>
            </div>
          </div>

          <div className={styles.billing}>
            <div className={styles.orderAndMethod}>
              {/* <div className={styles.orderAndMethodBlocks}>
                <div className={styles.orderType}>
                  <p>{t("ORDER_TYPE")}</p>
                </div>
                <div className={styles.optionButton}>
                  <Button className={styles.optionButtonButton1}>
                    {t("COMPLETE")}
                  </Button>
                  <Button className={styles.optionButtonButton2}>
                    {t("SPLIT")}
                  </Button>
                </div>
              </div> */}

              <div className={styles.orderAndMethodBlocks}>
                <div className={styles.orderType}>
                  <p>{t("SHIPPING_METHOD")}</p>
                </div>
                <div className={styles.optionButton}>
                  <Button className={styles.optionButtonButton1}>
                    {t("SEA")}
                  </Button>
                  {/* <Button className={styles.optionButtonButton2}>
                    {t("AIR")}
                  </Button> */}
                </div>
              </div>
            </div>

            <div className={styles.ShippingDetails}>
              <p>{t("SHIPPING_DETAILS")}</p>
            </div>

            {/* First Bill */}
            <div className={styles.billingBox}>
              {/* ++++++++++++++++++++++++++ */}
              <div className={styles.bookingDetail}>
                <div className={styles.bookingDetailLeft}>
                  <div className={styles.BLorbooking}>
                    <p>{t("BL_OR_BOOKING")} : ATR546</p>
                  </div>

                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("POL")} :</p>
                    <p className={styles.BLorbooking_value}>HELLO</p>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("VESSEL")} : </p>
                    <p className={styles.BLorbooking_value}>demo</p>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>
                      {t("DELEVERY_DATE")} :{" "}
                    </p>
                    <p className={styles.BLorbooking_value}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgLeft}
                    ></img>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("ETA_DATE")} :</p>
                    <p className={styles.BLorbooking_value}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgLeft}
                    ></img>
                  </Stack>
                </div>

                <div className={styles.bookingDetailRight}>
                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>
                      {t("QUANTITY_OF_CONTAINERS")} :
                    </p>
                    <p className={styles.BLorbooking_value_right}> 58</p>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>
                      {t("SHIPPING_LINE")} :
                    </p>
                    <p className={styles.BLorbooking_value_right}>New</p>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>{t("ETD_DATE")} :</p>
                    <p className={styles.BLorbooking_value_right}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgRight}
                    ></img>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}> {t("POD")} : </p>
                    <p className={styles.BLorbooking_value_right}>demo</p>
                  </div>
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.container_holds_product}>
                <div className={styles.productBox}>
                  <div className={styles.productId1}>
                    <p>ARTYE456324</p>
                  </div>
                  <div className={styles.productId2}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>
                        {t("BATCH_NO")}.{" "}
                      </p>
                      <p className={styles.BLorbooking_value}>53635RE</p>
                    </Stack>
                  </div>
                  <div className={styles.productId3}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>{t("LOCATION")}</p>
                      <p className={styles.BLorbooking_value}>
                        CDRT. Park street America
                      </p>
                    </Stack>
                  </div>
                </div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                  {/* <div className={styles.orderid}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <b className={styles.productTitle}>TRYG4534</b>
                  </div> */}
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.container_holds_product}>
                <div className={styles.productBox}>
                  <div className={styles.productId1}>
                    <p>UYRTYE456324</p>
                  </div>
                  <div className={styles.productId2}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>
                        {t("BATCH_NO")}.{" "}
                      </p>
                      <p className={styles.BLorbooking_value}>53635RE</p>
                    </Stack>
                  </div>
                  <div className={styles.productId3}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>{t("LOCATION")}</p>
                      <p className={styles.BLorbooking_value}>
                        CDRT. Park street America
                      </p>
                    </Stack>
                  </div>
                </div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>
              </div>

              {/* ++++++++++++++++++++++++++++ */}
              <div className={styles.devider}></div>

              <div className={styles.documentHolder}>
                <div className={styles.DocsHeading}>
                  <p>{t("ANNEX_DOCUMENTS")}</p>
                </div>
                <Row className="gx-1 gy-3">
                  {documents_arr.slice(0, 3).map((doc, index) => {
                    return (
                      <Col xs={12} sm={12} key={index}>
                        <div className={styles.documentColumn}>
                          <div className={styles.imgSet}>
                            <img src={FileImg} width="50px" height="50px"></img>
                          </div>
                          <div className={styles.documentName}>
                            <div>
                              <div>{doc}</div>
                            </div>
                          </div>
                          <div className={styles.imgSet}>
                            <img
                              src={CrossImg}
                              width="32px"
                              height="32px"
                              onClick={handleShow}
                            ></img>
                          </div>
                          <div className={styles.imgSet}>
                            <img
                              src={RightImg}
                              width="32px"
                              height="32px"
                            ></img>
                          </div>
                        </div>
                        {index !== 2 ? (
                          <div className={styles.devider}></div>
                        ) : null}
                      </Col>
                    );
                  })}
                </Row>
              </div>
            </div>

            {/* SECOND BILL */}
            <div className={styles.billingBox}>
              <div className={styles.bookingDetail}>
                <div className={styles.bookingDetailLeft}>
                  <div className={styles.BLorbooking}>
                    <p>{t("BL_OR_BOOKING")} : ATR546</p>
                  </div>

                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("POL")} :</p>
                    <p className={styles.BLorbooking_value}>HELLO</p>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("VESSEL")} : </p>
                    <p className={styles.BLorbooking_value}>demo</p>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>
                      {t("DELEVERY_DATE")} :{" "}
                    </p>
                    <p className={styles.BLorbooking_value}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgLeft}
                    ></img>
                  </Stack>
                  <Stack direction="horizontal" gap={1}>
                    <p className={styles.BLorbooking_key}>{t("ETA_DATE")} :</p>
                    <p className={styles.BLorbooking_value}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgLeft}
                    ></img>
                  </Stack>
                </div>

                <div className={styles.bookingDetailRight}>
                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>
                      {t("QUANTITY_OF_CONTAINERS")} :
                    </p>
                    <p className={styles.BLorbooking_value_right}> 58</p>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>
                      {t("SHIPPING_LINE")} :
                    </p>
                    <p className={styles.BLorbooking_value_right}>New</p>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}>{t("ETD_DATE")} :</p>
                    <p className={styles.BLorbooking_value_right}>12/12/23</p>
                    <img
                      src={DateImg}
                      width="14px"
                      height="14px"
                      className={styles.bookingDetailRightFlexImgRight}
                    ></img>
                  </div>

                  <div className={styles.bookingDetailRightFlex}>
                    <p className={styles.BLorbooking_key}> {t("POD")} : </p>
                    <p className={styles.BLorbooking_value_right}>demo</p>
                  </div>
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.container_holds_product}>
                <div className={styles.productBox}>
                  <div className={styles.productId1}>
                    <p>ARTYE456324</p>
                  </div>
                  <div className={styles.productId2}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>
                        {t("BATCH_NO")}.{" "}
                      </p>
                      <p className={styles.BLorbooking_value}>53635RE</p>
                    </Stack>
                  </div>
                  <div className={styles.productId3}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>{t("LOCATION")}</p>
                      <p className={styles.BLorbooking_value}>
                        CDRT. Park street America
                      </p>
                    </Stack>
                  </div>
                </div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.container_holds_product}>
                <div className={styles.productBox}>
                  <div className={styles.productId1}>
                    <p>UYRTYE456324</p>
                  </div>
                  <div className={styles.productId2}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>
                        {t("BATCH_NO")}.{" "}
                      </p>
                      <p className={styles.BLorbooking_value}>53635RE</p>
                    </Stack>
                  </div>
                  <div className={styles.productId3}>
                    <Stack direction="horizontal" gap={2}>
                      <p className={styles.BLorbooking_key}>{t("LOCATION")}</p>
                      <p className={styles.BLorbooking_value}>
                        CDRT. Park street America
                      </p>
                    </Stack>
                  </div>
                </div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>

                <div className={styles.devider}></div>

                <div className={styles.productBox2}>
                  <div className={styles.booking}>
                    <p className={styles.productTitle}>
                      {t("BL_OR_BOOKING")} 1
                    </p>
                  </div>
                  <div className={styles.quantity}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("QUANTITY")})
                    </p>
                    <p className={styles.productTitle}>200kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>
                      {t("PRODUCT")} 1 ({t("BALANCE")})
                    </p>
                    <p className={styles.productTitle}>10kg</p>
                  </div>
                  <div className={styles.balance}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <p className={styles.productTitle}>TRYG4534</p>
                  </div>
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.documentHolder}>
                <div className={styles.DocsHeading}>
                  <p>{t("ANNEX_DOCUMENTS")}</p>
                </div>
                <Row className="gx-1 gy-3">
                  {documents_arr.slice(0, 4).map((doc, index) => {
                    return (
                      <Col xs={12} sm={6} key={index}>
                        <div
                          className={styles.documentColumn}
                          style={{
                            borderRadius: "5px",
                            boder: "0.5px solid #DDD",
                            background: "#FFF",
                            boxShadow:
                              "0px 4px 9px 0px rgba(130, 130, 130, 0.15)",
                          }}
                        >
                          <div className={styles.imgSet}>
                            <img src={FileImg} width="50px" height="50px"></img>
                          </div>
                          <div className={styles.documentName}>
                            <div>
                              <div>{doc}</div>
                            </div>
                          </div>
                          <div className={styles.imgSet}>
                            <img
                              src={RightImg}
                              width="32px"
                              height="32px"
                            ></img>
                          </div>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
              </div>

              <div className={styles.paymentDetail}>
                <div className="paymentDetail">
                  <Row xs={1} md={2}>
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

                    <Col lg={6} style={{ height: "40px", marginTop: "25px" }}>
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
                    </Col>

                    <Col lg={6} style={{ height: "40px", marginTop: "25px" }}>
                      <Form.Group className={styles.RadioInputSection}>
                        <div className={styles.RadioLabel}>
                          {t("APPLY_CHASSIS_AND_CONTAINER_MAN")}...
                        </div>
                        <div className={styles.RadioInputs}>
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
                    </Col>
                  </Row>
                </div>
              </div>
              <div className={styles.goForPayment}>
                <Stack direction="horizontal" gap={3}>
                  <div className="p-2 ms-auto">
                    <Button
                      style={{
                        width: "250px",
                        height: "49px",
                        borderRadius: "5px",
                        border: "0.5px solid #3270A0",
                        background: "#3270A0",
                        color: "#FFF",
                      }}
                      onClick={() => {
                        navigate("/payment-detail");
                      }}
                    >
                      {t("GO_FOR_PAYMENT")}
                    </Button>
                  </div>
                </Stack>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Alert show={show} handleClose={handleClose} handleShow={handleShow} />
      <div>
        <Footer />
      </div>
    </section>
  );
}

export default CustomsDetail;
