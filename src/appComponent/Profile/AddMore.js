import React from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import { positionNames } from "../../mockData";

import { useTranslation } from "react-i18next";
import { validationSchema } from "../../Common/ValidationSchema";
import { useForm } from "react-hook-form";

export default function AddMore({ show, handleClose }) {
  const { t } = useTranslation();
  const { register, handleSubmit, formState, reset } = useForm({
    mode: "onChange",
  });

  const handelSubmit = (formData) => {
    if (formData) {
      reset();
      handleClose();
    }
  };

  const handleIconClose = () => {
    reset();
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleIconClose} size="lg">
      <div className="addMorePopup">
        <Modal.Header>
          <Modal.Title>{t("ADD_ACCOUNT_EMAIL")}</Modal.Title>
          <IoMdCloseCircle onClick={handleIconClose} />
        </Modal.Header>
        <Form noValidate onSubmit={handleSubmit(handelSubmit)}>
          <Modal.Body>
            <div className="addMoreSectionField">
              <Row>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("NAME")}</Form.Label>
                    <Form.Control
                      {...register("name", validationSchema.name)}
                      isInvalid={!!formState.errors.name}
                      type="text"
                      placeholder={t("ENTER_NAME")}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.name?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("EMAIL")}</Form.Label>
                    <Form.Control
                      {...register("email", validationSchema.email)}
                      isInvalid={!!formState.errors.email}
                      type="text"
                      placeholder={t("ENTER_EMAIL")}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.email?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("Position")}</Form.Label>
                    <Form.Select
                      {...register("Position", validationSchema.Position)}
                      isInvalid={!!formState.errors.Position}
                    >
                      <option value="" selected>
                        {t("SELECT_POSITION")}
                      </option>
                      {positionNames.map((val, ind) => {
                        return (
                          <option value={val.value} key={ind}>
                            {val.label}
                          </option>
                        );
                      })}
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.Position?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("ADDRESS")}</Form.Label>
                    <Form.Control
                      {...register("address", validationSchema.address)}
                      isInvalid={!!formState.errors.address}
                      type="text"
                      placeholder={t("ENTER_ADDRESS")}
                      autoComplete="off"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.address?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary" type="submit">
              {t("ADD_MORE")}
            </Button>
          </Modal.Footer>
        </Form>
      </div>
    </Modal>
  );
}
