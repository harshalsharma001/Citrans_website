import styles from "../authComponent.module.css";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import ResetPsw from "../../Assests/Images/resetpassword 1.png";
import { Form } from "react-bootstrap";
import { MdOutlineMail } from "react-icons/md";
import { useTranslation } from "react-i18next";
import { validationSchema } from "../../Common/ValidationSchema";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function ForgotPassword({ show, handleClose }) {
  const { register, handleSubmit, setValue, formState, setError, getValues } =
    useForm({
      mode: "onChange",
    });

  const handelSubmit = (data) => {
    if (data) {
      toast.success("Reset link send successfully!", {
        autoClose: 2000,
      });
      handleClose();
      setValue("email", "");
    }
  };
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <div className="ForgotPsw">
          <Modal.Header>
            <img src={ResetPsw} />
            <Modal.Title>{t("RESET_YOUR_PASSWORD")}</Modal.Title>
          </Modal.Header>
          <Form
            // className={styles.LoginForm}
            noValidate
            onSubmit={handleSubmit(handelSubmit)}
          >
            <Modal.Body>
              <p>{t("RESET_LINK_TEXT")}</p>
              <Form.Group className="LoginInput">
                <Form.Label>{t("EMAIL_ID")}</Form.Label>
                <Form.Control
                  {...register("email", validationSchema.email)}
                  isInvalid={!!formState.errors.email}
                  type="text"
                  name="email"
                  placeholder={`${t("ENTER")} ${t("EMAIL_ID")}`}
                  onChange={(e) => {
                    setValue("email", e.target.value.replace(/\s/g, ""), {
                      shouldValidate: true,
                    });
                  }}
                />
                <Form.Control.Feedback type="invalid">
                  {formState.errors.email?.message}
                </Form.Control.Feedback>
                <MdOutlineMail />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                {t("CLOSE")}
              </Button>
              <Button variant="primary" type="submit">
                {t("Submit")}
              </Button>
            </Modal.Footer>
          </Form>
        </div>
      </Modal>
    </>
  );
}

export default ForgotPassword;
