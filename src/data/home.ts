import type { FaqItem, ProductItem, ServiceItem } from "@/types/ui";

export const services: ServiceItem[] = [
  {
    id: "consultation",
    title: "Virtual Consultation",
    description: "在线视频问诊，快速完成症状评估与护理建议。",
    bullet: "7x12 小时在线支持",
  },
  {
    id: "nutrition",
    title: "Healthy Nutrition",
    description: "针对年龄与体重提供饮食配比与喂养节奏。",
    bullet: "定制猫粮建议",
  },
  {
    id: "training",
    title: "Behavior Training",
    description: "行为问题分级干预，减少应激与破坏行为。",
    bullet: "3 阶段训练计划",
  },
  {
    id: "checkup",
    title: "Routine Checkup",
    description: "常规健康评估与疫苗提醒，降低疾病风险。",
    bullet: "月度健康回访",
  },
];

export const products: ProductItem[] = [
  {
    id: "p1",
    name: "Digestive Care",
    summary: "高纤维配方，适合肠胃敏感猫咪。",
    priceText: "¥149 / 2kg",
  },
  {
    id: "p2",
    name: "Weight Control",
    summary: "低脂高蛋白，帮助体态管理。",
    priceText: "¥169 / 2kg",
  },
  {
    id: "p3",
    name: "Skin & Coat",
    summary: "Omega 脂肪酸配方，减少掉毛。",
    priceText: "¥179 / 2kg",
  },
  {
    id: "p4",
    name: "Senior Formula",
    summary: "关节与免疫营养强化，适配老年猫。",
    priceText: "¥189 / 2kg",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "f1",
    question: "线上咨询后多久可以收到建议？",
    answer: "工作时段内通常 30 分钟内回复，复杂病例会在 2 小时内给出初步方案。",
  },
  {
    id: "f2",
    question: "是否支持长期行为训练跟踪？",
    answer: "支持，默认提供 4 周跟踪计划，每周复盘并动态调整训练动作。",
  },
  {
    id: "f3",
    question: "猫粮推荐是否会考虑既往病史？",
    answer: "会，营养建议会结合年龄、体重和历史症状，必要时建议线下进一步检查。",
  },
  {
    id: "f4",
    question: "可以同时预约多只猫咪吗？",
    answer: "可以，多宠家庭可按宠物建立独立档案，支持统一预约与批量提醒。",
  },
];
