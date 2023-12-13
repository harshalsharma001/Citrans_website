import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "../appComponent/Home/Home";
import LoginPage from "../authComponent/LoginPage/LoginPage";
import SignUpPage from "../authComponent/SignupPage/SignupPage";
import InventoryList from "../appComponent/Inventory/InventoryList";
import NotFound from "../appComponent/NotFound/NotFound";
import StaffList from "../appComponent/Staff/Staff";
import Suppliers from "../appComponent/Suppliers/Suppliers";
import PurchaseOrderList from "../appComponent/PurchaseOrder/PurchaseOrderList";
import PurchaseOrder from "../appComponent/PurchaseOrder/PurchaseOrder";
import Profile from "../appComponent/Profile/Profile";
import TrafficList from "../appComponent/Traffic/TrafficList";
import TrafficDetail from "../appComponent/Traffic/TrafficDetail";
import PurchaseOrderDetails from "../appComponent/PurchaseOrder/PurchaseOrderDetails";
import Transportation from "../appComponent/Transportation/Transportation";
import TransportationDetails from "../appComponent/Transportation/TransportationDetails";
import CustomsList from "../appComponent/Customs/CustomsList";
import CustomsDetail from "../appComponent/Customs/CustomsDetail";
import PaymentDetail from "../appComponent/Customs/PaymentDetail";
import TransportationSubmit from "../appComponent/Transportation/TransportationSubmit";
import Dashboard from "../appComponent/Dashboard/Dashboard";

export const Router = () => {
  return (
    <BrowserRouter basename="/">
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/login" element={<LoginPage />} />
        <Route exact path="/signup" element={<SignUpPage />} />
        <Route exact path="/inventory" element={<InventoryList />} />
        <Route exact path="/staff" element={<StaffList />} />
        <Route exact path="/suppliers" element={<Suppliers />} />
        <Route exact path="/purchase" element={<PurchaseOrderList />} />
        <Route
          exact
          path="/purchase-order-details"
          element={<PurchaseOrderDetails />}
        />
        <Route exact path="/purchase-order" element={<PurchaseOrder />} />
        <Route exact path="/profile" element={<Profile />} />
        <Route exact path="/traffic" element={<TrafficList />} />
        <Route exact path="/traffic-detail" element={<TrafficDetail />} />
        <Route exact path="/transportation" element={<Transportation />} />
        <Route
          exact
          path="/transportation-details"
          element={<TransportationDetails />}
        />
        <Route exact path="/customs" element={<CustomsList />} />
        <Route exact path="/customs-detail" element={<CustomsDetail />} />
        <Route exact path="/payment-detail" element={<PaymentDetail />} />
        <Route
          exact
          path="/transportation-submit"
          element={<TransportationSubmit />}
        />
        <Route exact path="/dashboard" element={<Dashboard />} />
        <Route exact path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};
