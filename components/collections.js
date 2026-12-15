export const collections = [
  [
    "festival",
    "节日包装",
    "围绕节庆礼赠场景，以节日图形、色彩和插画组织礼盒的视觉表达。"
  ],
  [
    "cross-border",
    "跨境产品包装",
    "面向跨境零售，将产品卖点、使用场景和信息层级融入包装画面。"
  ],
  [
    "gift",
    "礼品包装",
    "从送礼场景和开盒体验出发，探索包装结构、材质与图形的搭配。"
  ],
  [
    "food",
    "食品包装",
    "以食材、口味和品牌气质为线索，建立清晰的包装识别。"
  ],
  [
    "beverage",
    "饮品包装",
    "以风味和饮用场景为切入点，通过色彩与画面建立系列识别。"
  ],
  [
    "ecommerce",
    "视觉图片设计",
    "用产品渲染、场景合成和版式组织呈现功能与使用体验。"
  ],
  [
    "aigc",
    "AIGC设计图",
    "以生成图像辅助视觉探索，结合构图、合成与后期处理完成画面。"
  ]
];

export function collectionHref(category) {
  return "/works/" + collections.find(([, name]) => name === category)[0];
}
