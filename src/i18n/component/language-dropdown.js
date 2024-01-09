import { Icon } from "@iconify/react";
import { useState } from "react";
import { ButtonGroup, Dropdown, DropdownButton } from "react-bootstrap";
import styles from "./Language.module.css";

const LanguageOption = (props) => {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const languages = [
    { id: "en", code: "en", label: "English", icon: "circle-flags:us" },
    { id: "es", code: "es", label: "Spanish", icon: "circle-flags:es-variant" },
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
        {languages.map((lang) => (
          <Dropdown.Item
            key={lang.id}
            eventKey={lang.code}
            className={`${styles.languageOptions} ${
              lang.code === selectedLanguage ? styles.selectedLanguage : ""
            }`}
            style={{
              backgroundColor: lang.code === selectedLanguage ? "#E3E5E7" : "",
            }}
          >
            <span className={styles.langIcons}>
              <Icon icon={lang.icon} color="" width="22" height="22" />
            </span>
            {lang.label}
          </Dropdown.Item>
        ))}
      </DropdownButton>
    </div>
  );
};

export default LanguageOption;
