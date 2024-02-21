import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import React, { useEffect, useState } from "react";
// import { useEffect } from "react";
import { IoMdCloseCircle } from "react-icons/io";
import styles from "../Shipment.module.css";
import { Col, Form, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import { useForm } from "react-hook-form";
import { validation } from "../validation";
// import CitransApi from "../../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../Common/LoadingSpinner";
// import { setInitialItems } from "../../../Redux/Slices/shipmentSlice";
import { v4 as uuidv4 } from "uuid";
import Toster from "../../../Utils/Toster";

export default function AddContainers({
  show,
  handleClose,
  order_id,
  inventory_items,
}) {
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  const uniqueId = uuidv4().substring(0, 4);

  const { t } = useTranslation();
  const dispatch = useDispatch();

  const userToken = useSelector((state) => state.user.userToken);
  // const inventoryItems = inventory_items;
  const [inventoryItems, setInventoryItems] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [containers, setContainers] = useState([]);
  const [isView, setIsView] = useState(false);

  const [productQuantityOfSameId, setProductQuantityOfSameId] = useState([]);

  const isRequired = () => {
    return isView ? null : <span className={styles.requiredAsterisk}>*</span>;
  };

  const handelIconClose = () => {
    handleClose();
  };

  //   useEffect(() => {
  //     const res = CitransApi.getOrderItems(userToken, order_id);
  //     res.then((data) => {
  //       setInventoryItems(data.data.orderItems);
  //       setSelectedItems(data.data.orderItems);
  //       dispatch(setInitialItems(data.data.orderItems));
  //     });
  //   }, [show]);

  const handelSubmit = (formData) => {
    alert("done");
  };

  const addContainer = () => {
    const newContainer = {
      container_id: uniqueId,
      container_number: "",
      batch_number: "",
      location: "",
      container_items: [],
    };
    setContainers([...containers, newContainer]);
  };

  const addProductInContainer = (containerId) => {
    const newItem = {
      id: `${uniqueId}`,
      order_item_id: "",
      quantity: "",
    };

    setContainers((prevContainers) => {
      return prevContainers.map((c) =>
        c.container_id === containerId
          ? { ...c, container_items: [...c.container_items, newItem] }
          : c
      );
    });
  };

  const deleteContainer = (index) => {
    setContainers((prevContainers) => {
      const updatedContainers = [...prevContainers];
      updatedContainers.splice(index, 1); // Remove the container at the specified index
      return updatedContainers;
    });
  };

  const deleteProductOfContainer = (containerIndex, productIndex) => {
    setContainers((prevContainers) => {
      const updatedContainers = [...prevContainers];
      const containerToUpdate = updatedContainers[containerIndex];

      if (containerToUpdate) {
        const updatedContainerItems = [...containerToUpdate.container_items];
        updatedContainerItems.splice(productIndex, 1);

        updatedContainers[containerIndex] = {
          ...containerToUpdate,
          container_items: updatedContainerItems,
        };
      }

      return updatedContainers;
    });
  };

  const updateContainerInfo = (index, field, value) => {
    setContainers((prevContainers) => {
      const updatedContainers = [...prevContainers];
      const containerToUpdate = updatedContainers[index];

      if (containerToUpdate) {
        // Update the specified field in the container
        updatedContainers[index] = {
          ...containerToUpdate,
          [field]: value,
        };
      }

      return updatedContainers;
    });
  };

  const updateProductInfoOfContainer = (
    containerIndex,
    productIndex,
    field,
    value
  ) => {
    setContainers((prevContainers) => {
      const updatedContainers = [...prevContainers];
      const containerToUpdate = updatedContainers[containerIndex];

      if (containerToUpdate) {
        const updatedProducts = [...containerToUpdate.container_items];
        const productToUpdate = updatedProducts[productIndex];

        // Check if the selected order_item_id is already present in other products of the same container
        const isValueAlreadySelected = updatedProducts.some(
          (product, idx) =>
            idx !== productIndex && product.order_item_id === value
        );

        if (!isValueAlreadySelected) {
          // Update the product only if the order_item_id is not already selected in other products
          if (productToUpdate) {
            productToUpdate[field] = value;
            updatedContainers[containerIndex] = {
              ...containerToUpdate,
              container_items: updatedProducts,
            };
          }
        } else {
          Toster(
            t("The material reference is already selected in that container."),
            "error"
          );
        }
      }

      return updatedContainers;
    });
  };

  useEffect(() => {
    setInventoryItems(inventory_items);
  }, []);

  // useEffect(() => {
  //   const updatedInventoryItems = inventoryItems.map((item) => {
  //     const matchingQuantity = productQuantityOfSameId.find(
  //       (quantityItem) => quantityItem.id === item.order_item_id
  //     );

  //     if (matchingQuantity) {
  //       // If there's a matching quantity, reduce it from product_quantity
  //       item.product_quantity -= matchingQuantity.quantity;
  //     }

  //     return item;
  //   });

  //   // Set the updated inventory items in state
  //   setInventoryItems(updatedInventoryItems);
  // }, [productQuantityOfSameId]);

  useEffect(() => {
    // Calculate total quantities for each order_item_id
    const calculateTotalQuantities = () => {
      const newTotalQuantities = {};

      containers.forEach((container) => {
        container.container_items.forEach((item) => {
          const { order_item_id, quantity } = item;

          if (newTotalQuantities[order_item_id]) {
            newTotalQuantities[order_item_id] += parseFloat(quantity);
          } else {
            newTotalQuantities[order_item_id] = parseFloat(quantity);
          }
        });
      });

      // Convert the object to an array of objects
      const newArrayQuantities = Object.keys(newTotalQuantities).map((id) => ({
        id,
        quantity: newTotalQuantities[id],
      }));

      setProductQuantityOfSameId(newArrayQuantities);
    };

    calculateTotalQuantities();
  }, [containers]);

  // console.log("productQuantityOfSameId++++++++ ", productQuantityOfSameId);

  console.log("inventoryItems++++++++ ", inventoryItems);
  // console.log("containers========", containers);

  return (
    <>
      {isLoading && <Loader />}
      <Modal size="lg" show={show} onHide={handleClose}>
        <div className="ShipmentPopup">
          <Modal.Header>
            <Modal.Title>{t("NUMBER_OF_SHIPMENT")}</Modal.Title>
            <IoMdCloseCircle onClick={handelIconClose} />
          </Modal.Header>
          <Form noValidate onSubmit={handleSubmit(handelSubmit)}>
            <Modal.Body>
              <div className={styles.shipmentWrapper}>
                <div className={styles.shipmentHeader}>{t("SHIPMENT")} 1</div>
                <Row className="">
                  <Col lg={3} className="mb-4">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_BL_OR_BOOKING")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register("BL_BOOKING", validation.BL_BOOKING)}
                        isInvalid={!!formState.errors.BL_BOOKING}
                        type="text"
                        placeholder={t("ENTER_BL_OR_BOOKING")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.BL_BOOKING?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_POL")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register("POL", validation.POL)}
                        isInvalid={!!formState.errors.POL}
                        placeholder={t("ENTER_POL")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.POL?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_SHIPPING_LINE")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register("SHIPPING_LINE", validation.SHIPPING_LINE)}
                        isInvalid={!!formState.errors.SHIPPING_LINE}
                        placeholder={t("ENTER_SHIPPING_LINE")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.SHIPPING_LINE?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_VESSEL")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register("VESSEL", validation.VESSEL)}
                        isInvalid={!!formState.errors.VESSEL}
                        placeholder={t("ENTER_VESSEL")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.VESSEL?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="">
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_INVOICE_NUMBER")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register(
                          "INVOICE_NUMBER",
                          validation.INVOICE_NUMBER
                        )}
                        isInvalid={!!formState.errors.INVOICE_NUMBER}
                        placeholder={t("ENTER_INVOICE_NUMBER")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.INVOICE_NUMBER?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("ENTER_POD")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        {...register("POD", validation.POD)}
                        isInvalid={!!formState.errors.POD}
                        placeholder={t("ENTER_POD")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.POD?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("SELECT_ETD_DATE")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        type="date"
                        // min={today}
                        {...register("ETD_DATE", validation.ETD_DATE)}
                        isInvalid={!!formState.errors.ETD_DATE}
                        placeholder={t("SELECT_ETD_DATE")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.ETD_DATE?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="">
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("SELECT_ETA_DATE")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        type="date"
                        // min={today}
                        {...register("ETA_DATE", validation.ETA_DATE)}
                        isInvalid={!!formState.errors.ETA_DATE}
                        placeholder={t("SELECT_ETA_DATE")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.ETA_DATE?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col lg={3} className="mb-3">
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("SELECT_DELIVERY_DATE")}</Form.Label>
                      <Form.Control
                        disabled={isView}
                        type="date"
                        // min={today}
                        {...register("DELIVERY_DATE", validation.DELIVERY_DATE)}
                        isInvalid={!!formState.errors.DELIVERY_DATE}
                        placeholder={t("SELECT_DELIVERY_DATE")}
                        style={{
                          height: "45px",
                          color: "#828282",
                          fontFamily: "Poppins",
                          fontSize: "13px",
                          fontStyle: "normal",
                          fontWeight: "400",
                          lineHeight: "normal",
                        }}
                      />
                      <Form.Control.Feedback type="invalid">
                        {t(formState.errors.DELIVERY_DATE?.message)}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <div className={styles.addContainerSection}>
                  <Button onClick={addContainer}>Add Container</Button>
                </div>
                {containers?.map((container, index) => {
                  return (
                    <React.Fragment key={index}>
                      <div style={{ display: "flex" }}>
                        <p style={{ width: "100px", marginTop: "-10px" }}>
                          container {index + 1}
                        </p>
                        <div className={styles.devider}></div>
                      </div>
                      <Row className="mb-3">
                        <Col className="mb-3" lg={3}>
                          <Form.Group className="LoginInput">
                            <Form.Label>
                              {t("CONTAINER_NUMBER")}
                              {isRequired()}
                            </Form.Label>
                            <Form.Control
                              disabled={isView}
                              type="text"
                              placeholder={`${t("ENTER")} ${t(
                                "CONTAINER_NUMBER"
                              )}`}
                              style={{
                                height: "45px",
                                color: "#828282",
                                fontFamily: "Poppins",
                                fontSize: "12px",
                                fontStyle: "normal",
                                fontWeight: "400",
                                lineHeight: "normal",
                              }}
                              value={container.container_number}
                              onChange={(e) =>
                                updateContainerInfo(
                                  index,
                                  "container_number",
                                  e.target.value
                                )
                              }
                            />
                          </Form.Group>
                        </Col>

                        <Col className="mb-3" lg={3}>
                          <Form.Group className="LoginInput">
                            <Form.Label>
                              {t("BATCH_NUMBER")}
                              {isRequired()}
                            </Form.Label>
                            <Form.Control
                              disabled={isView}
                              type="text"
                              placeholder={`${t("ENTER")} ${t("BATCH_NUMBER")}`}
                              style={{
                                height: "45px",
                                color: "#828282",
                                fontFamily: "Poppins",
                                fontSize: "12px",
                                fontStyle: "normal",
                                fontWeight: "400",
                                lineHeight: "normal",
                              }}
                              value={container.batch_number}
                              onChange={(e) =>
                                updateContainerInfo(
                                  index,
                                  "batch_number",
                                  e.target.value
                                )
                              }
                            />
                          </Form.Group>
                        </Col>

                        <Col className="mb-3" lg={5}>
                          <Form.Group className="LoginInput">
                            <Form.Label>
                              {t("LOCATION")}
                              {isRequired()}
                            </Form.Label>
                            <Form.Control
                              disabled={isView}
                              type="text"
                              placeholder={`${t("ENTER")} ${t("LOCATION")}`}
                              style={{
                                height: "45px",
                                color: "#828282",
                                fontFamily: "Poppins",
                                fontSize: "12px",
                                fontStyle: "normal",
                                fontWeight: "400",
                                lineHeight: "normal",
                              }}
                              value={container.location}
                              onChange={(e) =>
                                updateContainerInfo(
                                  index,
                                  "location",
                                  e.target.value
                                )
                              }
                            />
                          </Form.Group>
                        </Col>

                        <Col onClick={() => deleteContainer(index)}>
                          <p
                            className={styles.iconsClassDelete}
                            title="click to delete cotainer"
                          >
                            <Icon
                              icon="fluent:delete-12-filled"
                              color="red"
                              width="24"
                              height="24"
                              disabled
                            />
                          </p>
                        </Col>
                      </Row>

                      {/* PRODUCT ROW START++++++++++++++++++++++++ */}

                      {container?.container_items?.map(
                        (product, productIndex) => {
                          return (
                            <div
                              className={styles.shipmentProduct}
                              key={productIndex}
                            >
                              <div>
                                <div className={styles.productCount}>
                                  {t("MATERIAL_REFERENCE")}
                                  {isRequired()}
                                </div>
                                <div className={styles.productCountsdd}>
                                  <Form.Group className="LoginInputs">
                                    <Form.Select
                                      disabled={isView}
                                      style={{
                                        height: "40px",
                                        marginTop: "12px",
                                      }}
                                      value={product.order_item_id}
                                      onChange={(e) =>
                                        updateProductInfoOfContainer(
                                          index,
                                          productIndex,
                                          "order_item_id",
                                          e.target.value
                                        )
                                      }
                                    >
                                      <option value="" disabled selected>
                                        {`${t("Select")} ${t(
                                          "MATERIAL_REFERENCE"
                                        )}`}
                                      </option>
                                      {inventory_items?.map((val) => {
                                        return (
                                          <option value={val.order_item_id}>
                                            {val.material_reference}
                                          </option>
                                        );
                                      })}
                                    </Form.Select>
                                  </Form.Group>
                                </div>
                              </div>

                              <div className={styles.quantityWrapper}>
                                <div className={styles.productQuantity}>
                                  {t("PRODUCT")} 1 ({t("QUANTITY")})
                                  {isRequired()}
                                </div>
                                <p className={styles.ProctUnit}>
                                  <input
                                    style={{
                                      width: "159px",
                                      height: "40px",
                                      borderRadius: "6px",
                                      border: "1px solid #EEE",
                                      background: "#FFF",
                                      boxShadow:
                                        "0px 2px 9px 0px rgb(236 230 230)",
                                      boxSizing: "border-box",
                                      marginTop: "10px",
                                    }}
                                    placeholder={"Enter quantity"}
                                    type="number"
                                    step="0.01"
                                    value={product.quantity}
                                    onChange={(e) =>
                                      updateProductInfoOfContainer(
                                        index,
                                        productIndex,
                                        "quantity",
                                        e.target.value
                                      )
                                    }
                                  />
                                </p>
                              </div>

                              <div className={styles.subQuantityWrapper}>
                                <div className={styles.productQuantity}>
                                  {t("PRODUCT")} 1 ({t("BALANCE")})
                                </div>
                                <div className={styles.productBalance}>9</div>
                              </div>

                              <div className={styles.deleteWrapper}>
                                <p
                                  className={styles.iconsClassDelete}
                                  title="click to delete product"
                                  onClick={() =>
                                    deleteProductOfContainer(
                                      index,
                                      productIndex
                                    )
                                  }
                                >
                                  <Icon
                                    icon="fluent:delete-12-filled"
                                    color="red"
                                    width="24"
                                    height="24"
                                  />
                                </p>
                              </div>
                            </div>
                          );
                        }
                      )}

                      {/* PRODUCT ROW END++++++++++++++++++++++++ */}

                      <div
                        className={styles.addMoreSection}
                        style={{ marginBottom: "10px" }}
                      >
                        <Button
                          onClick={() =>
                            addProductInContainer(container.container_id)
                          }
                        >
                          Add More
                        </Button>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </Modal.Body>
            <Modal.Footer className={styles.shipmentFooter}>
              <Button variant="secondary" onClick={handelIconClose} size="lg">
                {t("CLOSE")}
              </Button>
              {!isView && (
                <Button type="submit" size="lg" variant="primary">
                  {t("SUBMIT")}
                </Button>
              )}
            </Modal.Footer>
          </Form>
        </div>
      </Modal>
    </>
  );
}
