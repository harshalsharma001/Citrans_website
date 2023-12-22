import { toast } from "react-toastify";
export default function Toster(text, status) {
  if (status === "success") {
    return toast.success(text, {
      autoClose: 2000,
      toastId: text,
    });
  } else if (status === "error") {
    // console.log("texttexttext", text);

    return toast.error(text, {
      autoClose: 2000,
      toastId: text,
    });
  }

  return null;
}
