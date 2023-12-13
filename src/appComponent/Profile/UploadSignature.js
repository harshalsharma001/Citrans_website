import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useTranslation } from "react-i18next";
import styles from "./Profile.module.css";
import UploadImg from "../../Assests/Images/UploadImg.svg";

const UploadSignature = () => {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mt-5">
      {/* <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="form-control mt-3"
      /> */}
      <div className={styles.UploadDocs}>
        <div className={styles.UploadBlock}>
          {selectedImage ? (
            <img src={selectedImage} width="100%" height="100%"></img>
          ) : (
            <img src={UploadImg} width="40px" height="40px"></img>
          )}
        </div>
        <div className={styles.UploadBlockLabel}>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="form-control mt-3"
          />
        </div>
        <input type="file" name="dataSheet" style={{ display: "none" }} />
      </div>
    </div>
  );
};

export default UploadSignature;
