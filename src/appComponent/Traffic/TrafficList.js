import React, { useCallback, useEffect, useState } from "react";
import styles from "./Traffic.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
// import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import IconComplete from "../../Assests/Images/IconComplete.svg";
import IconPending from "../../Assests/Images/IconPending.svg";
import { Form, Col, Row } from "react-bootstrap";
// import { Stack } from "react-bootstrap";
// import Button from "react-bootstrap/Button";
import { useTranslation } from "react-i18next";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import Toster from "../../Utils/Toster";
import { useDispatch, useSelector } from "react-redux";
import CitransApi from "../../helpers/Api";
import ReactPaginate from "react-paginate";
import { debounce } from "lodash";
import { ORDER_STATUS, PAGINATE, SHIPMENT_STATUS } from "../../Utils/Constants";
import Loader from "../../Common/LoadingSpinner";
import { STATUS_MSG } from "../../Utils/StatusMsg";

function TrafficList() {
  const { t } = useTranslation();
  const arr = [1, 2, 3, 4, 5];

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector((state) => state.user.userToken);
  const itemsPerPage = PAGINATE.PER_PAGE;

  const [getTrafficList, setGetTrafficList] = useState([]);
  const [totalRecords, setTotalRecords] = useState();
  const [pageNumber, setPageNumber] = useState(1);
  const [isloading, setIsloading] = useState(true);
  const [searchKey, setSearchKey] = useState("");

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  useEffect(() => {
    handleGetTrafficList(pageNumber);
  }, [pageNumber]);

  const handleGetTrafficList = (pageNumber) => {
    setIsloading(true);
    let res = CitransApi.getTrafficListData(isAuthenticated, pageNumber);

    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setGetTrafficList(data.data.trafficList);
        setTotalRecords(data.data.count);
        setIsloading(false);
      }
    });
  };

  const searchTrafficList = (event) => {
    let res = CitransApi.searchTrafficData(isAuthenticated, event);

    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setGetTrafficList(data.data.trafficList);
      }
    });
  };

  const delayedSearch = useCallback(
    debounce((event) => {
      searchTrafficList(event);
    }, 300),
    []
  );

  const handleChange = (event) => {
    setSearchKey(event);
    delayedSearch(event);
  };

  return (
    <section>
      {isloading ? <Loader /> : null}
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
            <Col lg={6}>
              <Form>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("SEARCH")}</Form.Label>
                  <Form.Control
                    // className={styles.SearchField}
                    type="search"
                    placeholder={t("SEARCH_BY_ORDER_NO_CUSTOM_ORDER_ID")}
                    onChange={(e) => {
                      handleChange(e.target.value);
                    }}
                  />
                </Form.Group>
              </Form>
            </Col>
          </Row>

          {/* <Row>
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
          </Row> */}
          <div className="ContentBody">
            {Array.isArray(getTrafficList) &&
              getTrafficList?.map((item, index) => {
                var dateArrvingObject = new Date(item.arriving_date);
                var dayArr = dateArrvingObject.getUTCDate();
                var monthArr = dateArrvingObject.getUTCMonth() + 1; // Month is zero-based, so add 1
                var yearArr = dateArrvingObject.getUTCFullYear();
                var ArrivingDate = `${monthArr}/${dayArr}/${yearArr}`;

                var dateDeliveryObject = new Date(item.delivery_date);
                var dayDel = dateDeliveryObject.getUTCDate();
                var monthDel = dateDeliveryObject.getUTCMonth() + 1; // Month is zero-based, so add 1
                var yearDel = dateDeliveryObject.getUTCFullYear();
                var DeliveryDate = `${monthDel}/${dayDel}/${yearDel}`;

                return (
                  <div key={index}>
                    <div className={styles.suppliersCard}>
                      <div className={styles.suppliersCardHead}>
                        <h3>
                          {t("SHIPMENT")} {index + 1}
                        </h3>
                        <p>
                          {t("ORDER_ID")} : <span>{item.custom_order_id}</span>
                        </p>
                        <p>
                          {t("APPLICANT_AREA")} :{" "}
                          <span>{item.applicant_area}</span>
                        </p>
                        <p>
                          {t("ORDER_NUMBER")} : <span>{item.order_number}</span>
                        </p>
                        <p>
                          {t("CLOSING_DATE")} : <span>{DeliveryDate}</span>
                        </p>
                        <p>
                          {t("ARRIVING_DATE")} : <span>{ArrivingDate}</span>
                        </p>
                      </div>

                      <div className={`${styles.suppliersCardHead}`}>
                        <p>
                          {t("TYPE_OF_ORDER")} :{" "}
                          <span>{item.type_of_order}</span>
                        </p>
                        <p>
                          {t("ORDER_STATUS")} :{" "}
                          {item.shipment_status === SHIPMENT_STATUS.PENDING ||
                          item.shipment_status ===
                            SHIPMENT_STATUS.DOCUMENT_REJECTED ||
                          item.shipment_status ===
                            SHIPMENT_STATUS.PAYMENT_PENDING ||
                          item.shipment_status === null ? (
                            <span className={styles.orderStatusPending}>
                              {t(STATUS_MSG[item.shipment_status])}
                            </span>
                          ) : (
                            <span className={styles.orderStatusComplete}>
                              {t(STATUS_MSG[item.shipment_status])}
                            </span>
                          )}
                        </p>
                        <p>
                          {t("ORDER_AMOUNT")} : <span>{item.order_amount}</span>
                        </p>

                        <div className={styles.iconsClass}>
                          {item.shipment_status === SHIPMENT_STATUS.PENDING ||
                          item.shipment_status ===
                            SHIPMENT_STATUS.DOCUMENT_REJECTED ||
                          item.shipment_status ===
                            SHIPMENT_STATUS.PAYMENT_PENDING ||
                          item.shipment_status === null ? (
                            <p
                              onClick={() =>
                                navigate("/traffic-detail", {
                                  state: { shipment_id: item.shipment_id },
                                })
                              }
                            >
                              <img
                                src={IconPending}
                                width="40px"
                                height="40px"
                              ></img>
                            </p>
                          ) : (
                            <p
                              onClick={() =>
                                navigate("/traffic-detail", {
                                  state: { shipment_id: item.shipment_id },
                                })
                              }
                            >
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
                    {index !== getTrafficList?.length - 1 ? (
                      <div className={styles.devider}></div>
                    ) : null}
                  </div>
                );
              })}

            {totalRecords == 0 ? <div>{t("RESULT_NOT_FOUND")}</div> : null}
            {searchKey === "" ? (
              <div className={styles.tableDetail}>
                <div className={styles.totalRecord}>
                  {totalRecords !== 0 ? (
                    <p>
                      {t("SHOWING")} {1 + pageNumber * 10 - 10}-
                      {(pageNumber - 1) * 10 + getTrafficList?.length} of{" "}
                      {totalRecords} {t("RECORDS")}
                    </p>
                  ) : (
                    ""
                  )}
                </div>
                <div>
                  {totalRecords > itemsPerPage && (
                    <ReactPaginate
                      previousLabel="Previous"
                      nextLabel="Next"
                      pageClassName="page-item"
                      pageLinkClassName="page-link"
                      previousLinkClassName="page-link"
                      nextLinkClassName="page-link"
                      breakLabel="..."
                      breakLinkClassName="page-link"
                      containerClassName="pagination"
                      activeClassName="active"
                      pageCount={Math.ceil(totalRecords / itemsPerPage)}
                      marginPagesDisplayed={2}
                      pageRangeDisplayed={5}
                      onPageChange={handlePageChange}
                    />
                  )}
                </div>
              </div>
            ) : (
              ""
            )}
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
