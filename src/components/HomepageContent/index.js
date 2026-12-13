import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import {
  ArrowRight,
  ArrowUpRight,
  BookMarked,
  Bot,
  Check,
  FlaskConical,
  GraduationCap,
  PenLine,
  Rss,
  Workflow,
} from 'lucide-react';
import styles from './styles.module.css';

const topics = [
  {
    title: 'ISTQB 教学大纲',
    description: '按 CTFL 4.0 七章结构梳理测试基础、方法与考试重点。',
    href: '/docs/istqb',
    icon: GraduationCap,
    label: 'ISTQB CTFL 4.0',
  },
  {
    title: '软件测试',
    description: '测试设计、质量意识、缺陷分析与 16 年实践复盘。',
    href: '/docs/software-testing',
    icon: FlaskConical,
    label: 'Testing foundations',
  },
  {
    title: 'AI 协作测试',
    description: '用 AI 编排多端测试、设备调度、根因分析和飞书 Agent。',
    href: '/docs/ai-testing',
    icon: Bot,
    label: 'AI orchestration',
  },
  {
    title: '自动化工具链',
    description: 'Pytest、Allure、Jenkins 和持续集成实践。',
    href: '/docs/automation',
    icon: Workflow,
    label: 'Automation stack',
  },
];

const progress = [
  ['已完成', '首页、知识库与博客骨架'],
  ['已完成', 'ISTQB CTFL 4.0 章节索引'],
  ['进行中', 'ISTQB 3.1 与 4.0 对照笔记'],
  ['进行中', 'AI 测试编排与飞书 Agent 实践'],
];

export default function HomepageContent() {
  return (
    <main>
      <section className={styles.section}>
        <div className={clsx('container', styles.container)}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.kicker}>Knowledge base</p>
              <Heading as="h2" className={styles.sectionTitle}>
              从测试基础，到 AI 协作测试
              </Heading>
            </div>
            <Link className={styles.textLink} to="/docs/intro">
              查看知识库
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.topicGrid}>
            {topics.map(({title, description, href, icon: Icon, label}) => (
              <Link className={styles.topicCard} key={title} to={href}>
                <div className={styles.topicTopline}>
                  <span className={styles.topicIcon}>
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <p className={styles.topicLabel}>{label}</p>
                <Heading as="h3" className={styles.topicTitle}>
                  {title}
                </Heading>
                <p className={styles.topicDescription}>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.featureBand}>
        <div className={clsx('container', styles.featureGrid)}>
          <article className={styles.featureCopy}>
            <p className={styles.featureKicker}>Latest article</p>
            <Heading as="h2">
              从零搭建这个技术博客：Docusaurus 3 + GitHub Pages
            </Heading>
            <p>
              这是站点的第一篇记录。从项目初始化、信息架构和本地搜索，到
              GitHub Actions 自动部署，完整留下这次建站过程。
            </p>
            <Link className={styles.featureLink} to="/blog/build-this-blog">
              阅读建站记录
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </article>

          <aside className={styles.progressPanel}>
            <div className={styles.progressHeader}>
              <BookMarked size={19} aria-hidden="true" />
              <span>站点建设进度</span>
            </div>
            <ol className={styles.progressList}>
              {progress.map(([status, text]) => (
                <li className={styles.progressItem} key={text}>
                  <span
                    className={clsx(
                      styles.progressState,
                      status === '已完成' && styles.progressDone,
                    )}>
                    {status === '已完成' ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <PenLine size={13} aria-hidden="true" />
                    )}
                    {status}
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ol>
            <a
              className={styles.rssLink}
              href="https://galahad-2001.github.io/blog/rss.xml">
              <Rss size={16} aria-hidden="true" />
              订阅 RSS
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
