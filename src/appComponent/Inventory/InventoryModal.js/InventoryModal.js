import { useMemo } from "react";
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
import CitransApi from "../../../helpers/Api.js";
import { useSelector } from "react-redux";
import Loader from "../../../Common/LoadingSpinner.js";
import Toster from "../../../Utils/Toster.js";
import { STATUS_CODES } from "../../../Utils/StatusCode.js";
import { STATUS_MSG } from "../../../Utils/StatusMsg.js";
import Tooltip from "@mui/material/Tooltip";
import { Icon } from "@iconify/react";

function InventoryModal({
  show,
  handleClose,
  isEdit,
  isView,
  data,

  handleGetInventoryList,
}) {
  const isAuthenticated = useSelector((state) => state.user.userToken);

  const { register, handleSubmit, setValue, formState, reset } = useForm({
    mode: "onChange",
  });

  const { t } = useTranslation();
  const [dataSheet, setDataSheet] = useState("");
  const [msds, setMsds] = useState("");

  const [dataSheetupdate, setDataSheetupdate] = useState("");
  const [msdsupdate, setMsdsupdate] = useState("");

  const [dataSheetpreview, setDataSheetpreview] = useState("");
  const [msdsSheetpreview, setMsdsSheetpreview] = useState("");
  const [msdspreview, setMsdspreview] = useState("");
  const dataSheetInputRef = useRef(null);
  const msdsfileInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const msdsUpdateRef = useRef(null);

  const [inventoryId, setInventoryId] = useState();

  const [location, setLocation] = useState();
  const [materialType, setMaterialType] = useState();
  const [inventoryUnit, setInventoryUnit] = useState();

  const [locationList, setLocationList] = useState([]);
  const [materialTypeList, setMaterialTypeList] = useState([]);
  const [inventoryUnitList, setInventoryUnitList] = useState([]);

  const [isLoading, setIsloading] = useState(false);

  const [isDataSheetImg, SetIsDataSheetImg] = useState(false);
  const [isMsdsSheetImg, SetIsMsdsSheetImg] = useState(false);

  const validExtensions = [".png", ".jpeg", ".jpg"];

  const MetadataKeys = "material_type,location,unit_of_inventory";

  const handleUploadDataSheet = () => {
    dataSheetInputRef.current.click();
  };

  const handleFileSelectforMsds = () => {
    msdsUpdateRef.current.click();
  };

  useMemo(() => {
    let res = CitransApi.getMetaData(MetadataKeys);
    res.then((data) => {
      setLocationList(data.data.location);
      setMaterialTypeList(data.data.material_type);
      setInventoryUnitList(data.data.unit_of_inventory);
    });
  }, []);

  useEffect(() => {
    if (isEdit || isView) {
      setValue("PRODUCT_USE", data.product_use);
      setValue("MATERIAL_TYPE", data.meta_material_type);
      setValue("MATERIAL_REFERENCE", data.material_reference);
      setValue("PRODUCT_CODE", data.product_code);
      setValue("Location", data.meta_location);
      setValue("Inventory_Unit", data.meta_unit_of_inventory);
      setValue("PRODUCT_DESCRIPTION", data.product_description);
      setLocation(data.meta_location);
      setMaterialType(data.meta_material_type);
      setInventoryUnit(data.meta_unit_of_inventory);
      setInventoryId(data.inventory_id);

      setDataSheet(data.attachment_data_sheet);
      setMsds(data.attachment_msds);

      setDataSheetpreview(data.attachment_data_sheet);
      setMsdspreview(data.attachment_msds);

      setDataSheetupdate(data.attachment_data_sheet);
      setMsdsupdate(data.attachment_msds);

      const extensionForSheet = data.attachment_data_sheet
        ?.substring(data.attachment_data_sheet.lastIndexOf("."))
        .toLowerCase();
      const isValidExtensionForSheet =
        validExtensions.includes(extensionForSheet);

      const extensionForMsds = data.attachment_msds
        ?.substring(data.attachment_msds.lastIndexOf("."))
        .toLowerCase();
      const isValidExtensionForMsds =
        validExtensions.includes(extensionForMsds);

      SetIsDataSheetImg(isValidExtensionForSheet);
      SetIsMsdsSheetImg(isValidExtensionForMsds);
    }
  }, [data, isView, isEdit]);

  console.log("data sheet preview ", dataSheetpreview);

  const handleUploadMsds = () => {
    msdsfileInputRef.current.click();
  };
  const handleFileSelect = () => {
    fileInputRef.current.click();
  };

  const handleFileChangeforDataSheet = (e) => {
    const file = e.target.files[0];

    if (file) {
      setDataSheetupdate(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setDataSheetpreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const HandlePrviewImageForDataSheet = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDataSheetpreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const HandlePrviewImageForMsds = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMsdsSheetpreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleFileChangeforMsds = (e) => {
    const file = e.target.files[0];

    if (file) {
      setMsdsupdate(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setMsdspreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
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
      handleUpdateData(formData);
      const updatedData = {
        ...data,
        ...formData,
      };

      handleClose();
    } else if (isView) {
      handleIconClose();
    } else {
      handlePostData(formData);
    }
    // handleClose();
    reset();
  };

  const handlePostData = (formData) => {
    setIsloading(true);
    let Postdata = new FormData();
    Postdata.append("inventory_id", "");
    Postdata.append("product_use", formData.PRODUCT_USE);
    Postdata.append("material_type", materialType);
    Postdata.append("material_reference", formData.MATERIAL_REFERENCE);
    Postdata.append("product_code", formData.PRODUCT_CODE);
    Postdata.append("location", location);
    Postdata.append("unit_of_inventory", inventoryUnit);
    Postdata.append("product_description", formData.PRODUCT_DESCRIPTION);
    Postdata.append("attachment_data_sheet", dataSheet);
    Postdata.append("attachment_msds", msds);

    let res = CitransApi.postInventoryData(isAuthenticated, Postdata);
    res.then((response) => {
      setIsloading(false);
      const ResponseCode = STATUS_MSG[response.data.code];
      if (response.code === STATUS_CODES.SUCCESS) {
        Toster(t("POST"), "success");
        handleGetInventoryList();
        handleClose();
        setMsdsSheetpreview("");
        setDataSheetpreview("");
        setDataSheet("");
        setMsds("");
      } else {
        Toster(t(ResponseCode), "error");
        handleGetInventoryList();
        handleClose();
      }
    });
  };

  const handleUpdateData = (formData) => {
    setIsloading(true);
    let Postdata = new FormData();
    Postdata.append("inventory_id", inventoryId);
    Postdata.append("product_use", formData.PRODUCT_USE);
    Postdata.append("material_type", materialType);
    Postdata.append("material_reference", formData.MATERIAL_REFERENCE);
    Postdata.append("product_code", formData.PRODUCT_CODE);
    Postdata.append("location", location);
    Postdata.append("unit_of_inventory", inventoryUnit);
    Postdata.append("product_description", formData.PRODUCT_DESCRIPTION);
    Postdata.append("attachment_data_sheet", dataSheetupdate);
    Postdata.append("attachment_msds", msdsupdate);

    let res = CitransApi.updateInventoryData(isAuthenticated, Postdata);
    res.then((response) => {
      setIsloading(false);
      setMsds("");
      setDataSheet("");
      setMsdspreview("");
      setDataSheetpreview("");
      setDataSheetupdate();
      setMsdsupdate();
      const ResponseCode = STATUS_MSG[response.data.code];
      if (response.code === STATUS_CODES.SUCCESS) {
        Toster(t("INVENTORY_UPDATE"), "success");
        handleGetInventoryList();
        handleClose();
      } else {
        Toster(t(ResponseCode), "error");
        handleGetInventoryList();
        handleClose();
      }
    });
  };

  const handleIconClose = () => {
    reset();
    handleClose();
  };

  console.log("dataSheetpreview ", dataSheetpreview);
  return (
    <>
      {isLoading ? (
        <>
          <Loader />
        </>
      ) : null}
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
                      onChange={(e) => setMaterialType(e.target.value)}
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("MATERIAL_TYPE")}`}
                      </option>
                      {materialTypeList?.map((val) => {
                        return (
                          <option value={val.value_code} key={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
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
                      onChange={(e) => setLocation(e.target.value)}
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("LOCATION")}`}
                      </option>
                      {locationList?.map((val) => {
                        return (
                          <option value={val.value_code} key={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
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
                      onChange={(e) => setInventoryUnit(e.target.value)}
                    >
                      <option value="" selected>
                        {`${t("SELECT")} ${t("CALLED")}  ${t(
                          "UNIT_OF_INVENTORY"
                        )}`}
                      </option>
                      {inventoryUnitList?.map((val) => {
                        return (
                          <option value={val.value_code} key={val.value_code}>
                            {val.value_desc}
                          </option>
                        );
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
                    {isView ? (
                      <div className={styles.UploadDocs}>
                        <div className={styles.UploadBlock}>
                          {dataSheetpreview === null ? (
                            <>
                              <img
                                alt="Not found"
                                src={UploadImg}
                                width="40px"
                                height="40px"
                                title="no preview available"
                              ></img>
                            </>
                          ) : (
                            <>
                              {isDataSheetImg ? (
                                <img
                                  alt="Not found"
                                  src={dataSheetpreview}
                                  width="100%"
                                  height="100%"
                                  title="Click to preview"
                                  onClick={() => window.open(dataSheetpreview)}
                                ></img>
                              ) : (
                                <Icon
                                  icon="solar:document-bold"
                                  color="rgba(130, 130, 130, 0.8509803921568627)"
                                  width="100"
                                  height="100"
                                  onClick={() => window.open(dataSheetpreview)}
                                  // vFlip={true}
                                />
                                // <img
                                //   alt="Not found"
                                //   src={UploadImg}
                                //   width="40px"
                                //   height="40px"
                                //   title="Click to download"
                                //   onClick={() => window.open(dataSheetpreview)}
                                // ></img>
                              )}
                            </>
                          )}
                        </div>

                        <div className={styles.UploadBlockLabel}>
                          <p>{`${t("DATA_SHEETS")}`}</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {isEdit ? (
                          <div className={styles.UploadDocs}>
                            <div
                              className={styles.UploadBlock}
                              onClick={handleFileSelect}
                            >
                              <input
                                type="file"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                accept=".jpg, .jpeg, .png, .pdf, .doc, .docx"
                                onChange={handleFileChangeforDataSheet}
                              />
                              {isDataSheetImg ? (
                                <img
                                  alt="Not found"
                                  src={dataSheetpreview}
                                  width="100%"
                                  height="100%"
                                  title="Click to re-upload"
                                ></img>
                              ) : (
                                <img
                                  alt="Not found"
                                  src={UploadImg}
                                  width="40px"
                                  height="40px"
                                  title="Click to re-upload"
                                ></img>
                              )}
                            </div>
                            <div className={styles.UploadBlockLabel}>
                              <p>{`Re-${t("UPLOAD")} ${t("DATA_SHEETS")}`}</p>
                            </div>
                          </div>
                        ) : (
                          <div className={styles.UploadDocs}>
                            <div
                              className={styles.UploadBlock}
                              onClick={handleUploadDataSheet}
                            >
                              {dataSheet ? (
                                <>
                                  {dataSheet.type === "image/png" ? (
                                    <img
                                      alt="image"
                                      src={dataSheetpreview}
                                      width="100%"
                                      height="100%"
                                    ></img>
                                  ) : (
                                    <Icon
                                      icon="solar:document-bold"
                                      color="rgba(130, 130, 130, 0.8509803921568627)"
                                      width="100"
                                      height="100"
                                      // vFlip={true}
                                    />
                                  )}
                                </>
                              ) : (
                                <>
                                  <img
                                    alt="Not found"
                                    src={UploadImg}
                                    width="40px"
                                    height="40px"
                                  ></img>
                                </>
                              )}
                            </div>
                            <div className={styles.UploadBlockLabel}>
                              <p>{`${t("UPLOAD")} ${t("DATA_SHEETS")}`}</p>
                            </div>
                            <input
                              type="file"
                              name="dataSheet"
                              ref={dataSheetInputRef}
                              style={{ display: "none" }}
                              onChange={(e) => {
                                handleFileChange(e);
                                HandlePrviewImageForDataSheet(e);
                              }}
                              disabled={isView}
                            />
                            <p>{dataSheet?.name}</p>
                          </div>
                        )}
                      </>
                    )}

                    {/* ======MSDS======= */}
                    {isView ? (
                      <div className={styles.UploadDocs}>
                        <div className={styles.UploadBlock}>
                          {msdspreview === null ? (
                            <>
                              <img
                                alt="Not found"
                                src={UploadImg}
                                width="40px"
                                height="40px"
                                title="no preview available"
                              ></img>
                            </>
                          ) : (
                            <>
                              {isMsdsSheetImg ? (
                                <img
                                  alt="Not found"
                                  src={msdspreview}
                                  width="100%"
                                  height="100%"
                                  title="Click to preview"
                                  onClick={() => window.open(msdspreview)}
                                ></img>
                              ) : (
                                <Icon
                                  icon="solar:document-bold"
                                  color="rgba(130, 130, 130, 0.8509803921568627)"
                                  width="100"
                                  height="100"
                                  onClick={() => window.open(msdspreview)}
                                  // vFlip={true}
                                />
                                // <img
                                //   alt="Not found"
                                //   src={UploadImg}
                                //   width="40px"
                                //   height="40px"
                                //   title="Click to download"
                                //   onClick={() => window.open(msdspreview)}
                                // ></img>
                              )}
                            </>
                          )}
                        </div>

                        <div className={styles.UploadBlockLabel}>
                          <p>{`${t("MSDS")}`}</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {isEdit ? (
                          <div className={styles.UploadDocs}>
                            <div
                              className={styles.UploadBlock}
                              onClick={handleFileSelectforMsds}
                            >
                              <input
                                type="file"
                                ref={msdsUpdateRef}
                                style={{ display: "none" }}
                                onChange={handleFileChangeforMsds}
                              />
                              <img
                                alt="Not found"
                                src={msdspreview}
                                width="100%"
                                height="100%"
                                accept=".jpg, .jpeg, .gif, .png, .pdf, .doc, .docx"
                                title="Click to re-upload"
                              ></img>
                            </div>
                            <div className={styles.UploadBlockLabel}>
                              <p>{`Re-${t("UPLOAD")} ${t("MSDS")}`}</p>
                            </div>
                          </div>
                        ) : (
                          <div className={styles.UploadDocs}>
                            <div
                              className={styles.UploadBlock}
                              onClick={handleUploadMsds}
                            >
                              {msds ? (
                                <>
                                  {msds.type === "image/png" ? (
                                    <img
                                      alt="Not found"
                                      src={msdsSheetpreview}
                                      width="100%"
                                      height="100%"
                                    ></img>
                                  ) : (
                                    <Icon
                                      icon="solar:document-bold"
                                      color="rgba(130, 130, 130, 0.8509803921568627)"
                                      width="100"
                                      height="100"
                                      // vFlip={true}
                                    />
                                  )}
                                </>
                              ) : (
                                <img
                                  alt="Not found"
                                  src={UploadImg}
                                  width="40px"
                                  height="40px"
                                ></img>
                              )}
                            </div>
                            <div className={styles.UploadBlockLabel}>
                              <p>{`${t("UPLOAD")} ${t("MSDS")}`}</p>
                            </div>
                            <input
                              type="file"
                              name="msds"
                              ref={msdsfileInputRef}
                              style={{ display: "none" }}
                              onChange={(e) => {
                                handleFileChange(e);
                                HandlePrviewImageForMsds(e);
                              }}
                              disabled={isView}
                            />
                            <p>{msds?.name}</p>
                          </div>
                        )}
                      </>
                    )}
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
