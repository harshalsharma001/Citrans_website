import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "./ResponsiveTopHeader.module.css";
import { Stack } from "react-bootstrap";
import navbarLogo from "../../Assests/Images/navbarLogo.png";
import Dropdown from "react-bootstrap/Dropdown";
import { Icon } from "@iconify/react";
import { HeaderData } from "../BottomHeader/HeaderData";

function ResponsiveTopHeader() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className={styles.MainBox}>
      <Stack direction="horizontal" gap={3}>
        <div className="p-2">
          <div className={styles.topNavLogo} onClick={() => navigate("/")}>
            <img alt="" src={navbarLogo} className={styles.navbarLogoImg} />
          </div>
        </div>

        <div className="p-2 ms-auto">
          <Dropdown>
            <Dropdown.Toggle
              id="dropdown-basic"
              style={{
                backgroundColor: "#333333",
                width: "55px",
                height: "40px",
              }}
            >
              <Icon
                icon="ph:list"
                // color="red"
                width="24"
                height="24"
              />
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {HeaderData.map((item, index) => {
                return (
                  <Dropdown.Item
                    key={index}
                    onClick={() => navigate(item.link)}
                  >
                    {t(item.name)}
                  </Dropdown.Item>
                );
              })}
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </Stack>
    </div>
  );
}
export default ResponsiveTopHeader;
