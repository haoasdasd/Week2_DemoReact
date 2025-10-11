import type { User } from "../../types/user";

type Props = {
  user: User
};

export default function UserItem({ user }: Props) {
  return (
    <li className="p-2 mb-2 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition">
      <p className="font-medium text-gray-800">{user.name}</p>
      {user.email && (
        <p className="text-sm text-gray-500">
          ✉️ <a href={`mailto:${user.email}`}>{user.email}</a>
        </p>
      )}
      {user.phone && (
        <p className="text-sm text-gray-500">📞 {user.phone}</p>
      )}
    </li>
  );
}
