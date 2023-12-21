import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import ResetPsw from "../../Assests/Images/resetpassword 1.png";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { validationSchema } from "../../Common/ValidationSchema";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useState } from "react";
import CitransApi from "../../helpers/Api";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Loader from "../../Common/LoadingSpinner";

function ResetPassword({ show, setShowReset, resetData, handleClose }) {
  const { register, handleSubmit, formState, reset } = useForm({
    mode: "onChange",
  });
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handelSubmit = (data) => {
    if (data) {
      setIsLoading(true);
      var formateData = {
        code: data.verificationCode,
        new_password: data.password,
        token: resetData.token,
      };
      CitransApi.resetPassword(formateData).then((res) => {
        setIsLoading(false);
        if (res.code === STATUS_CODES.SUCCESS) {
          toast.success("Password reset successfully!", {
            autoClose: 2000,
          });
          setShowReset(false);
          reset();
        } else if (res.data.code === 125) {
          toast.error("Verification code not matched!", {
            autoClose: 2000,
          });
        }
      });
    }
  };

  const closeClick = () => {
    setShowReset(false);
    reset();
  };

  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <div className="ForgotPsw">
          <Modal.Header>
            <img src={ResetPsw} height={50} width={50} />
            <Modal.Title>{t("UPDATE_YOUR_PASSWORD")}</Modal.Title>
          </Modal.Header>
          <Form noValidate onSubmit={handleSubmit(handelSubmit)}>
            <Modal.Body>
              <p className="resetText">
                Enter a new password for <b>{resetData.userEmail}</b>
              </p>
              <Form.Group className="LoginInput">
                <Form.Label>{t("NEW_PASSWORD")}</Form.Label>
                <Form.Control
                  {...register("password", validationSchema.password)}
                  isInvalid={!!formState.errors.password}
                  required
                  type={isVisible ? "text" : "password"}
                  placeholder={`${t("ENTER")} ${t("NEW_PASSWORD")}`}
                  autoComplete="off"
                />
                <Form.Control.Feedback type="invalid">
                  {formState.errors.password?.message}
                </Form.Control.Feedback>
                {isVisible ? (
                  <FaRegEye onClick={() => setIsVisible(false)} />
                ) : (
                  <FaRegEyeSlash onClick={() => setIsVisible(true)} />
                )}
              </Form.Group>
              <Form.Group className="LoginInput">
                <Form.Label>{t("VERIFICATION_CODE")}</Form.Label>
                <Form.Control
                  {...register(
                    "verificationCode",
                    validationSchema.verificationCode
                  )}
                  isInvalid={!!formState.errors.verificationCode}
                  placeholder={`${t("ENTER")} ${t("VERIFICATION_CODE")}`}
                  autoComplete="off"
                />
                <Form.Control.Feedback type="invalid">
                  {formState.errors.verificationCode?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              {/* <Button variant="secondary" onClick={() => setShowReset(false)}> */}
              <Button variant="secondary" onClick={() => closeClick()}>
                {t("CLOSE")}
              </Button>
              <Button variant="primary" type="submit">
                {t("UPDATE")}
              </Button>
            </Modal.Footer>
          </Form>
        </div>
      </Modal>
      {isLoading && <Loader />}
    </>
  );
}

export default ResetPassword;
