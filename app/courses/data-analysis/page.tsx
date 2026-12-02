import Link from "next/link";

export default function DataAnalysisPage() {
  return <main className="sa-page" dir="rtl"><div className="sa-container">
    <nav className="sa-breadcrumb"><Link href="/">AI Tools Hub</Link><span>›</span><Link href="/courses">Courses</Link><span>›</span><span>Data Analysis</span></nav>
    <header className="sa-header"><div><div className="sa-eyebrow">COURSE TRACK</div><h1>Data Analysis · تحليل البيانات</h1><p>مشروعات عملية لتطبيق مهارات تحليل البيانات وعرض النتائج.</p></div></header>
    <section className="sa-section sa-course-resource">
      <div className="sa-section-head"><h2>مرجع دراسة تحليل البيانات</h2><span>PDF RESOURCE</span></div>
      <p className="sa-pdf-description">يمكنك قراءة ملف PDF مباشرة من هنا دون تنزيله أولاً. استخدم زر الفتح الخارجي إذا لم يظهر العرض داخل الصفحة.</p>
      <div className="sa-pdf-frame">
        <iframe src="https://www.dropbox.com/scl/fi/ess01u45juqbvm0b0q6j1/1.pdf?rlkey=rczbgvkrb8hfsj7ko0ar9sg00&raw=1" title="Data Analysis PDF" loading="lazy" allow="fullscreen" />
      </div>
      <div className="sa-pdf-actions">
        <a href="https://www.dropbox.com/scl/fi/ess01u45juqbvm0b0q6j1/1.pdf?rlkey=rczbgvkrb8hfsj7ko0ar9sg00" target="_blank" rel="noopener noreferrer">فتح ملف PDF في Dropbox ↗</a>
        <a href="https://www.dropbox.com/scl/fi/ess01u45juqbvm0b0q6j1/1.pdf?rlkey=rczbgvkrb8hfsj7ko0ar9sg00&dl=1" target="_blank" rel="noopener noreferrer">تنزيل PDF ↓</a>
      </div>
    </section>
    <Link className="sa-course-card" href="/courses/data-analysis/projects"><span>PROJECTS</span><h2>Projects · المشروعات</h2><p>تصفح التطبيقات العملية ودراسات الحالة.</p><b>عرض المشروعات ←</b></Link>
  </div></main>;
}