import { ImageResponse } from "next/og";
import { getAllArticles } from "@/lib/articles";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const palette = {
  ground: "#0D121B",
  deep: "#080C13",
  raised: "#161E2C",
  structure: "#243150",
  graphite: "#3A4760",
  steel: "#64738F",
  pale: "#B3BCCC",
  ember: "#F08A4B",
};

const figures = [
  "converge",
  "breach",
  "stack",
  "interlock",
  "repeat",
  "rise",
  "field",
  "split",
] as const;

const assignedFigures: Record<string, (typeof figures)[number]> = {
  "all-in-one-platform-vs-best-of-breed-stack": "converge",
  "one-hub-to-rule-them-all": "converge",
  "the-smes-guide-to-escaping-tool-mageddon": "converge",
  "api-a-ok-how-to-connect-all-your-apps": "converge",
  "the-sme-productivity-stack-why-less-is-more": "converge",
  "your-sme-is-leaking-money-on-saas-subscriptions": "breach",
  "5-signs-your-website-is-actively-losing-you-customers": "breach",
  "tech-debt-the-silent-killer-of-sme-growth": "breach",
  "when-good-enough-software-is-costing-you-money": "breach",
  "how-to-scale-your-sme-without-everything-breaking": "stack",
  "tech-trends-that-matter-for-smes": "stack",
  "the-5-minute-security-checklist": "interlock",
  "marketing-automation-that-doesnt-feel-like-a-robot": "repeat",
  "5-ways-to-make-your-chatbot-genuinely-helpful": "repeat",
  "how-to-make-a-website-template-look-custom": "repeat",
  "seo-for-people-who-actually-hate-seo": "rise",
  "what-is-the-cloud-and-why-should-i-care": "field",
  "beyond-the-hype-whats-actually-in-kyro-hub": "field",
  "why-your-creative-website-design-is-confusing-everyone": "split",
  "does-my-business-really-need-a-mobile-app": "split",
  "ai-wont-steal-your-job-but-someone-using-it-will": "split",
  "connecting-slack-to-your-business-systems": "converge",
  "does-nis2-apply-to-my-sme": "interlock",
  "eu-ai-act-for-smes-using-chatbots": "interlock",
  "european-accessibility-act-for-sme-websites": "interlock",
  "gdpr-compliant-marketing-automation-for-smes": "interlock",
  "how-to-stop-duplicate-contacts-when-connecting-systems": "breach",
  "what-a-custom-business-website-actually-costs": "stack",
  "what-to-ask-a-software-agency-before-you-sign": "split",
};

function hash(value: string) {
  let result = 0;
  for (const char of value) result = (result * 31 + char.charCodeAt(0)) >>> 0;
  return result;
}

function block(
  left: number,
  top: number,
  width: number,
  height: number,
  background: string,
) {
  return {
    position: "absolute" as const,
    left,
    top,
    width,
    height,
    background,
  };
}

function Figure({ type }: { type: (typeof figures)[number] }) {
  const b = (
    left: number,
    top: number,
    width: number,
    height: number,
    fill: string,
    border = false,
  ) => (
    <div
      style={{
        ...block(left, top, width, height, fill),
        ...(border ? { border: `2px solid ${palette.steel}` } : {}),
      }}
    />
  );
  const rule = (left: number, top: number, width: number, height = 2) =>
    b(left, top, width, height, palette.steel);
  const dots = (left: number, top: number, columns: number, rows: number) => (
    <>
      {Array.from({ length: columns }, (_, x) =>
        Array.from({ length: rows }, (_, y) => (
          <div
            key={`${type}-${left}-${top}-${x}-${y}`}
            style={{
              ...block(left + x * 48, top + y * 48, 8, 8, palette.ground),
              borderRadius: 999,
            }}
          />
        )),
      )}
    </>
  );
  const miniBars = (left: number, top: number, widths: number[], fill = palette.graphite) => (
    <>
      {widths.map((width, index) => b(left, top + index * 24, width, 8, fill))}
    </>
  );

  if (type === "converge") {
    return (
      <>
        {b(112, 112, 420, 416, palette.raised, true)}
        {b(556, 80, 548, 480, palette.structure, true)}
        {rule(112, 160, 420)}
        {b(136, 184, 124, 32, palette.graphite)}
        {b(280, 184, 124, 32, palette.graphite)}
        {b(424, 184, 84, 32, palette.pale)}
        {miniBars(152, 264, [240, 196, 224])}
        {b(152, 368, 280, 112, palette.deep)}
        {miniBars(176, 392, [160, 196, 128], palette.structure)}
        {dots(620, 136, 7, 3)}
        {rule(620, 336, 396)}
        {b(620, 376, 112, 112, palette.raised)}
        {b(756, 376, 112, 112, palette.raised)}
        {b(892, 376, 112, 112, palette.raised)}
        {b(520, 292, 104, 104, palette.ember)}
      </>
    );
  }
  if (type === "breach") {
    return (
      <>
        {b(112, 96, 920, 432, palette.raised, true)}
        {b(112, 96, 920, 56, palette.structure)}
        {b(140, 116, 12, 12, palette.graphite)}
        {b(164, 116, 12, 12, palette.graphite)}
        {b(188, 116, 12, 12, palette.graphite)}
        {b(236, 112, 520, 24, palette.deep, true)}
        {rule(112, 152, 920)}
        {b(144, 196, 176, 264, palette.structure)}
        {miniBars(172, 228, [112, 88, 132, 72])}
        {b(360, 196, 568, 264, palette.deep)}
        {miniBars(396, 232, [360, 300, 410, 248, 332], palette.graphite)}
        {b(816, 196, 112, 92, palette.ground)}
        {b(816, 368, 112, 92, palette.ground)}
        {b(780, 292, 112, 76, palette.ember)}
      </>
    );
  }
  if (type === "stack") {
    return (
      <>
        {b(104, 432, 176, 96, palette.raised, true)}
        {b(304, 352, 176, 176, palette.structure, true)}
        {b(504, 272, 176, 256, palette.graphite, true)}
        {b(704, 192, 176, 336, palette.pale, true)}
        {b(904, 112, 176, 416, palette.ember, true)}
        {miniBars(136, 464, [96, 72])}
        {miniBars(336, 384, [112, 84, 124])}
        {miniBars(536, 304, [112, 144, 88, 124])}
        {miniBars(736, 224, [112, 144, 96, 128, 80], palette.structure)}
        {rule(104, 96, 976)}
        {b(104, 72, 240, 16, palette.structure)}
        {b(368, 72, 144, 16, palette.graphite)}
      </>
    );
  }
  if (type === "interlock") {
    return (
      <>
        {b(112, 104, 520, 152, palette.structure, true)}
        {b(112, 256, 152, 272, palette.structure, true)}
        {b(568, 256, 520, 152, palette.graphite, true)}
        {b(936, 408, 152, 120, palette.graphite, true)}
        {b(660, 104, 428, 120, palette.raised, true)}
        {miniBars(692, 136, [248, 192, 288])}
        {rule(112, 288, 976)}
        {b(616, 252, 40, 156, palette.ember)}
        {b(312, 336, 196, 24, palette.pale)}
      </>
    );
  }
  if (type === "repeat") {
    return (
      <>
        {b(112, 112, 976, 408, palette.raised, true)}
        {rule(112, 168, 976)}
        {Array.from({ length: 5 }, (_, i) => {
          const x = 152 + i * 184;
          const fill = i === 3 ? palette.ember : palette.structure;
          return (
            <div
              key={`${type}-${i}`}
              style={{ display: "flex", position: "relative", width: 136, height: 136 }}
            >
              {b(x, 236, 136, 136, fill)}
              {b(x + 24, 268, 88, 8, i === 3 ? palette.deep : palette.graphite)}
              {b(x + 24, 292, 64, 8, i === 3 ? palette.deep : palette.graphite)}
              {b(x + 24, 324, 88, 8, i === 3 ? palette.deep : palette.graphite)}
            </div>
          );
        })}
        {rule(152, 420, 856)}
        {b(152, 456, 208, 16, palette.graphite)}
        {b(400, 456, 144, 16, palette.structure)}
      </>
    );
  }
  if (type === "rise") {
    return (
      <>
        {b(112, 112, 976, 416, palette.raised, true)}
        {dots(152, 176, 7, 3)}
        {rule(112, 336, 976)}
        {b(152, 376, 152, 152, palette.structure)}
        {b(336, 376, 152, 152, palette.graphite)}
        {b(520, 376, 152, 152, palette.structure)}
        {b(704, 192, 152, 336, palette.ember)}
        {b(888, 376, 152, 152, palette.graphite)}
        {rule(144, 176, 880)}
        {b(144, 200, 176, 8, palette.pale)}
      </>
    );
  }
  if (type === "field") {
    return (
      <>
        {b(96, 72, 1008, 486, palette.graphite, true)}
        {dots(160, 128, 15, 6)}
        {b(144, 128, 224, 56, palette.structure)}
        {b(144, 208, 320, 208, palette.raised)}
        {miniBars(176, 248, [196, 148, 212, 124])}
        {b(520, 128, 504, 56, palette.structure)}
        {rule(520, 208, 504)}
        {b(520, 248, 144, 144, palette.deep)}
        {b(696, 248, 144, 144, palette.deep)}
        {b(872, 248, 144, 144, palette.deep)}
        {b(540, 268, 104, 104, palette.ember)}
      </>
    );
  }
  return (
    <>
      {b(112, 96, 460, 432, palette.raised, true)}
      {b(628, 96, 460, 432, palette.structure, true)}
      {b(144, 136, 280, 24, palette.graphite)}
      {miniBars(144, 208, [320, 248, 296, 184])}
      {b(660, 136, 280, 24, palette.pale)}
      {miniBars(660, 208, [320, 272, 304, 216], palette.graphite)}
      {rule(600, 96, 4, 432)}
      {b(600, 304, 28, 112, palette.ember)}
      {b(516, 460, 40, 40, palette.graphite)}
      {b(644, 460, 40, 40, palette.graphite)}
    </>
  );
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.id }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const type = assignedFigures[slug] ?? figures[hash(slug) % figures.length];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        overflow: "hidden",
        background: palette.ground,
      }}
    >
      <Figure type={type} />
      <div
        style={{
          position: "absolute",
          inset: 36,
          border: `2px solid ${palette.steel}`,
          opacity: 0.7,
        }}
      />
    </div>,
    size,
  );
}
