import type { Locale } from "@/i18n/config";

type HomeImage = {
  alt: string;
  position?: string;
  src: string;
  temporary: true;
};

type HomeContent = {
  contentReviewStatus: "pending-business-review";
  hero: {
    description: string;
    eyebrow: string;
    primaryCta: string;
    scrollLabel: string;
    secondaryCta: string;
    title: string;
    titleAccent: string;
    video: {
      plannedSources: { src: string; type: string }[];
      poster: HomeImage;
      sources: { src: string; type: string }[];
    };
  };
  brandStory: {
    body: string;
    eyebrow: string;
    image: HomeImage;
    points: { description: string; title: string }[];
    statement: string;
  };
  products: {
    description: string;
    eyebrow: string;
    items: {
      description: string;
      image: HomeImage;
      slug: string;
      title: string;
    }[];
    linkLabel: string;
    title: string;
  };
  materials: {
    description: string;
    eyebrow: string;
    items: {
      environment: string;
      forms: string;
      name: string;
      positioning: string;
      slug: string;
    }[];
    formsLabel: string;
    linkLabel: string;
    serviceLabel: string;
    title: string;
  };
  quality: {
    description: string;
    eyebrow: string;
    image: HomeImage;
    items: { description: string; title: string }[];
    imageLabel: string;
    note: string;
    title: string;
  };
  certificates: {
    closeLabel: string;
    description: string;
    eyebrow: string;
    items: {
      documentLabel: string;
      id: string;
      note: string;
      sampleLabel: string;
      title: string;
    }[];
    modalLabel: string;
    previewOnlyLabel: string;
    referenceLabel: string;
    statusLabel: string;
    title: string;
    viewLabel: string;
  };
  industries: {
    description: string;
    eyebrow: string;
    items: {
      description: string;
      image: HomeImage;
      title: string;
    }[];
    title: string;
  };
  workflow: {
    description: string;
    eyebrow: string;
    items: {
      description: string;
      image: HomeImage;
      title: string;
    }[];
    stepLabel: string;
    title: string;
  };
  finalCta: {
    eyebrow: string;
    label: string;
    note: string;
    title: string;
    titleAccent: string;
  };
};

/*
 * All imagery below is a temporary, local development fallback inherited from
 * the repository. None of it is presented as VICHI product photography.
 * Replace the paths centrally when approved fastener media is delivered.
 */
const temporaryImages = {
  detail: {
    src: "/images/bybolt-product-forms.jpg",
    position: "50% 48%",
    temporary: true,
  },
  furnace: {
    src: "/images/bybolt-hero.jpg",
    position: "68% 50%",
    temporary: true,
  },
} as const;

export const homeContent = {
  en: {
    contentReviewStatus: "pending-business-review",
    hero: {
      eyebrow: "Nickel alloy fastening systems",
      title: "Engineered to hold",
      titleAccent: "where failure is not an option.",
      description:
        "Premium nickel alloy bolts, studs, nuts and custom fasteners engineered for extreme heat, corrosion and critical industrial environments.",
      primaryCta: "Explore products",
      scrollLabel: "Scroll to explore",
      secondaryCta: "Request a quote",
      video: {
        sources: [],
        plannedSources: [
          {
            src: "/media/video/hero/vichi-alloy-fasteners-hero.webm",
            type: "video/webm",
          },
          {
            src: "/media/video/hero/vichi-alloy-fasteners-hero.mp4",
            type: "video/mp4",
          },
        ],
        poster: {
          ...temporaryImages.detail,
          alt: "Close industrial alloy detail",
        },
      },
    },
    brandStory: {
      eyebrow: "The VICHI approach",
      statement:
        "Fastening systems shaped around the application—not a generic catalogue.",
      body:
        "VICHI is developing a focused route for nickel alloy fasteners used where heat, pressure and corrosive exposure raise the consequence of every material and dimensional decision. Requirements begin with the drawing, standard and service environment.",
      image: {
        ...temporaryImages.furnace,
        alt: "High-temperature industrial process",
      },
      points: [
        {
          title: "Application-led review",
          description:
            "Product form, material grade and service conditions are considered together.",
        },
        {
          title: "Drawing-based scope",
          description:
            "Standard and custom requirements can begin from a controlled technical drawing.",
        },
        {
          title: "Documentation planning",
          description:
            "Requested traceability and inspection records are defined with the order scope.",
        },
      ],
    },
    products: {
      eyebrow: "Featured products",
      title: "Fasteners for critical assemblies.",
      description:
        "Four core product families provide a direct path from the requirement to a category-specific enquiry.",
      linkLabel: "View products",
      items: [
        {
          slug: "bolts",
          title: "Bolts",
          description:
            "Hex, heavy hex, socket head and drawing-based bolt configurations.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial alloy components",
            position: "22% 50%",
          },
        },
        {
          slug: "studs-threaded-rods",
          title: "Studs & Threaded Rods",
          description:
            "Stud bolts, fully threaded studs and custom threaded lengths.",
          image: {
            ...temporaryImages.furnace,
            alt: "High-temperature industrial material",
            position: "70% 50%",
          },
        },
        {
          slug: "nuts-washers",
          title: "Nuts & Washers",
          description:
            "Matched nut and washer forms for demanding bolted connections.",
          image: {
            ...temporaryImages.detail,
            alt: "Metal component detail",
            position: "78% 50%",
          },
        },
        {
          slug: "custom-components",
          title: "Custom Components",
          description:
            "Machined and special-thread components developed from customer drawings.",
          image: {
            ...temporaryImages.furnace,
            alt: "Industrial manufacturing environment",
            position: "38% 50%",
          },
        },
      ],
    },
    materials: {
      eyebrow: "Material selector",
      title: "Start with the environment.",
      description:
        "Explore frequently specified nickel-based and high-performance alloys. Final grade selection and technical values require engineering review.",
      serviceLabel: "Service context",
      formsLabel: "Fastener forms",
      linkLabel: "View material",
      items: [
        {
          slug: "inconel-625",
          name: "Inconel 625",
          positioning:
            "A nickel-chromium-molybdenum alloy considered for corrosion resistance across demanding environments.",
          environment:
            "Corrosive process systems, marine exposure and elevated-temperature service.",
          forms: "Bolts, studs, nuts, washers and drawing-based components.",
        },
        {
          slug: "inconel-718",
          name: "Inconel 718",
          positioning:
            "A precipitation-hardenable nickel alloy considered where elevated-temperature strength is central.",
          environment:
            "High-load assemblies, power equipment and selected aerospace environments.",
          forms: "Bolts, socket screws, studs and special machined fasteners.",
        },
        {
          slug: "hastelloy-c-276",
          name: "Hastelloy C-276",
          positioning:
            "A nickel-molybdenum-chromium alloy associated with resistance in severe chemical environments.",
          environment:
            "Chemical processing, pollution control and aggressive mixed-media exposure.",
          forms: "Bolts, studs, nuts, washers and custom threaded parts.",
        },
        {
          slug: "incoloy-800h-825",
          name: "Incoloy 800H / 825",
          positioning:
            "Two application-specific alloy routes spanning high-temperature stability and corrosion resistance.",
          environment:
            "Industrial furnaces, process heating, chemical and energy equipment.",
          forms: "Standard-form and drawing-based fastening components.",
        },
        {
          slug: "monel-400-k-500",
          name: "Monel 400 / K-500",
          positioning:
            "Nickel-copper alloy options considered for selected marine and chemical service conditions.",
          environment:
            "Marine systems, pumps, valves and selected chemical equipment.",
          forms: "Bolts, studs, nuts and custom machined components.",
        },
      ],
    },
    quality: {
      eyebrow: "Quality & documentation",
      title: "Evidence planned with the order.",
      description:
        "International B2B procurement depends on a clear relationship between the component, material identity, inspection scope and supporting records.",
      imageLabel: "Quality scope / Order specific",
      image: {
        ...temporaryImages.detail,
        alt: "Industrial material prepared for inspection",
        position: "50% 58%",
      },
      items: [
        {
          title: "Material traceability",
          description:
            "Heat and lot references can be incorporated into the requested documentation scope.",
        },
        {
          title: "Mill test certificate handling",
          description:
            "Material documentation requirements can be identified during quotation.",
        },
        {
          title: "Dimensional inspection",
          description:
            "Inspection scope can be mapped to the drawing and specified acceptance criteria.",
        },
        {
          title: "Standards mapping",
          description:
            "Customer specifications can be reviewed against the requested material and product standard.",
        },
        {
          title: "Export documentation",
          description:
            "Commercial and shipment documentation can be coordinated for the agreed order route.",
        },
      ],
      note:
        "Capabilities are provided according to the confirmed order scope. This section does not represent third-party certification.",
    },
    certificates: {
      eyebrow: "Document preview",
      title: "A place for approved evidence.",
      description:
        "The interface is ready for real certificate first pages and PDFs once the company confirms which documents may be published.",
      viewLabel: "Open preview",
      closeLabel: "Close preview",
      modalLabel: "Document preview",
      statusLabel: "Status",
      previewOnlyLabel: "Preview only",
      referenceLabel: "Reference",
      items: [
        {
          id: "sample-01",
          sampleLabel: "Sample / Preview",
          documentLabel: "Document layout 01",
          title: "Material document preview",
          note: "Interface sample only — not a VICHI certificate.",
        },
        {
          id: "sample-02",
          sampleLabel: "Sample / Preview",
          documentLabel: "Document layout 02",
          title: "Inspection record preview",
          note: "Interface sample only — not an inspection report.",
        },
        {
          id: "sample-03",
          sampleLabel: "Sample / Preview",
          documentLabel: "Document layout 03",
          title: "Traceability record preview",
          note: "Interface sample only — not a traceability record.",
        },
      ],
    },
    industries: {
      eyebrow: "Critical environments",
      title: "Designed around where the fastener works.",
      description:
        "Industry context helps define the questions that belong in a technical review. No customer or completed-project claims are implied.",
      items: [
        {
          title: "Aerospace",
          description: "Elevated temperature, load and controlled material requirements.",
          image: {
            ...temporaryImages.furnace,
            alt: "High-temperature industrial environment",
            position: "76% 50%",
          },
        },
        {
          title: "Power Generation",
          description: "Thermal cycling, pressure and long-service assemblies.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial alloy detail",
            position: "24% 50%",
          },
        },
        {
          title: "Oil & Gas",
          description: "Corrosion-critical bolted joints and severe service conditions.",
          image: {
            ...temporaryImages.furnace,
            alt: "Industrial process equipment",
            position: "50% 50%",
          },
        },
        {
          title: "Chemical Processing",
          description: "Aggressive media, process pressure and documentation needs.",
          image: {
            ...temporaryImages.detail,
            alt: "Metal surface detail",
            position: "72% 50%",
          },
        },
        {
          title: "Marine",
          description: "Saltwater exposure and selected marine equipment assemblies.",
          image: {
            ...temporaryImages.furnace,
            alt: "Industrial alloy processing",
            position: "32% 50%",
          },
        },
        {
          title: "Industrial Furnaces",
          description: "Heat-exposed fixtures, equipment and thermal systems.",
          image: {
            ...temporaryImages.detail,
            alt: "High-temperature alloy material detail",
            position: "52% 50%",
          },
        },
      ],
    },
    workflow: {
      eyebrow: "Supply workflow",
      title: "A controlled path from requirement to delivery.",
      description:
        "Each stage clarifies what is reviewed, confirmed or documented before the order moves forward.",
      stepLabel: "Step",
      items: [
        {
          title: "Requirement submission",
          description:
            "Share the product type, drawing, standard, quantity and service conditions.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial requirement reference material",
            position: "20% 50%",
          },
        },
        {
          title: "Technical review",
          description:
            "Clarify dimensions, threads, acceptance criteria and open technical points.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial component review detail",
            position: "35% 50%",
          },
        },
        {
          title: "Material confirmation",
          description:
            "Confirm the requested grade, applicable standard and documentation scope.",
          image: {
            ...temporaryImages.furnace,
            alt: "High-temperature alloy process",
            position: "68% 50%",
          },
        },
        {
          title: "Quotation",
          description:
            "Present the commercial scope against the reviewed technical requirement.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial specification detail",
            position: "50% 50%",
          },
        },
        {
          title: "Production",
          description:
            "Coordinate the agreed manufacturing route without implying unverified in-house capability.",
          image: {
            ...temporaryImages.furnace,
            alt: "Industrial production environment",
            position: "44% 50%",
          },
        },
        {
          title: "Inspection & documentation",
          description:
            "Compile the inspection and traceability records included in the order scope.",
          image: {
            ...temporaryImages.detail,
            alt: "Industrial quality documentation detail",
            position: "76% 50%",
          },
        },
        {
          title: "Delivery",
          description:
            "Coordinate identification, packaging and shipment documentation.",
          image: {
            ...temporaryImages.furnace,
            alt: "Industrial supply environment",
            position: "58% 50%",
          },
        },
      ],
    },
    finalCta: {
      eyebrow: "Begin with the requirement",
      title: "Bring us the drawing.",
      titleAccent: "We’ll engineer the fastening path.",
      label: "Request a quote",
      note: "Drawings, standards and service conditions are welcome.",
    },
  },
  zh: {
    contentReviewStatus: "pending-business-review",
    hero: {
      eyebrow: "镍基合金紧固系统",
      title: "稳固严苛工况，",
      titleAccent: "为不容失效之处而设计。",
      description:
        "面向极端高温、腐蚀及关键工业环境的高端镍基合金螺栓、螺柱、螺母与非标紧固件。",
      primaryCta: "浏览产品",
      scrollLabel: "向下探索",
      secondaryCta: "提交询价",
      video: {
        sources: [],
        plannedSources: [
          {
            src: "/media/video/hero/vichi-alloy-fasteners-hero.webm",
            type: "video/webm",
          },
          {
            src: "/media/video/hero/vichi-alloy-fasteners-hero.mp4",
            type: "video/mp4",
          },
        ],
        poster: {
          ...temporaryImages.detail,
          alt: "工业合金局部细节",
        },
      },
    },
    brandStory: {
      eyebrow: "VICHI 方法",
      statement: "紧固方案始于具体工况，而非通用目录。",
      body:
        "VICHI 正在建立一条专注于镍基合金紧固件的供应路径，服务于高温、压力与腐蚀环境中对材料和尺寸决策有更高要求的项目。每项需求都从图纸、标准与服役环境出发。",
      image: {
        ...temporaryImages.furnace,
        alt: "高温工业加工环境",
      },
      points: [
        {
          title: "以工况为起点",
          description: "将产品形式、材料牌号与实际服役条件一并审视。",
        },
        {
          title: "围绕图纸展开",
          description: "标准件与非标件均可从受控技术图纸开始梳理。",
        },
        {
          title: "提前规划文件",
          description: "在订单范围内明确所需追溯与检验记录。",
        },
      ],
    },
    products: {
      eyebrow: "核心产品",
      title: "面向关键连接的紧固件。",
      description:
        "四大核心产品系列，让采购需求可以直接进入对应分类与询价路径。",
      linkLabel: "查看产品",
      items: [
        {
          slug: "bolts",
          title: "螺栓",
          description: "六角、重型六角、内六角及按图定制螺栓。",
          image: {
            ...temporaryImages.detail,
            alt: "工业合金部件",
            position: "22% 50%",
          },
        },
        {
          slug: "studs-threaded-rods",
          title: "螺柱与螺纹杆",
          description: "双头螺柱、全螺纹螺柱及定制螺纹长度。",
          image: {
            ...temporaryImages.furnace,
            alt: "高温工业材料",
            position: "70% 50%",
          },
        },
        {
          slug: "nuts-washers",
          title: "螺母与垫圈",
          description: "用于严苛螺栓连接的配套螺母与垫圈形式。",
          image: {
            ...temporaryImages.detail,
            alt: "金属部件细节",
            position: "78% 50%",
          },
        },
        {
          slug: "custom-components",
          title: "非标定制件",
          description: "依据客户图纸开发的机加工件与特殊螺纹零件。",
          image: {
            ...temporaryImages.furnace,
            alt: "工业制造环境",
            position: "38% 50%",
          },
        },
      ],
    },
    materials: {
      eyebrow: "材料选择",
      title: "从服役环境开始。",
      description:
        "浏览紧固件常用的镍基及高性能合金。最终牌号选择与技术数值需经过工程审核。",
      serviceLabel: "服役场景",
      formsLabel: "紧固件形式",
      linkLabel: "查看材料",
      items: [
        {
          slug: "inconel-625",
          name: "Inconel 625",
          positioning: "适用于多类严苛环境、以耐腐蚀能力见长的镍铬钼合金。",
          environment: "腐蚀性工艺系统、海洋环境及高温服役场景。",
          forms: "螺栓、螺柱、螺母、垫圈及按图定制件。",
        },
        {
          slug: "inconel-718",
          name: "Inconel 718",
          positioning: "适用于关注高温强度工况的沉淀强化型镍基合金。",
          environment: "高载荷连接、发电设备及特定航空环境。",
          forms: "螺栓、内六角螺钉、螺柱及特殊机加工紧固件。",
        },
        {
          slug: "hastelloy-c-276",
          name: "Hastelloy C-276",
          positioning: "常用于严苛化学介质环境的镍钼铬合金。",
          environment: "化工过程、污染控制及复杂腐蚀介质环境。",
          forms: "螺栓、螺柱、螺母、垫圈及定制螺纹零件。",
        },
        {
          slug: "incoloy-800h-825",
          name: "Incoloy 800H / 825",
          positioning: "分别面向高温稳定性与耐腐蚀需求的两类应用型合金。",
          environment: "工业炉、工艺加热、化工及能源设备。",
          forms: "标准形式与按图定制的紧固部件。",
        },
        {
          slug: "monel-400-k-500",
          name: "Monel 400 / K-500",
          positioning: "适用于特定海洋与化学工况的镍铜合金方案。",
          environment: "海洋系统、泵阀及特定化工设备。",
          forms: "螺栓、螺柱、螺母及定制机加工件。",
        },
      ],
    },
    quality: {
      eyebrow: "质量与文件",
      title: "让证据随订单一并规划。",
      description:
        "国际工业采购需要在零部件、材料身份、检验范围与支持文件之间建立清晰关联。",
      imageLabel: "质量范围 / 按订单确认",
      image: {
        ...temporaryImages.detail,
        alt: "等待检验的工业材料",
        position: "50% 58%",
      },
      items: [
        {
          title: "材料追溯",
          description: "可将炉号与批次信息纳入订单约定的文件范围。",
        },
        {
          title: "材质证明文件",
          description: "可在报价阶段识别并明确所需材料文件。",
        },
        {
          title: "尺寸检验",
          description: "可根据图纸及约定的验收准则规划检验范围。",
        },
        {
          title: "标准对应",
          description: "可结合所需材料与产品标准审核客户规格。",
        },
        {
          title: "出口文件",
          description: "可按照确认的订单路线协调商务及运输文件。",
        },
      ],
      note:
        "相关能力按最终确认的订单范围提供；本模块不代表任何第三方认证。",
    },
    certificates: {
      eyebrow: "文件预览",
      title: "为正式可信资料预留的位置。",
      description:
        "待公司确认可公开文件后，此处可直接替换为真实证书首页与 PDF。",
      viewLabel: "打开预览",
      closeLabel: "关闭预览",
      modalLabel: "文件预览",
      statusLabel: "状态",
      previewOnlyLabel: "仅供预览",
      referenceLabel: "参考标识",
      items: [
        {
          id: "sample-01",
          sampleLabel: "SAMPLE / 预览",
          documentLabel: "文件版式 01",
          title: "材质文件预览",
          note: "仅用于界面展示，并非 VICHI 证书。",
        },
        {
          id: "sample-02",
          sampleLabel: "SAMPLE / 预览",
          documentLabel: "文件版式 02",
          title: "检验记录预览",
          note: "仅用于界面展示，并非检验报告。",
        },
        {
          id: "sample-03",
          sampleLabel: "SAMPLE / 预览",
          documentLabel: "文件版式 03",
          title: "追溯记录预览",
          note: "仅用于界面展示，并非追溯记录。",
        },
      ],
    },
    industries: {
      eyebrow: "关键工业环境",
      title: "围绕紧固件真实工作的场景。",
      description:
        "行业背景有助于确定技术审核中的关键问题，不代表具体客户或已完成项目。",
      items: [
        {
          title: "航空航天",
          description: "高温、载荷及受控材料要求。",
          image: {
            ...temporaryImages.furnace,
            alt: "高温工业环境",
            position: "76% 50%",
          },
        },
        {
          title: "发电",
          description: "热循环、压力及长期服役连接。",
          image: {
            ...temporaryImages.detail,
            alt: "工业合金细节",
            position: "24% 50%",
          },
        },
        {
          title: "石油与天然气",
          description: "腐蚀关键连接及严苛服役工况。",
          image: {
            ...temporaryImages.furnace,
            alt: "工业工艺设备",
            position: "50% 50%",
          },
        },
        {
          title: "化工过程",
          description: "侵蚀介质、工艺压力与文件要求。",
          image: {
            ...temporaryImages.detail,
            alt: "金属表面细节",
            position: "72% 50%",
          },
        },
        {
          title: "海洋工程",
          description: "盐水暴露及特定海洋设备连接。",
          image: {
            ...temporaryImages.furnace,
            alt: "工业合金加工",
            position: "32% 50%",
          },
        },
        {
          title: "工业炉",
          description: "暴露于高温的夹具、设备及热工系统。",
          image: {
            ...temporaryImages.detail,
            alt: "高温合金材料细节",
            position: "52% 50%",
          },
        },
      ],
    },
    workflow: {
      eyebrow: "供应流程",
      title: "从需求到交付的受控路径。",
      description:
        "每个阶段都明确订单推进前需要审核、确认或记录的内容。",
      stepLabel: "步骤",
      items: [
        {
          title: "提交需求",
          description: "提供产品类型、图纸、标准、数量与服役工况。",
          image: {
            ...temporaryImages.detail,
            alt: "工业需求参考材料",
            position: "20% 50%",
          },
        },
        {
          title: "技术审核",
          description: "明确尺寸、螺纹、验收标准及待确认技术问题。",
          image: {
            ...temporaryImages.detail,
            alt: "工业部件审核细节",
            position: "35% 50%",
          },
        },
        {
          title: "材料确认",
          description: "确认所需牌号、适用标准与文件范围。",
          image: {
            ...temporaryImages.furnace,
            alt: "高温合金工艺",
            position: "68% 50%",
          },
        },
        {
          title: "报价",
          description: "基于已审核的技术需求提供商务范围。",
          image: {
            ...temporaryImages.detail,
            alt: "工业规格细节",
            position: "50% 50%",
          },
        },
        {
          title: "生产",
          description: "协调约定的制造路线，不暗示未经确认的自有产能。",
          image: {
            ...temporaryImages.furnace,
            alt: "工业生产环境",
            position: "44% 50%",
          },
        },
        {
          title: "检验与文件",
          description: "整理订单范围内约定的检验与追溯记录。",
          image: {
            ...temporaryImages.detail,
            alt: "工业质量文件细节",
            position: "76% 50%",
          },
        },
        {
          title: "交付",
          description: "协调标识、包装与运输文件。",
          image: {
            ...temporaryImages.furnace,
            alt: "工业供应环境",
            position: "58% 50%",
          },
        },
      ],
    },
    finalCta: {
      eyebrow: "从需求开始",
      title: "把图纸交给我们。",
      titleAccent: "一起定义可靠的紧固路径。",
      label: "提交询价",
      note: "欢迎提交图纸、标准与服役工况。",
    },
  },
} satisfies Record<Locale, HomeContent>;
