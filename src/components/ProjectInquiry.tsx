import { useState } from "react";
import { Copy, Mail, Send } from "lucide-react";
import content from "@/data/portfolio-content.json";
import { useLanguage } from "@/i18n/use-language";

export function ProjectInquiry() {
  const {lang}=useLanguage();
  const fa=lang==="fa";
  const [service,setService]=useState("");
  const [goal,setGoal]=useState("");
  const [timeline,setTimeline]=useState("");
  const [budget,setBudget]=useState("");
  const [contact,setContact]=useState("");
  const [prepared,setPrepared]=useState(false);
  const [feedback,setFeedback]=useState("");
  const label=(en:string,per:string)=>fa?per:en;
  const message=[
    label("Hello Ali,","سلام علی،"),
    label("Service: ","خدمت: ")+service,
    label("Project goal: ","هدف پروژه: ")+goal.trim(),
    label("Timeline: ","زمان‌بندی: ")+(timeline.trim()||label("To discuss","نیازمند گفتگو")),
    label("Budget: ","بودجه: ")+(budget.trim()||label("To discuss","نیازمند گفتگو")),
    label("Contact: ","راه ارتباط: ")+contact.trim(),
  ].join("\n\n");
  const field="mt-1 block w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
  function change(setter:(s:string)=>void,value:string){setter(value);setPrepared(false);setFeedback("");}
  async function copy(){
    try {await navigator.clipboard.writeText(message);setFeedback(label("Copied. Paste into your email or Telegram chat.","کپی شد. در ایمیل یا گفتگوی تلگرام جای‌گذاری کن."));}
    catch {setFeedback(label("Clipboard unavailable. Select and copy the draft below.","دسترسی به کلیپ‌بورد ممکن نیست؛ متن زیر را انتخاب و کپی کن."));}
  }
  return <details id="project-inquiry" className="mt-5 scroll-mt-24 rounded-xl border border-primary/30 bg-card/60 p-4 sm:p-5">
    <summary className="cursor-pointer font-semibold">{label("Prepare a project inquiry","آماده‌سازی درخواست پروژه")}</summary>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">{label("Draft your request here, then send it yourself. Nothing is stored or sent by this site. Do not enter credentials or sensitive client data.","درخواستت را اینجا آماده کن و خودت ارسال کن. این سایت اطلاعات فرم را ذخیره یا ارسال نمی‌کند. رمز یا داده محرمانه مشتری وارد نکن.")}</p>
    <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();if(service&&goal.trim()){setPrepared(true);setFeedback("");}}}>
      <label className="text-sm font-medium">{label("Service","نوع خدمت")} <span aria-hidden="true">*</span>
        <select required value={service} onChange={e=>change(setService,e.target.value)} className={field}>
          <option value="">{label("Choose a service","انتخاب خدمت")}</option>
          {content.services.map(s=><option key={s.title.en} value={s.title[lang]}>{s.title[lang]}</option>)}
          <option value={label("Other","سایر")}>{label("Other","سایر")}</option>
        </select>
      </label>
      <label className="text-sm font-medium">{label("Preferred contact (optional)","راه ارتباط (اختیاری)")}
        <input value={contact} onChange={e=>change(setContact,e.target.value)} maxLength={150} className={field}/>
      </label>
      <label className="text-sm font-medium sm:col-span-2">{label("Project goal and scope","هدف و محدوده پروژه")} <span aria-hidden="true">*</span>
        <textarea required value={goal} onChange={e=>change(setGoal,e.target.value)} maxLength={1800} rows={4} className={field}/>
      </label>
      <label className="text-sm font-medium">{label("Timeline (optional)","زمان‌بندی (اختیاری)")}
        <input value={timeline} onChange={e=>change(setTimeline,e.target.value)} maxLength={100} className={field}/>
      </label>
      <label className="text-sm font-medium">{label("Budget and currency (optional)","بودجه و واحد پول (اختیاری)")}
        <input value={budget} onChange={e=>change(setBudget,e.target.value)} maxLength={100} className={field}/>
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground">{label("Prepare message","آماده‌سازی پیام")}</button>
      </div>
    </form>
    {prepared&&<div className="mt-4 space-y-3 rounded-lg border border-border p-3">
      <label className="block text-sm font-semibold">{label("Review your draft","بررسی پیش‌نویس")}
        <textarea className={field} readOnly rows={7} value={message}/>
      </label>
      <div className="flex flex-wrap gap-2 text-sm font-semibold">
        <button type="button" onClick={()=>void copy()} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3"><Copy className="h-4 w-4" aria-hidden="true"/>{label("Copy draft","کپی پیام")}</button>
        <a href={"mailto:"+content.profile.email+"?subject="+encodeURIComponent(label("Project inquiry","درخواست پروژه"))+"&body="+encodeURIComponent(message)} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-3 text-primary-foreground"><Mail className="h-4 w-4" aria-hidden="true"/>{label("Open email draft","باز کردن پیش‌نویس ایمیل")}</a>
        <a href={"https://"+content.profile.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-3"><Send className="h-4 w-4" aria-hidden="true"/>Telegram</a>
      </div>
      <p role="status" className="text-sm text-muted-foreground">{feedback}</p>
    </div>}
  </details>;
}
