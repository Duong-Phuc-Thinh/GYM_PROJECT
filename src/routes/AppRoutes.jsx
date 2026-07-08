import { Route, Routes } from "react-router";
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout from "../layouts/AdminLayout";
import MemberRouteLayout from "../layouts/MemberLayout";
import { ADMIN_ROLES, MEMBER_ROLES } from "../constants/roles";
import { NOT_FOUND_ROUTE, ROUTES } from "../constants/routes";
import RequireAuth from "../components/RequireAuth";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import DashboardPage from "../pages/DashboardPage";
import NotFoundPage from "../pages/NotFoundPage";
import AdminPage from "../pages/AdminPage";
import AdminMembersPage from "../pages/AdminMembersPage";
import AdminMemberDetailPage from "../pages/AdminMemberDetailPage";
import AdminMemberBodyProgressPage from "../pages/AdminMemberBodyProgressPage";
import AdminMemberNutritionPage from "../pages/AdminMemberNutritionPage";
import AdminPlansPage from "../pages/AdminPlansPage";
import AdminPlanRegistrationPage from "../pages/AdminPlanRegistrationPage";
import AdminTrainersPage from "../pages/AdminTrainersPage";
import AdminTrainerDetailPage from "../pages/AdminTrainerDetailPage";
import AdminTrainerFormPage from "../pages/AdminTrainerFormPage";
import AdminClassSchedulePage from "../pages/AdminClassSchedulePage";
import AdminWorkoutPlansPage from "../pages/AdminWorkoutPlansPage";
import AdminProductsPage from "../pages/AdminProductsPage";
import AdminInventoryLogPage from "../pages/AdminInventoryLogPage";
import AdminProductFormPage from "../pages/AdminProductFormPage";
import AdminOrdersPage from "../pages/AdminOrdersPage";
import AdminReportsPage from "../pages/AdminReportsPage";
import MemberDashboardPage from "../pages/MemberDashboardPage";
import MemberNutritionPage from "../pages/MemberNutritionPage";
import MemberShopPage from "../pages/MemberShopPage";
import MemberBodyProgressPage from "../pages/MemberBodyProgressPage";
import MemberCartPage from "../pages/MemberCartPage";
import MemberCheckoutPage from "../pages/MemberCheckoutPage";
import MemberOrderSuccessPage from "../pages/MemberOrderSuccessPage";

function protectedPage(page, roles) {
  return <RequireAuth roles={roles}>{page}</RequireAuth>;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path={ROUTES.public.home} element={<DashboardPage />} />
        <Route path={ROUTES.public.login} element={<LoginPage />} />
        <Route path={ROUTES.public.register} element={<RegisterPage />} />
      </Route>

      <Route element={<MemberRouteLayout />}>
        <Route path={ROUTES.member.dashboard} element={protectedPage(<MemberDashboardPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.nutrition} element={protectedPage(<MemberNutritionPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.shop} element={protectedPage(<MemberShopPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.bodyProgress} element={protectedPage(<MemberBodyProgressPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.cart} element={protectedPage(<MemberCartPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.checkout} element={protectedPage(<MemberCheckoutPage />, MEMBER_ROLES)} />
        <Route path={ROUTES.member.orderSuccess} element={protectedPage(<MemberOrderSuccessPage />, MEMBER_ROLES)} />
      </Route>

      <Route element={<AdminLayout />}>
        <Route path={ROUTES.admin.dashboard} element={protectedPage(<AdminPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.members} element={protectedPage(<AdminMembersPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.memberPackageRegistration} element={protectedPage(<AdminPlanRegistrationPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.memberBodyProgress} element={protectedPage(<AdminMemberBodyProgressPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.memberNutritionPlan} element={protectedPage(<AdminMemberNutritionPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.memberDetail} element={protectedPage(<AdminMemberDetailPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.plans} element={protectedPage(<AdminPlansPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.trainers} element={protectedPage(<AdminTrainersPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.trainerCreate} element={protectedPage(<AdminTrainerFormPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.trainerEdit} element={protectedPage(<AdminTrainerFormPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.trainerDetail} element={protectedPage(<AdminTrainerDetailPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.trainerSchedule} element={protectedPage(<AdminClassSchedulePage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.classes} element={protectedPage(<AdminClassSchedulePage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.workoutPlans} element={protectedPage(<AdminWorkoutPlansPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.products} element={protectedPage(<AdminProductsPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.productCreate} element={protectedPage(<AdminProductFormPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.productEdit} element={protectedPage(<AdminProductFormPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.inventoryLog} element={protectedPage(<AdminInventoryLogPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.orders} element={protectedPage(<AdminOrdersPage />, ADMIN_ROLES)} />
        <Route path={ROUTES.admin.reports} element={protectedPage(<AdminReportsPage />, ADMIN_ROLES)} />
      </Route>

      <Route path={NOT_FOUND_ROUTE} element={<NotFoundPage />} />
    </Routes>
  );
}
