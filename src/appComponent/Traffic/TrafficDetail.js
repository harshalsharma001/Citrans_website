import React from "react";
import styles from "./TrafficDetail.module.css";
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

import { useTranslation } from "react-i18next";

function TrafficDetail() {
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
                onClick={() => navigate("/traffic")}
              >
                <Icon icon="ep:back" color="white" width="24" height="24" />
              </p>
            </div>
            <div className={styles.HeadingLabel}>
              <p>{t("TRAFFIC_DETAILS")}</p>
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
                  {/* <div className={styles.orderid}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <b className={styles.productTitle}>TRYG4534</b>
                  </div> */}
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
                  {/* <div className={styles.orderid}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <b className={styles.productTitle}>TRYG4534</b>
                  </div> */}
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.documentHolder}>
                <div className={styles.documentHeadind}>
                  <p>{t("ANNEX_DOCUMENTS")}</p>
                </div>
                <Row className="gx-1 gy-3">
                  {documents_arr.map((doc, index) => {
                    return (
                      <Col xs={12} sm={6} key={index}>
                        <div className={styles.documentColumn}>
                          <div className={styles.imgSet}>
                            <img src={FileImg} width="50px" height="50px"></img>
                          </div>
                          <div className={styles.documentName}>
                            <div>{doc}</div>
                          </div>
                        </div>
                      </Col>
                    );
                  })}
                </Row>
              </div>
            </div>

            {/* THIRD BILL */}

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
                      <p className={styles.BLorbooking_key}>Batch No. </p>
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
                  {/* <div className={styles.orderid}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <b className={styles.productTitle}>TRYG4534</b>
                  </div> */}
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
                      <p className={styles.BLorbooking_key}>Batch No. </p>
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
                  {/* <div className={styles.orderid}>
                    <p className={styles.productQuantity}>{t("ORDER_ID")}</p>
                    <b className={styles.productTitle}>TRYG4534</b>
                  </div> */}
                </div>
              </div>

              <div className={styles.devider}></div>

              <div className={styles.documentHolder}>
                <div className={styles.documentHeadind}>
                  <p>{t("ANNEX_DOCUMENTS")}</p>
                </div>
                <Row className="gx-1 gy-3">
                  {documents_arr.slice(0, 4).map((doc, index) => {
                    return (
                      <Col xs={12} sm={6} key={index}>
                        <div className={styles.documentColumn}>
                          <div className={styles.imgSet}>
                            <img src={FileImg} width="50px" height="50px"></img>
                          </div>
                          <div className={styles.documentName}>
                            {doc !== t("DOCUMENT_ARR_1") ? (
                              <div>
                                <div>{doc}</div>
                              </div>
                            ) : (
                              <div>
                                <div>{doc}</div>
                                <div className={styles.warning}>
                                  {t("IMAGE_SIZE_IS_LARGE")}
                                </div>
                              </div>
                            )}
                          </div>
                          <div className={styles.imgSet}>
                            {doc === t("DOCUMENT_ARR_1") ? (
                              <img
                                src={CrossImg}
                                width="32px"
                                height="32px"
                              ></img>
                            ) : (
                              <img
                                src={RightImg}
                                width="32px"
                                height="32px"
                              ></img>
                            )}
                          </div>
                        </div>
                      </Col>
                    );
                  })}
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

export default TrafficDetail;
