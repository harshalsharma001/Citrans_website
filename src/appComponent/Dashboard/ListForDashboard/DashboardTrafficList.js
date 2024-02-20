import React from "react";
import styles from "./DashboardList.module.css";
import { useTranslation } from "react-i18next";
import ReactPaginate from "react-paginate";

function DashboardTrafficList() {
  const { t } = useTranslation();

  const timesToRender = 4;

  return (
    <section>
      {/* <Row>
              <Col lg={6}>
                <Form>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SEARCH")}</Form.Label>
                    <Form.Control
                      // className={styles.SearchField}
                      type="search"
                      placeholder={t("SEARCH_BY_ORDER_NO_CUSTOM_ORDER_ID")}
                    />
                  </Form.Group>
                </Form>
              </Col>
            </Row> */}

      <div>
        {Array.from({ length: timesToRender }, (_, index) => (
          <React.Fragment>
            <div className={styles.suppliersCard} key={index}>
              <div className={styles.suppliersCardHead}>
                <p>
                  {t("SHIPMENT_QUANTITY")} : <span>{"100kg"}</span>
                </p>
                <p>
                  {t("APPLICANT_AREA")} : <span>{"Area 1"}</span>
                </p>
                <p>
                  {t("POD")} : <span>{"2 HAINA AND 1 CAUCEDO"}</span>
                </p>
                <p>
                  {t("QUANTITY_OF_CONTAINERS")} : <span>{"22CONT"}</span>
                </p>
                <p>
                  {t("PRODUCT")} : <span>{"gas"}</span>
                </p>
                <p>
                  {t("POL_PART_OF_ORIGIN")} : <span>{"Hello"}</span>
                </p>
                <p>
                  {t("ETA_DATE")} : <span>{"Hello"}</span>
                </p>
              </div>

              <div className={`${styles.suppliersCardHeadRight}`}>
                <p>
                  {t("QUANTITY_OF_ORDER_AND_TYPE")} : <span>{"2"}</span>
                </p>

                <p>
                  {t("AMOUNT_OF_ORDER")} : <span>{"USD 25757557"}</span>
                </p>

                <p>
                  {t("SHIPPING_LINE")} : <span>{"3 MSC"}</span>
                </p>

                <p>
                  {t("ORDER_LOCATION")} :{" "}
                  <span>{"2 HATO NUEVO AND 1 HAINA"}</span>
                </p>

                <p>
                  {t("PRODUCT_QUANTITY")} : <span>{"in kilogram"}</span>
                </p>

                <p>
                  {t("POD")} : <span>{"in kilogram"}</span>
                </p>
              </div>
            </div>

            {timesToRender - 1 !== index ? (
              <div className={styles.devider}></div>
            ) : (
              ""
            )}
          </React.Fragment>
        ))}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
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
            pageCount={2}
            marginPagesDisplayed={2}
            pageRangeDisplayed={5}
            //   onPageChange={handlePageChange}
          />
        </div>
      </div>
    </section>
  );
}

export default DashboardTrafficList;
