import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import styles from "./Suppliers.module.css";
import { Form, Row, Col } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { validation } from "./validation";

function SupplierModal({
  show,
  handleClose,
  isEdit,
  isView,
  data,
  filteredLists,
  setFilteredLists,
}) {
  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });
  const { t } = useTranslation();
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (isEdit || isView) {
      const fieldValues = Object.entries(data).map(([name, value]) => ({
        name,
        value,
      }));

      // Loop through the array and set values using setValue
      fieldValues.forEach(({ name, value }) => {
        // console.log(name, value, "name, valuename, value");
        setValue(name, t(value));
      });
      setPhone(data.contactNumber);
    }
  }, [data, isView, isEdit]);

  const renderTitle = () => {
    if (isView) {
      return t("SUPPLIERS_DETAILS");
    } else if (isEdit) {
      return t("EDIT_SUPPLIER");
    } else {
      return t("ADD_SUPPLIER");
    }
  };

  const renderSubmitButton = () => {
    if (isView) {
      return t("CLOSE");
    } else if (isEdit) {
      return t("UPDATE_SUPPLIER");
    } else {
      return t("ADD_SUPPLIER");
    }
  };

  const handelSubmit = (formData) => {
    if (isEdit) {
      const updatedData = {
        ...data,
        ...formData,
      };

      const index = filteredLists.findIndex((item) => item.name === data.name);

      if (index !== -1) {
        const updatedList = [...filteredLists];
        updatedList[index] = updatedData;

        setFilteredLists(updatedList);
      }
    } else if (isView) {
      handleIconClose();
    } else {
      setFilteredLists([...filteredLists, formData]);
    }
    handleClose();
    setPhone();
    reset();
  };

  const handleIconClose = () => {
    reset();
    handleClose();
    setPhone();
  };

  const handelNumberChange = (phone) => {
    setPhone(phone);
    setValue("contactNumber", phone);
  };

  return (
    <>
      <Modal size="lg" show={show} onHide={handleIconClose}>
        <div className="SignupPopup AddPopUp">
          <Modal.Header>
            <Modal.Title>{renderTitle()}</Modal.Title>
            <IoMdCloseCircle onClick={handleIconClose} />
          </Modal.Header>
          <Form noValidate onSubmit={handleSubmit(handelSubmit)}>
            <Modal.Body>
              <Row className="formInputSpace">
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("SUPPLIER_NAME")}</Form.Label>
                    <Form.Control
                      {...register("name", validation.name)}
                      isInvalid={!!formState.errors.name}
                      placeholder={`${t("ENTER")} ${t("SUPPLIER_NAME")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.name?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("EMAIL")}</Form.Label>
                    <Form.Control
                      {...register("email", validation.email)}
                      isInvalid={!!formState.errors.email}
                      type="text"
                      placeholder={`${t("ENTER")} ${t("EMAIL")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.email?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("CONTACT_NUMBER")}</Form.Label>
                    <PhoneInput
                      disabled={isView}
                      {...register("contactNumber", validation.contactNumber)}
                      value={phone}
                      country={"us"}
                      onChange={(phone) => handelNumberChange(phone)}
                    />
                    <div className="validateError">
                      {!phone && formState.errors.contactNumber?.message}
                    </div>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("TELEPHONE_NUMBER")}</Form.Label>
                    <Form.Control
                      {...register(
                        "telephoneNumber",
                        validation.telephoneNumber
                      )}
                      isInvalid={!!formState.errors.telephoneNumber}
                      type="text"
                      placeholder={`${t("ENTER")} ${t("TELEPHONE_NUMBER")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.telephoneNumber?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>{" "}
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ADDRESS")}</Form.Label>
                    <Form.Control
                      {...register("address", validation.address)}
                      isInvalid={!!formState.errors.address}
                      type="text"
                      placeholder={`${t("ENTER")} ${t("ADDRESS")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.address?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("TAX_ID")}</Form.Label>
                    <Form.Control
                      type="text"
                      name="product"
                      placeholder={`${t("ENTER")} ${t("TAX_ID")}`}
                      disabled={isView}
                    />
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("CODE_SUPPLIER")}</Form.Label>
                    <Form.Control
                      type="text"
                      name="product"
                      placeholder={`${t("ENTER")} ${t("CODE_SUPPLIER")}`}
                      disabled={isView}
                    />
                  </Form.Group>
                </Col>
              </Row>
              <div className={styles.AuthorizedClass}>
                <h3>{t("AUTHORIZED_PERSON")} 1</h3>
                <Row className="formInputSpace">
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("PERSON_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="product"
                        placeholder={`${t("ENTER")} ${t("PERSON_NAME")}`}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("EMAIL")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="product"
                        placeholder={`${t("ENTER")} ${t("EMAIL")}`}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("CONTACT_NUMBER")}</Form.Label>
                      <PhoneInput
                        country={"us"}
                        // value={phone}
                        onChange={(phone) => console.log({ phone })}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
              <div className={styles.AuthorizedClass}>
                <h3>{t("AUTHORIZED_PERSON")} 2</h3>
                <Row className="formInputSpace">
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("PERSON_NAME")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="product"
                        placeholder={`${t("ENTER")} ${t("PERSON_NAME")}`}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("EMAIL")}</Form.Label>
                      <Form.Control
                        type="text"
                        name="product"
                        placeholder={`${t("ENTER")} ${t("EMAIL")}`}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                  <Col lg={6}>
                    <Form.Group className="LoginInput">
                      <Form.Label>{t("CONTACT_NUMBER")}</Form.Label>
                      <PhoneInput
                        country={"us"}
                        // value={phone}
                        onChange={(phone) => console.log({ phone })}
                        disabled={isView}
                      />
                    </Form.Group>
                  </Col>
                </Row>
              </div>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="primary"
                type="submit"
                className={styles.supplierBtn}
              >
                {renderSubmitButton()}
              </Button>
            </Modal.Footer>
          </Form>
        </div>
      </Modal>
    </>
  );
}

export default SupplierModal;
