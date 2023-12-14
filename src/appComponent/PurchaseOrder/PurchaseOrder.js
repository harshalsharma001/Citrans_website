import { useEffect, useRef } from "react";
import styles from "./PurchaseOrder.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import { useState } from "react";
import { Row, Col, Form, Stack } from "react-bootstrap";
import { applicantAreas, currencyTypes, orderTypes } from "../../mockData";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import UploadImg from "../../Assests/Images/UploadImg.svg";
// import Garbage from "../../Assests/Images/Garbage.svg";
import Select from "react-select";
import makeAnimated from "react-select/animated";

import { useForm } from "react-hook-form";
import { validationSchema } from "../../Common/ValidationSchema";

// const customOptions = [
//   { value: "option1", label: "option1", color: "#FF0000" },
//   { value: "option2", label: "option2", color: "#FFFF00" },
//   { value: "option3", label: "option3", color: "#FFA500" },
// ];
const customOptions2 = [
  { value: "option1", label: "option1", color: "#FF0000" },
];

const animatedComponents = makeAnimated();

function PurchaseOrder() {
  const { register, handleSubmit, setValue, formState } = useForm({
    mode: "onChange", // Trigger validation on onChange
  });

  const { t } = useTranslation();

  const [randomId, setRandomId] = useState("");
  const [signature, setSignature] = useState(null);
  const signatureInputRef = useRef(null);

  useEffect(() => {
    fillRandomId();
  }, []);

  const fillRandomId = () => {
    let randomInteger = Math.floor(Math.random() * 1000000); // Generate a number between 0 and 999999

    while (randomInteger < 100000) {
      randomInteger *= 10;
    }

    const formattedId = `#ORD${randomInteger.toString().slice(0, 6)}`;
    setRandomId(formattedId);
  };

  const handleUploadSignature = () => {
    signatureInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        setSignature(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
    setSignature(selectedFile);
  };

  const handleOpenFullImage = () => {
    if (signature) {
      const byteCharacters = atob(signature.split(",")[1]);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "signature/png" });

      const blobUrl = URL.createObjectURL(blob);

      window.open(blobUrl, "_blank");
    }
  };

  const handleCreate = () => {
    alert("created");
  };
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
            <h3>{t("PURCHASE_ORDER")}</h3>
          </div>
          <div className="ContentBody">
            <Form
              noValidate
              // validated={validated}
              onSubmit={handleSubmit(handleCreate)}
            >
              <Row>
                <Col lg={6}>
                  <Form.Group className={styles.multiSelectInput}>
                    <Form.Label className={styles.selectLabel}>
                      {t("INVENTORY_DETAILS")}
                    </Form.Label>
                    <div>
                      <Select
                        placeholder={`${t("SELECT")} ${t("INVENTORY_DETAILS")}`}
                        closeMenuOnSelect={false}
                        components={animatedComponents}
                        isMulti
                        options={customOptions2}

                        // styles={colourStyles}
                      />
                    </div>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className={styles.LoginInput}>
                    <Form.Label>{t("SUPPLIERS_DETAILS")}</Form.Label>
                    <Form.Select
                      {...register(
                        "Supplier_detail",
                        validationSchema.Supplier_detail
                      )}
                      // required
                      isInvalid={!!formState.errors.Supplier_detail}
                      onChange={(e) => {
                        setValue("Supplier_detail", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("SUPPLIERS_DETAILS")}`}
                      </option>

                      <option value={"option 1"}>option 1</option>
                      <option value={"option 2"}>option 2</option>
                      <option value={"option 1"}>option 3</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Supplier_detail?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Row style={{ marginTop: "2%" }}>
                <Col lg={5}>
                  <Stack direction="horizontal" gap={3}>
                    <div className="p-2">
                      <p className={styles.ProctLabel}>Product Name</p>
                      <p className={styles.ProctUnit}>Laptop</p>
                    </div>
                    <div className="p-2  ms-auto">
                      <p className={styles.ProctLabel}>Product quantity</p>
                      <p className={styles.ProctUnit}>10 Unit</p>
                      {/* <div style={{ display: "flex" }}>
                        <button className={styles.UnitButton}>10</button>
                        <div className={styles.ProductUnitBox}>Unit</div>
                      </div> */}
                    </div>
                  </Stack>
                </Col>

                <Col lg={2}></Col>

                <Col lg={5}>
                  <Stack direction="horizontal" gap={3}>
                    <div className="p-2">
                      <p className={styles.ProctLabel}>Per unit price</p>
                      <p className={styles.ProctUnit}>$15.00</p>
                    </div>
                    <div className="p-2  ms-auto">
                      <div className={styles.iconsClass}>
                        <p className={styles.iconsClassDelete}>
                          <Icon
                            icon="ic:baseline-delete"
                            color="red"
                            width="24"
                            height="24"
                          />
                        </p>
                      </div>
                    </div>
                  </Stack>
                </Col>
              </Row>

              <div className={styles.devider}></div>

              <Row style={{ marginTop: "2%" }}>
                <Col lg={5}>
                  <Stack direction="horizontal" gap={3}>
                    <div className="p-2">
                      <p className={styles.ProctLabel}>Product Name</p>
                      <p className={styles.ProctUnit}>Laptop</p>
                    </div>
                    <div className="p-2  ms-auto">
                      <p className={styles.ProctLabel}>Product quantity</p>
                      <p className={styles.ProctUnit}>10 Unit</p>
                      {/* <div style={{ display: "flex" }}>
                        <button className={styles.UnitButton}>10</button>
                        <div className={styles.ProductUnitBox}>Unit</div>
                      </div> */}
                    </div>
                  </Stack>
                </Col>

                <Col lg={2}></Col>

                <Col lg={5}>
                  <Stack direction="horizontal" gap={3}>
                    <div className="p-2">
                      <p className={styles.ProctLabel}>Per unit price</p>
                      <p className={styles.ProctUnit}>$15.00</p>
                    </div>
                    <div className="p-2  ms-auto">
                      <div className={styles.iconsClass}>
                        <p className={styles.iconsClassDelete}>
                          <Icon
                            icon="ic:baseline-delete"
                            color="red"
                            width="24"
                            height="24"
                          />
                        </p>
                      </div>
                    </div>
                  </Stack>
                </Col>
              </Row>

              <h5 style={{ marginTop: "4%" }}>{t("ORDER_DETAILS")}</h5>
              <Row>
                <Col lg={6}>
                  <Form.Group className={styles.LoginInput}>
                    <Form.Label>{t("ORDER_ID")}</Form.Label>
                    <Form.Control
                      {...register(
                        "SelectOrderId",
                        validationSchema.SelectOrderId
                      )}
                      required
                      isInvalid={!!formState.errors.SelectOrderId}
                      type="text"
                      name="ORDER_ID"
                      placeholder={`${t("ENTER")} ${t("ORDER_ID")}`}
                      value={randomId}
                      onChange={(e) => {
                        setRandomId(e.target.value);
                        setValue("SelectOrderId", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      style={{ height: "50px" }}
                      autoComplete="off"
                    />
                    <Icon
                      icon="icon-park-outline:reload"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      width="22"
                      height="22"
                      onClick={() => fillRandomId()}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.SelectOrderId?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className={styles.LoginInput}>
                    <Form.Label>{t("REGISTERED_USER_COMPANY")}</Form.Label>
                    <Form.Control
                      type="text"
                      name="registered"
                      {...register(
                        "Registered_user_company",
                        validationSchema.Registered_user_company
                      )}
                      required
                      isInvalid={!!formState.errors.Registered_user_company}
                      placeholder={`${t("ENTER")} ${t(
                        "REGISTERED_USER_COMPANY"
                      )}`}
                      onChange={(e) => {
                        setValue("Registered_user_company", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      autoComplete="off"
                      style={{ height: "50px" }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Registered_user_company?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("TYPE_OF_ORDER")}</Form.Label>
                    <Form.Select
                      {...register("OrderType", validationSchema.OrderType)}
                      // required
                      isInvalid={!!formState.errors.OrderType}
                      onChange={(e) => {
                        setValue("OrderType", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("TYPE_OF_ORDER")}`}
                      </option>
                      {orderTypes.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.OrderType?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("APPLICANT_AREA")}</Form.Label>
                    <Form.Select
                      {...register(
                        "Applicant_area",
                        validationSchema.Applicant_area
                      )}
                      // required
                      isInvalid={!!formState.errors.Applicant_area}
                      onChange={(e) => {
                        setValue("Applicant_area", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("APPLICANT_AREA")}`}
                      </option>
                      {applicantAreas.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Applicant_area?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                {/* <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ORDER_STATUS")}</Form.Label>
                    <Form.Select
                      {...register(
                        "Order_Status",
                        validationSchema.Order_Status
                      )}
                      // required
                      isInvalid={!!formState.errors.Order_Status}
                      onChange={(e) => {
                        setValue("Order_Status", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("ORDER_STATUS")}`}
                      </option>
                      {orderStatus.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Order_Status?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col> */}

                {/* <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("QUANTITY_UNIT")}</Form.Label>
                    <Form.Select
                      {...register(
                        "Quantity_unit",
                        validationSchema.Quantity_unit
                      )}
                      // required
                      isInvalid={!!formState.errors.Quantity_unit}
                      onChange={(e) => {
                        setValue("Quantity_unit", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("QUANTITY_UNIT")}`}
                      </option>
                      {quantityUnits.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Quantity_unit?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col> */}
                <Col lg={6}>
                  <Form.Group className={styles.LoginInput}>
                    <Form.Label>{t("TOTAL_QUANTITY")}</Form.Label>
                    <Form.Control
                      type="number"
                      name="ORDER_ID"
                      placeholder={`${t("ENTER")} ${t("QUANTITY")}`}
                      style={{ height: "50px" }}
                      autoComplete="off"
                    />
                  </Form.Group>
                </Col>

                {/* <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("TOTAL_QUANTITY")}</Form.Label>
                    <Form.Control
                      {...register(
                        "totalquantity",
                        validationSchema.totalquantity
                      )}
                      required
                      type="text"
                      name="quantity"
                      isInvalid={!!formState.errors.totalquantity}
                      placeholder={`${t("ENTER")} ${t("TOTAL_QUANTITY")}`}
                      onChange={(e) => {
                        setValue("totalquantity", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.totalquantity?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col> */}

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("CURRENCY_OF_THE_ORDER")}</Form.Label>
                    <Form.Select
                      {...register(
                        "OrderCurrency",
                        validationSchema.OrderCurrency
                      )}
                      // required
                      isInvalid={!!formState.errors.OrderCurrency}
                      onChange={(e) => {
                        setValue("OrderCurrency", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    >
                      <option value="" disabled selected>
                        {`${t("SELECT")} ${t("CURRENCY_OF_THE_ORDER")}`}
                      </option>
                      {currencyTypes.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.OrderCurrency?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Row>
                    <Col lg={12}>
                      <Form.Group className="LoginInput">
                        <Form.Label>{t("ORDER_AMOUNT")}</Form.Label>
                        <Form.Control
                          {...register(
                            "OrderAmount",
                            validationSchema.OrderAmount
                          )}
                          required
                          isInvalid={!!formState.errors.OrderAmount}
                          type="text"
                          name="email"
                          placeholder={`${t("ENTER")} ${t("ORDER_AMOUNT")}`}
                          onChange={(e) => {
                            setValue("OrderAmount", e.target.value, {
                              shouldValidate: true,
                            });
                          }}
                          autoComplete="off"
                        />
                        <Form.Control.Feedback type="invalid">
                          {formState.errors.OrderAmount?.message}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col lg={12}>
                      <div className={styles.uploadWrapper}>
                        <div className={styles.UploadDocs}>
                          <div
                            className={styles.UploadBlock}
                            onClick={handleUploadSignature}
                          >
                            <img
                              alt="Not found"
                              src={UploadImg}
                              width="40px"
                              height="40px"
                            ></img>
                            <p>{`${t("UPLOAD")} ${t("SIGNATURE")}`}</p>
                          </div>
                          <div className={styles.UploadBlockLabel}></div>
                          <input
                            type="file"
                            name="SIGNATURE"
                            ref={signatureInputRef}
                            style={{ display: "none" }}
                            accept=".pdf, image/*, .doc, .docx"
                            onChange={handleFileChange}
                          />
                        </div>
                        <div className={styles.signatureField}>
                          {signature && (
                            <img
                              src={signature}
                              alt="Uploaded Preview"
                              title={t("View Image")}
                              onClick={() => handleOpenFullImage()}
                            />
                          )}
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SPECIAL_NOTES")}</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      style={{ height: "200px" }}
                    />
                  </Form.Group>
                </Col>

                <Row>
                  <Col lg={6} md={6} sm={6} className="my-2">
                    <button className={styles.CreateBtn} type="submit">
                      {t("CREATE_ORDER")}
                    </button>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="my-2">
                    <button className={styles.BackToLgnBtn}>{t("BACK")}</button>
                  </Col>
                </Row>
              </Row>
            </Form>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </>
  );
}

export default PurchaseOrder;
