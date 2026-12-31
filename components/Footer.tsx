import { REG_NO, STUDENT_NAME } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="mt-12 border-t bg-gray-100 py-4 text-center text-sm text-gray-700">
      {STUDENT_NAME} &middot; {REG_NO} &middot; CSC337 Lab Final
    </footer>
  );
}
