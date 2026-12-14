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
    doctorProfileMenu: "My Clinic & Profile",
    patientPortal: "My Appointments",
    patientProfileMenu: "My Profile & Records",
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
    city: "City / Area",
    address: "Detailed Address",
    clinicPhone: "Clinic Contact Phone",
    clinicAddress: "Clinic Location / Address",
    emergencyContactName: "Emergency Contact Name",
    emergencyContactPhone: "Emergency Contact Phone",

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
    clinicsManagement: "Clinics & Centers Management",
    clinicsManagementSub:
      "Manage clinics by specialty, location, contact info, and assigned doctors",
    addNewClinic: "Add New Clinic",
    editClinic: "Edit Clinic",
    assignedDoctor: "Assigned Doctor",
    assignedDoctors: "Assigned Doctors",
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

    // Doctor Portal, Profile & Patient Medical Profile
    doctorWorkspace: "Doctor Workspace",
    doctorWorkspaceSub:
      "Manage scheduled patient visits, update statuses, and record clinical notes",
    noDoctorAppointments: "No appointments assigned to you yet.",
    complete: "Complete",
    note: "Note",
    clinicalNoteTitle: "Clinical Note",
    medicalNotesLabel: "Medical Notes / Prescription",
    viewMedicalFile: "Medical File",
    patientMedicalProfile: "Patient Medical Profile",
    backToDoctorPortal: "Back to Doctor Portal",
    medicalInfo: "Core Medical Details",
    editMedicalInfo: "Update Medical Details",
    bloodType: "Blood Type",
    allergies: "Allergies",
    chronicConditions: "Chronic Conditions",
    visitHistory: "Medical Records & Prescriptions",
    appointmentHistory: "Appointment History",
    addMedicalRecord: "Add Visit / Prescription",
    diagnosis: "Diagnosis",
    prescription: "Prescription & Medications",
    clinicalNotes: "Clinical Notes",
    noMedicalRecords: "No medical records or prescriptions recorded yet.",
    recordAddedSuccess: "Medical record and prescription saved successfully.",
    medicalInfoUpdated: "Patient medical details updated.",
    downloadPdf: "Download Medical File (PDF)",

    // Doctor Profile & Clinic Settings
    doctorProfileTitle: "Doctor Profile & Clinic Settings",
    doctorProfileSub:
      "Customize your professional profile, working hours, clinic names, locations, and collaborating doctors",
    personalAndProfessional: "Professional Details",
    yearsOfExperience: "Years of Experience",
    consultationFee: "Consultation Fee ($)",
    doctorBio: "Professional Bio",
    workingHours: "Daily Working Hours",
    workStart: "Shift Start",
    workEnd: "Shift End",
    profileSavedSuccess: "Your profile and working hours have been updated.",
    myClinicsTitle: "My Clinics & Medical Centers",
    createNewClinicBtn: "Create New Clinic",
    renameClinic: "Rename Clinic",
    manageClinicDoctors: "Clinic Medical Team",
    addDoctorToClinic: "Add Doctor to Clinic",
    clinicUpdatedSuccess: "Clinic details updated successfully.",
    clinicCreatedSuccess: "New clinic created successfully.",

    // Patient Portal & Patient Profile
    patientPortalTitle: "Patient Portal",
    patientPortalSub:
      "Select a specialty, choose a clinic and doctor, and book your visit",
    bookNewAppointment: "Book a New Appointment",
    stepClinicType: "1. Specialty",
    stepClinicName: "2. Clinic / Center",
    stepDoctorName: "3. Treating Doctor",
    noClinicsInType: "No clinics available under this specialty yet",
    chooseClinicHelper: "Select a clinic or medical center",
    chooseDoctorHelper: "Select a doctor practicing in this clinic",
    confirmBooking: "Confirm Booking",
    bookingSuccess:
      "Appointment booked successfully! It has been sent to the doctor.",
    myAppointments: "My Appointments",
    noPatientAppointments: "You have no appointments yet. Book one above.",
    cancelAppointment: "Cancel Booking",
    booked: "Booked",
    passed: "Passed",
    patientProfileTitle: "My Personal & Medical Profile",
    patientProfileSub:
      "Manage your residential address, emergency contact, vital medical details, and view your prescriptions",
    personalAndAddressInfo: "Personal & Residential Information",
    emergencyContactSection: "Emergency Contact",
    patientProfileSaved: "Your personal and medical profile has been updated.",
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
    doctorProfileMenu: "ملفي وعيادتي",
    patientPortal: "مواعيدي",
    patientProfileMenu: "ملفي الشخصي والطبي",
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
    city: "المدينة / المنطقة",
    address: "عنوان السكن التفصيلي",
    clinicPhone: "أرقام التواصل للعيادة",
    clinicAddress: "عنوان وموقع العيادة",
    emergencyContactName: "اسم جهة الاتصال للطوارئ",
    emergencyContactPhone: "رقم هاتف الطوارئ",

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
    clinicsManagement: "إدارة العيادات والمراكز الطبية",
    clinicsManagementSub:
      "إدارة العيادات حسب التخصص والعنوان وأرقام التواصل وتعيين الأطباء",
    addNewClinic: "إضافة عيادة جديدة",
    editClinic: "تعديل بيانات العيادة",
    assignedDoctor: "الطبيب المسؤول",
    assignedDoctors: "الأطباء العاملون في العيادة",
    patientsDirectory: "سجل المرضى",
    patientsDirectorySub: "إدارة بيانات المرضى المسجلين في جميع العيادات",
    addNewPatient: "إضافة مريض جديد",
    editPatient: "تعديل بيانات المريض",
    allAppointments: "جميع المواعيد",
    allAppointmentsSub: "عرض وإدارة كافة المواعيد في جميع العيادات",
    editAppointment: "تعديل الموعد",
    accountsSub: "إنشاء وإدارة حسابات الآدمن والأطباء والمرضى",
    addNewAccount: "إضافة حساب",

    // Doctor Portal, Profile & Patient Medical Profile
    doctorWorkspace: "مساحة عمل الطبيب",
    doctorWorkspaceSub:
      "إدارة زيارات المرضى المجدولة، تحديث الحالات، وتسجيل الملاحظات الطبية",
    noDoctorAppointments: "لا توجد مواعيد مسجلة لك حالياً.",
    complete: "إتمام",
    note: "ملاحظة",
    clinicalNoteTitle: "ملاحظة طبية",
    medicalNotesLabel: "الملاحظات الطبية / الوصفة",
    viewMedicalFile: "الملف الطبي",
    patientMedicalProfile: "الملف الطبي للمريض",
    backToDoctorPortal: "العودة إلى بوابة الطبيب",
    medicalInfo: "البيانات الطبية الأساسية",
    editMedicalInfo: "تحديث البيانات الطبية",
    bloodType: "فصيلة الدم",
    allergies: "الحساسية الدوائية / الغذائية",
    chronicConditions: "الأمراض المزمنة",
    visitHistory: "سجل الزيارات والوصفات الطبية",
    appointmentHistory: "سجل المواعيد السابقة",
    addMedicalRecord: "إضافة زيارة / وصفة طبية",
    diagnosis: "التشخيص الطبي",
    prescription: "الوصفة الطبية والأدوية",
    clinicalNotes: "ملاحظات الطبيب",
    noMedicalRecords: "لا توجد سجلات طبية أو وصفات مسجلة لهذا المريض بعد.",
    recordAddedSuccess: "تم حفظ السجل الطبي والوصفة بنجاح.",
    medicalInfoUpdated: "تم تحديث البيانات الطبية للمريض.",
    downloadPdf: "تحميل الملف الطبي (PDF)",

    // Doctor Profile & Clinic Settings
    doctorProfileTitle: "ملف الطبيب وإعدادات العيادة",
    doctorProfileSub:
      "تعديل بياناتك المهنية، ساعات الدوام، تسمية عيادتك الخاصة وعنوانها، وإضافة أطباء للعيادة",
    personalAndProfessional: "البيانات المهنية والشخصية",
    yearsOfExperience: "سنوات الخبرة",
    consultationFee: "قيمة الكشفية ($)",
    doctorBio: "نبذة مهنية عن الطبيب",
    workingHours: "ساعات الدوام اليومية",
    workStart: "بداية الدوام",
    workEnd: "نهاية الدوام",
    profileSavedSuccess: "تم حفظ بياناتك وساعات الدوام بنجاح.",
    myClinicsTitle: "عياداتي والمراكز الطبية التابعة لي",
    createNewClinicBtn: "إنشاء عيادة خاصة جديدة",
    renameClinic: "تعديل اسم العيادة",
    manageClinicDoctors: "الفريق الطبي للعيادة",
    addDoctorToClinic: "إضافة طبيب إلى العيادة",
    clinicUpdatedSuccess: "تم تحديث بيانات العيادة بنجاح.",
    clinicCreatedSuccess: "تم إنشاء العيادة الجديدة بنجاح.",

    // Patient Portal & Patient Profile
    patientPortalTitle: "بوابة المريض",
    patientPortalSub:
      "اختر التخصص، ثم حدد العيادة والطبيب المعالج واحجز موعدك بسهولة",
    bookNewAppointment: "حجز موعد جديد",
    stepClinicType: "1. التخصص",
    stepClinicName: "2. العيادة / المركز الطبي",
    stepDoctorName: "3. الطبيب المعالج",
    noClinicsInType: "لا توجد عيادات متاحة ضمن هذا التخصص حالياً",
    chooseClinicHelper: "اختر العيادة أو المركز الطبي",
    chooseDoctorHelper: "اختر الطبيب المتاح في هذه العيادة",
    confirmBooking: "تأكيد الحجز",
    bookingSuccess: "تم حجز الموعد بنجاح! وتم إرساله إلى الطبيب.",
    myAppointments: "مواعيدي",
    noPatientAppointments:
      "ليس لديك مواعيد محجوزة بعد. يمكنك الحجز من النموذج أعلاه.",
    cancelAppointment: "إلغاء الحجز",
    booked: "محجوز",
    passed: "منتهي",
    patientProfileTitle: "ملفي الشخصي والطبي",
    patientProfileSub:
      "تحديث بياناتك الشخصية وعنوان السكن وجهة الطوارئ ومعلوماتك الطبية والاطلاع على وصفاتك",
    personalAndAddressInfo: "البيانات الشخصية وعنوان السكن",
    emergencyContactSection: "جهة الاتصال في حالات الطوارئ",
    patientProfileSaved: "تم حفظ بياناتك الشخصية والطبية بنجاح.",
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
