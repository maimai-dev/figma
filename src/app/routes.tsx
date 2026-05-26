import { createBrowserRouter } from "react-router";
import { LoginScreen } from "./screens/LoginScreen";
import { OperatorHomeScreen } from "./screens/OperatorHomeScreen";
import { NewIdeaScreen } from "./screens/NewIdeaScreen";
import { ManagerHomeScreen } from "./screens/ManagerHomeScreen";
import { LeadershipDashboardScreen } from "./screens/LeadershipDashboardScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginScreen,
  },
  {
    path: "/operator",
    Component: OperatorHomeScreen,
  },
  {
    path: "/operator/new",
    Component: NewIdeaScreen,
  },
  {
    path: "/manager",
    Component: ManagerHomeScreen,
  },
  {
    path: "/leader",
    Component: LeadershipDashboardScreen,
  },
]);
