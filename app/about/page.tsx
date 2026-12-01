import type { Metadata } from "next";
import { Globe2, Target, UsersRound } from "lucide-react";
import { ListingHero } from "@/components/content/listing-hero";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/data/site-config";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("关于AI Global", "了解AI电商出海研究院、创始人邴越，以及FDE中国社区与企业AI实践生态。" + siteConfig.mission, "/about");

const pillars = [
  { icon: Globe2, title: "AI电商门户", text: "追踪影响跨境经营的AI、平台与消费者变化。" },
  { icon: Target, title: "实战知识库", text: "把商品、内容、流量、转化和自动化方法连接起来。" },
  { icon: UsersRound, title: "增长服务", text: "由AI Global统一组织和交付跨境电商增长项目。" },
];

export default function AboutPage() {
  return <>
    <ListingHero eyebrow="About AI Global" title="连接AI能力与跨境电商增长" description="AI Global｜AI电商出海研究院，是面向出海品牌、DTC团队、跨境卖家和电商从业者的垂直行业平台。" />
    <section className="section-pad bg-[var(--paper)]" aria-labelledby="founder-title">
      <div className="container-main grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="font-mono text-[10px] font-bold tracking-[.16em] text-[var(--brand-dark)]">OUR FOUNDER</p>
          <h2 id="founder-title" className="mt-5 font-display text-4xl font-semibold">创始人 · 邴越</h2>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">AI Global创始人 · FDE中国社区发起人 · FDE前线主理人</p>
          <div className="mt-6"><ButtonLink href="/contact">与创始人交流</ButtonLink></div>
        </div>
        <div className="rounded-[24px] border border-[var(--line)] bg-white p-6 md:p-8">
          <h3 className="text-xl font-semibold">把AI能力带进真实业务</h3>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">邴越长期从事互联网研发、技术管理与企业数智化实践，关注企业AI转型、智能体工程化交付、跨境电商与营销增长。通过AI Global，连接电商从业者、技术实践者与出海品牌，围绕商品、内容、获客、转化和客户运营探索AI的实际应用。</p>
          <p className="mt-4 text-sm leading-7 text-[var(--muted)]">著有《FDE前线部署工程师：企业AI转型与智能体工程化交付》（清华大学出版社），围绕业务问题识别、场景验证与工程交付分享系统方法。</p>
          <a href="https://fdeopen.com/book" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex text-sm font-semibold text-[var(--brand-dark)] underline underline-offset-4">了解图书与开放实践资源 ↗</a>
        </div>
      </div>
    </section>
    <section className="section-pad bg-white" aria-labelledby="fde-community-title">
      <div className="container-main">
        <p className="font-mono text-[10px] font-bold tracking-[.16em] text-[var(--brand-dark)]">COMMUNITY & ECOSYSTEM</p>
        <h2 id="fde-community-title" className="mt-5 font-display text-4xl font-semibold">连接FDE中国社区</h2>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-[var(--muted)]">FDE中国社区由邴越发起，面向企业AI转型与真实落地的专业实践者，连接工程师、企业AI负责人、创业者与高校。社区聚焦前线部署工程师人才培养、智能体工程化交付与行业生态共建。</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            { title: "FDE中国社区", text: "探索FDE知识、实战方法与案例，了解人才培养、企业交流和产教融合合作。", href: "https://fdechina.ai/", label: "访问社区官网" },
            { title: "FDE前线", text: "通过产业内容、图书与开放实践资源，理解企业AI从场景探索到工程化交付的过程。", href: "https://fdeopen.com/", label: "阅读内容与资源" },
            { title: "AI电商实践交流", text: "AI Global聚焦跨境电商场景，围绕独立站、商品内容、增长与自动化连接行业实践者。", href: "/community", label: "了解AI Global社群" },
          ].map((item) => <article key={item.title} className="flex flex-col rounded-[22px] border border-[var(--line)] bg-[var(--paper)] p-6"><h3 className="text-lg font-bold">{item.title}</h3><p className="mb-6 mt-3 flex-1 text-sm leading-7 text-[var(--muted)]">{item.text}</p><a href={item.href} target={item.href.startsWith("https:") ? "_blank" : undefined} rel={item.href.startsWith("https:") ? "noopener noreferrer" : undefined} className="text-sm font-semibold text-[var(--brand-dark)] underline underline-offset-4">{item.label} →</a></article>)}
        </div>
      </div>
    </section>
    <section className="section-pad bg-white"><div className="container-main grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="font-mono text-[10px] font-bold text-[var(--brand-dark)]">OUR MISSION</p><h2 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-.04em]">{siteConfig.mission}</h2></div><div className="grid gap-4 md:grid-cols-3">{pillars.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-[22px] border border-[var(--line)] bg-[var(--paper)] p-6"><Icon className="size-5 text-[var(--brand-dark)]" /><h3 className="mt-7 font-bold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.text}</p></div>; })}</div></div></section>
    <section className="section-pad bg-[var(--paper)]"><div className="container-reading prose-global"><h2>我们做什么</h2><p>AI Global同时建设AI电商资讯、跨境知识库、工具导航、案例与报告、行业社区、活动课程和专业服务。内容帮助从业者建立共同语言，社区连接真实实践者，服务把AI能力转化为可以运营和衡量的跨境电商工作流。</p><h2>我们的聚焦边界</h2><p>我们聚焦AI如何服务跨境电商：市场与商品研究、独立站、商品内容与视觉、广告增长、SEO/GEO、海外内容、智能客服和电商自动化。通用AI产品出海、与电商无关的企业AI转型和泛品牌国际化，不再作为本站独立内容或服务方向。</p><h2>独立品牌与交付原则</h2><p>AI Global是独立运营的品牌和业务入口。所有跨境电商服务均由AI Global对外统一提供、组织或交付；需要外部能力时，由AI Global专业交付团队与认证生态合作伙伴协同。</p><h2>编辑与研究原则</h2><ul><li>区分事实、观点、示范方案与商业合作。</li><li>保留信息来源、作者、更新时间和适用边界。</li><li>不全文搬运外部文章，不虚构评分、客户和业务数据。</li><li>对内容错误、版权与来源方诉求建立更正和删除渠道。</li></ul><h2>组织实体信息</h2><p>品牌：AI Global；中文定位：AI电商出海研究院；官方网站：{siteConfig.domain}；使命：{siteConfig.mission}</p><ButtonLink href="/contact">联系AI Global</ButtonLink></div></section>
  </>;
}
