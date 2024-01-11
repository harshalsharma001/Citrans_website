import styles from "./Dashboard.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Form } from "react-bootstrap";
import Accordion from "react-bootstrap/Accordion";
import { Icon } from "@iconify/react";

import BarChart from "./BarChart";

import { useTranslation } from "react-i18next";

function Dashboard() {
  const { t } = useTranslation();

  const daysInMonth = [...Array(31).keys()].map((day) => day + 1);
  const monthsArray = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return (
    <>
      <div>
        <TopHeader />
      </div>
      <div className="MainPageWrapper">
        <div>
          <Sidebar />
        </div>
        <div className="PageContent">
          <div className="PageContentHead">
            <h3>{t("DASHBOARD")}</h3>
          </div>
          <div className="ContentBody">
            <div className={styles.timeRange}>
              <Row xs={1} md={2}>
                <Col lg={4} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("DAY")}</Form.Label>
                    <Form.Control as="select" name="day">
                      <option value="">
                        {t("SELECT")} {t("DAY")}
                      </option>

                      {daysInMonth.map((day, index) => (
                        <option key={index} value={day}>
                          {day}
                        </option>
                      ))}
                    </Form.Control>
                    <Icon
                      icon="lets-icons:date-fill"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      width="22"
                      height="22"
                      // vFlip={true}
                    />
                  </Form.Group>
                </Col>

                <Col lg={4} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("MONTH")}</Form.Label>
                    <Form.Control as="select" name="day">
                      <option value="">
                        {t("SELECT")} {t("MONTH")}
                      </option>
                      {monthsArray.map((day, index) => (
                        <option key={index} value={day}>
                          {day}
                        </option>
                      ))}
                    </Form.Control>
                    <Icon
                      icon="lets-icons:date-fill"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      width="22"
                      height="22"
                      // vFlip={true}
                    />
                  </Form.Group>
                </Col>

                <Col lg={4} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("YEAR")}</Form.Label>
                    <Form.Control as="select" name="day">
                      <option value="">
                        {t("SELECT")} {t("YEAR")}
                      </option>
                      {Array.from(Array(40)).map((_, index) => (
                        <option key={index} value={index}>
                          {1990 + index}
                        </option>
                      ))}
                    </Form.Control>
                    <Icon
                      icon="lets-icons:date-fill"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      width="22"
                      height="22"
                      // vFlip={true}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <p>{t("START_DATE_RANGE")}</p>

              <Row xs={1} md={2}>
                <Col lg={4} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("START_DATE")}</Form.Label>
                    <Form.Control
                      type="date"
                      name="product"
                      placeholder="Start date"
                    />
                  </Form.Group>
                </Col>
                <Col lg={4} className="mb-3">
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("END_DATE")}</Form.Label>
                    <Form.Control
                      type="date"
                      name="product"
                      placeholder="End date"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </div>

            {/* ACCORDIAN */}
            <Accordion>
              <Accordion.Item eventKey="0" className="mb-3">
                <Accordion.Header className={styles.accordianHeader}>
                  <p>{t("INVENTORY")}</p>
                </Accordion.Header>

                <Accordion.Body>
                  <Row xs={1} md={2}>
                    <Col lg={4} className="mb-3">
                      <Form.Select
                        aria-label="Default select example"
                        className={styles.inputField}
                      >
                        <option>{t("PRODUCT_USE")}</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Select
                        aria-label="Default select example"
                        className={styles.inputField}
                      >
                        <option>{t("MATERIAL_TYPE")}</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Select
                        aria-label="Default select example"
                        className={styles.inputField}
                      >
                        <option>{t("MATERIAL_REFERENCE")}</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Select
                        aria-label="Default select example"
                        className={styles.inputField}
                      >
                        <option>{t("PRODUCT_CODE")}</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Select
                        aria-label="Default select example"
                        className={styles.inputField}
                      >
                        <option>{t("LOCATION")}</option>
                        <option value="1">One</option>
                        <option value="2">Two</option>
                        <option value="3">Three</option>
                      </Form.Select>
                    </Col>
                  </Row>

                  <BarChart />
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1" className="mb-3">
                <Accordion.Header className={styles.accordianHeader}>
                  <p>{t("SUPPLIERS")}</p>
                </Accordion.Header>

                <Accordion.Body>
                  <Row xs={1} md={2}>
                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_EMAIL")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CONTACT_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TAX_ID")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CODE_SUPPLIER")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_ADDRESS")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {Array.from(Array(2)).map((_, index) => (
                    <div key={index}>
                      <p className={styles.authorizedPerson}>
                        {t("AUTHORIZED_PERSON")} {index + 1}
                      </p>

                      <Row xs={1} md={2}>
                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_PERSON_NAME")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_EMAIL")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_CONTACT_NO")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                  ))}

                  <BarChart />
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2" className="mb-3">
                <Accordion.Header className={styles.accordianHeader}>
                  <p>{t("PURCHASE_ORDER_LIST")}</p>
                </Accordion.Header>

                <Accordion.Body>
                  <Row xs={1} md={2}>
                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_EMAIL")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CONTACT_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TAX_ID")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CODE_SUPPLIER")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_ADDRESS")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {Array.from(Array(2)).map((_, index) => (
                    <div key={index}>
                      <p className={styles.authorizedPerson}>
                        {t("AUTHORIZED_PERSON")} {index + 1}
                      </p>

                      <Row xs={1} md={2}>
                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_PERSON_NAME")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_EMAIL")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_CONTACT_NO")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                  ))}

                  <BarChart />
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3" className="mb-3">
                <Accordion.Header className={styles.accordianHeader}>
                  <p>{t("REPORTS_FOR_TRANSPORTATION")}</p>
                </Accordion.Header>

                <Accordion.Body>
                  <Row xs={1} md={2}>
                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_EMAIL")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CONTACT_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TAX_ID")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CODE_SUPPLIER")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_ADDRESS")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {Array.from(Array(2)).map((_, index) => (
                    <div key={index}>
                      <p className={styles.authorizedPerson}>
                        {t("AUTHORIZED_PERSON")} {index + 1}
                      </p>

                      <Row xs={1} md={2}>
                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_PERSON_NAME")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_EMAIL")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_CONTACT_NO")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                  ))}

                  <BarChart />
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4" className="mb-3">
                <Accordion.Header className={styles.accordianHeader}>
                  <p>{t("REPORTS_FOR_FINANCIAL")}</p>
                </Accordion.Header>

                <Accordion.Body>
                  <Row xs={1} md={2}>
                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_EMAIL")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CONTACT_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_TAX_ID")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_CODE_SUPPLIER")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>

                    <Col lg={4} className="mb-3">
                      <Form.Group>
                        <Form.Control
                          type="text"
                          placeholder={t("ENTER_ADDRESS")}
                          className={styles.inputField}
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  {Array.from(Array(2)).map((_, index) => (
                    <div key={index}>
                      <p className={styles.authorizedPerson}>
                        {t("AUTHORIZED_PERSON")} {index + 1}
                      </p>

                      <Row xs={1} md={2}>
                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_PERSON_NAME")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_EMAIL")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>

                        <Col lg={4} className="mb-3">
                          <Form.Group>
                            <Form.Control
                              type="text"
                              placeholder={t("ENTER_CONTACT_NO")}
                              className={styles.inputField}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                    </div>
                  ))}

                  <BarChart />
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}

export default Dashboard;
