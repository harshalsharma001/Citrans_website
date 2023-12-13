import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { IoMdCloseCircle } from "react-icons/io";
import { customRegimeData } from "../../mockData";
import styles from "../popUp.module.css";

function CustomsRegime({
  regimePopUp,
  handleRegimeClose,
  customs,
  setCustoms,
}) {
  // const handelCustomChange = (e) => {
  //   const { name, checked } = e.target;
  //   setCustoms((prevCustoms) => ({
  //     ...prevCustoms,
  //     regime: checked
  //       ? [...prevCustoms.regime, name]
  //       : prevCustoms.regime.filter((method) => method !== name),
  //   }));
  // };

  const handelCustomChange = (e) => {
    //for single selection
    const { name } = e.target;
    setCustoms((prevCustoms) => ({
      ...prevCustoms,
      regime: [name],
    }));
  };

  return (
    <>
      <Modal show={regimePopUp} onHide={handleRegimeClose}>
        <div className="SignupPopup">
          <Modal.Header>
            <Modal.Title>Customs Regime</Modal.Title>
            <IoMdCloseCircle onClick={handleRegimeClose} />
          </Modal.Header>

          <Modal.Body>
            {customRegimeData.map((checkbox) => (
              <div key={checkbox.label} className="signupCheckbox">
                <label htmlFor={checkbox.value}>{checkbox.label}</label>
                <input
                  type="checkbox"
                  name={checkbox.label}
                  id={checkbox.label}
                  onChange={(e) => handelCustomChange(e)}
                  checked={customs.regime.includes(checkbox.label)}
                />
              </div>
            ))}
          </Modal.Body>

          <Modal.Footer>
            <div className={styles.CloseSubmitBox}>
              <Button variant="primary" onClick={handleRegimeClose}>
                Submit
              </Button>
              <Button
                variant="secondary"
                onClick={handleRegimeClose}
                className={styles.ButtonClose}
              >
                Close
              </Button>
            </div>
          </Modal.Footer>
        </div>
      </Modal>
    </>
  );
}

export default CustomsRegime;
