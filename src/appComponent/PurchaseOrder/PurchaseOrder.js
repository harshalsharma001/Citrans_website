import React from "react";
import { useEffect, useRef, useMemo } from "react";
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
import { useLocation } from "react-router-dom";

import { useSelector } from "react-redux";
import Dropdown from "react-bootstrap/Dropdown";
import ListGroup from "react-bootstrap/ListGroup";
import { useForm } from "react-hook-form";
import { validationSchema } from "../../Common/ValidationSchema";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useDispatch } from "react-redux";
import { STATUS_CODES } from "../../Utils/StatusCode.js";
import CitransApi from "../../helpers/Api.js";
import Toster from "../../Utils/Toster.js";
import SignatureImg from "../../Assests/Images/SignatureImg.svg";
import { MetaDetaKey } from "../../metaDataKey/MetaDetaKey";

function PurchaseOrder() {
  const { register, handleSubmit, setValue, formState } = useForm({
    mode: "onChange", // Trigger validation on onChange
  });

  const location = useLocation();
  const isAuthenticated = useSelector((state) => state.user.userToken);

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [randomId, setRandomId] = useState("");
  const [signature, setSignature] = useState(null);
  const [inventoryListarr, setInventoryListarr] = useState([]);
  const [suppliersListarr, setSuppliersListarr] = useState([]);
  const [pageNumberInventory, setPageNumberInventory] = useState(1);
  const [pageNumberSupplier, setPageNumberSupplier] = useState(1);
  const [selectedItems, setSelectedItems] = useState([]);
  const [supplierName, setSupplierName] = useState("");
  const [supplierId, setSupplierId] = useState();
  // const signatureInputRef = useRef(null);
  const [preFillData, setPreFillData] = useState(location.state);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [orderType, setOrderType] = useState([]);
  const [applicantArea, setApplicantArea] = useState([]);
  const [orderCurrency, setOrderCurrency] = useState([]);

  const metaDataApiKey = `${MetaDetaKey.TYPE_OF_ORDER},${MetaDetaKey.APPLICANT_AREA},${MetaDetaKey.CURRENCY_OF_ORDER}`;

  useEffect(() => {
    fillRandomId();
    setValue("SelectOrderId", fillRandomId());
  }, []);

  useEffect(() => {
    if (preFillData) {
      const currencyType = currencyTypes.find(
        (val) => val.value === preFillData.orderAmounnt.charAt(0)
      );
      setValue("Registered_user_company", preFillData.title);
      setValue("OrderType", preFillData.orderType);
      setValue("Applicant_area", preFillData.applicantArea);
      setValue("TotalQuantity", preFillData.totalQuantity);
      setValue("OrderCurrency", currencyType.value);
      setValue("OrderAmount", preFillData.orderAmounnt);
      setValue("SpecialNote", preFillData.specialNote);
    }
    return () => {
      setPreFillData(null);
    };
  }, []);

  const fillRandomId = () => {
    let randomInteger = Math.floor(Math.random() * 1000000); // Generate a number between 0 and 999999

    while (randomInteger < 100000) {
      randomInteger *= 10;
    }

    const formattedId = `#ORD${randomInteger.toString().slice(0, 6)}`;
    setRandomId(formattedId);
    return formattedId;
  };

  const handleGetInventoryList = () => {
    let res = CitransApi.getInventoryData(isAuthenticated, pageNumberInventory);
    res.then((data) => {
      if (
        data.code === STATUS_CODES.INVALID_TOKEN ||
        data.data.code === STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        const newInventoryList = data.data.inventoryList || [];

        if (Array.isArray(newInventoryList)) {
          setInventoryListarr([...inventoryListarr, ...newInventoryList]);
        } else {
          console.log("Invalid data format: inventoryList is not an array");
        }
      }
    });
  };

  const handleGetSuppliersList = () => {
    let res = CitransApi.getSuppliersData(isAuthenticated, pageNumberSupplier);
    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        const newSupplierList = data.data.supplierList || [];

        if (Array.isArray(newSupplierList)) {
          setSuppliersListarr([...suppliersListarr, ...newSupplierList]);
        } else {
          console.log("Invalid data format: SupplierList is not an array");
        }
      }
    });
  };

  useEffect(() => {
    fillRandomId();
    handleGetInventoryList();
  }, [pageNumberInventory]);

  useEffect(() => {
    handleGetSuppliersList();
  }, [pageNumberSupplier]);

  const handleCreate = (formData) => {
    alert("created");
    console.log("formData ", formData);
  };

  const handleCheckboxChange = (item) => {
    const selectedItem = {
      product_use: item.product_use,
      inventory_id: item.inventory_id,
      meta_unit_of_inventory_desc: item.meta_unit_of_inventory_desc,
      unit_price: item.unit_price,
      product_quantity: "",
    };

    const isSelected = selectedItems.some(
      (selectedItem) =>
        selectedItem.inventory_id == item.inventory_id &&
        selectedItem.product_use == item.product_use &&
        selectedItem.unit_price == item.unit_price &&
        selectedItem.meta_unit_of_inventory_desc ==
          item.meta_unit_of_inventory_desc
    );

    if (isSelected) {
      setSelectedItems((prevSelectedItems) =>
        prevSelectedItems.filter(
          (selectedItem) =>
            selectedItem.inventory_id !== item.inventory_id ||
            selectedItem.product_use !== item.product_use ||
            selectedItem.unit_price !== item.unit_price ||
            selectedItem.meta_unit_of_inventory_desc !==
              item.meta_unit_of_inventory_desc
        )
      );
    } else {
      setSelectedItems((prevSelectedItems) => [
        ...prevSelectedItems,
        selectedItem,
      ]);
    }
  };

  const handleProductQuantityChange = (inventory_id, value) => {
    setSelectedItems((prevSelectedItems) =>
      prevSelectedItems.map((item) =>
        item.inventory_id === inventory_id
          ? { ...item, product_quantity: value }
          : item
      )
    );
  };

  const handleChangeSupplierName = (name, id) => {
    // if (index == supplierId) {
    //   setSupplierName("");
    //   setSupplierId();
    // } else {
    //   setSupplierName(name);
    //   setSupplierId(index);
    // }
    setSupplierName(name);
    setSupplierId(id);
  };

  const getMetaData = () => {
    let res = CitransApi.getMetaData(metaDataApiKey);
    res.then((data) => {
      setApplicantArea(data.data.applicant_area);
      setOrderCurrency(data.data.currency_of_order);
      setOrderType(data.data.type_of_order);
    });
  };

  useMemo(() => {
    getMetaData();
  }, []);

  console.log("selectedItems ", selectedItems);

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
                {/* SELECT INVENTORY */}
                <Col lg={6}>
                  <Form.Group className={styles.multiSelectInput}>
                    <Form.Label className={styles.selectLabel}>
                      {t("INVENTORY_DETAILS")}
                    </Form.Label>
                    <Dropdown className="dropdownPurchaseOrder">
                      <Dropdown.Toggle
                        style={{
                          width: "100%",
                          color: "#959495",
                          backgroundColor: "#FFFFFF",
                          height: "50px",
                          border: "0.5px solid #ddd",
                          display: "flex",
                          justifyContent: "space-between",
                          textAlign: "center",
                          alignItems: "center",
                        }}
                      >
                        {t("SELECT")} {t("INVENTORY_DETAILS")}
                      </Dropdown.Toggle>

                      <Dropdown.Menu
                        style={{
                          width: "100%",
                          maxHeight: "200px",
                          overflowY: "auto",
                        }}
                        onScroll={(e) => {
                          const element = e.target;
                          if (
                            element.scrollHeight - element.scrollTop ===
                              element.clientHeight &&
                            inventoryListarr.length > 0 //check karlena ki data or ha ki nhi
                          ) {
                            setPageNumberInventory(
                              (prevPageNumber) => prevPageNumber + 1
                            );
                          }
                        }}
                      >
                        <ListGroup variant="flush">
                          {inventoryListarr?.map((item, index) => (
                            <ListGroup.Item
                              className={styles.listView}
                              key={index}
                              onClick={() => handleCheckboxChange(item)}
                            >
                              {item.product_use} / {item.inventory_id}
                              <input
                                type="checkbox"
                                checked={selectedItems.some(
                                  (selectedItem) =>
                                    selectedItem.inventory_id ===
                                      item.inventory_id &&
                                    selectedItem.product_use ===
                                      item.product_use
                                )}
                                onChange={(e) => {}}
                              />
                            </ListGroup.Item>
                          ))}
                        </ListGroup>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Form.Group>
                </Col>

                {/* SELECT SUPPLIER */}
                <Col lg={6}>
                  <Form.Group className={styles.multiSelectInput}>
                    <Form.Label className={styles.selectLabel}>
                      {t("SUPPLIER_DETAIL")}
                    </Form.Label>
                    <Dropdown
                      className="dropdownPurchaseOrder"
                      onSelect={() => setDropdownOpen(false)}
                      show={dropdownOpen}
                    >
                      <Dropdown.Toggle
                        style={{
                          width: "100%",
                          color: "#959495",
                          backgroundColor: "#FFFFFF",
                          height: "50px",
                          border: "0.5px solid #ddd",
                          display: "flex",
                          justifyContent: "space-between",
                          textAlign: "center",
                          alignItems: "center",
                        }}
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                      >
                        {supplierName ? (
                          <>{supplierName}</>
                        ) : (
                          <>
                            {t("SELECT")} {t("SUPPLIER_DETAIL")}
                          </>
                        )}
                      </Dropdown.Toggle>

                      <Dropdown.Menu
                        style={{
                          width: "100%",
                          maxHeight: "200px",
                          overflowY: "auto",
                        }}
                        onScroll={(e) => {
                          const element = e.target;
                          if (
                            element.scrollHeight - element.scrollTop ===
                              element.clientHeight &&
                            suppliersListarr.length > 0 //check karlena ki data or ha ki nhi
                          ) {
                            setPageNumberSupplier(
                              (prevPageNumber) => prevPageNumber + 1
                            );
                          }
                        }}
                      >
                        <ListGroup variant="flush">
                          {suppliersListarr?.map((person, index) => {
                            return (
                              <React.Fragment key={index}>
                                <ListGroup.Item
                                  className={styles.listView}
                                  onClick={() => {
                                    handleChangeSupplierName(
                                      person.name,
                                      person.supplier_id
                                    );
                                    setDropdownOpen(false);
                                  }}
                                >
                                  {person.name}
                                  {/* <input
                                    type="checkbox"
                                    checked={supplierId === index}
                                  ></input> */}
                                </ListGroup.Item>
                              </React.Fragment>
                            );
                          })}
                        </ListGroup>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Form.Group>
                </Col>
              </Row>

              {/* INVENTORY LIST */}
              {selectedItems?.map((item, index) => {
                return (
                  <React.Fragment key={index}>
                    <Row style={{ marginTop: "2%" }} key={index + 1}>
                      <Col lg={6}>
                        <Stack direction="horizontal" gap={3}>
                          <div className="p-2">
                            <p className={styles.ProctLabel}>Product Name</p>
                            <p className={styles.ProctUnit}>
                              {item.product_use} / {item.inventory_id}
                            </p>
                          </div>
                          <div className="p-2  ms-auto">
                            <p className={styles.ProctLabel}>
                              Product quantity
                            </p>
                            <p className={styles.ProctUnit}>
                              <input
                                style={{
                                  width: "50px",
                                  borderRadius: "6px",
                                  border: "1px solid #EEE",
                                  background: "#FFF",
                                  boxShadow:
                                    "0px 2px 9px 0px rgba(130, 130, 130, 0.17)",
                                }}
                                type="text"
                                value={item.product_quantity}
                                onChange={(e) =>
                                  handleProductQuantityChange(
                                    item.inventory_id,
                                    e.target.value
                                  )
                                }
                              ></input>{" "}
                              {item.meta_unit_of_inventory_desc}
                            </p>
                          </div>
                        </Stack>
                      </Col>

                      <Col lg={1}></Col>

                      <Col lg={5}>
                        <Stack direction="horizontal" gap={3}>
                          <div className="p-2">
                            <p className={styles.ProctLabel}>Per unit price</p>
                            <p className={styles.ProctUnit}>
                              ${item.unit_price}
                            </p>
                          </div>
                          <div className="p-2  ms-auto">
                            <div
                              className={styles.iconsClass}
                              onClick={() => handleCheckboxChange(item)}
                            >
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

                    {selectedItems.length - 1 !== index ? (
                      <div className={styles.devider}></div>
                    ) : (
                      ""
                    )}
                  </React.Fragment>
                );
              })}

              {/* ORDER DETAIL */}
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
                      <option value="" defaultValue>
                        {`${t("SELECT")} ${t("TYPE_OF_ORDER")}`}
                      </option>
                      {orderType?.map((val, index) => {
                        return (
                          <option key={index} value={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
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
                      <option value="" defaultValue>
                        {`${t("SELECT")} ${t("APPLICANT_AREA")}`}
                      </option>
                      {applicantArea.map((val, index) => {
                        return (
                          <option key={index} value={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Applicant_area?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className={styles.LoginInput}>
                    <Form.Label>{t("TOTAL_QUANTITY")}</Form.Label>
                    <Form.Control
                      {...register(
                        "TotalQuantity",
                        validationSchema.TotalQuantity
                      )}
                      required
                      isInvalid={!!formState.errors.TotalQuantity}
                      type="number"
                      min={1}
                      name="ORDER_ID"
                      placeholder={`${t("ENTER")} ${t("QUANTITY")}`}
                      onChange={(e) => {
                        setValue("TotalQuantity", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      style={{ height: "50px" }}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.TotalQuantity?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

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
                      <option value="" defaultValue>
                        {`${t("SELECT")} ${t("CURRENCY_OF_THE_ORDER")}`}
                      </option>
                      {orderCurrency.map((val, index) => {
                        return (
                          <option key={index} value={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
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
                      <Form.Group className="LoginInput">
                        <Form.Label>{t("Signature")}</Form.Label>
                        <div className={styles.showSignature}>
                          <img src={SignatureImg} alt="signature"></img>
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SPECIAL_NOTES")}</Form.Label>
                    <Form.Control
                      {...register("SpecialNote", validationSchema.SpecialNote)}
                      required
                      isInvalid={!!formState.errors.SpecialNote}
                      as="textarea"
                      rows={4}
                      style={{ height: "200px" }}
                      onChange={(e) => {
                        setValue("SpecialNote", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.SpecialNote?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Row>
                  <Col lg={6} md={6} sm={6} className="my-2">
                    <button className={styles.CreateBtn} type="submit">
                      {t("CREATE_ORDER")}
                    </button>
                  </Col>
                  <Col lg={6} md={6} sm={6} className="my-2">
                    <button className={styles.BackToLgnBtn} type="button">
                      {t("BACK")}
                    </button>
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
