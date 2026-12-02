import Link from "next/link";

export default function CoursesPage() {
  return <main className="sa-page" dir="rtl"><div className="sa-container">
    <nav className="sa-breadcrumb"><Link href="/">AI Tools Hub</Link><span>›</span><span>Courses</span></nav>
    <header className="sa-header"><div><div className="sa-eyebrow">LEARN BY BUILDING</div><h1>Courses · الدورات والمشروعات</h1><p>مسارات تعليمية ومشروعات تطبيقية لتنمية مهاراتك.</p></div></header>
    <Link className="sa-course-card" href="/courses/data-analysis"><span>01 · COURSE</span><h2>Data Analysis</h2><p>تحليل البيانات، قراءة المؤشرات، واستخراج الرؤى من البيانات.</p><b>استكشف المسار ←</b></Link>
  </div></main>;
}