import React from "react";
import styles from "./DashboardList.module.css";
import { useTranslation } from "react-i18next";
import ReactPaginate from "react-paginate";

function DashboardTransportList() {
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
                  {t("SUPPLIER")} : <span>{"Adams smith"}</span>
                </p>
                <p>
                  {t("TYPE_OF_ORDER")} : <span>{"Order 1"}</span>
                </p>
                <p>
                  {t("APPLICANT_AREA")} : <span>{"ARea 1"}</span>
                </p>
                <p>
                  {t("PRODUCT")} : <span>{"gas"}</span>
                </p>
                <p>
                  {t("DELEVERY_LOCATION")} : <span>{"gas"}</span>
                </p>
                <p>
                  {t("DATE")} : <span>{"Hello"}</span>
                </p>
              </div>

              <div className={`${styles.suppliersCardHeadRight}`}>
                <p>
                  {t("ORDER_QUANTITY")} : <span>{"2kg"}</span>
                </p>

                <p>
                  {t("NUMBER_OF_ORDER")} : <span>{"65"}</span>
                </p>

                <p>
                  {t("AMOUNT_OF_ORDER")} : <span>{"USD 464644646"}</span>
                </p>

                <p>
                  {t("COMPANY_NAME")} : <span>{"Mindiii"}</span>
                </p>

                <p>
                  {t("CONTAINER_NO")} : <span>{"666"}</span>
                </p>

                <p>
                  {t("RECIPIENT")} : <span>{"none"}</span>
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

export default DashboardTransportList;
