import { Icon } from "@iconify/react";
import { useState } from "react";
import { ButtonGroup, Dropdown, DropdownButton } from "react-bootstrap";
import styles from "./Language.module.css";

const LanguageOption = (props) => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const languages = [
    { code: "en", label: "English", icon: "circle-flags:us" },
    { code: "es", label: "Spanish", icon: "circle-flags:es-variant" },
    // Add more languages as needed
  ];

  const handleSelect = (eventKey) => {
    setSelectedLanguage(eventKey);
    props.onChange(eventKey);
  };

  return (
    <div className="languageModule">
      <DropdownButton
        as={ButtonGroup}
        title={languages.find((lang) => lang.code === props.value).label}
        onSelect={(eventKey) => handleSelect(eventKey)}
      >
        {languages.map((key) => {
          console.log("key => ", key.code);
          return (
            <>
              {key.code === selectedLanguage ? (
                <Dropdown.Item
                  key={key.code}
                  eventKey={key.code}
                  className={styles.languageOptions}
                  style={{ backgroundColor: "#E3E5E7" }}
                >
                  <span className={styles.langIcons}>
                    <Icon icon={key.icon} color="" width="22" height="22" />
                  </span>
                  {key.label}
                </Dropdown.Item>
              ) : (
                <Dropdown.Item
                  key={key.code}
                  eventKey={key.code}
                  className={styles.languageOptions}
                >
                  <span className={styles.langIcons}>
                    <Icon icon={key.icon} color="" width="22" height="22" />
                  </span>
                  {key.label}
                </Dropdown.Item>
              )}
            </>
          );
        })}
      </DropdownButton>
    </div>
  );
};

export default LanguageOption;
