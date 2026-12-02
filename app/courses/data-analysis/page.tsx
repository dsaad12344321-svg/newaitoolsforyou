import Link from "next/link";

export default function DataAnalysisPage() {
  return <main className="sa-page" dir="rtl"><div className="sa-container">
    <nav className="sa-breadcrumb"><Link href="/">AI Tools Hub</Link><span>›</span><Link href="/courses">Courses</Link><span>›</span><span>Data Analysis</span></nav>
    <header className="sa-header"><div><div className="sa-eyebrow">COURSE TRACK</div><h1>Data Analysis · تحليل البيانات</h1><p>مشروعات عملية لتطبيق مهارات تحليل البيانات وعرض النتائج.</p></div></header>
    <Link className="sa-course-card" href="/courses/data-analysis/projects"><span>PROJECTS</span><h2>Projects · المشروعات</h2><p>تصفح التطبيقات العملية ودراسات الحالة.</p><b>عرض المشروعات ←</b></Link>
  </div></main>;
}