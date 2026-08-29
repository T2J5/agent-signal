export type SourceTier = "直接候选" | "需交叉验证" | "仅作线索";

export type Source = {
  id: string;
  name: string;
  kind: string;
  tier: SourceTier;
  collection: string;
  include: string;
};

export const sourceCatalog: Source[] = [
  { id: "papers", name: "论文与会议", kind: "研究", tier: "直接候选", collection: "arXiv、ACL、NeurIPS、ICLR、ICML", include: "新方法、评测、理论" },
  { id: "official", name: "官方技术资料", kind: "研究机构", tier: "直接候选", collection: "OpenAI、Anthropic、DeepMind、Meta、Microsoft Research", include: "能力更新、实验与安全研究" },
  { id: "github", name: "GitHub 开源更新", kind: "工程", tier: "直接候选", collection: "维护者白名单中的 Release、安全公告、重大变更", include: "框架、协议、工具与迁移" },
  { id: "standards", name: "标准与协议", kind: "基础设施", tier: "直接候选", collection: "MCP、W3C、IETF、设备接口规范", include: "兼容性、安全边界与接口变化" },
  { id: "benchmarks", name: "基准与真实案例", kind: "验证", tier: "需交叉验证", collection: "公开 benchmark、实验室与企业技术报告", include: "可复现结果与使用限制" },
  { id: "community", name: "社区讨论", kind: "发现", tier: "仅作线索", collection: "Hugging Face Papers、X、Reddit、Hacker News、V2EX", include: "热点、复现问题和候选链接" },
];

export const candidateRules = [
  "必须能回到原始论文、仓库、标准或官方技术页。",
  "必须说清新增了什么，而不是只写发布公告。",
  "GitHub 更新需要 Release、迁移说明、测试或可验证提交之一。",
  "社区内容不能直接发布，必须找到一手证据后才可进入周刊。",
  "每周优先选能改变能力、成本、可靠性或安全边界的内容。",
];
