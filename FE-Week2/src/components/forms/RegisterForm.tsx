import  { useForm } from "react-hook-form";
import InputField from "../forms/InputField";
import  { registerAccount } from "../../services/authService";
import type { FormData } from "../../types/auth";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<FormData>();

  const passwordValue = watch("password");

  const onSubmit = async (data: FormData) => {
    const res = await registerAccount(data);
    alert(res.message);
    reset();
  };    

  const fillDemo = () => {
    setValue("email", "demo@gmail.com");
    setValue("password", "123456");
    setValue("confirmPassword", "123456");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white p-6 rounded-2xl shadow-md w-[350px]"
    >
      <h2 className="text-xl font-bold text-center text-gray-700 mb-4">
        Đăng ký tài khoản
      </h2>

      <InputField
        label="Email"
        placeholder="example@email.com"
        register={register("email", {
          required: "Vui lòng nhập email",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email không hợp lệ" },
        })}
        error={errors.email}
      />

      <InputField
        label="Mật khẩu"
        type="password"
        register={register("password", {
          required: "Vui lòng nhập mật khẩu",
          minLength: { value: 6, message: "Tối thiểu 6 ký tự" },
        })}
        error={errors.password}
      />

      <InputField
        label="Xác nhận mật khẩu"
        type="password"
        register={register("confirmPassword", {
          required: "Vui lòng nhập lại mật khẩu",
          validate: (value) =>
            value === passwordValue || "Mật khẩu không khớp",
        })}
        error={errors.confirmPassword}
      />

      <div className="text-sm text-gray-500 mb-3">
        <b>Mật khẩu đang nhập:</b> {passwordValue || "Chưa nhập"}
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="bg-blue-600 text-white flex-1 py-2 rounded hover:bg-blue-700"
        >
          Đăng ký
        </button>
        <button
          type="button"
          onClick={fillDemo}
          className="bg-gray-300 text-gray-700 py-2 px-3 rounded hover:bg-gray-400"
        >
          Demo
        </button>
      </div>
    </form>
  );
}
