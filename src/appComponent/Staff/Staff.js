import styles from "./Staff.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import AddStaff from "./AddStaff/AddStaff";
import { useTranslation } from "react-i18next";
import DeleteAlert from "./AddStaff/DeleteAlert";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { Stack } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import CitransApi from "../../helpers/Api.js";
import { STATUS_CODES } from "../../Utils/StatusCode.js";
import { STATUS_MSG } from "../../Utils/StatusMsg.js";
import Toster from "../../Utils/Toster.js";
import Loader from "../../Common/LoadingSpinner.js";
import { LOGGED_IN } from "../../Utils/Constants.js";

function StaffList() {
  const isAuthenticated = useSelector((state) => state.user.userToken);

  const dispatch = useDispatch();

  const { t } = useTranslation();

  const [show, setShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const [dataForUpdate, setDataForUpdate] = useState();

  const [staffList, setStaffList] = useState([]);
  const [isloading, setIsloading] = useState(true);

  const [items, setItems] = useState([
    {
      name: "Elijah Smith",
      email: "elijahsmith52@gmail.com",
      number: "7869885432",
      location: "USA",
      password: "12345",
      conform_password: "12345",
    },
    {
      name: "Sophia Johnson",
      email: "sophia@example.com",
      number: "9876543210",
      location: "Canada",
      password: "abcde",
      conform_password: "abcde",
    },
    {
      name: "John Doe",
      email: "johndoe@example.com",
      number: "1234567890",
      location: "Australia",
      password: "password",
      conform_password: "password",
    },
    {
      name: "Emma Brown",
      email: "emma@example.com",
      number: "5551234567",
      location: "Germany",
      password: "pass123",
      conform_password: "pass123",
    },
    {
      name: "William Taylor",
      email: "will@example.com",
      number: "9870123456",
      location: "France",
      password: "securepass",
      conform_password: "securepass",
    },
    {
      name: "Olivia Anderson",
      email: "olivia@example.com",
      number: "3219876543",
      location: "Japan",
      password: "testpass",
      conform_password: "testpass",
    },
  ]);

  const [editIndex, setEditIndex] = useState();
  const [isView, setIsView] = useState(false);
  const [staffId, setStaffId] = useState();
  const [deleteIndex, setDeleteIndex] = useState();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = Array.isArray(staffList)
    ? staffList.filter((val) => {
        const search = searchTerm.toLowerCase();
        return (
          val.name.toLowerCase().includes(search) ||
          val.email.toLowerCase().includes(search) ||
          val.phn.toString().includes(search)
        );
      })
    : [];

  const handleClose = () => {
    setShow(false);
    setEditIndex();
    setDataForUpdate();
  };

  const handleCloseDelete = () => {
    setShowDelete(false);
  };

  const handleShowDelete = () => setShowDelete(true);

  const handleDeleteItem = () => {
    const updatedItems = items.filter((_, i) => i !== deleteIndex);
    setItems(updatedItems);
    setShowDelete(false);
    setEditIndex(-1);
  };

  const handleEditItem = (data) => {
    setEditIndex(-1);
    setShow(true);
    setIsView(false);
    setDataForUpdate(data);
  };

  const handleShowDetail = (data) => {
    setEditIndex(0);
    setShow(true);
    setIsView(true);
    setDataForUpdate(data);
  };

  const handleAdd = () => {
    setEditIndex(1);
    setShow(true);
    setIsView(false);
  };

  const handleGetStaffDetail = () => {
    let res = CitransApi.getStaffDetails(isAuthenticated);
    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setStaffList(data.data);

        setIsloading(false);
      }
    });
  };

  const handleResendInvitation = (id) => {
    setIsloading(true);

    let res = CitransApi.resendInvitation(isAuthenticated, id);
    res.then((response) => {
      setIsloading(false);
      const ResponseCode = STATUS_MSG[response.data?.code];
      if (response.code === STATUS_CODES.SUCCESS) {
        setIsloading(false);
        Toster(t("RESEND_INVITATION"), "success");
        handleGetStaffDetail();
        handleClose();
      } else {
        setIsloading(false);
        Toster(t(ResponseCode), "error");
        handleClose();
      }
    });
  };

  useEffect(() => {
    handleGetStaffDetail();
  }, []);

  return (
    <>
      {isloading ? <Loader /> : null}
      <div>
        <TopHeader />
      </div>
      <div className="MainPageWrapper">
        <div>
          <Sidebar />
        </div>
        <div className="PageContent">
          <div className="PageContentHead">
            <h3>{t("STAFF_LIST")}</h3>
            <div onClick={handleAdd} className="ContentAddBtn">
              <Icon
                icon="octicon:feed-plus-16"
                color="white"
                width="22"
                height="22"
              />
              <span>{t("ADD_STAFF")}</span>
            </div>
          </div>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Control
                className={styles.SearchField}
                type="text"
                placeholder="Search by name, email, or contact"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form.Group>
          </Form>

          <div className={styles.ContentBody}>
            <Row>
              {Array.isArray(filteredItems) &&
                filteredItems?.map((val, index) => {
                  return (
                    <Col lg={6}>
                      <div className={styles.CardBody}>
                        <h5>{val.name}</h5>
                        <p>{val.email}</p>
                        <p>
                          {t("CONTACT_NUMBER")} : <span>+{val.phn}</span>
                        </p>

                        <div className={styles.iconsClass}>
                          <Stack direction="horizontal" gap={0}>
                            <div className="p-2">
                              <p className={styles.iconsClassEdit}>
                                <Icon
                                  icon="bxs:user-detail"
                                  color="#626262"
                                  width="24"
                                  height="24"
                                  onClick={() => {
                                    handleShowDetail(val);
                                  }}
                                />
                              </p>
                            </div>
                            {/* <div className="p-2">
                              <p className={styles.iconsClassEdit}>
                                <Icon
                                  icon="ic:round-edit"
                                  color="#626262"
                                  onClick={() => {
                                    handleEditItem(val);
                                  }}
                                />
                              </p>
                            </div> */}
                            <div className="p-2">
                              <p className={styles.iconsClassDelete}>
                                <Icon
                                  icon="ic:baseline-delete"
                                  color="red"
                                  onClick={() => {
                                    handleShowDelete();
                                    setDeleteIndex(index);
                                    setStaffId(val.id);
                                  }}
                                />
                              </p>
                            </div>

                            {val.is_logged_in !== LOGGED_IN.IS_LOGED_IN ? (
                              <div className="p-2 ms-auto">
                                <Button
                                  className={styles.ResendEmail}
                                  onClick={() => {
                                    handleResendInvitation(val.id);
                                  }}
                                >
                                  {t("RESEND")}
                                </Button>
                              </div>
                            ) : (
                              ""
                            )}
                          </Stack>
                        </div>
                      </div>
                    </Col>
                  );
                })}

              {filteredItems.length == 0 ? (
                <div>{t("RESULT_NOT_FOUND")}</div>
              ) : null}
            </Row>
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
      <AddStaff
        show={show}
        handleClose={handleClose}
        editIndex={editIndex}
        dataForUpdate={dataForUpdate}
        isView={isView}
        handleGetStaffDetail={handleGetStaffDetail}
      />
      <DeleteAlert
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDeleteItem={handleDeleteItem}
        staffId={staffId}
        handleGetStaffDetail={handleGetStaffDetail}
      />
    </>
  );
}

export default StaffList;
