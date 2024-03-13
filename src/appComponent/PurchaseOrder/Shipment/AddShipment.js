import React, { useEffect, useState } from "react";
import styles from "../PurchaseOrderDetails.module.css";
import { Row, Col, Form, Button } from "react-bootstrap";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";

import {
  addShipment,
  clearShipments,
} from "../../../Redux/Slices/AddShipmentSlice";
import { useDispatch, useSelector } from "react-redux";
import { v4 as uuidv4 } from "uuid";
import AddContainers from "./AddContainers";

function AddShipment({ inventoryItems, setInventoryItems }) {
  const { t } = useTranslation();
  const uniqueId = uuidv4();

  const dispatch = useDispatch();
  const shipmentState = useSelector((state) => state.newshipment);

  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
  };

  const handleOpen = () => {
    setShow(true);
  };

  const handleAddShipmentClick = () => {
    dispatch(addShipment({ ship_id: uniqueId, shipment_data: {} }));
  };

  const handleClearShipmentsClick = () => {
    dispatch(clearShipments());
  };

  useEffect(() => {
    if (shipmentState?.newshipments.length == 0) {
      handleAddShipmentClick();
    }
  }, []);

  return (
    <div>
      <div className={styles.InputSection}>
        <div className="InputSectionField">
          <Row>
            <Col lg={6}></Col>
            <Col lg={6}>
              <Button
                className={styles.addShipmentBtn}
                onClick={handleAddShipmentClick}
              >
                + Add Shipment
              </Button>
              <Button
                className={styles.clearShipmentsBtn}
                onClick={handleClearShipmentsClick}
              >
                Clear Shipments
              </Button>
            </Col>
          </Row>
        </div>
      </div>
      <Row className={styles.shipmentType} lg={6}>
        {shipmentState?.newshipments.map((shipment, index) => (
          <Col
            key={index}
            className={styles.selectShipment}
            onClick={handleOpen}
          >
            <div className={styles.shipmentText}>
              {t("SHIPMENT")} {index + 1}
            </div>
            <div>
              <Icon
                icon="ic:baseline-delete"
                color="white"
                width="20"
                height="20"
                style={{ cursor: "pointer" }}
              />
              <Icon
                icon="mingcute:check-fill"
                color="white"
                width="20"
                height="20"
              />
            </div>
          </Col>
        ))}
      </Row>

      <AddContainers
        show={show}
        handleClose={handleClose}
        inventoryItems={inventoryItems}
        setInventoryItems={setInventoryItems}
      />
    </div>
  );
}

export default AddShipment;
