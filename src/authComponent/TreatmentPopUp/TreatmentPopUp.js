import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoMdCloseCircle } from "react-icons/io";
import { customTreatmentData } from "../../mockData";
import styles from "../popUp.module.css";

function CustomsTreatment({
  treatmentPopUp,
  handleTreatmentClose,
  customs,
  setCustoms,
}) {
  // const handelCustomChange = (e) => {
  //for multi selection
  //   const { name, checked } = e.target;
  //   setCustoms((prevCustoms) => ({
  //     ...prevCustoms,
  //     treatment: checked
  //       ? [...prevCustoms.treatment, name]
  //       : prevCustoms.treatment.filter((method) => method !== name),
  //   }));
  // };

  const handelCustomChange = (e) => {
    //for single selection
    const { name } = e.target;
    setCustoms((prevCustoms) => ({
      ...prevCustoms,
      treatment: [name],
    }));
  };

  return (
    <>
      <Modal show={treatmentPopUp} onHide={handleTreatmentClose}>
        <div className="SignupPopup">
          <Modal.Header>
            <Modal.Title>Customs Treatment</Modal.Title>
            <IoMdCloseCircle onClick={handleTreatmentClose} />
          </Modal.Header>
          <Modal.Body>
            {customTreatmentData.map((checkbox) => (
              <div key={checkbox.label} className="signupCheckbox">
                <label htmlFor={checkbox.value}>{checkbox.label}</label>
                <input
                  type="checkbox"
                  name={checkbox.label}
                  id={checkbox.label}
                  onChange={(e) => handelCustomChange(e)}
                  checked={customs.treatment.includes(checkbox.label)}
                />
              </div>
            ))}
          </Modal.Body>
          <Modal.Footer>
            <div className={styles.CloseSubmitBox}>
              <Button
                variant="secondary"
                onClick={handleTreatmentClose}
                className={styles.ButtonClose}
              >
                Close
              </Button>
              <Button variant="primary" onClick={handleTreatmentClose}>
                Submit
              </Button>
            </div>
          </Modal.Footer>
        </div>
      </Modal>
    </>
  );
}

export default CustomsTreatment;
