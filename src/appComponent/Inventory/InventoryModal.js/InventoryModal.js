import styles from "../Inventory.module.css";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Form, Row, Col } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import UploadImg from "../../../Assests/Images/UploadImg.svg";
import { materialTypes, locations, quantityUnits } from "../../../mockData.js";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { validationSchema } from "../../../Common/ValidationSchema.js";
import { toast } from "react-toastify";

function InventoryModal({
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
  const [dataSheet, setDataSheet] = useState("");
  const [msds, setMsds] = useState("");
  const dataSheetInputRef = useRef(null);
  const msdsfileInputRef = useRef(null);

  const handleUploadDataSheet = () => {
    dataSheetInputRef.current.click();
  };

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
    }
  }, [data, isView, isEdit]);

  const handleUploadMsds = () => {
    msdsfileInputRef.current.click();
  };

  const renderTitle = () => {
    if (isView) {
      return t("INVENTORY_DETAILS");
    } else if (isEdit) {
      return t("EDIT_INVENTORY");
    } else {
      return t("Add_INVENTORY");
    }
  };

  const renderSubmitButton = () => {
    if (isView) {
      return t("CLOSE");
    } else if (isEdit) {
      return t("UPDATE_INVENTORY");
    } else {
      return t("Add_INVENTORY");
    }
  };

  const handleFileChange = (event) => {
    const labelName = event.target.name;
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      const fileExtension = selectedFile.name.split(".").pop().toLowerCase();
      const allowedExtensions = [
        "jpg",
        "jpeg",
        "gif",
        "png",
        "pdf",
        "doc",
        "docx",
      ];

      if (allowedExtensions.includes(fileExtension)) {
        if (labelName === "dataSheet") {
          setDataSheet(selectedFile);
        } else if (labelName === "msds") {
          setMsds(selectedFile);
        }
      } else {
        toast.info("Please upload an image, pdf, or doc file.");
      }
    }
  };

  const handelSubmit = (formData) => {
    if (isEdit) {
      const updatedData = {
        ...data,
        ...formData,
      };

      const index = filteredLists.findIndex(
        (item) => item.PRODUCT_CODE === data.PRODUCT_CODE
      );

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
    reset();
  };

  const handleIconClose = () => {
    reset();
    handleClose();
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
              <Row>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("PRODUCT_USE")}</Form.Label>
                    <Form.Control
                      {...register("PRODUCT_USE", validationSchema.PRODUCT_USE)}
                      isInvalid={!!formState.errors.PRODUCT_USE}
                      type="text"
                      placeholder={`${t("ENTER")} ${t("PRODUCT_USE")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.PRODUCT_USE?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("MATERIAL_TYPE")}</Form.Label>
                    <Form.Select
                      {...register(
                        "MATERIAL_TYPE",
                        validationSchema.MATERIAL_TYPE
                      )}
                      isInvalid={!!formState.errors.MATERIAL_TYPE}
                      type="text"
                      disabled={isView}
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("MATERIAL_TYPE")}`}
                      </option>
                      {materialTypes.map((val) => {
                        return <option value={val.label}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.MATERIAL_TYPE?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("MATERIAL_REFERENCE")}</Form.Label>
                    <Form.Control
                      {...register(
                        "MATERIAL_REFERENCE",
                        validationSchema.MATERIAL_REFERENCE
                      )}
                      isInvalid={!!formState.errors.MATERIAL_REFERENCE}
                      type="text"
                      name="MATERIAL_REFERENCE"
                      placeholder={`${t("ENTER")} ${t("MATERIAL_REFERENCE")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.MATERIAL_REFERENCE?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("PRODUCT_CODE")}</Form.Label>
                    <Form.Control
                      {...register(
                        "PRODUCT_CODE",
                        validationSchema.PRODUCT_CODE
                      )}
                      isInvalid={!!formState.errors.PRODUCT_CODE}
                      type="text"
                      placeholder={`${t("ENTER")} ${t("PRODUCT_CODE")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.PRODUCT_CODE?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("LOCATION")}</Form.Label>
                    <Form.Select
                      disabled={isView}
                      {...register("Location", validationSchema.Location)}
                      isInvalid={!!formState.errors.Location}
                      type="text"
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("LOCATION")}`}
                      </option>
                      {locations.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Location?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("UNIT_OF_INVENTORY")}</Form.Label>
                    <Form.Select
                      disabled={isView}
                      {...register(
                        "Inventory_Unit",
                        validationSchema.Inventory_Unit
                      )}
                      isInvalid={!!formState.errors.Inventory_Unit}
                      type="text"
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("CALLED")}  ${t(
                          "UNIT_OF_INVENTORY"
                        )}`}
                      </option>
                      {quantityUnits.map((val) => {
                        return <option value={val.value}>{val.label}</option>;
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Inventory_Unit?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("PRODUCT_DESCRIPTION")}</Form.Label>
                    <Form.Control
                      {...register(
                        "PRODUCT_DESCRIPTION",
                        validationSchema.PRODUCT_DESCRIPTION
                      )}
                      isInvalid={!!formState.errors.PRODUCT_DESCRIPTION}
                      name="PRODUCT_DESCRIPTION"
                      as="textarea"
                      rows={3}
                      placeholder={`${t("ENTER")} ${t("PRODUCT_DESCRIPTION")}`}
                      disabled={isView}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.PRODUCT_DESCRIPTION?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={12}>
                  <div className={styles.uploadAttachments}>
                    <p>{`${t("UPLOAD")} ${t("ATTACHMENTS")}`}</p>
                  </div>
                  <div className={styles.UploadFile}>
                    <div className={styles.UploadDocs}>
                      <div
                        className={styles.UploadBlock}
                        onClick={handleUploadDataSheet}
                      >
                        <img
                          alt="Not found"
                          src={UploadImg}
                          width="40px"
                          height="40px"
                        ></img>
                      </div>
                      <div className={styles.UploadBlockLabel}>
                        <p>{`${t("UPLOAD")} ${t("DATA_SHEETS")}`}</p>
                      </div>
                      <input
                        type="file"
                        name="dataSheet"
                        ref={dataSheetInputRef}
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                        disabled={isView}
                      />
                      <p>{dataSheet.name}</p>
                    </div>
                    <div className={styles.UploadDocs}>
                      <div
                        className={styles.UploadBlock}
                        onClick={handleUploadMsds}
                      >
                        <img
                          alt="Not found"
                          src={UploadImg}
                          width="40px"
                          height="40px"
                        ></img>
                      </div>
                      <div className={styles.UploadBlockLabel}>
                        <p>{`${t("UPLOAD")} ${t("MSDS")}`}</p>
                      </div>
                      <input
                        type="file"
                        name="msds"
                        ref={msdsfileInputRef}
                        style={{ display: "none" }}
                        onChange={handleFileChange}
                        disabled={isView}
                      />
                      <p>{msds.name}</p>
                    </div>
                  </div>
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="primary"
                type="submit"
                className={styles.InventoryFooterBtn}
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

export default InventoryModal;
