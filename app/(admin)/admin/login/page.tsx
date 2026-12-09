import { NajdMark } from "@/components/brand";
import { LoginForm } from "./login-form";

export const metadata = { title: "تسجيل الدخول" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <section className="relative hidden overflow-hidden bg-[#0b1437] text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div className="admin-grid absolute inset-0" />
        <div className="absolute -bottom-32 -start-24 h-96 w-96 rounded-full bg-[#4b5eaa]/40 blur-3xl" />
        <div className="absolute -top-24 end-0 h-72 w-72 rounded-full bg-[#29c8ff]/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <NajdMark className="h-11 w-11" />
          <span className="text-lg font-bold">نجد للروبوتات</span>
        </div>
        <div className="relative max-w-md">
          <p className="text-sm font-semibold text-[#29c8ff]">لوحة تحكم المحتوى</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight">
            الروبوتات تدخل.
            <br />
            <span className="text-[#29c8ff]">والمحتوى بين يديك.</span>
          </h1>
          <p className="mt-4 leading-relaxed text-white/70">عدّل نصوص الموقع وصوره بالعربية والإنجليزية، واحفظها كمسودة، ثم انشرها بضغطة واحدة.</p>
        </div>
        <p className="relative text-xs text-white/40">© نجد للروبوتات</p>
      </section>
      <section className="flex items-center justify-center p-4 sm:p-8">
        <LoginForm configured={Boolean(process.env.CMS_API_URL)} />
      </section>
    </main>
  );
}
