import type { FormData } from "../types/auth";

export const registerAccount = async (data: FormData) => {
  // Giả lập API delay
  await new Promise((r) => setTimeout(r, 800));

  console.log("Gửi dữ liệu đăng ký:", data);
  return {
    success: true,
    message: "Đăng ký tài khoản thành công!",
  };
};
