import { RouteObject } from "react-router-dom";
import { SubscriptionPlans } from "../../pages/dashboard/manage/SubscriptionPlans.js";
import {
  addSubscriptionPlan,
  deleteSubscriptionPlan,
  getSubscriptionPlans,
} from "../../services/admin.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";

export const subscriptionsRoute = {
  path: "subscriptionPlans",
  Component: SubscriptionPlans,
  ErrorBoundary: PageErrorBoundary,
  loader: () => getSubscriptionPlans(),
  action: handleRequest({
    POST: async ({ request }) => {
      const form = await request.formData();
      const planName = form.get("planName") as string ?? "";
      const price = form.get("price") as string ?? "0";
      const durationDay = form.get("durationDay") as string ?? "0";
      const description = form.get("description") as string ?? "";
      await addSubscriptionPlan({ planName, price: +price, durationDay: +durationDay, description });
      return null;
    },
  }),
  children: [
    {
      path: ":id",
      action: handleRequest({
        DELETE: async ({ params: { id } }) => {
          await deleteSubscriptionPlan(+id!!);
          return null;
        },
      }),
    },
    {
      path: "bulk-delete",
      action: handleRequest({
        DELETE: async ({ request }) => {
          for (const id of await request.json() as number[]) await deleteSubscriptionPlan(id);
          return null;
        },
      }),
    },
  ],
} satisfies RouteObject;
