import Modal from "react-bootstrap/Modal";
import React, { useEffect, useState } from "react";
import { IoMdCloseCircle } from "react-icons/io";

import { useTranslation } from "react-i18next";
import CitransApi from "../../helpers/Api";
import { MetaDetaKey } from "../../metaDataKey/MetaDetaKey";

export default function ShippingMethod({
  show,
  handleClose,
  selectMethods,
  setSelectMethods,
}) {
  const { t } = useTranslation();
  const [methods, setMethods] = useState([]);

  const handleChangeCheckBox = (value) => {
    if (value == selectMethods) {
      setSelectMethods("");
      handleClose();
    } else {
      setSelectMethods(value);
      handleClose();
    }
  };

  useEffect(() => {
    let res = CitransApi.getMetaData(MetaDetaKey.SHIPPING_METHOD);
    res.then((data) => {
      setMethods(data.data.shipping_method);
    });
  }, []);

  return (
    <Modal show={show} onHide={handleClose}>
      <div className="SignupPopup">
        <Modal.Header>
          <Modal.Title>{t("SHIPPING_METHOD")}</Modal.Title>
          <IoMdCloseCircle onClick={handleClose} />
        </Modal.Header>
        <Modal.Body>
          {methods?.map((checkbox, index) => (
            <div
              key={index}
              className="signupCheckbox"
              onClick={() => {
                handleChangeCheckBox(checkbox.value_desc);
              }}
            >
              <label htmlFor={checkbox.value}>{checkbox.value_desc}</label>
              <input
                type="checkbox"
                checked={selectMethods === checkbox.value_desc}
              />
            </div>
          ))}
        </Modal.Body>
        {/* <Modal.Footer className={styles.methodFooter}>
          <Button variant="secondary" onClick={handleClose}>
            {t("CLOSE")}
          </Button>
          <Button variant="primary" onClick={handleClose}>
            {t("SUBMIT")}
          </Button>
        </Modal.Footer> */}
      </div>
    </Modal>
  );
}
