import { RouteObject } from "react-router-dom";
import { Users } from "../../pages/dashboard/manage/users/Users.js";
import {
  getUserById,
  getUsers,
  setUserStatus,
  uploadProfileImage,
} from "../../services/admin.js";
import { User } from "../../pages/dashboard/manage/users/User.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { UserStatus } from "../../services/types.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";

export const usersRoute = {
  path: "users",
  children: [
    {
      index: true,
      Component: Users,
      ErrorBoundary: PageErrorBoundary,
      loader: () => getUsers(),
    },
    {
      path: ":id",
      Component: User,
      loader: ({ params: { id } }) => getUserById(+id!!),
      children: [
        {
          path: "profileImage",
          action: handleRequest({
            POST: async ({ params: { id }, request }) => {
              const form = await request.formData();
              await uploadProfileImage(+id!, form.get("file") as File);
              return null;
            },
          }),
        },
        {
          path: "status",
          action: handleRequest({
            POST: async ({ params: { id }, request }) => {
              const form = await request.formData();
              const status = form.get("status") as UserStatus;
              await setUserStatus(+id!, status);
              return null;
            },
          }),
        },
      ],
    },
  ],
} satisfies RouteObject;
