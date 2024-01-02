import { useEffect } from "react";
import { useSelector } from "react-redux";
import styles from "./Inventory.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Form, Row } from "react-bootstrap";
import InventoryModal from "./InventoryModal.js/InventoryModal";
import ConfirmModal from "../../Common/ConfirmModal";
import CitransApi from "../../helpers/Api.js";
import Loader from "../../Common/LoadingSpinner.js";
import Toster from "../../Utils/Toster.js";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { useDispatch } from "react-redux";
import { STATUS_CODES } from "../../Utils/StatusCode.js";
import { STATUS_MSG } from "../../Utils/StatusMsg.js";
import CrossImg from "../../Assests/Images/CrossImg.svg";
import RightImg from "../../Assests/Images/RightImg.svg";

function InventoryList() {
  const isAuthenticated = useSelector((state) => state.user.userToken);
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [isloading, setIsloading] = useState(true);
  const [inventoryListarr, setInventoryListarr] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const status_true = 1;
  const status_false = 0;

  const [show, setShow] = useState(false);

  const [isDeleting, setIsDeleting] = useState({
    status: false,
    deleteId: "",
  });

  const handelRemove = (PRODUCT_CODE) => {
    setIsDeleting({ status: true, deleteId: PRODUCT_CODE });
  };

  const handelEdit = (item) => {
    setIsEdit(true);
    setSelectedItem(item);
    setShow(true);
  };

  const handelView = (item) => {
    setIsView(true);
    setSelectedItem(item);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setIsEdit(false);
    setIsView(false);
    setSelectedItem(null);
  };
  const handleShow = () => setShow(true);
  const confirmClose = () => setIsDeleting(false);

  const handleGetInventoryList = () => {
    let res = CitransApi.getInventoryData(isAuthenticated);
    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setInventoryListarr(data.data);
        setIsloading(false);
      }
    });
  };

  useEffect(() => {
    handleGetInventoryList();
  }, []);

  const handleUpdateStatus = (status, id) => {
    setIsloading(true);
    let Postdata = new FormData();
    Postdata.append("status", status);

    let res = CitransApi.UpdateInventoryStatus(isAuthenticated, Postdata, id);
    res.then((response) => {
      setIsloading(false);

      const ResponseCode = STATUS_MSG[response.data.code];
      if (response.code === STATUS_CODES.SUCCESS) {
        if (status == 0) {
          Toster(t("STATUS_INAVTIVE"), "success");
        } else {
          Toster(t("STATUS_UPDATED"), "success");
        }
        handleGetInventoryList();
        handleClose();
      } else {
        Toster(t(ResponseCode), "error");
        handleGetInventoryList();
        handleClose();
      }
    });
  };

  const filteredItems = Array.isArray(inventoryListarr)
    ? inventoryListarr.filter((val) => {
        const search = searchTerm.toLowerCase();
        return (
          val.product_use.toLowerCase().includes(search) ||
          val.meta_material_type_desc.toLowerCase().includes(search) ||
          val.material_reference.toLowerCase().includes(search) ||
          val.product_description.toLowerCase().includes(search) ||
          val.product_code.toLowerCase().includes(search)
        );
      })
    : [];

  return (
    <>
      {isloading ? <Loader /> : null}
      {/* <Loader /> */}
      <div>
        <TopHeader />
      </div>
      <div className="MainPageWrapper">
        <div>
          <Sidebar />
        </div>
        <div className="PageContent">
          <div className="PageContentHead">
            <h3>{t("INVENTORY_LIST")}</h3>
            <div onClick={handleShow} className="ContentAddBtn">
              <Icon
                icon="octicon:feed-plus-16"
                color="white"
                width="22"
                height="22"
              />
              <span>{t("Add_INVENTORY")}</span>
            </div>
          </div>
          <div className="ContentBody">
            <Row>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("SEARCH")}</Form.Label>
                  <Form.Control
                    type="search"
                    name="searchBox"
                    placeholder={t("SEARCH_FIELD")}
                    autoComplete="off"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
            {inventoryListarr.length > 0 ? (
              <>
                {filteredItems?.map((item) => {
                  return (
                    <>
                      {item.status == 0 ? (
                        <div className={styles.InventoryCard}>
                          <div className={styles.InventoryCardHead}>
                            <span>{t(item.product_use)}</span>
                            <p>
                              {t("MATERIAL_TYPE")} :{" "}
                              <span>{item.meta_material_type_desc}</span>
                            </p>
                          </div>
                          <div className={styles.InventoryCardHead}>
                            <p>
                              {t("MATERIAL_REFERENCE")} :{" "}
                              <span>{item.material_reference}</span>
                            </p>
                            <p>
                              {t("PRODUCT_CODE")} :{" "}
                              <span>{item.product_code}</span>
                            </p>
                          </div>
                          <div className={styles.InventoryCardDes}>
                            <p>{t(item.product_description)}</p>
                          </div>
                          <div className={styles.iconsClass}>
                            <p className={styles.iconsClassDetails}>
                              <Icon
                                icon="tabler:list-details"
                                color="#626262"
                                width="24"
                                height="24"
                                onClick={() => handelView(item)}
                              />
                            </p>

                            <p className={styles.iconsClassEdit}>
                              <Icon
                                icon="ic:round-edit"
                                color="#626262"
                                width="24"
                                height="24"
                                onClick={() => handelEdit(item)}
                              />
                            </p>

                            {/* <p className={styles.iconsClassSwitch}>
                              <Form.Check // prettier-ignore
                                type="switch"
                                id="custom-switch"
                                style={{ paddingLeft: "45px" }}
                                onChange={() => {
                                  handleUpdateStatus(
                                    status_true,
                                    item.inventory_id
                                  );
                                }}
                              />
                            </p> */}
                            <p className={styles.iconsClassSwitch}>
                              <div className={styles.imgSet}>
                                <img
                                  src={CrossImg}
                                  width="35px"
                                  height="35px"
                                  title={t("CLICK_TO_ACTIVE")}
                                  onClick={() => {
                                    handleUpdateStatus(
                                      status_true,
                                      item.inventory_id
                                    );
                                  }}
                                ></img>
                              </div>
                            </p>
                            {/* <p className={styles.iconsClassDelete}>
                              <Icon
                                icon="ic:baseline-delete"
                                color="red"
                                width="24"
                                height="24"
                                onClick={() => handelRemove(item.PRODUCT_CODE)}
                              />
                            </p> */}
                          </div>
                          <hr />
                        </div>
                      ) : (
                        <div className={styles.InventoryCard}>
                          <div className={styles.InventoryCardHead}>
                            <span>{t(item.product_use)}</span>
                            <p>
                              {t("MATERIAL_TYPE")} :{" "}
                              <span>{item.meta_material_type_desc}</span>
                            </p>
                          </div>
                          <div className={styles.InventoryCardHead}>
                            <p>
                              {t("MATERIAL_REFERENCE")} :{" "}
                              <span>{item.material_reference}</span>
                            </p>
                            <p>
                              {t("PRODUCT_CODE")} :{" "}
                              <span>{item.product_code}</span>
                            </p>
                          </div>
                          <div className={styles.InventoryCardDes}>
                            <p>{t(item.product_description)}</p>
                          </div>
                          <div className={styles.iconsClass}>
                            <p className={styles.iconsClassDetails}>
                              <Icon
                                icon="tabler:list-details"
                                color="#626262"
                                width="24"
                                height="24"
                                onClick={() => handelView(item)}
                              />
                            </p>
                            <p className={styles.iconsClassEdit}>
                              <Icon
                                icon="ic:round-edit"
                                color="#626262"
                                width="24"
                                height="24"
                                onClick={() => handelEdit(item)}
                              />
                            </p>
                            {/* <p className={styles.iconsClassSwitch}>
                              <Form.Check // prettier-ignore
                                type="switch"
                                id="custom-switch"
                                style={{ paddingLeft: "45px" }}
                                defaultChecked="true"
                                onChange={() => {
                                  handleUpdateStatus(
                                    status_false,
                                    item.inventory_id
                                  );
                                }}
                              />
                            </p> */}
                            <p className={styles.iconsClassSwitch}>
                              <div className={styles.imgSet}>
                                <img
                                  src={RightImg}
                                  width="35px"
                                  height="35px"
                                  title={t("CLICK_TO_INACTIVE")}
                                  onClick={() => {
                                    handleUpdateStatus(
                                      status_false,
                                      item.inventory_id
                                    );
                                  }}
                                ></img>
                              </div>
                            </p>
                            {/* <p className={styles.iconsClassDelete}>
                              <Icon
                                icon="ic:baseline-delete"
                                color="red"
                                width="24"
                                height="24"
                                onClick={() => handelRemove(item.PRODUCT_CODE)}
                              />
                            </p> */}
                          </div>
                          <hr />
                        </div>
                      )}
                    </>
                  );
                })}
              </>
            ) : null}
            {filteredItems.length === 0 ? <p>no match found</p> : null}
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      <InventoryModal
        isEdit={isEdit}
        isView={isView}
        handleClose={handleClose}
        show={show}
        data={selectedItem}
        inventoryListarr={inventoryListarr}
        handleGetInventoryList={handleGetInventoryList}
      />
      <ConfirmModal
        title={`${t("SURE_TO_DELETE")}!`}
        show={isDeleting.status}
        confirmClose={confirmClose}
      />
    </>
  );
}

export default InventoryList;
