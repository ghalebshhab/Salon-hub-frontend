import lazyPage from "../../shared/loading/lazyPage.js";
import { Route, Routes } from "react-router-dom";
import AppLayout from "../layout/AppLayout.jsx";
import ProtectedRoute from "../layout/ProtectedRoute.jsx";
import SalonManagerRoute from "../layout/SalonManagerRoute.jsx";
import OwnerRoute from "../layout/OwnerRoute.jsx";
import NotFound from "./NotFound.jsx";

// Design labs are for development only; they are not part of the live app.
const SHOW_DEV_PAGES = import.meta.env.DEV;

const Home = lazyPage(() => import("../../features/home/pages/Home.jsx"));
const AssistantPage = lazyPage(
  () => import("../../features/assistant/pages/AssistantPage.jsx"),
);
const Prototype = lazyPage(
  () => import("../../features/prototype/Prototype.jsx"),
);
const SalonDetails = lazyPage(
  () => import("../../features/salons/pages/SalonDetails.jsx"),
);
const HiringPosts = lazyPage(
  () => import("../../features/hiring/pages/HiringPosts.jsx"),
);
const Login = lazyPage(() => import("../../features/auth/pages/Login.jsx"));
const Register = lazyPage(
  () => import("../../features/auth/pages/Register.jsx"),
);
const EmailVerification = lazyPage(
  () => import("../../features/auth/pages/EmailVerification.jsx"),
);
const ForgotPassword = lazyPage(
  () => import("../../features/auth/pages/ForgotPassword.jsx"),
);
const VerifyResetCode = lazyPage(
  () => import("../../features/auth/pages/VerifyResetCode.jsx"),
);
const ResetPassword = lazyPage(
  () => import("../../features/auth/pages/ResetPassword.jsx"),
);
const AccountSecurity = lazyPage(
  () => import("../../features/auth/pages/AccountSecurity.jsx"),
);
const AuthBackgroundLab = lazyPage(
  () => import("../../features/auth/pages/AuthBackgroundLab.jsx"),
);
const ApplyHiringPost = lazyPage(
  () => import("../../features/hiring/pages/ApplyHiringPost.jsx"),
);
const OwnerDashboard = lazyPage(
  () => import("../../features/dashboard/pages/OwnerDashboard.jsx"),
);
const CreateSalon = lazyPage(
  () => import("../../features/salons/pages/CreateSalon.jsx"),
);
const MySalon = lazyPage(
  () => import("../../features/salons/pages/MySalon.jsx"),
);
const EditSalon = lazyPage(
  () => import("../../features/salons/pages/EditSalon.jsx"),
);
const CreateHiringPost = lazyPage(
  () => import("../../features/hiring/pages/CreateHiringPost.jsx"),
);
const HiringApplications = lazyPage(
  () => import("../../features/employees/pages/MySalonEmployees.jsx"),
);
const CareerProfile = lazyPage(
  () => import("../../features/profile/pages/CareerProfile.jsx"),
);
const MyApplications = lazyPage(
  () => import("../../features/applications/pages/MyApplications.jsx"),
);
const ManageSalonEmployees = lazyPage(
  () => import("../../features/employees/pages/ManageSalonEmployees.jsx"),
);
const ManageEmployeeSetup = lazyPage(
  () => import("../../features/employees/pages/ManageEmployeeSetup.jsx"),
);
const MySalonServices = lazyPage(
  () => import("../../features/services/pages/MySalonServices.jsx"),
);
const AddSalonService = lazyPage(
  () => import("../../features/services/pages/AddSalonService.jsx"),
);
const EditSalonService = lazyPage(
  () => import("../../features/services/pages/EditSalonService.jsx"),
);
const SalonBookings = lazyPage(
  () => import("../../features/bookings/pages/SalonBookings.jsx"),
);
const OwnerPayments = lazyPage(
  () => import("../../features/payments/pages/OwnerPayments.jsx"),
);
const OwnerPlan = lazyPage(
  () => import("../../features/subscriptions/pages/OwnerPlan.jsx"),
);
const EmployeeBookings = lazyPage(
  () => import("../../features/bookings/pages/EmployeeBookings.jsx"),
);
const CreateBooking = lazyPage(
  () => import("../../features/bookings/pages/CreateBooking.jsx"),
);
const Settings = lazyPage(
  () => import("../../features/settings/pages/Settings.jsx"),
);
const MyBookings = lazyPage(
  () => import("../../features/bookings/pages/MyBookings.jsx"),
);
const NotificationsPage = lazyPage(
  () => import("../../features/notifications/pages/NotificationsPage.jsx"),
);
const Community = lazyPage(
  () => import("../../features/community/pages/Community.jsx"),
);
const CommunityProfile = lazyPage(
  () => import("../../features/community/pages/CommunityProfile.jsx"),
);
const EmploymentCenter = lazyPage(
  () => import("../../features/employment/pages/EmploymentCenter.jsx"),
);
const OwnerEmployment = lazyPage(
  () => import("../../features/employment/pages/OwnerEmployment.jsx"),
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/assistant" element={<AssistantPage />} />
        {SHOW_DEV_PAGES && <Route path="/prototype" element={<Prototype />} />}
        <Route path="/salons/:salonId" element={<SalonDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/salons/:salonId/book" element={<CreateBooking />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/community" element={<Community />} />
          <Route path="/community/discover" element={<Community />} />
          <Route path="/community/requests" element={<Community />} />
          <Route path="/community/following" element={<Community />} />
          <Route path="/community/new" element={<Community />} />
          <Route
            path="/community/people/:userId"
            element={<CommunityProfile />}
          />
          <Route path="/account/security" element={<AccountSecurity />} />
          <Route path="/employment" element={<EmploymentCenter />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify-email" element={<EmailVerification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-reset-code" element={<VerifyResetCode />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        {SHOW_DEV_PAGES && (
          <Route path="/auth-background-lab" element={<AuthBackgroundLab />} />
        )}
        <Route element={<ProtectedRoute />}>
          <Route path="/hiring-posts" element={<HiringPosts />} />
          <Route
            path="/hiring-posts/:postId/apply"
            element={<ApplyHiringPost />}
          />
          <Route path="/profile/career" element={<CareerProfile />} />
          <Route path="/my-applications" element={<MyApplications />} />
          <Route element={<OwnerRoute />}>
            <Route path="/owner/dashboard" element={<OwnerDashboard />} />
            <Route path="/owner/employment" element={<OwnerEmployment />} />
            <Route
              path="/owner/create-hiring-post"
              element={<CreateHiringPost />}
            />
            <Route
              path="/owner/applications"
              element={<HiringApplications />}
            />
            <Route path="/owner/services" element={<MySalonServices />} />
            <Route path="/owner/create-service" element={<AddSalonService />} />
            <Route
              path="/owner/services/:serviceId/edit"
              element={<EditSalonService />}
            />
            <Route path="/owner/payments" element={<OwnerPayments />} />
            <Route path="/owner/plan" element={<OwnerPlan />} />
          </Route>
          <Route element={<SalonManagerRoute />}>
            <Route path="/owner/bookings" element={<SalonBookings />} />
            <Route path="/owner/employees" element={<ManageSalonEmployees />} />
            <Route
              path="/owner/employees/:employeeId/setup"
              element={<ManageEmployeeSetup />}
            />
          </Route>
          <Route path="/owner/create-salon" element={<CreateSalon />} />
          <Route path="/owner/my-salon" element={<MySalon />} />
          <Route path="/owner/my-salon/edit" element={<EditSalon />} />
          <Route path="/employee/bookings" element={<EmployeeBookings />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
