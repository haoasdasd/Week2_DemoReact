import type { User } from "../types/user";
import type { FormData } from "../types/auth";

let fakeUsers: User[] = [
  { id: 1, name: "Name", email: "Email" },
];

export const getUsers = async (): Promise<User[]> => {
  await new Promise((r) => setTimeout(r, 500));
  console.log("📡 Fetching users:", fakeUsers);
  return fakeUsers;
};

export const registerAccount = async (data: FormData) => {
  await new Promise((r) => setTimeout(r, 1000));
  const newUser: User = {
    id: Date.now(),
    name: data.email.split("@")[0],
    email: data.email,
  };
  fakeUsers.push(newUser);
  console.log("Fake user list:", fakeUsers);
  return { success: true, message: "Đăng ký tài khoản thành công!" };
};
