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
  customRegime,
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
            {customRegime?.map((checkbox) => (
              <div key={checkbox.value_code} className="signupCheckbox">
                <label htmlFor={checkbox.value}>{checkbox.value_desc}</label>
                <input
                  type="checkbox"
                  name={checkbox.value_desc}
                  id={checkbox.value_desc}
                  onChange={(e) => handelCustomChange(e)}
                  checked={customs.regime.includes(checkbox.value_desc)}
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
