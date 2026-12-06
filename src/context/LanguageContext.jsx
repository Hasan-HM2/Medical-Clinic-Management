import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";

const LanguageContext = createContext();

const translations = {
  en: {
    // General & Layout
    appName: "MediCenter",
    appSubtitle: "Healthcare OS",
    mainMenu: "MAIN MENU",
    dashboard: "Dashboard",
    clinics: "Clinics",
    patients: "Patients",
    appointments: "Appointments",
    accounts: "Accounts",
    doctorPortal: "Doctor Portal",
    patientPortal: "My Appointments",
    welcomeBack: "Welcome back",
    logout: "Logout",
    languageLabel: "العربية",

    // Auth
    signIn: "Sign In",
    signUp: "Create Account",
    username: "Username",
    password: "Password",
    fullName: "Full Name",
    role: "Role",
    specialty: "Specialty",
    age: "Age",
    phone: "Phone Number",
    gender: "Gender",
    male: "Male",
    female: "Female",

    // Common Actions & Table Headers
    save: "Save",
    cancel: "Cancel",
    edit: "Edit",
    delete: "Delete",
    actions: "Actions",
    status: "Status",
    dateAndTime: "Date & Time",
    date: "Date",
    time: "Time",
    notes: "Notes",
    doctorNotes: "Doctor Notes",
    patient: "Patient",
    doctor: "Doctor",
    clinicType: "Clinic Type",
    clinicName: "Clinic Name",

    // Statuses
    Pending: "Pending",
    Completed: "Completed",
    Cancelled: "Cancelled",

    // Admin Dashboard
    adminOverview: "Admin Overview",
    adminOverviewSub:
      "Real-time summary of clinics, patients, and scheduled appointments",
    totalClinics: "Total Clinics",
    registeredPatients: "Registered Patients",
    totalAppointments: "Total Appointments",
    pendingRequests: "Pending Requests",
    recentAppointments: "Recent Appointments",
    noAppointmentsYet: "No appointments scheduled yet.",

    // Clinics & Patients & Accounts
    clinicsManagement: "Clinics Management",
    clinicsManagementSub:
      "Add, edit, or delete clinics by specialty type and assign doctors",
    addNewClinic: "Add New Clinic",
    editClinic: "Edit Clinic",
    assignedDoctor: "Assigned Doctor",
    patientsDirectory: "Patients Directory",
    patientsDirectorySub: "Manage registered patients across all clinics",
    addNewPatient: "Add New Patient",
    editPatient: "Edit Patient",
    allAppointments: "All Appointments",
    allAppointmentsSub:
      "Overview and management of all appointments across every clinic",
    editAppointment: "Edit Appointment",
    accountsSub: "Create and manage Admin, Doctor, and Patient accounts",
    addNewAccount: "Add Account",

    // Doctor Portal
    doctorWorkspace: "Doctor Workspace",
    doctorWorkspaceSub:
      "Manage scheduled patient visits, update statuses, and record clinical notes",
    noDoctorAppointments: "No appointments assigned to your clinics yet.",
    complete: "Complete",
    note: "Note",
    clinicalNoteTitle: "Clinical Note",
    medicalNotesLabel: "Medical Notes / Prescription",

    // Patient Portal
    patientPortalTitle: "Patient Portal",
    patientPortalSub:
      "Select a clinic specialty, choose a clinic, and schedule your appointment",
    bookNewAppointment: "Book a New Appointment",
    stepClinicType: "1. Clinic Type (Specialty)",
    stepClinicName: "2. Clinic Name",
    noClinicsInType: "No clinics available under this type yet",
    chooseClinicHelper: "Choose from available clinics in this specialty",
    confirmBooking: "Confirm Booking",
    bookingSuccess:
      "Appointment booked successfully! It has been sent to the doctor.",
    myAppointments: "My Appointments",
    noPatientAppointments: "You have no appointments yet. Book one above.",
  },
  ar: {
    // General & Layout
    appName: "ميدي سنتر",
    appSubtitle: "نظام إدارة العيادات",
    mainMenu: "القائمة الرئيسية",
    dashboard: "لوحة التحكم",
    clinics: "العيادات",
    patients: "المرضى",
    appointments: "المواعيد",
    accounts: "الحسابات",
    doctorPortal: "بوابة الطبيب",
    patientPortal: "مواعيدي",
    welcomeBack: "مرحباً بعودتك",
    logout: "تسجيل الخروج",
    languageLabel: "English",

    // Auth
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    fullName: "الاسم الكامل",
    role: "الدور",
    specialty: "التخصص",
    age: "العمر",
    phone: "رقم الهاتف",
    gender: "الجنس",
    male: "ذكر",
    female: "أنثى",

    // Common Actions & Table Headers
    save: "حفظ",
    cancel: "إلغاء",
    edit: "تعديل",
    delete: "حذف",
    actions: "الإجراءات",
    status: "الحالة",
    dateAndTime: "التاريخ والوقت",
    date: "التاريخ",
    time: "الوقت",
    notes: "ملاحظات",
    doctorNotes: "ملاحظات الطبيب",
    patient: "المريض",
    doctor: "الطبيب",
    clinicType: "نوع العيادة",
    clinicName: "اسم العيادة",

    // Statuses
    Pending: "قيد الانتظار",
    Completed: "مكتمل",
    Cancelled: "ملغى",

    // Admin Dashboard
    adminOverview: "نظرة عامة للآدمن",
    adminOverviewSub: "ملخص فوري للعيادات والمرضى والمواعيد المجدولة",
    totalClinics: "إجمالي العيادات",
    registeredPatients: "المرضى المسجلون",
    totalAppointments: "إجمالي المواعيد",
    pendingRequests: "طلبات قيد الانتظار",
    recentAppointments: "أحدث المواعيد",
    noAppointmentsYet: "لا توجد مواعيد مجدولة حتى الآن.",

    // Clinics & Patients & Accounts
    clinicsManagement: "إدارة العيادات",
    clinicsManagementSub:
      "إضافة وتعديل وحذف العيادات حسب التخصص وربطها بالأطباء",
    addNewClinic: "إضافة عيادة جديدة",
    editClinic: "تعديل بيانات العيادة",
    assignedDoctor: "الطبيب المسؤول",
    patientsDirectory: "سجل المرضى",
    patientsDirectorySub: "إدارة بيانات المرضى المسجلين في جميع العيادات",
    addNewPatient: "إضافة مريض جديد",
    editPatient: "تعديل بيانات المريض",
    allAppointments: "جميع المواعيد",
    allAppointmentsSub: "عرض وإدارة كافة المواعيد في جميع العيادات",
    editAppointment: "تعديل الموعد",
    accountsSub: "إنشاء وإدارة حسابات الآدمن والأطباء والمرضى",
    addNewAccount: "إضافة حساب",

    // Doctor Portal
    doctorWorkspace: "مساحة عمل الطبيب",
    doctorWorkspaceSub:
      "إدارة زيارات المرضى المجدولة، تحديث الحالات، وتسجيل الملاحظات الطبية",
    noDoctorAppointments: "لا توجد مواعيد مسجلة في عياداتك حالياً.",
    complete: "إتمام",
    note: "ملاحظة",
    clinicalNoteTitle: "ملاحظة طبية",
    medicalNotesLabel: "الملاحظات الطبية / الوصفة",

    // Patient Portal
    patientPortalTitle: "بوابة المريض",
    patientPortalSub:
      "اختر تخصص العيادة، ثم حدد اسم العيادة واحجز موعدك بسهولة",
    bookNewAppointment: "حجز موعد جديد",
    stepClinicType: "1. نوع العيادة (التخصص)",
    stepClinicName: "2. اسم العيادة",
    noClinicsInType: "لا توجد عيادات متاحة ضمن هذا التخصص حالياً",
    chooseClinicHelper: "اختر من العيادات المتاحة في هذا التخصص",
    confirmBooking: "تأكيد الحجز",
    bookingSuccess: "تم حجز الموعد بنجاح! وتم إرساله إلى الطبيب.",
    myAppointments: "مواعيدي",
    noPatientAppointments:
      "ليس لديك مواعيد محجوزة بعد. يمكنك الحجز من النموذج أعلاه.",
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(
    () => localStorage.getItem("med_lang") || "en",
  );

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("med_lang", lang);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang, dir]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

  const emotionCache = useMemo(() => {
    return createCache({
      key: dir === "rtl" ? "mui-rtl" : "mui-ltr",
      stylisPlugins: dir === "rtl" ? [prefixer, rtlPlugin] : [prefixer],
    });
  }, [dir]);

  return (
    <LanguageContext.Provider
      value={{ lang, dir, setLang, toggleLanguage, t, emotionCache }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
