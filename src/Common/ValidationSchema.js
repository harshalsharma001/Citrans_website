export const sanitizeHtmlTags = () => ({
  validate: (value) =>
    !/<(\/)?[a-z][\s\S]*>/i.test(value) || "HTML tags are not allowed.",
});

export const validationSchema = {
  companyName: {
    required: "Please provide a company name.",
    minLength: {
      value: 5,
      message: "Company name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Company name must be less than 40 characters.",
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
    required: "Please provide a user name.",
    minLength: {
      value: 5,
      message: "Username must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Username must be less than 40 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  email: {
    required: "Please enter email address.",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    maxLength: {
      value: 40,
      message: "Email must be less than 40 characters.",
    },
  },
  phoneNumber: {
    required: "Please provide phone number.",
    minLength: {
      value: 5,
      message: "Phoe no must be at least 5 digit.",
    },
  },
  taxId: {
    required: "Please provide taxId.",
    maxLength: {
      value: 30,
      message: "TaxId must be less than 30 characters.",
    },
  },
  occupation: {
    required: "Please provide occupation.",
    minLength: {
      value: 5,
      message: "Occupation must be at least 5 characters.",
    },
    maxLength: {
      value: 30,
      message: "Occupation must be less than 30 characters.",
    },
  },
  address: {
    required: "Please provide an address.",
    minLength: {
      value: 5,
      message: "Address must be at least 5 characters.",
    },
    maxLength: {
      value: 70,
      message: "Address must be less than 70 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  password: {
    required: "Please enter password.",
    minLength: {
      value: 7,
      message: "Password must be at least 7 characters.",
    },
    maxLength: {
      value: 20,
      message: "Password must be less than 20 characters.",
    },
    pattern: {
      value: /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).+$/,
      message:
        "Password must contain, one uppercase letter, special character and digit",
    },
  },
  passwordForLogin: {
    required: "Please enter password.",
  },
  confirmPassword: {
    required: "Password not matched.",
    minLength: {
      value: 7,
      message: "Password must be at least 7 characters.",
    },
    maxLength: {
      value: 20,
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
    required: "Please provide product use.",
    minLength: {
      value: 5,
      message: "Product use must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Product use must be less than 40 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  MATERIAL_TYPE: {
    required: "Please select material type.",
  },
  MATERIAL_REFERENCE: {
    required: "Please provide material reference.",
    minLength: {
      value: 5,
      message: "Material reference must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Material reference must be less than 40 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  PRODUCT_CODE: {
    required: "Please provide product code.",
    minLength: {
      value: 5,
      message: "Product code must be at least 5 characters.",
    },
    maxLength: {
      value: 20,
      message: "Product code must be less than 20 characters.",
    },
  },
  Location: {
    required: "Please select location.",
  },
  Position: {
    required: "Please select position.",
  },
  Inventory_Unit: {
    required: "Please select unit of inventory.",
  },
  PRODUCT_DESCRIPTION: {
    required: "Please provide product description.",
    minLength: {
      value: 25,
      message: "Product description must be at least 25 characters.",
    },
    maxLength: {
      value: 200,
      message: "Product description must be less than 200 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  SelectOrderId: {
    required: "Order id is require",
  },
  OrderType: {
    required: "Please select a option",
  },
  Registered_user_company: {
    required: " Please provide Registered user company",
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
  },
  OrderAmount: {
    required: "Amount is require",
  },
  TotalQuantity: {
    required: "Quantity is require",
  },
  SpecialNote: {
    required: "Note is require",
  },
  // Add validation rules for other fields...
};
