"use client";

import Link from "next/link";
import type { ReactNode } from "react";

const funnel = [
  ["Views", 5000, 100, "#38bdf8"],
  ["Cart", 1553, 31.06, "#818cf8"],
  ["Checkout", 1103, 22.06, "#a855f7"],
  ["Payment", 899, 17.98, "#f59e0b"],
  ["Purchase", 826, 16.52, "#10b981"],
] as const;
const sources = [
  ["organic", 2038, 669, 343, "33%", "17%", "51%"],
  ["paid_ads", 968, 358, 204, "37%", "21%", "57%"],
  ["email", 522, 326, 177, "62%", "34%", "54%"],
  ["social", 1472, 200, 102, "14%", "7%", "51%"],
] as const;
const sample = [
  ["8490","5024","page_view","2025-12-30 04:58:24","205","—","social"],
  ["2296","1713","page_view","2025-12-30 05:10:26","201","—","organic"],
  ["3896","2558","page_view","2025-12-30 05:11:09","404","—","organic"],
  ["2297","1713","add_to_cart","2025-12-30 05:13:26","201","—","organic"],
  ["2298","1713","checkout_start","2025-12-30 05:16:26","201","—","organic"],
] as const;
const journey = [
  ["1002","2026-01-25 10:38:10","2026-01-25 10:43:10","2026-01-25 10:58:10"],
  ["1009","2026-01-02 13:47:05","2026-01-02 14:00:05","2026-01-02 14:17:05"],
  ["1014","2026-01-20 22:45:59","2026-01-20 22:59:59","2026-01-20 23:14:59"],
  ["1015","2026-01-29 19:13:34","2026-01-29 19:26:34","2026-01-29 19:43:34"],
  ["1026","2026-01-21 04:09:34","2026-01-21 04:13:34","2026-01-21 04:21:34"],
] as const;

function Table({ headers, rows }: { headers: string[]; rows: readonly (readonly (string | number)[])[] }) {
  return <div className="sa-table-wrap"><table className="sa-table"><thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
}
function Section({ title, tag, children }: { title: string; tag: string; children: ReactNode }) {
  return <section className="sa-section"><div className="sa-section-head"><h2>{title}</h2><span>{tag}</span></div>{children}</section>;
}

export default function SalesFunnelProject() {
  return <main className="sa-page" dir="rtl">
    <div className="sa-container">
      <nav className="sa-breadcrumb"><Link href="/">AI Tools Hub</Link><span>›</span><Link href="/courses">Courses</Link><span>›</span><Link href="/courses/data-analysis">Data Analysis</Link><span>›</span><Link href="/courses/data-analysis/projects">Projects</Link></nav>
      <header className="sa-header"><div><div className="sa-eyebrow">DATA ANALYSIS • PROJECT 01</div><h1>لوحة تحليلات قمع المبيعات والإيرادات</h1><p>Sales Funnel &amp; Revenue Analytics Dashboard — تقرير بصري لنتائج تحليل بيانات الأحداث وسلوك المستخدمين ومصادر الزيارات.</p></div><div className="sa-badges"><span>Dataset: user_events.csv</span><span>Rows: 9,381</span><span>Users: 5,000</span></div></header>
      <div className="sa-kpis">
        <article><small>إجمالي الزوار · Total Visitors</small><strong>5,000</strong><em>100% Top of Funnel</em></article>
        <article className="green"><small>إجمالي المشترين · Total Buyers</small><strong>826</strong><em>16.52% Overall Conversion</em></article>
        <article className="purple"><small>إجمالي الإيرادات · Total Revenue</small><strong>$87,975.11</strong><em>AOV: $106.51</em></article>
        <article className="amber"><small>متوسط زمن الرحلة · Total Journey</small><strong>24.63 min</strong><em>View → Purchase</em></article>
      </div>
      <Section title="مصدر المشروع وملفات البيانات" tag="PROJECT RESOURCES">
        <div className="sa-resources">
          <article className="sa-resource-card">
            <div className="sa-resource-icon">▶</div>
            <div className="sa-resource-copy">
              <h3>شرح المشروع على YouTube</h3>
              <p>شاهد الفيديو الأصلي الذي يشرح فكرة المشروع وخطوات تنفيذه.</p>
              <a href="https://www.youtube.com/watch?v=U-JlXWDqvco" target="_blank" rel="noopener noreferrer">مشاهدة مصدر المشروع <span>↗</span></a>
            </div>
          </article>
          <article className="sa-resource-card">
            <div className="sa-resource-icon csv">CSV</div>
            <div className="sa-resource-copy">
              <h3>ملفات البيانات CSV</h3>
              <p>افتح مجلد Google Drive للوصول إلى ملف البيانات وتنزيله.</p>
              <a href="https://drive.google.com/drive/folders/1fBrE4euyfsTJLAQ5CmIVUGQWALlFQfWO" target="_blank" rel="noopener noreferrer">فتح مجلد ملفات CSV <span>↗</span></a>
            </div>
          </article>
        </div>
      </Section>
      <Section title="1. الجدول الرئيسي للبيانات" tag="Original Data Sample · Top 5 Rows"><Table headers={["event_id","user_id","event_type","event_date","product_id","amount","traffic_source"]} rows={sample} /></Section>
      <div className="sa-two">
        <Section title="2. مراحل قمع المبيعات" tag="Unique Users Count">
          <div className="sa-funnel">{funnel.map(([name,count,pct,color])=><div className="sa-funnel-row" key={name}><b>{name}</b><div className="sa-track"><i style={{width:pct+"%",background:color}} /></div><strong>{count.toLocaleString("en-US")}</strong><small>{pct===100?"100%":pct.toFixed(1)+"%"}</small></div>)}</div>
          <Table headers={["views","cart","checkout","payment","purchase"]} rows={[[5000,1553,1103,899,826]]} />
        </Section>
        <Section title="3. القمع حسب مصدر الزيارات" tag="Channel Efficiency">
          <Table headers={["source","views","carts","purchase","cart %","purchase %","purchase/cart"]} rows={sources.map(r=>[...r])} />
          <div className="sa-source-bars"><h3>معدل الإضافة للسلة حسب المصدر</h3>{[["email",62,"#10b981"],["paid_ads",37,"#38bdf8"],["organic",33,"#818cf8"],["social",14,"#f43f5e"]].map(([name,pct,color])=><div className="sa-source" key={String(name)}><span>{name}</span><i><b style={{width:pct+"%",background:String(color)}} /></i><strong>{pct}%</strong></div>)}</div>
        </Section>
      </div>
      <div className="sa-two">
        <Section title="4أ. عينة من رحلة المستخدم" tag="Timestamps per Buyer"><Table headers={["user_id","view_time","cart_time","purchase_time"]} rows={journey.map(r=>[...r])} /></Section>
        <Section title="4ب. ملخص زمن التحويل بالدقائق" tag="Average Minutes"><Table headers={["converted_users","avg_view_to_cart","cart_to_purchase","total_journey"]} rows={[[826,"11.16","13.47","24.63"]]} /><div className="sa-time"><p>توزيع متوسط زمن الرحلة الشرائية (24.63 دقيقة)</p><div><span>View → Cart · 11.16m</span><b>Cart → Purchase · 13.47m</b></div></div></Section>
      </div>
      <Section title="5. قمع الإيرادات والمؤشرات المالية" tag="Financial KPIs"><Table headers={["total_visitors","total_buyers","total_orders","total_revenue","avg_order_value","revenue_per_buyer","revenue_per_visitor"]} rows={[[5000,826,826,"$87,975.11","$106.51","$106.51","$17.60"]]} /></Section>
      <Section title="6. الخلاصة والتوصيات التنفيذية" tag="Business Recommendations">
        <div className="sa-insights">
          <article><h3>01 · UX &amp; Website Optimization</h3><p>أكبر تسرب يحدث بين المشاهدة وإضافة المنتج للسلة؛ معدل التحويل لهذه المرحلة <b>31.06%</b>. في المقابل، يظل إتمام الدفع مستقراً: payment/checkout يساوي <b>81.5%</b> وpurchase/payment يساوي <b>91.9%</b>. التوصية: تحسين عرض المنتجات وتجربة التصفح دون تغيير مسار الدفع الحالي.</p></article>
          <article><h3>02 · Marketing Strategy</h3><p>قناة البريد الإلكتروني هي الأعلى كفاءة؛ تحقق <b>62%</b> إضافة للسلة و<b>34%</b> شراء، رغم أن مشاهداتها 522 فقط. أما الزيارات الاجتماعية فتبلغ 1,472 مع أقل معدل شراء <b>7%</b>. التوصية: تنمية قائمة العملاء المحتملين وتعزيز الاستثمار في البريد الإلكتروني.</p></article>
          <article><h3>03 · Financial &amp; Revenue</h3><p>بلغت الإيرادات <b>$87,975.11</b> ومتوسط قيمة الطلب <b>$106.51</b> والعائد لكل زائر <b>$17.60</b>. التوصية: مقارنة متوسط قيمة الطلب بتكلفة اكتساب العميل (CAC) لكل قناة مدفوعة للتأكد من تحقيق هامش ربح إيجابي.</p></article>
        </div>
      </Section>
      <footer className="sa-footer">E-Commerce Sales Funnel &amp; Revenue Analytics Dashboard · Data Analysis Project</footer>
    </div>
  </main>;
}
