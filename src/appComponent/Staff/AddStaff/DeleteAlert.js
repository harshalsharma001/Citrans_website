import Modal from "react-bootstrap/Modal";
import styles from "../../Customs/Alert.module.css";
import AlertCross from "../../../Assests/Images/AlertCross.svg";

import { useTranslation } from "react-i18next";

function DeleteAlert(props) {
  const { t } = useTranslation();
  return (
    <>
      <Modal show={props.show} onHide={props.handleClose}>
        <div className={styles.MainBox}>
          <div className={styles.header}>
            <p>{t("ALERT")}</p>
            <img src={AlertCross} onClick={props.handleClose}></img>
          </div>

          <div className={styles.devider}></div>

          <div className={styles.alertLabel}>
            <p>{t("ARE_YOU_SURE")}.</p>
          </div>

          <div className={styles.buttonContainer}>
            <button className={styles.buttonNo} onClick={props.handleClose}>
              {t("NO")}
            </button>
            <button
              className={styles.buttonYes}
              onClick={props.handleDeleteItem}
            >
              {t("YES")}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default DeleteAlert;
