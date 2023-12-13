import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Form, Row, Col } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import { Icon } from "@iconify/react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useTranslation } from "react-i18next";

function DetailOfStaff({ show, handleClose, name, email, contact, location }) {
  const { t } = useTranslation();

  return (
    <>
      <Modal size="lg" show={show} onHide={handleClose}>
        <div className="SignupPopup AddPopUp">
          <Modal.Header>
            <Modal.Title>{t("DETAIL")}</Modal.Title>
            <IoMdCloseCircle onClick={handleClose} />
          </Modal.Header>
          <Modal.Body>
            <Row>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("STAFF_NAME")}</Form.Label>
                  <Form.Control
                    type="text"
                    name="product"
                    placeholder={`${t("ENTER")} ${t("STAFF_NAME")}`}
                    defaultValue={name}
                    disabled
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("EMAIL")}</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder={`${t("ENTER")} ${t("EMAIL")}`}
                    defaultValue={email}
                    disabled
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("PHONE_NUMBER")}</Form.Label>
                  <Form.Control
                    type="number"
                    name="email"
                    defaultValue={contact}
                    disabled
                  />
                </Form.Group>
              </Col>
              <Col lg={6}>
                <Form.Group className="LoginInput">
                  <Form.Label>{t("LOCATION")}</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    defaultValue={location}
                    disabled
                  />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button
              variant="primary"
              onClick={() => {
                handleClose();
              }}
            >
              {t("CLOSE")}
            </Button>
          </Modal.Footer>
        </div>
      </Modal>
    </>
  );
}

export default DetailOfStaff;
