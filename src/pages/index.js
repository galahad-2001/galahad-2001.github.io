import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  Search,
  Terminal,
} from 'lucide-react';
import HomepageContent from '@site/src/components/HomepageContent';
import styles from './index.module.css';

const buildLog = [
  ['Docusaurus', '3.10.2'],
  ['Search', 'local index'],
  ['Deploy', 'GitHub Pages'],
];

function BuildLog() {
  return (
    <aside className={styles.logWindow} aria-label="本站当前构建状态">
      <div className={styles.logHeader}>
        <span className={styles.logDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>build.log</span>
        <Terminal size={16} aria-hidden="true" />
      </div>
      <div className={styles.logBody}>
        <p className={styles.logCommand}>
          <span>$</span> npm run build
        </p>
        <div className={styles.logRows}>
          {buildLog.map(([label, value]) => (
            <div className={styles.logRow} key={label}>
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className={styles.logSearch}>
          <Search size={15} aria-hidden="true" />
          <span>站内搜索已索引</span>
        </div>
        <p className={styles.logNext}>
          <span>next</span> 梳理 ISTQB CTFL 4.0 教学大纲
        </p>
      </div>
    </aside>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={clsx('container', styles.heroGrid)}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span aria-hidden="true" />
            16 years in testing / ISTQB / AI collaboration
          </p>
          <Heading as="h1" className={styles.heroTitle}>
            {siteConfig.title}
          </Heading>
          <p className={styles.heroLead}>
            从 ISTQB 测试基础，到 Pytest、Allure、Jenkins 和多端自动化，
            再到用 AI 编排设备、任务、根因分析和飞书 Agent。
            这里记录一条从“术”走向“道”的测试工程路径。
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} to="/blog/build-this-blog">
              读第一篇建站记录
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link className={styles.secondaryAction} to="/docs/istqb">
              <GraduationCap size={18} aria-hidden="true" />
              进入 ISTQB 学习地图
            </Link>
          </div>
          <div className={styles.heroFacts}>
            <span>
              <BriefcaseBusiness size={16} aria-hidden="true" />
              16 年软件测试实践
            </span>
            <span>
              <Bot size={16} aria-hidden="true" />
              AI 协作测试进行中
            </span>
          </div>
        </div>
        <BuildLog />
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout
      title="软件测试、ISTQB 与 AI 协作实践"
      description="顾惠栋的技术笔记：16 年软件测试实践、ISTQB 教学大纲、自动化工具链和 AI 协作测试。">
      <HomepageHeader />
      <HomepageContent />
      <span className="sr-only">{siteConfig.tagline}</span>
    </Layout>
  );
}
