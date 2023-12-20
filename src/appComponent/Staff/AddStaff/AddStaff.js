import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { Form, Row, Col } from "react-bootstrap";
import { IoMdCloseCircle } from "react-icons/io";
import { Icon } from "@iconify/react";
import InputGroup from "react-bootstrap/InputGroup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { locations } from "../../../mockData";
import { useTranslation } from "react-i18next";
import { Stack } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { sanitizeHtmlTags } from "../../../Common/ValidationSchema";

function AddStaff({
  show,
  handleClose,
  items,
  setItems,
  editIndex,
  setEditIndex,
  name: initialName,
  setName,
  email: initialEmail,
  setEmail,
  location: initialLocation,
  setLocation,
  contact: initialContact,
  setContact,
  password: initialPassword,
  setPassword,
  con_password: initialCon_password,
  setCon_password,
}) {
  const { register, handleSubmit, setValue, formState, setError, getValues } =
    useForm({
      mode: "onChange", // Trigger validation on blur
    });

  const validationSchema = {
    userName: {
      required: "Please provide a staff name.",
      minLength: {
        value: 5,
        message: "Staff name must be at least 5 characters.",
      },
      maxLength: {
        value: 40,
        message: "Staff name must be less than 40 characters.",
      },
      ...sanitizeHtmlTags(),
    },
    emailval: {
      required: "Please provide an email address.",
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
        message: "Please provide a valid email address.",
      },
    },
    passwordval: {
      required: "Please provide an password",
      minLength: {
        value: 5,
        message: "password must be at least 5 characters.",
      },
      maxLength: {
        value: 14,
        message: "password should not have more than 14 character",
      },
      pattern: {
        value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/,
        message:
          "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.",
      },
    },
    conpasswordval: {
      required: "Please provide an password",
      minLength: {
        value: 5,
        message: "password must be at least 5 characters.",
      },
      maxLength: {
        value: 14,
        message: "password should not have more than 14 character",
      },
      // pattern: {
      //   value: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/,
      //   message:
      //     "Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.",
      // },
    },
    phoneNumber: {
      required: "Please provide phone number.",
    },
  };

  const { t } = useTranslation();

  const [name1, setName1] = useState(initialName || "");
  const [email1, setEmail1] = useState(initialEmail || "");
  const [contact1, setContact1] = useState(initialContact);
  const [location1, setLocation1] = useState(initialLocation || "");

  const [password1, setPassword1] = useState(initialPassword || "");
  const [con_password1, setCon_password1] = useState(initialCon_password || "");

  const [validated, setValidated] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  useEffect(() => {
    setName1(initialName);
    setContact1(initialContact);
    setEmail1(initialEmail);
    setLocation1(initialLocation);
    setPassword1(initialPassword);
    setCon_password1(initialCon_password);
  }, [
    initialName,
    initialContact,
    initialEmail,
    initialLocation,
    initialCon_password,
    initialPassword,
  ]);

  const handleAddItem = () => {
    // Check if the form is valid

    const newItem = {
      name: name1,
      email: email1,
      number: contact1,
      location: location1,
      password: password1,
      conform_password: con_password1,
    };

    const updateItem = {
      name: name1,
      email: email1,
      number: contact1,
      location: location1,
      password: password1,
      conform_password: con_password1,
    };

    if (editIndex !== -1) {
      const updatedItems = items.map((item, index) =>
        index === editIndex ? updateItem : item
      );
      setItems(updatedItems);
      setEditIndex(-1);
    } else {
      setItems([...items, newItem]);
    }

    // Reset form values and errors after successful submission
    setName("");
    setEmail("");
    setLocation("");
    setContact("");
    setPassword("");
    setCon_password("");
    setValue();
    handleClose();
  };
  // console.log("Contact => ", contact1);
  return (
    <>
      <Modal
        size="lg"
        show={show}
        onHide={() => {
          handleClose(setValue);
        }}
      >
        <div className="SignupPopup AddPopUp">
          <Modal.Header>
            <Modal.Title>
              {editIndex === -1 ? (
                <>{t("ADD_STAFF")}</>
              ) : (
                <>{t("UPDATE_STAFF")}</>
              )}
            </Modal.Title>
            <IoMdCloseCircle
              onClick={() => {
                handleClose(setValue);
              }}
            />
          </Modal.Header>
          <Modal.Body>
            <Form noValidate onSubmit={handleSubmit(handleAddItem)}>
              <Row>
                <Col lg={6}>
                  <Form.Group
                    className="LoginInput"
                    controlId="validationCustom01"
                  >
                    <Form.Label>{t("STAFF_NAME")}</Form.Label>

                    <Form.Control
                      {...register("userName", validationSchema.userName)}
                      required
                      type="text"
                      placeholder={`${t("ENTER")} ${t("STAFF_NAME")}`}
                      autoComplete="off"
                      isInvalid={!!formState.errors.userName}
                      value={name1}
                      onChange={(e) => {
                        setName(e.target.value); // Update 'name' state
                        setValue("userName", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.userName?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("EMAIL")}</Form.Label>
                    <Form.Control
                      {...register("emailval", validationSchema.emailval)}
                      required
                      type="email"
                      value={email1}
                      placeholder={`${t("ENTER")} ${t("EMAIL")}`}
                      onChange={(e) => {
                        setEmail(e.target.value); // Update 'name' state
                        setValue("emailval", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      isInvalid={!!formState.errors.emailval}
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.emailval?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput" required>
                    <Form.Label>{t("PHONE_NUMBER")}</Form.Label>

                    <PhoneInput
                      {...register("phoneNumber", validationSchema.phoneNumber)}
                      country={"in"}
                      value={initialContact}
                      onChange={(phone) => {
                        setContact(phone);
                        setValue("phoneNumber", phone);
                      }}
                    />
                    <div className="validateError">
                      {!contact1 && formState.errors.phoneNumber?.message}
                    </div>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("LOCATION")}</Form.Label>
                    <Form.Select
                      onChange={(e) => {
                        const selectedLocation = e.target.value;
                        setLocation(selectedLocation);
                      }}
                    >
                      <option disabled>
                        {`${t("SELECT")} ${t("LOCATION")}`}
                      </option>
                      {locations.map((val, index) => (
                        <option key={index} value={val.value}>
                          {val.label}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("PASSWORD")}</Form.Label>
                    <Form.Control
                      {...register("passwordval", validationSchema.passwordval)}
                      required
                      type={showPassword ? "text" : "password"} // Toggle between 'text' and 'password'
                      placeholder={`${t("ENTER")} ${t("PASSWORD")}`}
                      value={password1}
                      onChange={(e) => {
                        const inputValue = e.target.value.replace(/\s/g, ""); // Remove spaces from input value
                        setPassword(inputValue); // Update 'name' state
                        setValue("passwordval", inputValue, {
                          shouldValidate: true,
                        });
                      }}
                      autoComplete="off"
                      isInvalid={!!formState.errors.passwordval}
                    />
                    <Icon
                      icon="solar:lock-password-line-duotone"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      onClick={togglePasswordVisibility}
                      width="25"
                      height="25"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.passwordval?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col lg={6}>
                  <Form.Group className="LoginInput">
                    <Form.Label>{t("CONFIRM_PASSWORD")}</Form.Label>
                    <Form.Control
                      {...register(
                        "conpasswordval",
                        validationSchema.conpasswordval
                      )}
                      required
                      type="password"
                      placeholder={`${t("ENTER")} ${t("CONFIRM_PASSWORD")}`}
                      value={con_password1}
                      onChange={(e) => {
                        const inputValue = e.target.value.replace(/\s/g, "");
                        setCon_password(inputValue); // Update 'name' state
                        setValue("conpasswordval", e.target.value, {
                          shouldValidate: true,
                        });
                      }}
                      autoComplete="off"
                      isInvalid={!!formState.errors.conpasswordval}
                    />
                    <Icon
                      icon="solar:lock-password-line-duotone"
                      color="rgba(130, 130, 130, 0.8509803921568627)"
                      width="25"
                      height="25"
                    />
                    <Form.Control.Feedback type="invalid">
                      {formState.errors.conpasswordval?.message}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Stack direction="horizontal" gap={3}>
                  <div className="p-2 ms-auto">
                    <Button
                      type="submit"
                      variant="primary"
                      style={{
                        width: "200px",
                        height: "50px",
                        marginTop: "20px",
                      }}
                    >
                      {editIndex === -1 ? (
                        <>{t("ADD_STAFF")}</>
                      ) : (
                        <>{t("UPDATE_STAFF")}</>
                      )}
                    </Button>
                  </div>
                </Stack>
              </Row>
            </Form>
          </Modal.Body>
          <Modal.Footer></Modal.Footer>
        </div>
      </Modal>
    </>
  );
}

export default AddStaff;
