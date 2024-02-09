import React, { useEffect, useState } from "react";
import TopHeader from "../TopHeader/TopHeader";
import styles from "./TransportationSubmit.module.css";
import { useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import Footer from "../Footer/Footer";
import { Button, Col, Form, Row } from "react-bootstrap";
import PhoneInput from "react-phone-input-2";
import { useLocation } from "react-router-dom";
import {
  companyOptions,
  driverNames,
  locations,
  receiverNames,
} from "../../mockData";

import { useTranslation } from "react-i18next";
import { MetaDetaKey } from "../../metaDataKey/MetaDetaKey";
import CitransApi from "../../helpers/Api";
import Loader from "../../Common/LoadingSpinner";
import { useForm } from "react-hook-form";
import { validationSchema } from "../../Common/ValidationSchema";

export default function TransportationSubmit() {
  const { register, handleSubmit, setValue, formState, reset, control } =
    useForm({
      mode: "onChange", // Trigger validation on onChange
    });
  const { t } = useTranslation();
  const location = useLocation();

  const navigate = useNavigate();

  const metaDataApiKey = `${MetaDetaKey.TRANSPORT_RECEIVER},${MetaDetaKey.TRANSPORT_DRIVER},${MetaDetaKey.TRANSPORTATION_COMPANY},${MetaDetaKey.KEY_FOR_LOCATION}`;

  const shipment_id = location.state.shipment_id;

  const [isloading, setIsloading] = useState(true);

  const [driverList, setDriverList] = useState([]);
  const [receiverList, setReceiverList] = useState([]);
  const [companyList, setCompanyList] = useState([]);
  const [locationList, setLocationList] = useState([]);

  const getMetaData = () => {
    let res = CitransApi.getMetaData(metaDataApiKey);
    res.then((data) => {
      setIsloading(false);
      console.log("getMetaData", data);
      setLocationList(data?.data.location);
      setCompanyList(data?.data.transportation_company_name);
      setDriverList(data?.data.transportation_driver_name);
      setReceiverList(data?.data.transportation_receiver_name);
    });
  };

  useEffect(() => {
    getMetaData();
  }, []);

  const handlePayment = (formdata) => {};

  return (
    <section>
      {isloading ? <Loader /> : null}
      <div>
        <TopHeader />
      </div>

      <div className={styles.mainBox}>
        <div className={styles.innerBox}>
          <div className={styles.heading}>
            <div className={styles.iconsClass}>
              <p className={styles.iconsClassBack} onClick={() => navigate(-1)}>
                <Icon icon="ep:back" color="white" width="24" height="24" />
              </p>
            </div>
            <div className={styles.HeadingLabel}>
              <p>{t("TRANSPORTATION_DETAILS")}</p>
            </div>
          </div>
          <div className={styles.sectionWrapper}>
            <div className={styles.sectionContainer}>
              <div className="transportationFields">
                <Form noValidate onSubmit={handleSubmit(handlePayment)}>
                  <Row>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Select>
                          <option value="" disabled selected>
                            {t("SELECT_COMPANY_NAME")}
                          </option>
                          {companyList?.map((val, index) => {
                            return (
                              <option key={index} value={val.value_code}>
                                {val.value_desc}
                              </option>
                            );
                          })}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <PhoneInput
                          country={"us"}
                          // value={phone}
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          onChange={(phone) => console.log({ phone })}
                        />
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Select>
                          <option value="" disabled selected>
                            {t("SELECT_DRIVER_NAME")}
                          </option>
                          {driverList?.map((val, index) => {
                            return (
                              <option key={index} value={val.value_code}>
                                {val.value_desc}
                              </option>
                            );
                          })}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <PhoneInput
                          country={"in"}
                          // value={phone}
                          placeholder={t("ENTER_TELEPHONE_NO")}
                          onChange={(phone) => console.log({ phone })}
                        />
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Control
                          type="text"
                          name="order"
                          placeholder={t("ENTER_VEHICLE_LICENSE_PLATE")}
                          autoComplete="off"
                          {...register(
                            "Registered_user_company",
                            validationSchema.Registered_user_company
                          )}
                          required
                          isInvalid={!!formState.errors.Registered_user_company}
                        />
                        <Form.Control.Feedback type="invalid">
                          {t(formState.errors.Registered_user_company?.message)}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Control
                          type="text"
                          name="order"
                          placeholder={t("ENTER_VEHICLE_LABEL")}
                          autoComplete="off"
                          {...register(
                            "VehicleLable",
                            validationSchema.VehicleLable
                          )}
                          required
                          isInvalid={!!formState.errors.VehicleLable}
                        />
                        <Form.Control.Feedback type="invalid">
                          {t(formState.errors.VehicleLable?.message)}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                    <Col lg={6} style={{ marginTop: "5px" }}>
                      <Form.Group>
                        <Form.Control
                          type="date"
                          name="order"
                          placeholder={t("SELECT_DELIVERY_DATE")}
                          autoComplete="off"
                          style={{ height: "50px", color: "#828282" }}
                        />
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Select>
                          <option value="" disabled selected>
                            {t("SELECT_RECEIVER_NAME")}
                          </option>
                          {receiverList?.map((val, index) => {
                            return (
                              <option key={index} value={val.value_code}>
                                {val.value_desc}
                              </option>
                            );
                          })}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className="LoginInput">
                        <Form.Select>
                          <option value="" disabled selected>
                            {t("SELECT_LOCATION")}
                          </option>
                          {locationList?.map((val, index) => {
                            return (
                              <option key={index} value={val.value_code}>
                                {val.value_desc}
                              </option>
                            );
                          })}
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <div className="transportationButton">
                      <Button type="submit">{t("SUBMIT")}</Button>
                    </div>
                  </Row>
                </Form>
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
