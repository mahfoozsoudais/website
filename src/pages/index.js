import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const services = [
  {
    title: 'قصّ وتصفيف',
    desc: 'قصات عصرية وتصفيف مناسب لكل المناسبات مع أحدث الصيغ.',
    icon: '✂️',
  },
  {
    title: 'صبغة وهايلايت',
    desc: 'ألوان غنية، ميش، وعناية بالشعر أثناء الصبغة.',
    icon: '💇‍♀️',
  },
  {
    title: 'عناية بالبشرة',
    desc: 'تنظيف، ترطيب، وعلاجات تجميلية بلمسة مغربية أصيلة.',
    icon: '✨',
  },
  {
    title: 'مكياج ومناسبات',
    desc: 'مكياج عرائس وسهرات بأسلوب أنيق وثابت.',
    icon: '💄',
  },
  {
    title: 'عناية بالأظافر',
    desc: 'مانيكير، باديكير، وأظافر جل بجودة عالية.',
    icon: '💅',
  },
  {
    title: 'حمام مغربي',
    desc: 'تقشير بالصابون البلدي وزيوت تقليدية لبشرة ناعمة.',
    icon: '🌿',
  },
];

function ServiceCard({ title, desc, icon }) {
  return (
    <div className={clsx('col col--4', styles.serviceCard)}>
      <div className={styles.serviceIcon} aria-hidden="true">
        {icon}
      </div>
      <h3 className={styles.serviceTitle}>{title}</h3>
      <p className={styles.serviceDesc}>{desc}</p>
    </div>
  );
}

function Home() {
  const { siteConfig = {} } = useDocusaurusContext();
  const logoUrl = useBaseUrl('img/salon-mark.svg');

  return (
    <Layout title="الرئيسية" description={siteConfig.tagline}>
      <main className={styles.main}>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroPattern} aria-hidden="true" />
          <div className="container">
            <div className="row row--align-center">
              <div className="col col--5 col--offset-1">
                <img
                  className={styles.heroLogo}
                  src={logoUrl}
                  alt=""
                  width={140}
                  height={140}
                />
                <h1 id="hero-title" className={styles.heroTitle}>
                  {siteConfig.customFields?.heroTitle}
                </h1>
                <p className={styles.heroSubtitle}>
                  {siteConfig.customFields?.heroSubTitle}
                </p>
                <div className={styles.heroActions}>
                  <a className={styles.btnPrimary} href="#contact">
                    احجزي موعداً
                  </a>
                  <a className={styles.btnGhost} href="#services">
                    اكتشفي خدماتنا
                  </a>
                </div>
              </div>
              <div className="col col--5">
                <div className={styles.heroCard}>
                  <p className={styles.heroCardQuote}>
                    « جمالك يستحق أجواءً دافئة، يداً ماهرة، وإطلالة تليق بك. »
                  </p>
                  <p className={styles.heroCardMeta}>صالون نسائي — أصالة مغربية</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className={styles.section} aria-labelledby="services-heading">
          <div className="container">
            <h2 id="services-heading" className={styles.sectionTitle}>
              خدماتنا
            </h2>
            <p className={styles.sectionLead}>
              نقدّم لكِ تجربة متكاملة للعناية والجمال في بيئة مريحة ومخصّصة للنساء.
            </p>
            <div className="row">
              {services.map((s, i) => (
                <ServiceCard key={i} {...s} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className={clsx(styles.section, styles.sectionAlt)} aria-labelledby="about-heading">
          <div className="container">
            <div className="row">
              <div className="col col--8 col--offset-2">
                <h2 id="about-heading" className={styles.sectionTitle}>
                  من نحن
                </h2>
                <p className={styles.aboutText}>
                  صالون نسائي مغربي يجمع بين التقاليد الأصيلة والتقنيات الحديثة. فريقنا
                  مدرب على أحدث صيحات التصفيف والعناية، ونحرص على استخدام منتجات
                  عالية الجودة تناسب مختلف أنواع الشعر والبشرة.
                </p>
                <ul className={styles.aboutList}>
                  <li>مواد معتمدة وتركيبات آمنة</li>
                  <li>خصوصية تامة للنساء</li>
                  <li>مواعيد مرنة وسهولة الحجز</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className={styles.section} aria-labelledby="contact-heading">
          <div className="container">
            <h2 id="contact-heading" className={styles.sectionTitle}>
              تواصلي معنا
            </h2>
            <p className={styles.sectionLead}>
              نسعد بحجز موعدك أو الإجابة عن استفساراتك.
            </p>
            <div className={styles.contactGrid}>
              <div className={styles.contactCard}>
                <h3 className={styles.contactLabel}>الهاتف</h3>
                <a className={styles.contactLink} href="tel:+212600000000">
                  +212 600 000 000
                </a>
                <p className={styles.contactHint}>يُرجى تعديل الرقم في إعدادات الموقع</p>
              </div>
              <div className={styles.contactCard}>
                <h3 className={styles.contactLabel}>واتساب</h3>
                <a
                  className={styles.contactLink}
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noopener noreferrer">
                  مراسلة عبر واتساب
                </a>
              </div>
              <div className={styles.contactCard}>
                <h3 className={styles.contactLabel}>العنوان</h3>
                <p className={styles.contactAddress}>
                  حيّك، مدينتك، المغرب
                </p>
              </div>
            </div>
            <div className={styles.mapNote}>
              <Link className={styles.inlineLink} to="/privacy-policy">
                سياسة الخصوصية
              </Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;
