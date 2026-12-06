import React, { createContext, useContext, useState, useCallback } from "react";
import { useLanguage } from "./LanguageContext";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Box,
  Snackbar,
  Alert,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";

const ConfirmContext = createContext();

export const ConfirmProvider = ({ children }) => {
  const { lang } = useLanguage();

  const [dialogState, setDialogState] = useState({
    open: false,
    title: "",
    message: "",
    type: "delete", // "delete" | "edit"
    onConfirm: null,
  });

  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = useCallback((message, severity = "success") => {
    setToast({ open: true, message, severity });
  }, []);

  const confirmAction = useCallback(
    ({ title, message, type = "delete", onConfirm, successMessage }) => {
      setDialogState({
        open: true,
        title:
          title ||
          (type === "delete"
            ? lang === "ar"
              ? "تأكيد الحذف"
              : "Confirm Deletion"
            : lang === "ar"
              ? "تأكيد حفظ التعديلات"
              : "Confirm Changes"),
        message:
          message ||
          (type === "delete"
            ? lang === "ar"
              ? "هل أنت متأكد من رغبتك في حذف هذا العنصر؟ لا يمكن التراجع عن هذا الإجراء."
              : "Are you sure you want to delete this item? This action cannot be undone."
            : lang === "ar"
              ? "هل أنت متأكد من حفظ التعديلات الجديدة؟"
              : "Are you sure you want to save these changes?"),
        type,
        onConfirm: () => {
          if (onConfirm) onConfirm();
          const defaultToast =
            type === "delete"
              ? lang === "ar"
                ? "تم الحذف بنجاح"
                : "Deleted successfully"
              : lang === "ar"
                ? "تم حفظ التعديلات بنجاح"
                : "Changes saved successfully";
          showToast(successMessage || defaultToast, "success");
        },
      });
    },
    [lang, showToast],
  );

  const handleClose = () => {
    setDialogState((prev) => ({ ...prev, open: false }));
  };

  const handleConfirm = () => {
    if (dialogState.onConfirm) {
      dialogState.onConfirm();
    }
    handleClose();
  };

  const isDelete = dialogState.type === "delete";

  return (
    <ConfirmContext.Provider value={{ confirmAction, showToast }}>
      {children}

      {/* نافذة التأكيد الموحدة */}
      <Dialog
        open={dialogState.open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3, p: 1 },
        }}
      >
        <DialogTitle
          sx={{ display: "flex", alignItems: "center", gap: 1.5, pb: 1 }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: isDelete ? "#FEE2E2" : "#E0F2FE",
              color: isDelete ? "#DC2626" : "#0284C7",
            }}
          >
            {isDelete ? (
              <WarningAmberRoundedIcon />
            ) : (
              <CheckCircleOutlineRoundedIcon />
            )}
          </Box>
          {dialogState.title}
        </DialogTitle>

        <DialogContent>
          <DialogContentText
            sx={{ color: "text.secondary", fontSize: "0.95rem" }}
          >
            {dialogState.message}
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button onClick={handleClose} color="inherit" variant="outlined">
            {lang === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button
            onClick={handleConfirm}
            variant="contained"
            color={isDelete ? "error" : "primary"}
            autoFocus
          >
            {isDelete
              ? lang === "ar"
                ? "نعم، احذف"
                : "Yes, Delete"
              : lang === "ar"
                ? "تأكيد الحفظ"
                : "Confirm Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* إشعار نجاح بعد التنفيذ */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ borderRadius: 2, fontWeight: 600 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => useContext(ConfirmContext);
