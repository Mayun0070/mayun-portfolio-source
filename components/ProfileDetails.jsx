import { collectionHref } from "./collections";
import Image from "next/image";
import { basePath, publicAsset } from "./sitePaths";
import TypedTitle from "./TypedTitle";
import FlowingMenu from "./FlowingMenu";
import { PROJECTS } from "./ring/projects";

const categories = [
  ["节日包装"], ["跨境产品包装"], ["礼品包装"], ["食品包装"], ["饮品包装"],
  ["电商图片设计", "视觉图片设计"], ["AIGC视觉创作", "AIGC设计图"],
];

const menuItems = categories.map(([text, category = text]) => ({
  text,
  link: basePath + collectionHref(category) + "/",
  image: publicAsset(PROJECTS.find((project) => project.name === category).file),
}));

const experience = [
  ["深圳市维兹科技有限公司", "根据市场爆款趋势，负责店铺的产品 0-1 造型设计及图案原创；独自梳理品牌视觉规范，统一品牌风格，搭建成套包装体系。独自完成跨境产品全链路视觉落地：产品 3D 建模渲染、亚马逊商品图与 A+ 页面设计；AIGC 素材创作与后期合成优化；包装、说明书等印刷品设计排版。", "电商设计师", "2023.11–2026.07"],
  ["深圳市格派文化创意有限公司", "结合客户品牌及项目诉求提出创意构想及包装等落地方案设计；负责完成公司的IP延展设计，协助团队完成设计周边配套工作；负责各类礼品类选品提案及设计，如公仔，礼盒，文创杂物。", "插画设计师", "2022.09–2023.08"],
  ["深圳市爱莲说文化传播有限公司", "对接客户需求，输出项目创意并落地相关设计；负责礼品包装全案设计，包含礼盒、IP形象及周边衍生品设计；确定包装风格方向，完成概念构思、插画绘制，跟进调整并输出设计完稿。", "插画设计师", "2021.04–2022.07"],
  ["中华商务联合出版有限公司", "运用插画设计本册封面内页，给甲方公司晨光提供本册运用插画设计本册封面内页，跟进本册印刷工艺与所需物料；按照需求设计本册、同学录等方案，制作晨光生产文件。", "插画设计师", "2018.11–2021.03"],
];


const portraitLayers = [
  { id: "photo", shape: "19% 15%, 97% 25%, 86% 95%, 10% 85%" },
  { id: "pin", shape: "3% 28%, 9% 21%, 26% 6%, 31% 2%, 35% 2%, 36% 7%, 32% 14%, 19% 24%, 10% 32%, 3% 33%" },
  { id: "label", shape: "16% 16%, 89% 1%, 92% 11%, 19% 26%" },
];

function PinnedPortrait() {
  return (
    <figure className="profile-portrait" role="img" aria-label="马芸的肖像与 MaYun / Packaging Design 标签" data-enter>
      {portraitLayers.map(({ id, shape }) => (
        <div key={id} data-layer={id} className="portrait-layer" aria-hidden="true">
          <Image src={publicAsset("/mayun/profile-layer-" + id + ".webp")} alt="" width={760} height={829} draggable={false} />
          <div className="portrait-hit" style={{ clipPath: "polygon(" + shape + ")" }} />
        </div>
      ))}
    </figure>
  );
}

const handwritingStrokes = [
  "M32 35L53 39",
  "M14 90L46 67L42 130L73 103",
  "M101 22L107 125",
  "M103 73L132 69",
  "M76 128L155 124",
  "M214 52L256 36",
  "M250 39L247 145L227 129",
  "M196 101L289 72",
  "M208 136L275 93",
  "M264 34L300 151L323 84",
  "M289 30L318 43",
  "M378 55Q376 75 344 115",
  "M392 77L382 137",
  "M421 79Q420 109 412 125",
  "M411 64L433 68",
  "M446 40L479 31L486 137L459 132",
  "M518 98L592 85",
  "M658 43L707 21",
  "M685 11L690 72",
  "M654 74L716 62",
  "M679 84L646 161",
  "M684 81L687 125",
  "M687 102L713 91",
  "M663 120Q719 144 789 146",
  "M742 46L773 37L750 78",
  "M736 84L757 76L737 119L808 110",
  "M875 49L937 35",
  "M848 96Q897 88 941 74",
  "M905 47L910 146",
  "M1005 19L1064 9",
  "M1019 21L1030 56",
  "M1045 16L1038 53",
  "M988 49L1003 80",
  "M995 54L1074 35L1065 73",
  "M1002 80L1056 71",
  "M1019 99L1046 94",
  "M984 128L1075 106",
  "M988 145L993 164",
  "M1034 119L1038 169L1015 161",
  "M1074 141L1091 156",
  "M1126 72L1219 43",
  "M1169 33Q1175 66 1147 135",
  "M1179 79Q1192 111 1219 136",
  "M1285 36L1260 68",
  "M1262 65L1273 129",
  "M1263 73L1302 66L1298 123L1273 129",
  "M1270 99L1297 94",
  "M1341 35L1321 60L1366 56L1345 137",
  "M1314 90L1332 93",
  "M1411 55L1417 115",
  "M1413 55L1428 51L1434 108L1417 115",
  "M1450 43L1463 139",
  "M1451 45L1512 29L1496 73L1457 89",
  "M1482 39L1474 78",
  "M1462 139L1526 125L1528 103",
  "M1577 41L1574 105",
  "M1577 125L1577 126"
];

function Handwriting() {
  return (
    <svg className="profile-handwriting" viewBox="0 0 1600 182" role="img" aria-label="让我们一起干票大的吧！">
      <defs>
        <mask id="profile-ink" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="182">
          {handwritingStrokes.map((stroke, index) => (
            <path key={stroke} d={stroke} pathLength="1" style={{ "--ink-delay": `${0.12 + index * .037}s` }} />
          ))}
        </mask>
      </defs>
      <image href={publicAsset("/mayun/profile-handwriting.webp")} width="1600" height="182" />
    </svg>
  );
}

function moveExperienceLight(event) {
  if (event.pointerType === "touch") return;
  for (const card of event.currentTarget.children) {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--light-x", (event.clientX - rect.left) + "px");
    card.style.setProperty("--light-y", (event.clientY - rect.top) + "px");
  }
}

function ExperienceCard({ company, description, role, dates }) {
  return (
    <article tabIndex={0} data-enter>
      <span className="experience-glow" aria-hidden="true" />
      <h3>{company}</h3>
      <p>{description}</p>
      <div><span>{role}</span><span>{dates}</span></div>
    </article>
  );
}

function ContactLetters({ text }) {
  return <><span className="sr-only">{text}</span><span aria-hidden="true">{Array.from(text, (character, index) => <span className="contact-letter" key={index}>{character === " " ? "\u00a0" : character}</span>)}</span></>;
}

function DesignerLabel() {
  return <div className="profile-label">2026<span><i aria-hidden="true" />Packaging</span><span>Designer</span></div>;
}

export default function ProfileDetails({ page }) {
  if (page === "work") {
    return (
      <section className="profile-work">
        <div className="profile-work-heading">
          <h1>用不同的方式，<br /><span>回答每一个设计命题。</span></h1>
          <p>跨越产品、包装与数字视觉，<br />每一件作品都有它自己的语气。</p>
        </div>
        <FlowingMenu
          items={menuItems}
          ariaLabel="作品分类"
          bgColor="#fff"
          textColor="#000"
          borderColor="#ddd"
          marqueeBgColor="#120F17"
          marqueeTextColor="#fff"
          showIndex
          showArrow
        />
      </section>
    );
  }

  if (page === "contact") {
    return (
      <section className="profile-contact">
        <DesignerLabel />
        <h1><ContactLetters text="THANKS FOR WATCHING" /></h1>
        <Handwriting />
        <div className="profile-contact-grid">
          <dl data-enter>
            <div><dt>邮箱/EMAIL</dt><dd><a href="mailto:554349836@qq.com"><ContactLetters text="554349836@qq.com" /></a></dd></div>
            <div><dt>电话/PHONE</dt><dd><a href="tel:13691670816"><ContactLetters text="13691670816" /></a></dd></div>
          </dl>
          <figure data-enter>
            <figcaption>微信二维码/WeChat QR code</figcaption>
            <div className="contact-qr">
              <Image src={publicAsset("/mayun/profile-wechat.webp")} alt="马芸的微信二维码" width={400} height={400} />
            </div>
          </figure>
        </div>
      </section>
    );
  }

  return (
    <section className="profile-about">
      <DesignerLabel />
      <h1><TypedTitle text="Hi! I’m" /><br /><span className="profile-signature"><span className="sr-only">MaYun.</span>{[0, 30, 46, 68, 80, 95].map((left, index, edges) => (
        <span key={left} className="signature-letter" aria-hidden="true" style={{ left: left + "%", width: ((edges[index + 1] ?? 100) - left) + "%" }}>
          <Image src={publicAsset("/mayun/profile-signature.webp")} alt="" width={1000} height={240} style={{ left: -left + "cqw" }} />
        </span>
      ))}{[4, 49, 94].flatMap((top) => (top === 49 ? [1.4, 100] : [1.4, 50.7, 100]).map((left) => <span key={top + "-" + left} className="signature-handle" aria-hidden="true" style={{ top: top + "%", left: left + "%" }} />))}</span></h1>
      <div className="profile-bio">
        <div className="profile-intro">
          <div data-enter>
            <p>你好我是马芸，设计多面手，深耕文创、礼品、亚马逊跨境赛道。印刷专业出身，熟悉工艺、材质与生产落地。不拘泥固定风格，重解决问题、重视创意落地。兼具策划与产品思维，可独立完成从 0 到 1 的创意、设计与打样落地，也擅长团队协作。无论是纸张、亚克力、PVC 充气材质，都能顺溜搞定。<br />保持好奇，持续进化。</p>
            <dl>
              <div><dt>姓名/NAME</dt><dd>马芸 MAYUN</dd></div>
              <div><dt>职业/ROLE</dt><dd>产品/包装/视觉设计师</dd></div>
              <div><dt>籍贯/ORIGIN</dt><dd>甘肃 · 兰州</dd></div>
              <div><dt>电话/PHONE</dt><dd><a href="tel:13691670816">136 91670816</a></dd></div>
              <div><dt>邮箱/EMAIL</dt><dd><a href="mailto:554349836@qq.com">554349836@QQ.COM</a></dd></div>
            </dl>
          </div>
          <PinnedPortrait />
        </div>
        <dl className="profile-credentials">
              <div data-enter><dt>掌握技能/SKILLS</dt><dd><span>产品包装</span><span>3D建模电商视觉</span><span>AIGC创作</span></dd></div>
              <div data-enter><dt>学习经历/SCHOOL</dt><dd><span>深圳大学 · 视觉传达 / 华南农业大学 · 印刷技术 / 深圳技师学院 · 图文传播</span></dd></div>
        </dl>
        <h2 id="profile-experience-title" data-enter>工作经验 <span>/ WORK EXPERIENCE</span></h2>
        <div className="profile-experience" onPointerMove={moveExperienceLight}>
          {experience.map(([company, description, role, dates]) => (
            <ExperienceCard key={company} company={company} description={description} role={role} dates={dates} />
          ))}
        </div>
      </div>
    </section>
  );
}
