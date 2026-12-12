import { Component, type ReactNode } from "react";
export class PortfolioErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    const fa = window.location.pathname.startsWith("/fa");
    return <main className="mx-auto max-w-xl px-5 py-20" role="alert">
      <h1 className="text-2xl font-bold">{fa ? "نمایش صفحه با خطا روبه‌رو شد" : "This page could not be displayed"}</h1>
      <p className="mt-4 leading-7">{fa ? "می‌توانید به صفحه اصلی بازگردید یا رزومه را مستقیماً دریافت کنید." : "Return to the portfolio or download the resume directly."}</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <a className="underline" href={fa?"/fa/":"/"}>{fa?"صفحه اصلی":"Portfolio home"}</a>
        <a className="underline" href={fa?"/resume-fa.pdf":"/resume.pdf"}>{fa?"رزومه":"Download CV"}</a>
      </div>
    </main>;
  }
}
