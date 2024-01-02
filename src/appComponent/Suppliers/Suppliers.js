import React, { useState } from "react";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import { Icon } from "@iconify/react";
import styles from "./Suppliers.module.css";
import SupplierModal from "./SupplierModal";
import Footer from "../Footer/Footer";
import { useTranslation } from "react-i18next";
import { suppliersListData } from "../../mockData";
import ConfirmModal from "../../Common/ConfirmModal";
import { Col, Form, Row } from "react-bootstrap";

function Suppliers() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredLists, setFilteredLists] = useState(suppliersListData);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [isDeleting, setIsDeleting] = useState({
    status: false,
    deleteId: "",
  });
  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
    setIsEdit(false);
    setIsView(false);
    setSelectedItem(null);
  };

  const handleShow = () => setShow(true);

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);

    const filtered = suppliersListData.filter(
      (suppliers) =>
        suppliers.name.toLowerCase().includes(term.toLowerCase()) ||
        suppliers.email.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredLists(filtered);
  };

  const handelView = (item) => {
    setIsView(true);
    setSelectedItem(item);
    setShow(true);
  };

  const handelEdit = (value) => {
    setIsEdit(true);
    setSelectedItem(value);
    setShow(true);
  };

  const handelRemove = (contactNumber) => {
    setIsDeleting({ status: true, deleteId: contactNumber });
  };

  const confirmClose = () => setIsDeleting(false);

  const handleCloseConfirm = () => {
    const updatedLists = filteredLists.filter(
      (item) => item.contactNumber !== isDeleting.deleteId
    );
    setFilteredLists(updatedLists);
    setIsDeleting({ ...isDeleting, status: false });
  };

  return (
    <section>
      <div>
        <TopHeader />
      </div>
      <div className="MainPageWrapper">
        <div>
          <Sidebar />
        </div>
        <div className="PageContent">
          <div className="PageContentHead">
            <h3>{t("SUPPLIERS_LIST")}</h3>
            <div className="ContentAddBtn" style={{ cursor: "pointer" }}>
              <div onClick={handleShow} className="ContentAddBtn">
                <Icon
                  icon="octicon:feed-plus-16"
                  color="white"
                  width="22"
                  height="22"
                />
                <span>{t("ADD_SUPPLIER")}</span>
              </div>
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
                    placeholder="Search by suppliers name/email"
                    autoComplete="off"
                    value={searchTerm}
                    onChange={handleSearch}
                  />
                </Form.Group>
              </Col>
            </Row>
            {filteredLists.map((value) => (
              <div className={styles.suppliersCard}>
                <div className={styles.suppliersCardHead}>
                  <h3>{value.name}</h3>
                  <p>{value.email}</p>
                  <p>
                    {t("ADDRESS")} : <span>{value.address}</span>
                  </p>
                </div>
                <div
                  className={`${styles.cardFlex} ${styles.suppliersCardHead}`}
                >
                  <div className={styles.contactBox}>
                    <p>{t("CONTACT_NUMBER")} : </p>
                    <span>{value.contactNumber}</span>
                  </div>

                  <div className={styles.contactBox}>
                    <p>{t("TELEPHONE_NUMBER")} : </p>
                    <span>{value.telephoneNumber}</span>
                  </div>

                  <div className={styles.iconsClass}>
                    <p className={styles.iconsClassDetails}>
                      <Icon
                        icon="tabler:list-details"
                        color="#626262"
                        width="24"
                        height="24"
                        onClick={() => handelView(value)}
                      />
                    </p>
                    <p className={styles.iconsClassEdit}>
                      <Icon
                        icon="ic:round-edit"
                        color="#626262"
                        width="24"
                        height="24"
                        onClick={() => handelEdit(value)}
                      />
                    </p>
                    <p className={styles.iconsClassDelete}>
                      <Icon
                        icon="ic:baseline-delete"
                        color="red"
                        width="24"
                        height="24"
                        onClick={() => handelRemove(value.contactNumber)}
                      />
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      <SupplierModal
        isEdit={isEdit}
        isView={isView}
        handleClose={handleClose}
        show={show}
        data={selectedItem}
        filteredLists={filteredLists}
        setFilteredLists={setFilteredLists}
      />
      <ConfirmModal
        title={`${t("SURE_TO_DELETE")}!`}
        show={isDeleting.status}
        handleCloseConfirm={handleCloseConfirm}
        confirmClose={confirmClose}
      />
    </section>
  );
}

export default Suppliers;
