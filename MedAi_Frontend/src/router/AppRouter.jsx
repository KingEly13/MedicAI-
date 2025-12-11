import {Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";

// ACCEUIL
import LandingPage from "../pages/public/home";

//Auth
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";

import ForgotPasswordD from "../pages/auth/ForgotPasswordD";


//DashboardD & DashboardP
import DashboardD from "../pages/Dashboard/DoctorSide/DashboardD";
import DashboardP from "../pages/Dashboard/PatientSide/DashboardP";

import Fiche_Register_doctor from "../pages/Dashboard/DoctorSide/Fiche_Register_doctor";
import Fiche_Register_patient from "../pages/Dashboard/PatientSide/Fiche_Register_patient";

//Chat PP 
import ChatList from "../pages/chat/ChatList";
import ChatRoom from "../pages/chat/ChatRoom";
import ChatPage from "../pages/chat/ChatPage";

//Chat PD
import ChatListD from "../pages/chat/ChatD/ChatListD";
import ChatRoomD from "../pages/chat/ChatD/ChatRoomD";
import ChatPageD from "../pages/chat/ChatD/ChatPageD";

//Patient Chat 
import ChatPAI from "../pages/patient/ChatPAI";
import ChatPD from "../pages/patient/ChatPD";

//Doctor Chat 
import ChatDAI from "../pages/doctor/ChatDAI";
import ChatDP from "../pages/doctor/ChatDP";

//Profile
import EditProfile from "../pages/profile/EditProfile";
import Profile from "../pages/profile/Profile";

//Profile du Doctor
import EditProfileD from "../pages/profile/D/EditProfileD";
import ProfileD from "../pages/profile/D/ProfileD";


//Teleconsultation patient 
import PatientTeleconsult from "../pages/patient/PatientTeleconsult";
import PatientAppointments from "../pages/patient/PatientAppointments";
import MedicalHistory from "../pages/patient/MedicalHistory";


//Doctor
import DoctorAppointmentDetails from "../pages/doctor/DoctorAppointmentDetails";
import DoctorAppointments from "../pages/doctor/DoctorAppointments";
import DoctorSchedule from "../pages/doctor/DoctorSchedule";
import PatientFile from "../pages/doctor/PatientFile";
import StartTeleconsult from "../pages/doctor/StartTeleconsult"

/*Patient
import AppointmentDetails from "../pages/patient/AppointmentDetails";
import BookAppointment from "../pages/patient/BookAppointment";

/*Ai
import AIAssistant from "../pages/AI/AIAssistant";
import AIDashboard from "../pages/AI/AIDashboard";
import DocumentsUpload from "../pages/AI/DocumentsUpload";
*/




// pages d'error
import ErrorPages from "../pages/ErrorPages";

const AppRouter = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route>
          <Route path="/login" element={<Login />} />👌
          <Route path="/Register" element={<Register />} />👌


          <Route path="/" element={<LandingPage />} />

        </Route>

        {/* Routes protégées */}
        <Route>
          <Route path="/DoctorSide/DashboardD" element={<DashboardD />} />👌
          <Route path="/PatientSide/DashboardP" element={<DashboardP />} />👌

          <Route path="/fiche_registerP" element={<Fiche_Register_patient />} />👌
          <Route path="/fiche_registerD" element={<Fiche_Register_doctor />} />👌
          
          {/* Brick Patient */}
          <Route path="/patient/new_chat" element={<ChatRoom />} />👌
          <Route path="/patient/chat_history" element={<ChatList />} />👌
          <Route path="/patient/Chat_selector" element={<ChatPage />} />👌

          <Route path="/patient/Chatwai" element={<ChatPAI />} />👌
          <Route path="/patient/ChatwD" element={<ChatPD />} />👌

          <Route path="/patient/LiveC" element={<PatientTeleconsult />} />👌
          <Route path="/patient/dossier" element={<MedicalHistory />} />👌
          <Route path="/patient/PatientAppointments/:id" element={<PatientAppointments/>} />👌
          <Route path="/patient/Edit:id" element={<EditProfile />} />👌
          <Route path="/patient/profile:id" element={<Profile />} />👌
          <Route path="/resetpwd" element={<ForgotPassword />} />👌


          {/* Brick Doctors */}
          <Route path="/doctor/new_chat" element={<ChatRoomD />} />👌
          <Route path="/doctor/chat_history" element={<ChatListD />} />👌
          <Route path="/doctor/Chat_selector" element={<ChatPageD />} />👌

          <Route path="/doctor/Chatwai" element={<ChatDAI />} />👌
          <Route path="/doctor/ChatwP" element={<ChatDP />} />👌

          <Route path="/doctor/LiveC" element={<StartTeleconsult />} />👌

          
          <Route path="/doctor/Patientfile/" element={<PatientFile/>} />👌
          <Route path="/doctor/DoctorAppointments/:id" element={<DoctorAppointments/>} />👌
          <Route path="/doctor/DoctorAppointmentsD/:id" element={<DoctorAppointmentDetails/>} />👌
          <Route path="/doctor/schedule/:id" element={<DoctorSchedule/>} />👌

          <Route path="/doctor/Edit:id" element={<EditProfileD />} />👌
          <Route path="/doctor/profile:id" element={<ProfileD />} />👌
          <Route path="/resetpwd" element={<ForgotPasswordD />} />👌
        </Route>

        {/* Redirect pour routes inconnues */}
        <Route path="*" element={<ErrorPages />} />
        ForgotPassword
      </Routes>
    </AuthProvider>
  );
};

export default AppRouter;
