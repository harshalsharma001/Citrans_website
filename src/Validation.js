import { useForm } from "react-hook-form";
import validationSchema from "./validationSchema";

import * as yup from "yup";

const validationSchema = yup.object().shape({
  User: yup
    .string()
    .required("Please provide a user name.")
    .min(5, "user name must be at least 5 characters.")
    .max(40, "user name must be short."),
  emailval: yup
    .string()
    .required("Please provide an email address.")
    .email("Please provide a valid email address."),
  passwordval: yup
    .string()
    .required("Please provide a password")
    .min(5, "Password must be at least 5 characters.")
    .max(14, "Password should not have more than 14 characters."),
  conpasswordval: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("passwordval"), null], "Passwords must match"),
  phoneNumber: yup.string().required("Please provide phone number."),
  // Add more validations for other fields if necessary
});

function AddStaff() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema), // Set the Yup resolver
  });

  const handleAddItem = (data) => {
    // data contains the validated form values
    // console.logs(data);
    // Add your logic to handle form submission here
  };

  return (
    <form onSubmit={handleSubmit(handleAddItem)}>
      <input {...register("userName")} />
      {errors.userName && <p>{errors.userName.message}</p>}
      {/* Add other form fields and error messages similarly */}
      <button type="submit">Submit</button>
    </form>
  );
}

export default AddStaff;
