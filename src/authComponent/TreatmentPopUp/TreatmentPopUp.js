import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoMdCloseCircle } from "react-icons/io";
import styles from "../popUp.module.css";
import { useEffect } from "react";

function CustomsTreatment({
  data,
  isEdit,
  treatmentPopUp,
  handleTreatmentClose,
  customTreat,
  treatvalue,
  setTreatvalue,
  setCustomfield,
}) {
  // console.log(customTreat, "---customTreat");
  // console.log(treatvalue, "----treatvaluetreatvalue");
  // console.log("isEdit---", isEdit);
  // console.log("data in custom treatment---", data);
  // console.log("value of customs_treatment---", data.customs_treatment);

  // useEffect(() => {
  //   if (isEdit) {
  //     let getTreatment = customTreat.find(
  //       (val) => val.value_desc == data.customs_treatment
  //     );
  //     console.log(getTreatment, "---getTreatment");
  //     setTreatvalue(getTreatment?.value_code);
  //     setCustomfield(getTreatment?.value_desc);
  //   }
  // }, [customTreat]);

  const handleCheckboxChange = (value, code) => {
    if (code == treatvalue) {
      setCustomfield("");
      setTreatvalue();
      handleTreatmentClose();
    } else {
      setCustomfield(value);
      setTreatvalue(code);
      handleTreatmentClose();
    }
  };

  return (
    <>
      <Modal
        show={treatmentPopUp}
        onHide={() => {
          handleTreatmentClose();
        }}
      >
        <div className="SignupPopup">
          <Modal.Header>
            <Modal.Title>Customs Treatment</Modal.Title>
            <IoMdCloseCircle
              onClick={() => {
                handleTreatmentClose();
              }}
            />
          </Modal.Header>
          <Modal.Body>
            {customTreat?.map((checkbox) => (
              <div
                key={checkbox.value_code}
                className="signupCheckbox"
                onClick={(e) => {
                  handleCheckboxChange(
                    checkbox.value_desc,
                    checkbox.value_code
                  );
                }}
              >
                <label>{checkbox.value_desc}</label>
                <input
                  type="checkbox"
                  checked={treatvalue === checkbox.value_code}
                />
              </div>
            ))}
          </Modal.Body>
          {/* <Modal.Footer>
              <div className={styles.CloseSubmitBox}>
                <Button
                  variant="secondary"
                  onClick={() => {
                    handleTreatmentClose();
                  }}
                  className={styles.ButtonClose}
                >
                  Close
                </Button>
                <Button variant="primary" onClick={handleTreatmentClose}>
                  Submit
                </Button>
              </div>
            </Modal.Footer> */}
        </div>
      </Modal>
    </>
  );
}

export default CustomsTreatment;
