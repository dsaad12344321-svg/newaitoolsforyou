import Link from "next/link";

export default function DataAnalysisProjectsPage() {
  return <main className="sa-page" dir="rtl"><div className="sa-container">
    <nav className="sa-breadcrumb"><Link href="/">AI Tools Hub</Link><span>›</span><Link href="/courses">Courses</Link><span>›</span><Link href="/courses/data-analysis">Data Analysis</Link><span>›</span><span>Projects</span></nav>
    <header className="sa-header"><div><div className="sa-eyebrow">DATA ANALYSIS</div><h1>Projects · المشروعات</h1><p>مشروعات تحليل بيانات تفاعلية مع شرح النتائج والتوصيات.</p></div></header>
    <Link className="sa-course-card" href="/courses/data-analysis/projects/sales-funnel"><span>PROJECT 01 · E-COMMERCE</span><h2>Sales Funnel &amp; Revenue Analytics</h2><p>تحليل قمع المبيعات، مصادر الزيارات، رحلة المستخدم، والإيرادات.</p><b>فتح المشروع ←</b></Link>
  </div></main>;
}