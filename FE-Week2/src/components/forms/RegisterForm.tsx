import { useForm } from "react-hook-form";
import InputField from "../forms/InputField";
import { registerAccount } from "../../services/userService";
import type { FormData } from "../../types/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/useUserStore"; // ✅ thêm dòng này

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
    setValue,
  } = useForm<FormData>();

  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setUser } = useUserStore(); // ✅ truy cập Zustand store

  const passwordValue = watch("password");

  const mutation = useMutation({
    mutationFn: (data: FormData) => registerAccount(data),
    onSuccess: (res, data) => {
      alert(res.message);

      // ✅ Cập nhật store
      setUser(data.email.split("@")[0], data.email);

      // ✅ Chuyển sang trang /users
      navigate("/users");

      // ✅ Refetch danh sách user
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
      }, 300);

      reset();
    },
    onError: (error: any) => {
      alert("❌ Đăng ký thất bại: " + error.message);
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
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
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Email không hợp lệ",
          },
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
          disabled={mutation.isPending}
          className={`flex-1 py-2 rounded text-white ${
            mutation.isPending
              ? "bg-blue-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {mutation.isPending ? "⏳ Đang xử lý..." : "Đăng ký"}
        </button>

        <button
          type="button"
          onClick={fillDemo}
          className="bg-gray-300 text-gray-700 py-2 px-3 rounded hover:bg-gray-400"
        >
          Demo
        </button>
      </div>

      {mutation.isError && (
        <p className="text-red-500 text-sm mt-2">
          Lỗi: {(mutation.error as any)?.message}
        </p>
      )}
    </form>
  );
}
