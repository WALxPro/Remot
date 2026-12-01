import { AdminQueryProvider } from "@/components/admin/providers/AdminQueryProvider";

export default function AdminRootLayout({ children }) {
  return (
    <AdminQueryProvider>
      {children}
    </AdminQueryProvider>
  );
}