import styles from "./Inventory.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Col, Form, Row } from "react-bootstrap";
import { inventoryListData } from "../../mockData";
import InventoryModal from "./InventoryModal.js/InventoryModal";
import ConfirmModal from "../../Common/ConfirmModal";

function InventoryList() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLists, setFilteredLists] = useState(inventoryListData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [isDeleting, setIsDeleting] = useState({
    status: false,
    deleteId: "",
  });

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filtered = inventoryListData.filter(
      (order) =>
        order.MATERIAL_TYPE.toLowerCase().includes(term.toLowerCase()) ||
        order.PRODUCT_CODE.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredLists(filtered);
  };

  const handelRemove = (PRODUCT_CODE) => {
    setIsDeleting({ status: true, deleteId: PRODUCT_CODE });
  };
  const handleCloseConfirm = () => {
    const updatedLists = filteredLists.filter(
      (item) => item.PRODUCT_CODE !== isDeleting.deleteId
    );
    setFilteredLists(updatedLists);
    setIsDeleting({ ...isDeleting, status: false });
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

  const [show, setShow] = useState(false);
  const handleClose = () => {
    setShow(false);
    setIsEdit(false);
    setIsView(false);
    setSelectedItem(null);
  };
  const handleShow = () => setShow(true);
  const confirmClose = () => setIsDeleting(false);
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
                    placeholder="Search by material type/product code"
                    autoComplete="off"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </Form.Group>
              </Col>
            </Row>
            {filteredLists.map((item) => {
              return (
                <div className={styles.InventoryCard}>
                  <div className={styles.InventoryCardHead}>
                    <span>{t(item.PRODUCT_USE)}</span>
                    <p>
                      {t("MATERIAL_TYPE")} : <span>{item.MATERIAL_TYPE}</span>
                    </p>
                  </div>
                  <div className={styles.InventoryCardHead}>
                    <p>
                      {t("MATERIAL_REFERENCE")} :{" "}
                      <span>{item.MATERIAL_REFERENCE}</span>
                    </p>
                    <p>
                      {t("PRODUCT_CODE")} : <span>{item.PRODUCT_CODE}</span>
                    </p>
                  </div>
                  <div className={styles.InventoryCardDes}>
                    <p>{t(item.PRODUCT_DESCRIPTION)}</p>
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
                    <p className={styles.iconsClassDelete}>
                      <Icon
                        icon="ic:baseline-delete"
                        color="red"
                        width="24"
                        height="24"
                        onClick={() => handelRemove(item.PRODUCT_CODE)}
                      />
                    </p>
                  </div>
                  <hr />
                </div>
              );
            })}
            {filteredLists.length == 0 && (
              <div>Does not found any results.!</div>
            )}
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
        filteredLists={filteredLists}
        setFilteredLists={setFilteredLists}
      />
      <ConfirmModal
        title={"Are you sure to delete!"}
        show={isDeleting.status}
        handleCloseConfirm={handleCloseConfirm}
        confirmClose={confirmClose}
      />
    </>
  );
}

export default InventoryList;
