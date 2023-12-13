import styles from "./Staff.module.css";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Footer from "../Footer/Footer";
import { Icon } from "@iconify/react";
import { useState } from "react";
import { Row, Col } from "react-bootstrap";
import AddStaff from "./AddStaff/AddStaff";
import DetailOfStaff from "./DetailOfStaff";
import { useTranslation } from "react-i18next";
import DeleteAlert from "./AddStaff/DeleteAlert";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { Stack } from "react-bootstrap";

function StaffList() {
  const { t } = useTranslation();

  const [show, setShow] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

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

  const [name, setName] = useState("");
  const [email, setEmail] = useState("abc@demo.com");
  const [contact, setContact] = useState();
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [con_password, setCon_password] = useState("");
  const [editIndex, setEditIndex] = useState(-1);
  const [deleteIndex, setDeleteIndex] = useState();

  const [searchTerm, setSearchTerm] = useState("");
  const filteredItems = items.filter((val) => {
    const search = searchTerm.toLowerCase();
    return (
      val.name.toLowerCase().includes(search) ||
      val.email.toLowerCase().includes(search) ||
      val.number.toString().includes(search)
    );
  });

  const handleClose = () => {
    setShow(false);
    setEditIndex(-1);
    setName("");
    setEmail("");
    setLocation("");
    setContact();
    setPassword();
    setCon_password();
  };
  const handleShow = () => {
    setShow(true);
  };
  const handleAdd = () => {
    setShow(true);
    setName("");
    setEmail("");
    setContact();
    setLocation(" ");
    setPassword("");
    setCon_password("");
  };

  const handleCloseDelete = () => {
    setShowDelete(false);
  };

  const handleShowDelete = () => setShowDelete(true);

  const handleCloseDetail = () => {
    setShowDetail(false);
  };

  const handleShowDetail = (index) => {
    const itemToEdit = items[index];
    setName(itemToEdit.name);
    setEmail(itemToEdit.email);
    setLocation(itemToEdit.location);
    setCon_password(itemToEdit.conform_password);
    setPassword(itemToEdit.password);
    setContact(itemToEdit.number);
    setShowDetail(true);
  };

  const handleDeleteItem = () => {
    const updatedItems = items.filter((_, i) => i !== deleteIndex);
    setItems(updatedItems);
    setShowDelete(false);
    setEditIndex(-1);
  };

  const handleEditItem = (index) => {
    const itemToEdit = items[index];
    setName(itemToEdit.name);
    setEmail(itemToEdit.email);
    setLocation(itemToEdit.location);
    setCon_password(itemToEdit.conform_password);
    setPassword(itemToEdit.password);
    setContact(itemToEdit.number);
    setEditIndex(index);
    handleShow();
  };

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
              {filteredItems.map((val, index) => {
                return (
                  <Col lg={6}>
                    <div className={styles.CardBody}>
                      <h5>{val.name}</h5>
                      <p>{val.email}</p>
                      <p>
                        {t("CONTACT_NUMBER")} : <span>{val.number}</span>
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
                                  handleShowDetail(index);
                                }}
                              />
                            </p>
                          </div>
                          <div className="p-2">
                            <p className={styles.iconsClassEdit}>
                              <Icon
                                icon="ic:round-edit"
                                color="#626262"
                                onClick={() => {
                                  handleEditItem(index);
                                }}
                              />
                            </p>
                          </div>
                          <div className="p-2">
                            <p className={styles.iconsClassDelete}>
                              <Icon
                                icon="ic:baseline-delete"
                                color="red"
                                onClick={() => {
                                  handleShowDelete();
                                  setDeleteIndex(index);
                                }}
                              />
                            </p>
                          </div>
                          <div className="p-2 ms-auto">
                            {" "}
                            <Button
                              className={styles.ResendEmail}
                              onClick={() => {
                                alert("send email succesfully");
                              }}
                            >
                              Resend email
                            </Button>
                          </div>
                        </Stack>
                      </div>
                    </div>
                  </Col>
                );
              })}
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
        items={items}
        setItems={setItems}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        contact={contact}
        setContact={setContact}
        location={location}
        setLocation={setLocation}
        setPassword={setPassword}
        password={password}
        setCon_password={setCon_password}
        con_password={con_password}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />
      <DeleteAlert
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDeleteItem={handleDeleteItem}
      />
      <DetailOfStaff
        show={showDetail}
        handleClose={handleCloseDetail}
        name={name}
        email={email}
        contact={contact}
        location={location}
        password={password}
        con_password={con_password}
      />
    </>
  );
}

export default StaffList;
