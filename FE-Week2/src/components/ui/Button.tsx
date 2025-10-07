import React from "react";

type ButtonProps = {
  /** Nội dung nút */
  label: string;
  /** Kiểu nút: submit, button, hoặc reset */
  type?: "button" | "submit" | "reset";
  /** Kiểu hiển thị: primary, secondary, danger... */
  variant?: "primary" | "secondary" | "danger" | "success" | "outline";
  /** Kích thước nút */
  size?: "sm" | "md" | "lg";
  /** Hàm xử lý khi nhấn */
  onClick?: () => void;
  /** Trạng thái loading */
  loading?: boolean;
  /** Disabled */
  disabled?: boolean;
  /** Thêm class tùy chỉnh */
  className?: string;
};

/**
 * Button UI component tái sử dụng
 * Hỗ trợ variant, size, loading, và trạng thái disabled.
 */
const Button: React.FC<ButtonProps> = ({
  label,
  type = "button",
  variant = "primary",
  size = "md",
  onClick,
  loading = false,
  disabled = false,
  className = "",
}) => {
  // base style
  const base =
    "rounded-md font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";

  // variant style
  const variants: Record<string, string> = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    secondary: "bg-gray-300 text-gray-800 hover:bg-gray-400 focus:ring-gray-400",
    success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    outline:
      "border border-gray-400 text-gray-700 hover:bg-gray-100 focus:ring-gray-400",
  };

  // size style
  const sizes: Record<string, string> = {
    sm: "text-sm px-3 py-1.5",
    md: "text-base px-4 py-2",
    lg: "text-lg px-5 py-2.5",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            ></path>
          </svg>
          Đang xử lý...
        </span>
      ) : (
        label
      )}
    </button>
  );
};

export default Button;
