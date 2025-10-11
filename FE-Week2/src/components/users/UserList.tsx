import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../../services/userService";
import LoadingState from "../common/LoadingState";
import UserItem from "./UserItem";
import type { User } from "../../types/user";
import { useUserStore } from "../../store/useUserStore"; // ✅ Thêm dòng này

export default function UserList() {
  const { name, email } = useUserStore(); // ✅ Lấy state từ Zustand

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
    staleTime: 0, // luôn xem dữ liệu cũ là stale
    gcTime: 1000 * 60 * 10,
    refetchOnMount: "always", // ✅ mỗi lần vào trang /users là fetch mới
  });

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-[400px] fade-in">
      {/* ✅ Hiển thị thông tin user hiện tại */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
        <p className="text-sm text-gray-600">
          👤 <b>Người dùng hiện tại:</b> {name}{" "}
          {email && <span className="text-gray-500">({email})</span>}
        </p>
      </div>

      <h2 className="text-xl font-bold text-gray-700 mb-3">
        📋 Danh sách người dùng
      </h2>

      {/* 🌀 Loading / Error */}
      <LoadingState isLoading={isLoading} isError={isError} error={error} />

      {/* ✅ Hiển thị danh sách người dùng */}
      {data && (
        <ul>
          {data.slice(0, 5).map((user) => (
            <UserItem key={user.id} user={user} />
          ))}
        </ul>
      )}

      {/* 🔁 Refetch thủ công */}
      <button
        onClick={() => refetch()}
        className="bg-blue-500 text-white px-3 py-1 rounded mt-3 hover:bg-blue-600 transition"
      >
        Làm mới
      </button>

      {/* 🔄 Khi đang refetch */}
      {isFetching && (
        <p className="text-gray-400 text-sm mt-1">Đang cập nhật dữ liệu...</p>
      )}
    </div>
  );
}
