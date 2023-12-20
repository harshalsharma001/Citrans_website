import { toast } from "react-toastify";

export default function Toster(text) {
  return toast.success(text, {
    autoClose: 2000,
  });
}
