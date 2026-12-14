import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Layout from "./components/layout/Layout.jsx";
import RequireAuth from "./auth/RequireAuth.jsx";
import AccountLayout from "./components/layout/AccountLayout.jsx";

// Pages load on first visit; Home stays in the main bundle for a fast first paint.
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const VenueBookings = lazy(() => import("./pages/VenueBookings.jsx"));
const ManagerBookingDetails = lazy(
  () => import("./pages/ManagerBookingDetails.jsx"),
);
const AuthForm = lazy(() => import("./pages/AuthForm.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const Venues = lazy(() => import("./pages/Venues.jsx"));
const VenueDetails = lazy(() => import("./pages/VenueDetails.jsx"));
const BookingReview = lazy(() => import("./pages/BookingReview.jsx"));
const BookingConfirmation = lazy(
  () => import("./pages/BookingConfirmation.jsx"),
);
const MyStays = lazy(() => import("./pages/MyStays.jsx"));
const BookingEdit = lazy(() => import("./pages/BookingEdit.jsx"));
const PublicProfile = lazy(() => import("./pages/PublicProfile.jsx"));
const MyVenues = lazy(() => import("./pages/MyVenues.jsx"));
const CreateVenue = lazy(() => import("./pages/CreateVenue.jsx"));
const EditVenue = lazy(() => import("./pages/EditVenue.jsx"));

/**
 * Defines public, signed-in and manager-only routes.
 * @returns {import('react').ReactNode}
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/venues" element={<Venues />} />
        <Route path="/venues/:id" element={<VenueDetails />} />
        <Route path="/login" element={<AuthForm key="login" />} />
        <Route
          path="/register"
          element={<AuthForm key="register" register />}
        />
        <Route element={<RequireAuth />}>
          <Route path="/profiles/:name" element={<PublicProfile />} />
          <Route path="/venues/:id/reserve" element={<BookingReview />} />
          <Route element={<AccountLayout />}>
            <Route
              path="/bookings/:id/confirmation"
              element={<BookingConfirmation />}
            />
            <Route path="/profile" element={<Profile />} />
            <Route path="/bookings" element={<MyStays />} />
            <Route path="/bookings/:id/edit" element={<BookingEdit />} />
            <Route element={<RequireAuth manager />}>
              <Route path="/manager/venues" element={<MyVenues />} />
              <Route path="/manager/venues/new" element={<CreateVenue />} />
              <Route path="/manager/venues/:id/edit" element={<EditVenue />} />
              <Route path="/manager/bookings" element={<VenueBookings />} />
              <Route
                path="/manager/bookings/:id"
                element={<ManagerBookingDetails />}
              />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
