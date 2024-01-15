import React, { useState } from "react";
import styles from "./PurchaseOrderList.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { useNavigate } from "react-router-dom";
import { Col, Form, Row } from "react-bootstrap";
import { purchaseOrderLists } from "../../mockData";

import { useTranslation } from "react-i18next";
import ConfirmModal from "../../Common/ConfirmModal";

function PurchaseOrderList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredOrders, setFilteredOrders] = useState(purchaseOrderLists);
  const [isDeleting, setIsDeleting] = useState({
    status: false,
    deleteId: "",
  });

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filtered = purchaseOrderLists.filter(
      (order) =>
        order.orderId.toLowerCase().includes(term.toLowerCase()) ||
        order.orderNumber.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredOrders(filtered);
  };

  const handelClickIcon = (item, key) => {
    if (key === "delete") {
      setIsDeleting({ status: true, deleteId: item.orderId });
    }
    if (key === "reload") {
      navigate("/purchase-order", {
        state: item,
      });
    }
  };

  const confirmClose = () => setIsDeleting(false);

  const handleCloseConfirm = () => {
    const updatedOrderLists = filteredOrders.filter(
      (items) => items.orderId !== isDeleting.deleteId
    );
    setFilteredOrders(updatedOrderLists);
    setIsDeleting({ ...isDeleting, status: false });
  };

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
            <h3>{t("PURCHASE_ORDER_LIST")}</h3>
          </div>
          <div className="ContentBody">
            <Row>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("SEARCH")}</Form.Label>
                  <Form.Control
                    type="search"
                    name="searchBox"
                    placeholder={t("SEARCH_BY")}
                    autoComplete="off"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </Form.Group>
              </Col>
            </Row>
            {filteredOrders.map((item, index) => (
              <div
                key={index}
                className={styles.suppliersCard}
                onClick={() => navigate("/purchase-order-details")}
              >
                <div className={styles.suppliersCardHead}>
                  <h3>{item.title}</h3>
                  <p>
                    {t("ORDER_ID")} : <span>{item.orderId}</span>
                  </p>
                  <p>
                    {t("APPLICANT_AREA")} : <span>{item.applicantArea}</span>
                  </p>
                  {/* <p>
                    {t("QUANTITY_UNIT")} : <span>{item.quantityUnit}</span>
                  </p> */}
                  <p>
                    {t("ORDER_NUMBER")} : <span>{item.orderNumber}</span>
                  </p>
                </div>
                <div className={`${styles.suppliersCardHead}`}>
                  <p>
                    {t("TYPE_OF_ORDER")} : <span>{item.orderType}</span>
                  </p>
                  {/* <p>
                    {t("ORDER_STATUS")} :{" "}
                    <span
                      className={
                        item.orderStatus == "Pending"
                          ? styles.orderStatusPending
                          : styles.orderStatusComplete
                      }
                    >
                      {item.orderStatus}
                    </span>
                  </p> */}
                  <p>
                    {t("ORDER_AMOUNT")} : <span>{item.orderAmounnt}</span>
                  </p>
                  <div className={styles.iconsClass}>
                    <p
                      className={styles.iconsClassReload}
                      onClick={(e) => {
                        e.stopPropagation();
                        handelClickIcon(item, "reload");
                      }}
                    >
                      <Icon
                        icon="ooui:reload"
                        color="#3270a0"
                        width="24"
                        height="24"
                      />
                    </p>
                    <p
                      className={styles.iconsClassEdit}
                      onClick={(e) => {
                        e.stopPropagation();
                        handelClickIcon();
                      }}
                    >
                      <Icon
                        icon="ic:round-edit"
                        color="#626262"
                        width="24"
                        height="24"
                      />
                    </p>
                    <p
                      className={styles.iconsClassDelete}
                      onClick={(e) => {
                        e.stopPropagation();
                        handelClickIcon(item, "delete");
                      }}
                    >
                      <Icon
                        icon="ic:baseline-delete"
                        color="red"
                        width="24"
                        height="24"
                      />
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {filteredOrders.length === 0 && (
              <div>Does not match any results.!</div>
            )}
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      <ConfirmModal
        title={`${t("SURE_TO_DELETE")}!`}
        show={isDeleting.status}
        handleCloseConfirm={handleCloseConfirm}
        confirmClose={confirmClose}
      />
    </section>
  );
}

export default PurchaseOrderList;
