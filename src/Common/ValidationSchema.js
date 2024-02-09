export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

export const validationSchema = {
  companyName: {
    required: "PLEASE_PROVIDE_COMPANY_NAME",
    // minLength: {
    //   value: 5,
    //   message: "Company name must be at least 5 characters.",
    // },
    maxLength: {
      value: 50,
      message: "COMPANY_NAME_MUST_NOT_LESS_THAN_50_CHARACTER",
    },
    ...sanitizeHtmlTags(),
  },
  name: {
    required: "Please provide a name.",
    minLength: {
      value: 5,
      message: "Name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Name must be short.",
    },
    ...sanitizeHtmlTags(),
  },
  userName: {
    required: "PROVIDE_USER_NAME",
    // minLength: {
    //   value: 2,
    //   message: "Username must be at least 2 characters.",
    // },
    maxLength: {
      value: 30,
      message: "USERNAME_NAME_MUST_LESS_THAN_50_CH",
    },
    ...sanitizeHtmlTags(),
  },
  email: {
    required: "PLEASE_ENTER_EMAIL",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    minLength: {
      value: 5,
      message: "EMAIL_MUST_BE_5_CHARACTER",
    },
    maxLength: {
      value: 100,
      message: "EMAIL_NOT_LESS_THAN_100_CHARACTER",
    },
  },
  phoneNumber: {
    required: "PROVIDE_PHONE_NO",
    minLength: {
      value: 5,
      message: "PHONE_ATLEAST_5_CH",
    },
    maxLength: {
      value: 15,
      message: "PHONE_NOT_MORE_THAN_100_CH",
    },
  },
  perUnitPrice: {
    required: "PROVIDE_PER_UNIT_PRICE",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Price unit should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  taxId: {
    required: "PROVIDE_TAX_ID",
    maxLength: {
      value: 20,
      message: "TAX_ID_MUST_LESS_THAN_20_CH",
    },
  },
  occupation: {
    required: "PROVIDE_OCCUPATION",
    minLength: {
      value: 5,
      message: "OCCUPATION_MUST_5_CH",
    },
    maxLength: {
      value: 50,
      message: "OCCUPATION_MUST_LESS_THAN_50_CH",
    },
  },
  address: {
    required: "PROVIDE_ADDRESS",
    // minLength: {
    //   value: 5,
    //   message: "ADDRESS_MUST_5_CH",
    // },
    maxLength: {
      value: 250,
      message: "ADDRESS_NOT_MORE_THAN_250_CH",
    },
    ...sanitizeHtmlTags(),
  },

  password: {
    required: "ENTER_PASSWORD",
    minLength: {
      value: 6,
      message: "PASSWORD_MUST_6_CH",
    },
    maxLength: {
      value: 12,
      message: "PASSWORD_NOT_MORE_THAN_12_CH",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message: "PASSWORD_MUST_CONTAIN",
    },
  },
  OLD_PASSWORD: {
    required: "ENTER_PASSWORD",
    minLength: {
      value: 6,
      message: "PASSWORD_MUST_6_CH",
    },
    maxLength: {
      value: 12,
      message: "PASSWORD_NOT_MORE_THAN_12_CH",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message: "PASSWORD_MUST_CONTAIN",
    },
  },
  passwordForLogin: {
    required: "PLEASE_ENTER_PASSWORD",
  },
  confirmPassword: {
    required: "PASSWORD_NOT_MATCHED",
    minLength: {
      value: 6,
      message: "Password must be at least 7 characters.",
    },
    maxLength: {
      value: 12,
      message: "Password must be less than 20 characters.",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message:
        "Password must contain, one uppercase letter, special character and digit",
    },
  },
  verificationCode: {
    required: "Please provide verification code.",
    pattern: {
      value: /^\d{4}$/,
      message: "Verification code is of 4 digits.",
    },
  },
  PRODUCT_USE: {
    required: "PROVIDE_PRODUCT_USE",
    // minLength: {
    //   value: 2,
    //   message: "Product use must be at least 2 characters.",
    // },
    maxLength: {
      value: 150,
      message: "PRODUCT_NOT_MORE_THAN_15_CH",
    },
    ...sanitizeHtmlTags(),
  },
  MATERIAL_TYPE: {
    required: "SELECT_MATERIAL_TYPE",
  },
  MATERIAL_REFERENCE: {
    required: "PROVIDE_MATERIAL_REFERENCE",
    // minLength: {
    //   value: 5,
    //   message: "Material reference must be at least 5 characters.",
    // },
    maxLength: {
      value: 100,
      message: "MATERIAL_REF_NOT_MORE_THAN_100_CH",
    },
    ...sanitizeHtmlTags(),
  },
  PRODUCT_CODE: {
    required: "PROVIDE_PRODUCT_CODE",
    // minLength: {
    //   value: 5,
    //   message: "Product code must be at least 5 characters.",
    // },
    maxLength: {
      value: 50,
      message: "PRODUCT_CODE_NOT_MORE_THAN_50_CH",
    },
  },
  Location: {
    required: "SELECT_LOCATION",
  },
  Position: {
    required: "Please select position.",
  },
  Inventory_Unit: {
    required: "INVENTORY_UNIT",
  },
  PRODUCT_DESCRIPTION: {
    required: "PROVIDE_DESCRIPTION",
    // minLength: {
    //   value: 2,
    //   message: "Product description must be at least 2 characters.",
    // },
    maxLength: {
      value: 200,
      message: "PRODUCT_DESCRIPTION_NOT_MORE_THAN_200_CH",
    },

    ...sanitizeHtmlTags(),
  },
  SelectOrderId: {
    required: "PROVIDE_ORDER_ID",
    minLength: {
      value: 5,
      message: "ORDER_ID_SHOULD_BE_MIN_5_CH",
    },
    maxLength: {
      value: 20,
      message: "ORDER_ID_NOT_MORE_THAN_20_CH",
    },
  },
  Inventory_Details: {
    required: "Please select a option",
  },
  OrderType: {
    required: "Please select a option",
  },
  Registered_user_company: {
    required: " Please provide Registered user company",
    maxLength: {
      value: 50,
      message: "REGISTERED_COMPANY_NOT_MORE_THAN_50_CH",
    },
  },
  Applicant_area: {
    required: "Please select a option",
  },
  Supplier_detail: {
    required: "Please select a option",
  },
  Order_Status: {
    required: "Please select a option",
  },
  Quantity_unit: {
    required: "Please select a option",
  },
  totalquantity: {
    required: "Quantity is require",
  },
  OrderCurrency: {
    required: "Currency is require",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  OrderAmount: {
    required: "Amount is require",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  TotalQuantity: {
    required: "Quantity is require",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Quantity should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  SpecialNote: {
    required: "Note is require",
    maxLength: {
      value: 500,
      message: "NOTE_NOT_MORE_THAN_500_CH",
    },
  },

  // ==================STAFF================
  StaffName: {
    required: "PROVIDE_STAFF_NAME",
    maxLength: {
      value: 50,
      message: "STAFF_NOT_MORE_THAN_50_CH",
    },
  },
  StaffEmail: {
    required: "PLEASE_ENTER_EMAIL",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "PLEASE_PROVIDE_A_VALID_EMAIL_ADDRESS",
    },
  },
  StaffContact: {
    required: "PROVIDE_PHONE_NO",
    minLength: {
      value: 5,
      message: "PHONE_ATLEAST_5_CH",
    },
    maxLength: {
      value: 15,
      message: "PHONE_NOT_MORE_THAN_15_CH", // Adjusted to match the message key
    },
  },
  SupplierName: {
    required: "Please select a supplier",
  },

  Emailname: {
    required: "Please provide name.",

    maxLength: {
      value: 30,
      message: "Name should not more than 30 character.",
    },
    ...sanitizeHtmlTags(),
  },
  EmailHolderAddress: {
    required: "PROVIDE_ADDRESS",
    // minLength: {
    //   value: 5,
    //   message: "ADDRESS_MUST_5_CH",
    // },
    maxLength: {
      value: 250,
      message: "Address should not more than 250 character.",
    },
    ...sanitizeHtmlTags(),
  },

  // ================PAYMENT============
  DeclarationNo: {
    required: "Declaration no is required",
    // minLength: {
    //   value: 5,
    //   message: "ADDRESS_MUST_5_CH",
    // },
    maxLength: {
      value: 20,
      message: "Declaration number should not more than 20 character.",
    },
    ...sanitizeHtmlTags(),
  },
  SettlementNo: {
    required: "Settlement no is required",
    // minLength: {
    //   value: 5,
    //   message: "ADDRESS_MUST_5_CH",
    // },
    maxLength: {
      value: 20,
      message: "Settlement number should not more than 20 character.",
    },
    ...sanitizeHtmlTags(),
  },
  IgraNo: {
    required: "Igra no is required",
    // minLength: {
    //   value: 5,
    //   message: "ADDRESS_MUST_5_CH",
    // },
    maxLength: {
      value: 20,
      message: "Igra number should not more than 20 character.",
    },
    ...sanitizeHtmlTags(),
  },
  VerificationDate: {
    required: "Verification date is required",

    ...sanitizeHtmlTags(),
  },
  CustomAmount: {
    required: "Amount is required",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  CustomPin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  CustomQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  CustomPay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },

  VerificationAmount: {
    required: "Amount is required",
    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  VerificationPin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  VerificationQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  VerificationPay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },

  ClerkAmount: {
    required: "Amount is required",

    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  ClerkPin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  ClerkQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  ClerkPay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },

  ConsolidatingAmount: {
    required: "Amount is required",

    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  ConsolidatingPin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  ConsolidatingQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  ConsolidatingPay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },

  VaceAmount: {
    required: "Amount is required",

    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  VacePin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  VaceQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  VacePay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },

  ChassisAmount: {
    required: "Amount is required",

    validate: {
      notNegative: (value) => {
        if (value <= 0) {
          return "Amount should not negative or smaller than 0";
        }
        return true;
      },
    },
  },
  ChassisPin: {
    required: "Pin is required",

    ...sanitizeHtmlTags(),
  },
  ChassisQuotation: {
    required: "Quotation is required",

    ...sanitizeHtmlTags(),
  },
  ChassisPay: {
    required: "Invoive is required",

    ...sanitizeHtmlTags(),
  },
  VerificationDeposit: {
    required: "FIELD_IS_REQUIRED",
  },
  ShippingClerk: {
    required: "FIELD_IS_REQUIRED",
  },
  Consolidating: {
    required: "FIELD_IS_REQUIRED",
  },
  CustomCurrency: {
    required: "Please select currency",
  },
  VerificationCurrency: {
    required: "Please select currency",
  },
  ShippingClerkCurrency: {
    required: "Please select currency",
  },
  ConsolidatingCurrency: {
    required: "Please select currency",
  },
  VaceCurrency: {
    required: "Please select currency",
  },
  ChassisCurrency: {
    required: "Please select currency",
  },

  VehicleLicence: {
    required: "Please prove vehicle license plate",

    maxLength: {
      value: 20,
      message: "Vehicle license plate must be less than 20 characters",
    },
    ...sanitizeHtmlTags(),
  },
  VehicleLable: {
    required: "Please prove vehicle label",

    maxLength: {
      value: 20,
      message: "Vehicle label plate must be less than 20 characters",
    },
    ...sanitizeHtmlTags(),
  },
};
