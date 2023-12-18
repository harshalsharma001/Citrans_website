import { sanitizeHtmlTags } from "../../Common/ValidationSchema";

export const validation = {
  name: {
    required: "Please provide a supplier name.",
    minLength: {
      value: 5,
      message: "Supplier name must be at least 5 characters.",
    },
    maxLength: {
      value: 40,
      message: "Supplier name must be less than 40 characters.",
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
  },
  telephoneNumber: {
    required: "Please provide telephone number.",
    maxLength: {
      value: 16,
      message: "Number must be short.",
    },
  },
  address: {
    required: "Please provide address.",
    minLength: {
      value: 15,
      message: "Address must be at least 15 characters.",
    },
    maxLength: {
      value: 40,
      message: "Address must be less than 40 characters.",
    },
    ...sanitizeHtmlTags(),
  },
  // Add validation rules for other fields...
};
