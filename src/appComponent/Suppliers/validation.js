import { sanitizeHtmlTags } from "../../Common/ValidationSchema";

export const validation = {
  name: {
    required: "Please provide a supplier name.",
    minLength: {
      value: 3,
      message: "Supplier name must be at least 3 characters.",
    },
    maxLength: {
      value: 100,
      message: "Supplier name must be less than 100 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  email: {
    required: "Please provide an email address.",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    maxLength: {
      value: 40,
      message: "Email must be less than 40 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  contactNumber: {
    required: "Please provide contact number.",
    minLength: {
      value: 5,
      message: "Contact number must be at least 5 characters.",
    },
    maxLength: {
      value: 15,
      message: "Contact number must be less than 15 characters.",
    },
  },
  telephoneNumber: {
    required: "Please provide telephone number.",
    maxLength: {
      value: 20,
      message: "Number must be less than 20 characters.",
    },
  },
  address: {
    required: "Please provide address.",
    minLength: {
      value: 15,
      message: "Address must be at least 15 characters.",
    },
    maxLength: {
      value: 250,
      message: "Address must be less than 250 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  tax_id: {
    required: "Please provide tax id.",
    maxLength: {
      value: 20,
      message: "Tax id must be less than 20 characters.",
    },
  },
  code_supplier: {
    required: "Please provide code supplier.",
    maxLength: {
      value: 50,
      message: "Code supplier must be less than 50 characters.",
    },
  },
  person_1_name: {
    required: "Please provide person name.",
    maxLength: {
      value: 50,
      message: "Person name must be less than 50 characters.",
    },
  },
  person_2_name: {
    required: "Please provide person name.",
    maxLength: {
      value: 50,
      message: "Person name must be less than 50 characters.",
    },
  },
  person_1_email: {
    required: "Please provide email.",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    maxLength: {
      value: 50,
      message: "Email must be less than 50 characters.",
    },
  },
  person_2_email: {
    required: "Please provide email.",
    pattern: {
      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
      message: "Please provide a valid email address.",
    },
    maxLength: {
      value: 50,
      message: "Email must be less than 50 characters.",
    },
  },
  person_1_phn: {
    required: "Please provide contact number.",
    minLength: {
      value: 5,
      message: "Contact number must be at least 5 characters.",
    },
    maxLength: {
      value: 15,
      message: "Contact number must be less than 15 characters.",
    },
  },
  person_2_phn: {
    required: "Please provide contact number.",
    minLength: {
      value: 5,
      message: "Contact number must be at least 5 characters.",
    },
    maxLength: {
      value: 15,
      message: "Contact number must be less than 15 characters.",
    },
  },
  // Add validation rules for other fields...
};
