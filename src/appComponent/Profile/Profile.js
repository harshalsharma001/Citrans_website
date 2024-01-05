import React, { useRef, useState } from "react";
import TopHeader from "../TopHeader/TopHeader";
import Sidebar from "../Sidebar/Sidebar";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import styles from "./Profile.module.css";
import { Icon } from "@iconify/react";
import AddMore from "./AddMore";
import UploadImg from "../../Assests/Images/UploadImg.svg";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { USER_TYPE } from "../../Utils/Constants";

function Profile() {
  const userDetail = useSelector((state) => state.user.currentUser);
  const { t } = useTranslation();
  const [key, setKey] = useState("first");
  const [showaddMore, setShowaddMore] = useState(false);
  const [signature, setSignature] = useState(null);
  const handleClose = () => setShowaddMore(false);
  const signatureInputRef = useRef(null);

  const handleUploadSignature = () => {
    signatureInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        setSignature(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    }
    setSignature(selectedFile);
  };

  const handleOpenFullImage = () => {
    if (signature) {
      const byteCharacters = atob(signature.split(",")[1]);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: "image/png" });

      const blobUrl = URL.createObjectURL(blob);

      window.open(blobUrl, "_blank");
    }
  };

  const cardsData = [
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
    {
      name: "Thomas Admin",
      email: "thomasadmin@gmail.com",
      position: "Jr. UI/UX Designer",
      location: "Suite 898 466 Hansen Spurs, New Wilsonport, ME 33395-6037",
    },
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
    {
      name: "Thomas Admin",
      email: "thomasadmin@gmail.com",
      position: "Jr. UI/UX Designer",
      location: "Suite 898 466 Hansen Spurs, New Wilsonport, ME 33395-6037",
    },
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
  ];
  return (
    <>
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
              <h3>{t("PROFILE")}</h3>
              {key === "second" && (
                <div
                  onClick={() => setShowaddMore(true)}
                  className="ContentAddBtn"
                >
                  <Icon
                    icon="octicon:feed-plus-16"
                    color="white"
                    width="22"
                    height="22"
                  />
                  <span>{t("ADD_MORE")}</span>
                </div>
              )}
            </div>
            <div className="ContentBody">
              <Tab.Container
                id="profile-tabs"
                onSelect={(k) => setKey(k)}
                defaultActiveKey="first"
              >
                <Row>
                  <Col>
                    <Nav className="flex-row">
                      <Nav.Item>
                        <Nav.Link
                          className={`${styles.profileTabsLink} ${
                            key === "first" ? styles.profileTabsLinkActive : ""
                          } `}
                          eventKey="first"
                        >
                          {t("BASIC_INFORMATION")}
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link
                          className={`${styles.profileTabsLink} ${
                            key === "second" ? styles.profileTabsLinkActive : ""
                          } `}
                          eventKey="second"
                        >
                          {t("ACCOUNT_EMAIL")}
                        </Nav.Link>
                      </Nav.Item>

                      {/* UPLOAD_SIGNATURE */}
                      {userDetail.user_type !== USER_TYPE.IS_STAFF ? (
                        <Nav.Item>
                          <Nav.Link
                            className={`${styles.profileTabsLink} ${
                              key === "third"
                                ? styles.profileTabsLinkActive
                                : ""
                            } `}
                            eventKey="third"
                          >
                            {t("SIGNATURE")}
                          </Nav.Link>
                        </Nav.Item>
                      ) : (
                        ""
                      )}
                    </Nav>
                  </Col>
                </Row>
                <p className={`${styles.hrLineP}`}></p>
                <Row className={`${styles.basicInfoTabRow}`}>
                  <Col>
                    <Tab.Content>
                      <Tab.Pane eventKey="first">
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("COMPANY_NAME")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              MINDIII Systems PVT. LTD.
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("USER_NAME")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              John Smith
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("EMAIL")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              johnsmithnew@gmail.com
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("PHONE_NUMBER")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              +1 - 7691902472
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("CUSTOMS_TREATMENT")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              Empresa Privada
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("CUSTOMS_REGIME")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              Admission Temporal
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("TAX_ID")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              658512NEWRBSDR
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("OCCUPATION")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              Designer
                            </span>
                          </Col>
                        </Row>
                        <Row className={`${styles.rowBasicInfo}`}>
                          <Col
                            md="auto"
                            className={`${styles.basicInfo} ${styles.leftBasicInfo} `}
                          >
                            {t("ADDRESS")} :{" "}
                            <span className={styles.rightBasicInfo}>
                              3064 Schinner Village Suite 621
                            </span>
                          </Col>
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="second">
                        <Row>
                          {cardsData.map((card, index) => (
                            <Col lg={6} key={index}>
                              <div className={styles.CardBody}>
                                <h5>{card.name}</h5>
                                <p>{card.email}</p>
                                <p>
                                  {t("POSITION")} : <span>{card.position}</span>
                                </p>
                                <p>
                                  {t("LOCATION")} : <span>{card.location}</span>
                                </p>
                              </div>
                            </Col>
                          ))}
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="third">
                        <div className={styles.uploadWrapper}>
                          <div className={styles.UploadDocs}>
                            <div
                              className={styles.UploadBlock}
                              onClick={handleUploadSignature}
                            >
                              <img
                                alt="Not found"
                                src={UploadImg}
                                width="40px"
                                height="40px"
                              ></img>
                              <p>{`${t("UPLOAD")} ${t("SIGNATURE")}`}</p>
                            </div>
                            <div className={styles.UploadBlockLabel}></div>

                            <input
                              type="file"
                              name="signatureProfile"
                              ref={signatureInputRef}
                              style={{ display: "none" }}
                              accept=".pdf, image/*, .doc, .docx"
                              onChange={handleFileChange}
                            />
                          </div>
                          <div className={styles.signatureField}>
                            {signature && (
                              <img
                                src={signature}
                                alt="Uploaded Preview"
                                title={t("View Image")}
                                onClick={() => handleOpenFullImage()}
                              />
                            )}
                          </div>
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
          </div>
        </div>
      </section>
      <AddMore show={showaddMore} handleClose={handleClose} />
    </>
  );
}
export default Profile;
