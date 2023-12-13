import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import React from "react";
import { IoMdCloseCircle } from "react-icons/io";
import { shippingOptions } from "../../mockData";

import { useTranslation } from "react-i18next";
import styles from "./Shipment.module.css";

export default function ShippingMethod({
  show,
  handleClose,
  selectMethods,
  setSelectMethods,
}) {
  const handelChange = (e) => {
    const { name, checked } = e.target;
    if (checked) {
      setSelectMethods((prevSelected) => [...prevSelected, name]);
    } else {
      setSelectMethods((prevSelected) =>
        prevSelected.filter((checkbox) => checkbox !== name)
      );
    }
  };

  const { t } = useTranslation();

  return (
    <Modal show={show} onHide={handleClose}>
      <div className="SignupPopup">
        <Modal.Header>
          <Modal.Title>{t("SHIPPING_METHOD")}</Modal.Title>
          <IoMdCloseCircle onClick={handleClose} />
        </Modal.Header>
        <Modal.Body>
          {shippingOptions.map((checkbox) => (
            <div key={checkbox.label} className="signupCheckbox">
              <label htmlFor={checkbox.value}>{checkbox.label}</label>
              <input
                type="checkbox"
                name={checkbox.label}
                id={checkbox.label}
                onChange={(e) => handelChange(e)}
                checked={selectMethods.includes(checkbox.label)}
              />
            </div>
          ))}
        </Modal.Body>
        <Modal.Footer className={styles.methodFooter}>
          <Button variant="secondary" onClick={handleClose}>
            {t("CLOSE")}
          </Button>
          <Button variant="primary" onClick={handleClose}>
            {t("SUBMIT")}
          </Button>
        </Modal.Footer>
      </div>
    </Modal>
  );
}
