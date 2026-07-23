# VICHI Alloy Fasteners 正式网站前端与内容系统开发规范

**文档版本：** v1.0  
**项目阶段：** 正式站开发前的产品与前端需求冻结稿  
**目标仓库：** `FFantta/BYBOLT` 的后续独立副本或 Fork  
**默认语言：** 英文，支持中文  
**品牌名称：** VICHI Alloy Fasteners

---

## 1. 文档目的

本规范把现有 Word 需求、页面参考图、产品分类图和此前的视觉方向整理成可直接交给前端、后端与 CMS 开发人员执行的版本。

该网站不再是单文件 HTML 概念稿，而是用于正式上线、被 Google 收录、可持续增加产品与材料数据、可接收询价和工程图纸的生产级 B2B 网站。

本文中：

- **“必须”** 表示首版上线前需要完成。
- **“建议”** 表示设计与工程上的推荐方案，可在实施时微调。
- **“占位内容”** 表示正式上线前必须由真实资料替换。

---

## 2. 项目目标

### 2.1 商业目标

1. 建立 VICHI 作为高端镍基合金紧固件供应商的国际品牌形象。
2. 让采购经理、工程师和项目方快速找到产品、材料牌号与技术参数。
3. 通过醒目的 Request a Quote 路径获取高质量询盘。
4. 支持客户上传图纸和技术要求，由销售或工程人员进行审核。
5. 为后续 Google SEO、内容营销、行业页面和技术文章提供稳定架构。

### 2.2 设计目标

整体视觉应体现：

- 高端工业，而不是普通五金商城。
- Porsche / Apple 式克制、留白、比例感与高质量影像。
- 奢侈品编辑排版的精致感，但不牺牲工程信息的可读性。
- 首屏深色、后续页面统一浅色，形成明确的视觉转场。
- 真实产品、工厂、检测和证书素材优先；生产站不得使用容易产生“塑料感”的 AI 产品图冒充实拍。

### 2.3 技术目标

- Next.js App Router、React、TypeScript、Tailwind CSS。
- 服务端渲染或静态生成优先，保证 SEO 与首屏速度。
- 支持 Headless CMS，但页面组件不得绑定某一个 CMS SDK。
- 支持英文和中文本地化路由。
- 支持响应式桌面端、平板端和手机端。
- 滚动动画使用 GSAP ScrollTrigger；3D 仅在确实增加价值时使用 Three.js / React Three Fiber。
- 支持 Google 搜索收录、结构化数据、站点地图、Canonical 和 hreflang。

---

## 3. 首版范围

### 3.1 必须完成的页面

1. 首页 Home
2. 产品总览页 Products
3. 产品分类页 Product Category
4. 产品详情页 Product Detail
5. 材料总览页 Materials
6. 材料详情页 Material Detail
7. 询价页 Request a Quote
8. 全站 Header、Footer、语言切换、404 页面

### 3.2 保留但不作为本轮视觉重点的页面

现有仓库中的以下页面可以保留路由和基础结构，后续继续完善：

- Industries
- Capabilities
- Quality
- Resources
- News
- About
- Contact

### 3.3 首版暂不包含

- 在线支付与购物车
- 即时报价计算器
- 客户账户系统
- 产品库存实时同步
- 复杂 3D 配置器
- ERP / CRM 深度集成

---

## 4. 信息架构与路由

### 4.1 推荐公开路由

```text
/:locale
├── products
│   ├── :categorySlug
│   │   └── :productSlug
├── materials
│   └── :materialSlug
├── industries
├── capabilities
├── quality
├── resources
├── news
│   └── :slug
├── about
├── contact
└── request-a-quote
```

示例：

```text
/en/products
/en/products/bolts
/en/products/bolts/hex-bolts
/en/materials
/en/materials/inconel-625
/en/request-a-quote
/zh/products/bolts/hex-bolts
```

### 4.2 关于现有 `/product-forms`

建议正式公开网址使用更直观的 `/products`。如现有仓库已经发布或被引用：

- 保留旧路由。
- 对 `/product-forms` 设置 301 重定向至 `/products`。
- CMS 内部内容类型仍可叫 `productForm`，不影响公开 URL。

### 4.3 主导航

桌面端：

```text
VICHI Logo | Products | Materials | Capabilities | Quality | About | Request a Quote | EN / 中文
```

移动端：

- 左侧 Logo。
- 右侧菜单按钮。
- 展开后显示完整导航和醒目的 Request a Quote。
- 菜单打开时锁定页面滚动。

---

## 5. 产品分类结构

以下为首版产品树。后台必须允许未来新增、排序、隐藏和调整层级。

```text
Products
├── Bolts
│   ├── Hex Bolts
│   ├── Heavy Hex Bolts
│   ├── Socket Head Cap Screws
│   └── Custom Bolts
│
├── Studs & Threaded Rods
│   ├── Stud Bolts
│   ├── Fully Threaded Studs
│   ├── Double-End Studs
│   ├── Threaded Rods
│   └── Custom Studs
│
├── Nuts & Washers
│   ├── Hex Nuts
│   ├── Heavy Hex Nuts
│   ├── Jam Nuts
│   ├── Flat Washers
│   ├── Hardened Washers
│   └── Belleville Washers
│
└── Custom Components
    ├── Drawing-Based Fasteners
    ├── Special Thread Parts
    └── Machined Components
```

首页首版只突出四个一级分类：

1. Bolts
2. Studs & Threaded Rods
3. Nuts & Washers
4. Custom Components

---

## 6. 材料初始结构

Word 参考图明确体现了材料总览与材料详情，但没有提供最终完整材料清单。首版可以用以下内容作为占位结构，正式上线前由技术人员确认：

- Inconel 625
- Inconel 718
- Hastelloy C-276
- Other Nickel Alloys

后台必须支持：

- 材料系列
- 牌号名称
- UNS / W.Nr. / ASTM 等标准编号
- 别名
- 简介
- 化学成分
- 机械性能
- 耐温、耐腐蚀特性
- 适用行业
- 可供应的产品类别
- 技术资料与证书

---

## 7. 全站视觉系统

### 7.1 色彩

仅首页 Hero 使用深色，其余主要页面和首页后续区块使用统一浅色基底。

建议设计 token：

```css
--color-ink: #0A0B0B;
--color-charcoal: #151719;
--color-ivory: #F1EEE7;
--color-warm-white: #F7F5F0;
--color-stone: #D7D1C7;
--color-muted: #77746E;
--color-copper: #B86D2D;
--color-burgundy: #6A1724;
--color-line: rgba(10, 11, 11, 0.14);
```

原则：

- 不使用大面积高饱和渐变。
- 铜色或酒红只作为按钮、编号、细线和状态强调。
- 浅色背景不能纯白，应带轻微暖灰或象牙色。
- 深色 Hero 以黑曜石或炭黑为主，不使用普通网页蓝黑渐变。

### 7.2 字体

建议采用两套字体：

- 主无衬线字体：`Instrument Sans`、`Manrope` 或已获得授权的 Neue Montreal / Helvetica Now。
- 编辑强调字体：`Cormorant Garamond` 或已获得授权的高端衬线字体，仅用于少量斜体口号和品牌语句。

规则：

- 产品参数、导航、表格和正文必须使用清晰的无衬线字体。
- 衬线体不得作为长篇正文主字体。
- 字号采用流式比例 `clamp()`。
- 大标题重视字距和行高，不使用厚重的全粗体堆叠。

### 7.3 图像与视频

正式站必须优先使用：

- 真实紧固件产品摄影
- 微距螺纹和表面处理细节
- 工厂、机加工、检测和包装过程
- 真实证书首页
- 真实行业场景或获授权图库

Hero 视频建议：

- 8–15 秒无声循环横版视频。
- 1920×1080 或更高。
- 同时提供 MP4 和 WebM。
- 必须提供静态 poster 图。
- 视频内容建议为产品微距、金属表面、机加工或检测，不使用廉价粒子动画。
- 移动端在弱网或省流模式下允许仅显示 poster。

### 7.4 圆角与阴影

- 大图卡片圆角：16–24px。
- 表单和小组件圆角：8–12px。
- 不使用明显拟物阴影。
- 浮层仅使用克制的柔和阴影与细边框。

---

## 8. 动效原则

1. 动画服务于叙事和层级，不为“炫技”。
2. 不允许劫持滚轮或让用户无法自然滚动。
3. 所有关键内容在禁用 JavaScript 时仍应存在于 HTML。
4. 尊重 `prefers-reduced-motion`。
5. 桌面端滚动动画可增强；移动端应简化为淡入、切换或普通纵向排列。
6. 动画优先使用 transform 和 opacity，避免高成本布局抖动。
7. Three.js 不应阻塞首屏；如使用，必须懒加载并提供静态备用图。

建议时长：

- 微交互：160–240ms
- 模块进入：500–800ms
- 大型场景转场：800–1200ms

---

# 9. 首页详细规范

## 9.1 Section 01 — Hero 首屏

### 目标

用真实影像和极简排版建立高端、可靠、耐极端环境的第一印象。

### 布局

- 高度：桌面端至少 100svh；移动端 88–100svh。
- 背景：黑色产品视频或真实产品图。
- 顶部：透明或半透明导航。
- 主标题居中或略偏左，不能被产品主体遮挡。
- 主 CTA：Request a Quote。
- 次 CTA：Explore Products。
- 底部显示轻量 Scroll 提示。

### 建议占位文案

```text
Alloy Fasteners for Heat,
Pressure & Corrosion.
```

```text
Nickel-alloy bolts, studs, nuts and custom components engineered for critical applications.
```

### 交互

- 页面加载后标题轻微淡入。
- 视频自然播放，不加入复杂 UI 动画。
- 向下滚动时 Hero 内容缓慢退场。
- 从 Hero 进入 Brand Story 时，页面背景由深色平滑过渡为象牙浅色。

### 验收标准

- 只有这一主要首屏保持深色。
- 首屏文字在视频任何画面上均可读。
- LCP 元素不得依赖超大视频文件才出现。
- 视频失败时显示高质量 poster，不出现空白黑屏。

---

## 9.2 Section 02 — Brand Story 半屏

### 目标

用半屏篇幅完成从“视觉冲击”到“品牌信任”的过渡。

### 布局

- 背景已切换为浅色。
- 桌面端左右双栏：品牌短文 + 产品或工厂细节图。
- 区块高度约 65–80vh，不需要再次全屏。
- 手机端改为文字在上、图片在下。

### 占位文案

> **占位内容，正式上线前替换。**

```text
VICHI engineers nickel-alloy fasteners for environments where ordinary materials fail. From heat and pressure to chloride and chemical exposure, every component is produced around the application, the drawing and the required standard—not around a generic catalogue.
```

### 动效

- 背景色转场应与 Hero 滚动进度关联。
- 图片只做轻微位移或裁切变化，不做旋转、漂浮粒子等装饰。

---

## 9.3 Section 03 — Products 四大产品

### 目标

首页直接展示四个主要产品入口，不先显示密集的小卡片。

### 布局

- 标题：Products / Engineered Product Forms。
- 四张真实大图，桌面端 2×2，移动端单列。
- 每张卡片显示一级分类名称和简短说明。
- 整张卡片可点击。

四张卡片：

1. Bolts
2. Studs & Threaded Rods
3. Nuts & Washers
4. Custom Components

### 视觉

- 参考高端汽车车型选择页：大面积图片、短文字、足够留白。
- 不使用普通电商白底缩略图网格。
- 图片风格必须统一：同样的背景、光线、裁切和色温。

### 交互

- Hover 时图片轻微放大 1.02–1.04。
- 显示 View products 箭头。
- 点击进入对应 Product Category 页面。

---

## 9.4 Section 04 — Materials 材料选择

### 目标

突出 VICHI 不只是卖螺丝，而是能根据极端工况选择合金材料。

### 布局

- 浅色背景延续。
- 左侧或上方为材料标签列表。
- 右侧显示当前材料名称、核心优势、适用环境和关键参数。
- 默认材料可为 Hastelloy C-276 或 Inconel 625。

### 交互

- 点击不同材料切换内容。
- 切换使用交叉淡入，不使用整屏翻转。
- 每个材料包含 View material details 链接。

### 内容字段

- Material name
- One-line positioning
- Temperature / corrosion highlight
- Primary applications
- Available fastener forms
- Standards

---

## 9.5 Section 05 — Quality & Documentation

### 目标

把质量控制从一句口号变成可理解的流程。

### 布局

浅色背景、真实检测图片和简洁文字。首版可突出：

- Material identification and traceability
- Heat and lot number traceability
- PMI / dimensional inspection
- Mechanical testing
- Surface and thread inspection
- EN 10204 3.1 / related documentation（以实际能力为准）

### 注意

所有检测项目和证书类型必须由公司确认，不能为了视觉效果写入并不存在的资质。

---

## 9.6 Section 06 — Certificates 证书堆叠

### 目标

以真实证书首页建立信任，替代花哨的数字卡片或抽象动画。

### 布局

- 多张证书以有秩序的堆叠或轻微扇形排列展示。
- 每张必须展示真实证书第一页，而不是只显示“荣誉证书”封面。
- 旁边显示证书名称、颁发机构、有效期或说明。

### 交互

- Hover 或聚焦时当前证书上浮并完整显现。
- 点击打开全屏 Lightbox 或证书详情。
- 如有 PDF，可提供 View certificate / Download PDF。
- 手机端改为横向滑动卡片，不做复杂堆叠。

### 后台要求

每份证书包含：

- Title
- Issuer
- Certificate number
- Issue date
- Expiry date
- Cover image / first-page preview
- PDF file
- Sort order
- Published status

---

## 9.7 Section 07 — Industries / Critical Applications

### 目标

展示产品与高温、高压、腐蚀关键设备之间的关系。

建议初始行业：

- Energy & Petrochemical
- Chemical Processing
- Marine & Offshore
- Power Generation

### 布局

- 大图组成具有编辑感的组合。
- 每个行业提供一句用途描述。
- 点击进入对应行业页面。
- 背景继续保持浅色，不再切回整块深色。

---

## 9.8 Section 08 — Supply Workflow 滚动流程

### 目标

保留参考页面中“右侧流程卡片随滚动推进”的优点，同时解决卡片覆盖前文的问题。

### 桌面端布局

双栏 Sticky 叙事：

**左侧：**

- 固定标题与简短说明。
- 标题下方为图片舞台。
- 图片根据右侧当前流程阶段切换。
- 后一张图片可以覆盖前一张图片，但不得覆盖标题文字。

**右侧：**

按流程垂直排列卡片：

1. Upload Drawing / Submit Requirement
2. Technical Review
3. Material & Standard Confirmation
4. Machining and Thread Production
5. Heat / Surface Treatment
6. Inspection and Documentation
7. Packing and Delivery

### 滚动逻辑

- 当某张右侧卡片进入视口中心时，设为 active。
- 左侧显示对应图片。
- 右侧卡片可以自然向上移动，但不得压住本区块之前的内容。
- 左侧图片采用叠放、裁切或交叉淡入；文字始终固定在图片上方。
- 区块完成后自然解除 sticky，不与下一部分重叠。

### 移动端

- 禁用双栏 sticky。
- 每一步以“图片 + 标题 + 说明”纵向排列。

---

## 9.9 Section 09 — Final CTA

### 目标

以强烈但克制的排版推动客户提交询价。

### 布局

- 接近全屏，背景继续为浅色。
- 左侧为超大文字。
- 右侧为 Request a Quote 跳转链接和联系方式。
- 两侧在桌面端形成明显对位，移动端上下排列。

### 建议文案

```text
Send the drawing.
We define the rest.
```

或：

```text
Built around your drawing,
standard and service conditions.
```

### CTA

- Request a Quote → `/request-a-quote`
- 可同时显示销售邮箱，但邮箱不得成为唯一询价方式。

---

## 9.10 Footer

必须包含：

- Products
- Materials
- Capabilities
- Quality
- About
- Contact
- Request a Quote
- Language switch
- Sales email
- Company legal name and address（待提供）
- Privacy Policy
- Terms / Legal Notice
- Copyright

---

# 10. Products 页面规范

## 10.1 Products 总览页

### 页面目标

清楚显示四个一级产品系列，并让客户进入分类或直接找到具体产品。

### 模块顺序

1. Page Hero：Products 标题和简短介绍
2. 四个一级分类大卡片
3. 完整产品目录树
4. Custom / Drawing-based capability 提示
5. Materials compatibility 提示
6. Request a Quote CTA

### 搜索与筛选

首版建议支持：

- Keyword search
- Product category
- Material availability
- Standard（有真实数据后启用）

若首版产品数量较少，可先不显示筛选 UI，但数据模型必须可扩展。

---

## 10.2 Product Category 分类页

示例：`/products/bolts`

### 模块

1. 分类标题、简介和主图
2. 子产品卡片列表
3. 常见材料
4. 标准与定制能力
5. 典型应用
6. RFQ CTA

### 产品卡片字段

- Product name
- Product image
- One-line description
- Available materials
- Key standards
- View details

---

## 10.3 Product Detail 产品详情页

示例：`/products/bolts/hex-bolts`

### 首屏

- Breadcrumb
- Product name
- 一句话用途说明
- 真实产品主图
- Request a Quote
- Download datasheet（如存在）

### 详情模块

1. Product Overview
2. Image Gallery
3. Key Specifications
4. Available Materials
5. Standards & Grades
6. Dimensions / Size Range
7. Thread Types
8. Surface / Heat Treatment
9. Quality & Documentation
10. Typical Applications
11. Downloads
12. Related Products
13. Final RFQ CTA

### 参数展示

使用清晰表格，不把工程参数藏在动画里。

可能字段：

- Diameter range
- Length range
- Thread standard
- Head style
- Material grades
- Temperature range（必须有依据）
- Applicable standards
- Custom manufacturing availability
- Minimum order / lead time（如公司愿意公开）

### SEO

- 每个产品独立 title、description 和 H1。
- 添加 Product 与 BreadcrumbList 结构化数据。
- 图片使用具体 alt，例如 `Inconel 625 hex bolt with machined thread`。
- 不填写虚构价格或库存。

---

# 11. Materials 页面规范

## 11.1 Materials 总览页

### 页面目标

帮助工程师根据腐蚀、温度、压力和行业环境浏览材料，而不仅是看到牌号列表。

### 模块

1. Page Hero
2. Material family / alloy cards
3. Material comparison entry
4. Common service conditions
5. Available product forms
6. Technical document CTA
7. Request a Quote

### 卡片字段

- Alloy name
- UNS / equivalent designation
- One-line property summary
- Typical service environment
- Available products
- View details

---

## 11.2 Material Detail 材料详情页

示例：`/materials/inconel-625`

### 模块顺序

1. Breadcrumb
2. Material name and positioning
3. Key property summary
4. Service conditions / use cases
5. Chemical Composition table
6. Mechanical Properties table
7. Physical Properties table（有真实数据时）
8. Standards and equivalents
9. Available VICHI products
10. Applications
11. Documents and certificates
12. Related materials
13. Request a Quote CTA

### 数据要求

- 所有数值必须标注单位。
- 表格必须注明测试状态、温度、材料状态或数据来源。
- 不同标准数值冲突时，不得自动合并成单一数字。
- 正式发布前需由材料或工程人员审核。

### SEO

- 支持 `Inconel 625 fasteners`、`Hastelloy C-276 bolts` 等真实查询意图。
- 页面正文不能只是表格，需要有材料特性和使用场景说明。
- 添加 BreadcrumbList；如被视为产品系列，可按实际内容决定是否使用 Product schema。

---

# 12. Request a Quote 页面规范

参考现有页面的总体布局和双栏形式，保留其清晰度，进一步补足生产功能。

## 12.1 页面布局

桌面端：

- 左侧：说明、流程、安全与保密提示。
- 右侧：分组表单。

移动端：

- 说明精简。
- 表单单列。
- 文件上传区域必须易点按。

## 12.2 表单字段

### Contact Information

- Full name *
- Company *
- Work email *
- Phone / WhatsApp
- Country / region *

### Product Requirements

- Product category
- Product name
- Material / alloy
- Standard / specification
- Diameter / size
- Length
- Thread type
- Quantity
- Required delivery date
- Application / service conditions
- Additional notes

### Drawing Upload

建议支持：

- PDF
- DWG
- DXF
- STEP / STP
- IGES / IGS
- JPG / PNG
- ZIP

约束：

- 单文件最大值和总大小由后端配置，页面必须明确展示。
- 文件必须存入私密存储，不得生成公开可猜测链接。
- 后台进行 MIME、扩展名和恶意文件检查。

### Consent

- Privacy consent *
- 可选 marketing consent，不得默认勾选。

## 12.3 提交后流程

1. 前端校验。
2. 服务器端再次校验。
3. 创建 RFQ 编号。
4. 保存表单与附件引用。
5. 向销售邮箱发送通知。
6. 向客户发送确认邮件。
7. 显示 Thank You 页面，包含 RFQ 编号和预计回复时间。

### 状态建议

```text
new → under_review → awaiting_customer → quoted → won / lost / archived
```

---

# 13. CMS 内容模型

现有项目应继续通过 CMS adapter 获取数据，页面组件不直接依赖具体供应商 SDK。

## 13.1 ProductCategory

```ts
interface ProductCategory {
  id: string;
  slug: string;
  locale: string;
  name: string;
  shortDescription: string;
  description?: RichText;
  parentId?: string;
  heroImage?: Media;
  cardImage?: Media;
  order: number;
  seo: SeoFields;
  published: boolean;
}
```

## 13.2 Product

```ts
interface Product {
  id: string;
  slug: string;
  locale: string;
  name: string;
  categoryIds: string[];
  shortDescription: string;
  overview: RichText;
  heroImage: Media;
  gallery: Media[];
  materialIds: string[];
  standards: string[];
  specificationGroups: SpecificationGroup[];
  applications: string[];
  downloads: DocumentAsset[];
  relatedProductIds: string[];
  seo: SeoFields;
  published: boolean;
}
```

## 13.3 Material

```ts
interface Material {
  id: string;
  slug: string;
  locale: string;
  name: string;
  family?: string;
  uns?: string;
  equivalents?: string[];
  shortDescription: string;
  overview: RichText;
  heroImage?: Media;
  keyProperties: KeyValue[];
  chemicalComposition: CompositionRow[];
  mechanicalProperties: PropertyTable;
  physicalProperties?: PropertyTable;
  standards: string[];
  applicationIds: string[];
  productIds: string[];
  downloads: DocumentAsset[];
  seo: SeoFields;
  published: boolean;
}
```

## 13.4 Certificate

```ts
interface Certificate {
  id: string;
  locale: string;
  title: string;
  issuer?: string;
  certificateNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  coverImage: Media;
  pdf?: DocumentAsset;
  order: number;
  published: boolean;
}
```

## 13.5 Homepage

后台应允许编辑：

- Hero title / subtitle / CTAs
- Hero video / poster
- Brand story copy and image
- Featured four product categories
- Featured materials
- Quality section
- Featured certificates
- Featured industries
- Workflow steps and images
- Final CTA copy
- SEO fields

## 13.6 通用 SEO 字段

```ts
interface SeoFields {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  openGraphImage?: Media;
}
```

---

# 14. 前端组件建议

```text
src/components/
├── layout/
│   ├── SiteHeader.tsx
│   ├── MobileMenu.tsx
│   ├── SiteFooter.tsx
│   └── LocaleSwitcher.tsx
├── home/
│   ├── HeroVideo.tsx
│   ├── BrandStory.tsx
│   ├── FeaturedProducts.tsx
│   ├── MaterialSelector.tsx
│   ├── QualityDocumentation.tsx
│   ├── CertificateStack.tsx
│   ├── IndustryGallery.tsx
│   ├── SupplyWorkflow.tsx
│   └── FinalQuoteCta.tsx
├── products/
│   ├── ProductCategoryGrid.tsx
│   ├── ProductCard.tsx
│   ├── ProductFilters.tsx
│   ├── ProductGallery.tsx
│   └── SpecificationTable.tsx
├── materials/
│   ├── MaterialCard.tsx
│   ├── MaterialSelector.tsx
│   ├── CompositionTable.tsx
│   └── PropertyTable.tsx
├── rfq/
│   ├── QuoteForm.tsx
│   ├── DrawingUpload.tsx
│   └── QuoteSuccess.tsx
├── media/
│   ├── ResponsiveImage.tsx
│   ├── BackgroundVideo.tsx
│   └── DocumentViewer.tsx
└── ui/
    ├── Button.tsx
    ├── SectionHeading.tsx
    ├── Breadcrumbs.tsx
    ├── Accordion.tsx
    ├── Modal.tsx
    └── Tabs.tsx
```

---

# 15. 响应式规范

建议断点：

```text
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

### 手机端必须调整

- Hero 视频可降级为 poster。
- 四产品卡片改为单列。
- 材料切换改为横向 Tabs 或 Accordion。
- 证书堆叠改为横向滑动。
- Workflow 取消 sticky，改为普通顺序内容。
- 工程表格支持横向滚动，并保持第一列可读。
- CTA 字号降低但仍保持冲击力。

### 禁止

- 手机端依赖 hover 才显示关键内容。
- 文字小于 14px。
- 关键按钮点击区域小于约 44×44px。
- 横向内容导致整页出现意外横向滚动。

---

# 16. SEO 与 Google 上线要求

## 16.1 技术 SEO

必须完成：

- 每页独立 metadata。
- `sitemap.xml`。
- `robots.txt`。
- Canonical URL。
- 中英文 `hreflang`。
- Breadcrumbs。
- Open Graph 与社交分享图。
- Organization、Product、BreadcrumbList 等适用结构化数据。
- 自定义 404。
- 旧网址 301 重定向。

## 16.2 内容 SEO

- 每个产品和材料详情页必须有独立正文，不得复制粘贴同一模板文案。
- URL、H1、title 和正文关键词保持自然一致。
- 产品名称、材料牌号、标准和应用场景写入真实文本。
- 图片文件名和 alt 具有实际描述。
- 不使用隐藏关键词或批量生成低质量页面。

## 16.3 索引控制

- 草稿和后台预览设置 `noindex`。
- 搜索结果、无内容筛选组合页不应大量进入索引。
- PDF 是否被索引由业务决定；敏感 RFQ 附件必须禁止公开访问和索引。

---

# 17. 性能要求

目标：

- Lighthouse Performance：移动端建议 ≥ 85，桌面端 ≥ 90。
- Accessibility、Best Practices、SEO 建议 ≥ 90。
- LCP 建议低于 2.5 秒。
- CLS 建议低于 0.1。
- INP 建议低于 200ms。

实现原则：

- 使用 Next Image 或等效图片优化。
- 图片提供 AVIF / WebP 与响应式尺寸。
- Hero 视频延迟加载非必要资源。
- GSAP、Three.js 按需拆包。
- 不在首页一次加载所有产品 PDF 和高清图库。
- 字体自托管并做 subset，避免加载过多字重。

---

# 18. 可访问性要求

- 所有交互支持键盘。
- 焦点状态清楚可见。
- 表单错误使用文字说明，不仅依赖红色。
- Lightbox 可通过 Esc 关闭，并正确管理焦点。
- 视频无声音；如未来有声音，必须默认静音并提供控制。
- 图片必须有 alt；纯装饰图使用空 alt。
- 表格使用正确表头和 caption。
- 深色与浅色区域均满足对比度要求。

---

# 19. 隐私与安全

- RFQ 附件使用私密对象存储。
- 文件下载使用短期签名 URL 或后端授权。
- 后台必须身份验证。
- 表单加入速率限制、机器人防护和服务端验证。
- 不在前端代码中暴露私钥、存储密钥或邮件凭证。
- 配置隐私政策、Cookie / Analytics consent（按实际投放地区决定）。
- 用户提交内容不得直接渲染为 HTML。

---

# 20. 素材清单

正式设计与开发需要以下真实素材：

## 品牌

- Logo SVG
- 品牌英文标准名称
- 公司法律名称
- 地址、电话、销售邮箱
- 品牌故事最终文本

## 产品

- 四大产品分类主图
- 每个产品至少 3–6 张图片
- 参数表
- 尺寸范围
- 可提供材料
- 标准与认证
- 产品 PDF / Datasheet

## 材料

- 最终牌号清单
- 化学成分表
- 机械性能表
- 标准及等同牌号
- 实际可供产品形式
- 数据来源与审核人

## 品质与工厂

- 生产线照片
- 机加工照片
- 检测照片
- 包装照片
- 实际质检流程
- 可公开的检测能力与设备名称

## 证书

- 高清第一页图片
- 完整 PDF
- 证书名称、编号、颁发机构和有效期

## 视频

- Hero 横版视频
- Poster 静态图
- 可选的 15 秒幕后生产 / 质检纪录片

---

# 21. 开发实施顺序

## Sprint 0 — 仓库与基础设施

- 将 BYBOLT Fork 或镜像到自己的 GitHub。
- 创建 `develop` 与功能分支。
- 确认部署平台、CMS、数据库和对象存储。
- 建立 staging 环境。
- 锁定 URL 与语言策略。

## Sprint 1 — Design System 与全局框架

- Header / Footer
- 字体、颜色、按钮、排版、网格
- 多语言 Layout
- SEO 基础组件
- Media 组件

## Sprint 2 — 首页

- Hero
- Brand Story
- Products
- Materials
- Quality
- Certificates
- Industries
- Workflow
- Final CTA

## Sprint 3 — 产品页面

- Products 总览
- 分类页
- 产品详情页
- CMS 数据接入

## Sprint 4 — 材料页面

- Materials 总览
- 材料详情
- 技术表格
- 产品关联

## Sprint 5 — RFQ

- 表单
- 私密附件
- 通知邮件
- 成功页
- 后台状态

## Sprint 6 — 上线准备

- 内容替换
- SEO
- Accessibility
- 性能优化
- 浏览器测试
- Analytics 与 consent
- 正式域名与 Google Search Console

---

# 22. 验收清单

## 首页

- [ ] 只有首个 Hero 为深色。
- [ ] 滚动到 Brand Story 时平滑过渡到统一浅色。
- [ ] 首页展示四个大型产品入口。
- [ ] Materials 模块可切换并进入详情。
- [ ] 证书展示真实首页，可放大或打开 PDF。
- [ ] Workflow 右侧卡片不覆盖前一模块。
- [ ] 左侧图片随步骤切换并允许图片间覆盖，但不覆盖标题。
- [ ] Final CTA 足够醒目并进入 Request a Quote。

## Products

- [ ] 产品树与分类结构正确。
- [ ] 分类页和详情页均可由 CMS 数据生成。
- [ ] 产品参数在手机端仍可阅读。
- [ ] 每个产品有独立 SEO 信息。

## Materials

- [ ] 总览和详情路由正常。
- [ ] 化学成分与机械性能表带单位和说明。
- [ ] 材料与产品双向关联。
- [ ] 技术数据由负责人审核后才发布。

## RFQ

- [ ] 表单客户端和服务端双重校验。
- [ ] 附件不公开。
- [ ] 客户收到确认。
- [ ] 销售收到完整询价与附件入口。
- [ ] 生成唯一 RFQ 编号。

## 全站

- [ ] 英文与中文路由正常。
- [ ] 手机、平板、桌面无明显布局问题。
- [ ] 无横向溢出。
- [ ] 所有按钮、链接和表单可键盘操作。
- [ ] sitemap、robots、canonical、hreflang 正常。
- [ ] 页面无明显 CLS，视频失败有备用图。
- [ ] 生产环境无测试文字、虚假证书或 AI 图冒充实拍。

---

# 23. 开发前必须确认的决策

下列内容不是现有需求能够确定的，开始写生产代码前需由项目方确认：

1. 正式品牌拼写：`VICHI` 是否固定全大写。
2. 正式域名。
3. CMS 选择：Payload、Sanity 或其他。
4. 部署平台：Vercel、Cloudflare 或其他。
5. RFQ 数据库与附件存储方案。
6. 销售通知邮箱与回复 SLA。
7. 材料最终清单和经过审核的技术数据。
8. 可公开展示的证书与检测能力。
9. 首屏真实视频和产品摄影交付时间。
10. 中文站是完整翻译，还是首期只上线英文。
11. 是否公开 MOQ、交期、产能和设备信息。
12. Cookie、隐私政策和目标市场合规范围。

---

# 24. 给 Codex 的执行原则

后续将本文件放入仓库：

```text
docs/frontend-spec.md
```

Codex 开发时必须遵守：

1. 不再生成独立 standalone HTML 作为最终产品。
2. 在现有 Next.js 架构内按页面和组件实施。
3. 不直接修改 `main`；使用 feature branch。
4. 先复用现有 CMS adapter 与本地化架构，再补缺失功能。
5. 每完成一个 Sprint，必须运行：

```bash
npm run lint
npm run build
```

6. 首页动效完成后，必须分别检查桌面端和移动端。
7. 所有占位图和占位文案应清楚标记，不得被误认为正式素材。
8. 不虚构材料性能、认证、交期或检测能力。

