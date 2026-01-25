import Swal from "sweetalert2";
import { swalTheme } from "./swalTheme";

export const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  background: swalTheme.background,
  color: swalTheme.color,
  iconColor: swalTheme.iconColor,
  customClass: {
    popup: "swal2-toast-custom",
  },
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});
