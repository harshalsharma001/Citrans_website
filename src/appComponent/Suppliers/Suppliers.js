import React, { useEffect, useState } from "react";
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
import CitransApi from "../../helpers/Api";
import { useDispatch, useSelector } from "react-redux";
import Toster from "../../Utils/Toster";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import Loader from "../../Common/LoadingSpinner";
import { STATUS_MSG } from "../../Utils/StatusMsg";
import { STATUS_CODES } from "../../Utils/StatusCode";
import { STATUS } from "../../Utils/Constants";

function Suppliers() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();
  const userToken = useSelector((state) => state.user.userToken);
  const [suppliersList, setSuppliersList] = useState([]);
  const [isloading, setIsloading] = useState(false);
  const [filteredLists, setFilteredLists] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [isView, setIsView] = useState(false);
  const [isDeleting, setIsDeleting] = useState({
    status: false,
    deleteId: "",
  });
  const [show, setShow] = useState(false);

  const fetchSuppliersList = () => {
    setIsloading(true);
    let res = CitransApi.getSuppliersData(userToken);
    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
        setIsloading(false);
      } else {
        setSuppliersList(data.data);
        setFilteredLists(data.data);
        setIsloading(false);
      }
    });
  };

  useEffect(() => {
    fetchSuppliersList();
  }, []);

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

    const filtered = suppliersList.filter(
      (suppliers) =>
        suppliers.name.toLowerCase().includes(term.toLowerCase()) ||
        suppliers.email.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredLists(filtered);
  };

  const handelView = (supplier_id) => {
    setIsloading(true);
    let res = CitransApi.getSuppliersDetails(userToken, supplier_id);
    res.then((data) => {
      setIsView(true);
      setSelectedItem(data.data);
      setShow(true);
      setIsloading(false);
    });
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

  const changeSupplierStatus = (id, status) => {
    setIsloading(true);
    let postData = new FormData();
    postData.append("status", status);
    let res = CitransApi.updateSuppliersStatus(userToken, postData, id);
    res.then((response) => {
      setIsloading(false);
      const responseCode = STATUS_MSG[response.data.code];
      if (response.code === STATUS_CODES.SUCCESS) {
        Toster(t("STATUS_UPDATE"), "success");
        fetchSuppliersList();
      } else {
        Toster(t(responseCode), "error");
        fetchSuppliersList();
      }
    });
  };

  return (
    <>
      {isloading && <Loader />}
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

              {Array.isArray(filteredLists) &&
                filteredLists?.map((value) => (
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
                        <span>{value.phone_number}</span>
                      </div>

                      <div className={styles.contactBox}>
                        <p>{t("TELEPHONE_NUMBER")} : </p>
                        <span>{value.telephone_number}</span>
                      </div>

                      <div className={styles.iconsClass}>
                        <p className={styles.iconsClassDetails}>
                          <Icon
                            icon="tabler:list-details"
                            color="#626262"
                            width="24"
                            height="24"
                            onClick={() => handelView(value.supplier_id)}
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
                        {value.status === STATUS.ACTIVE ? (
                          <p
                            className={styles.iconsClassDelete}
                            title={t("IN_ACTIVE")}
                          >
                            <Icon
                              icon="charm:tick"
                              title="Inactive"
                              color="green"
                              width="25"
                              height="25"
                              onClick={() =>
                                changeSupplierStatus(
                                  value.supplier_id,
                                  STATUS.IN_ACTIVE
                                )
                              }
                            />
                          </p>
                        ) : (
                          <p
                            className={styles.iconsClassDelete}
                            title={t("ACTIVE")}
                          >
                            <Icon
                              icon="maki:cross"
                              color="red"
                              width="24"
                              height="24"
                              onClick={() =>
                                changeSupplierStatus(
                                  value.supplier_id,
                                  STATUS.ACTIVE
                                )
                              }
                            />
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              {filteredLists.length == 0 && <div>{t("RESULT_NOT_FOUND")}</div>}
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
          fetchSuppliersList={fetchSuppliersList}
        />
        <ConfirmModal
          title={"Are you sure to delete!"}
          show={isDeleting.status}
          handleCloseConfirm={handleCloseConfirm}
          confirmClose={confirmClose}
        />
      </section>
    </>
  );
}

export default Suppliers;
