import { RouteObject } from "react-router-dom";
import { Users } from "../../pages/dashboard/manage/users/Users.js";
import {
  getUsers,
  setUserStatus,
  updateLoggedInUser,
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
      path: "profile",
      action: handleRequest({
        PUT: async ({ request }) => {
          const form = await request.formData();
          await updateLoggedInUser({
            firstName: form.get("firstName") as string ?? "",
            lastName: form.get("lastName") as string ?? "",
            profileImage: form.get("profileImage") as string ?? "", // TODO: this should be removed
            bio: form.get("bio") as string ?? ""
          });
          return null;
        }
      }),
    },
    {
      path: ":id",
      Component: User,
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
