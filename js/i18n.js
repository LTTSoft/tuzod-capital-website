/* =========================================================
   TUZOD CAPITAL — Translations (single source of truth)
   9 languages: en, vi, zh, it, ko, ja, fr, de, es
   Edit copy here only — HTML/JS read from this object.
   ========================================================= */

window.TUZOD_LANGS = [
  { code: "en", native: "English" },
  { code: "vi", native: "Tiếng Việt" },
  { code: "zh", native: "中文" },
  { code: "it", native: "Italiano" },
  { code: "ko", native: "한국어" },
  { code: "ja", native: "日本語" },
  { code: "fr", native: "Français" },
  { code: "de", native: "Deutsch" },
  { code: "es", native: "Español" },
];

window.TUZOD_I18N = {

/* ============================== ENGLISH ============================== */
en: {
  brand: { name: "TUZOD", suffix: "CAPITAL", tagline: "Disciplined Capital. Systematic Governance." },
  nav: { home:"Home", about:"About", model:"Governance & Risk", structure:"Structure", contact:"Contact", menu:"Menu", language:"Language" },
  home: {
    hero: {
      kicker: "CAPITAL MANAGEMENT · SYSTEMATIC RISK GOVERNANCE",
      title: "Financial discipline, built on a system.",
      sub: "TUZOD Capital builds and preserves investor value through a disciplined, systematic investment process — one where decision-makers and risk controllers are always kept separate.",
      ctaPrimary: "Explore our governance model", ctaSecondary: "Contact us"
    },
    stats: { items: [
      { num:"3", label:"Lines of defense" }, { num:"5", label:"Core values" },
      { num:"6", label:"Functional divisions" }, { num:"12", label:"Risk categories monitored" }
    ]},
    modelPreview: {
      eyebrow:"HOW WE ARE GOVERNED", title:"A three-lines-of-defense model", sub:"Every investment decision is checked by a separate risk function, and every control is reviewed by an independent internal audit.",
      cards: [
        { num:"LINE 1", title:"Investment", desc:"Research, portfolio management and deal sourcing — the division that takes investment decisions and owns their outcome." },
        { num:"LINE 2", title:"Risk & Compliance", desc:"Independent risk oversight, legal/compliance and information security — challenges Line 1 before and after capital is committed." },
        { num:"LINE 3", title:"Internal Audit", desc:"Reports to the Audit Committee and the Board, testing that Lines 1 and 2 actually work as designed." }
      ]
    },
    valuesPreview: {
      eyebrow:"WHAT WE STAND FOR", title:"Five core values", sub:"Standards of behavior, not slogans — applied in hiring, performance review and daily investment decisions.",
      items: [
        { title:"Integrity", desc:"Honest with investors, colleagues and ourselves, even when it costs us short-term." },
        { title:"Discipline", desc:"Follow the agreed process; never let market emotion drive a decision." },
        { title:"Transparency", desc:"Disclose the basis for decisions and the risks involved, never hide unfavorable information." },
        { title:"Partnership", desc:"Investor interests and ours are aligned for the long run, not the next quarter." },
        { title:"Advancement", desc:"Continuously upgrade analysis, technology and governance to keep pace with the market." }
      ]
    },
    cta: { title:"Want the full governance picture?", sub:"See how decisions, risk oversight and audit are kept structurally separate.", primary:"View organizational structure", secondary:"Get in touch" },
    quickLinks: { eyebrow:"FIND YOUR WAY IN", title:"Four places to start", items:["Our vision, mission and the five values behind every decision.", "The three-lines-of-defense model that keeps decisions and risk oversight separate.", "Six functional divisions, one reporting line to the CEO.", "Reach our team for investor relations or general inquiries."] },
    faq: { eyebrow:"QUICK ANSWERS", title:"Common questions, answered", sub:"The same answers our chatbot gives — expand a question below, or open the chat for something more specific." }
  },
  aboutPage: {
    hero: { eyebrow:"ABOUT TUZOD CAPITAL", title:"Vision, mission and the values behind them", sub:"Three short statements shape every decision we make — from choosing an investment to how we treat investors, partners and our own team." },
    vision: { eyebrow:"VISION", title:"Where we are going", text:"To become Vietnam's most trusted capital management firm through investment discipline and transparency in every decision — where investor growth always goes hand in hand with sound risk governance." },
    mission: { eyebrow:"MISSION", title:"What we do", text:"We build and preserve investor value through a systematic investment process that clearly separates decision-makers from risk controllers, while continuously strengthening our governance to adapt to an ever-changing capital market." },
    name: {
      eyebrow:"WHAT TUZOD MEANS", title:"The story behind the name", intro:"TUZOD was chosen deliberately, letter group by letter group, after both tuzod.capital and tuzod.com came back available — a rare thing in a saturated domain market.",
      pillars: [
        { word:"TU — Autonomy", text:"Short for \"Tự chủ\": financial independence and self-direction — for the firm and for the investors who trust it." },
        { word:"ZOD — System", text:"Evokes \"zone\" and \"code\": a bounded, rules-based system — the discipline and structure behind every decision we take." }
      ],
      slogan:"Disciplined Capital. Systematic Governance."
    },
    values: { eyebrow:"CORE VALUES", title:"Five standards we hold ourselves to", sub:"Applied in hiring, performance review and investment decisions — not displayed on a wall and forgotten.",
      items: [
        { title:"Integrity", desc:"Honest with investors, colleagues and ourselves, even when it costs us short-term." },
        { title:"Discipline", desc:"Follow the agreed process; never let market emotion drive a decision." },
        { title:"Transparency", desc:"Disclose the basis for decisions and the risks involved, never hide unfavorable information." },
        { title:"Partnership", desc:"Investor interests and ours are aligned for the long run, not the next quarter." },
        { title:"Advancement", desc:"Continuously upgrade analysis, technology and governance to keep pace with the market." }
      ]
    },
    culture: { eyebrow:"CULTURE", title:"How we work", text:"Our culture turns the five values above into everyday behavior, not posters on a wall.",
      points: [
        "Ownership — every team member owns outcomes, not just tasks.",
        "Merit and direct feedback over hierarchy or tenure.",
        "Cross-division collaboration between Investment, Risk, Finance and Operations is expected, not optional.",
        "Sustainable pace — a long career here beats a burnt-out one."
      ]
    }
  },
  modelPage: {
    hero: { eyebrow:"GOVERNANCE & RISK", title:"How decisions, risk and audit stay separate", sub:"TUZOD Capital is built on a three-lines-of-defense model: the people who decide are never the people who grade the risk, and a third, independent line checks both." },
    intro: { title:"Why separate the lines", text:"An investment decision and the judgment of its risk should never sit with the same person. That single design rule shapes our entire organization — see it reflected in full on the Structure page." },
    lines: [
      { num:"LINE 1", title:"Investment", desc:"Owns the investment decision and its outcome.", points:["Research & analysis","Portfolio management","Deal sourcing & origination"] },
      { num:"LINE 2", title:"Risk & Compliance", desc:"Independently challenges Line 1, before and after capital is committed.", points:["Risk management","Legal & compliance","Information security"] },
      { num:"LINE 3", title:"Internal Audit", desc:"Reports to the Audit Committee and Board; tests that Lines 1–2 work as designed.", points:["Independent testing","Reports to the Board, not the CEO, on findings","Administratively under the CEO, professionally under the Audit Committee"] }
    ],
    riskIntro: { eyebrow:"RISK FRAMEWORK", title:"How we rate risk", sub:"A consistent 1–5 scale for both likelihood and impact keeps judgment calls comparable across every division." },
    riskScale: { title:"Scoring method", text:"Score = Likelihood × Impact, on a 1–5 scale each. Four resulting bands: Low (1–3), Medium (4–7), High (8–14), Critical (15–25). Every \"Critical\" risk requires a mitigation plan approved by the Board." },
    riskCategories: [
      { title:"Investment & Market", level:"critical", desc:"Market risk, portfolio concentration, investment liquidity and counterparty/credit exposure." },
      { title:"Operational", level:"critical", desc:"Transaction processing, IT & cybersecurity, internal fraud, and key-person dependency." },
      { title:"Legal & Compliance", level:"high", desc:"Contractual and legal exposure, and regulatory compliance across every jurisdiction we touch." },
      { title:"Strategic, Reputational & Corporate Finance", level:"high", desc:"Reputational risk and the firm's own liquidity and capital position." }
    ],
    riskFoot:"Each category is reviewed at least once a year, chaired by the Risk & Compliance division."
  },
  structurePage: {
    hero: { eyebrow:"ORGANIZATIONAL STRUCTURE", title:"Six divisions, one reporting line to the CEO", sub:"A target operating model built around one non-negotiable rule: whoever decides an investment is never the one who grades its risk." },
    governance: { title:"Governance chain", text:"General Meeting of Shareholders → Board of Directors (Investment · Audit · Nomination & Remuneration Committees) → CEO. The Supervisory Board is elected independently by shareholders and oversees in parallel with the Board. Internal Audit reports on findings to the Audit Committee/Board, and administratively to the CEO." },
    blocks: [
      { role:"Investment", head:"Chief Investment Officer", desc:"Line 1 of defense.", points:["Research & analysis","Portfolio management","Investment opportunity development"] },
      { role:"Risk & Compliance", head:"Chief Risk Officer", desc:"Line 2 of defense.", points:["Risk management","Legal & compliance","Information security"] },
      { role:"Finance", head:"Chief Financial Officer", desc:"", points:["Accounting","FP&A","Budget control"] },
      { role:"Operations & IT", head:"Chief Operating Officer", desc:"", points:["Operations / back office","Technology infrastructure","Information security operations"] },
      { role:"People & Administration", head:"—", desc:"", points:["Recruiting & training","HR policy","General administration"] },
      { role:"Business & Investor Relations", head:"—", desc:"", points:["Business development","Investor relations","Marketing & communications"] }
    ],
    note:"This is a target model: divisions may be combined below roughly 25–30 staff (e.g. Operations and Finance under one COO/CFO), but the boundary between Investment and Risk & Compliance is kept separate from day one."
  },
  contactPage: {
    hero: { eyebrow:"CONTACT", title:"Talk to TUZOD Capital", sub:"For investor relations, partnership or general inquiries, reach us below." },
    form: { name:"Full name", email:"Email", subject:"Subject", message:"Message", submit:"Send message", success:"Thank you — your message has been received. We'll get back to you shortly.", note:"Submissions go directly to our team through this secure form. You can also reach us directly at the email address above.", error:"Something went wrong sending your message — please try again, or email us directly." },
    general: { emailLabel:"Email", email:"contact@tuzod.capital", locationLabel:"Based in", location:"Ho Chi Minh City, Vietnam", note:"Detailed office information will be published here once finalized." }
  },
  privacyPage: {
    meta:{ updated:"Template — last edited 20 Nov 2026" },
    intro:"This page describes, in template form, how tuzod.capital would handle personal data. It has not yet been reviewed by qualified legal counsel and must not be relied on as-is before publishing the live site.",
    sections: [
      { heading:"1. Scope", body:"Applies to visitors of tuzod.capital and anyone who submits information through the contact form." },
      { heading:"2. Information we collect", body:"Contact-form submissions (name, email, subject, message) and standard technical data (IP address, browser type, pages visited) via normal web logging." },
      { heading:"3. How we use it", body:"To respond to inquiries, operate and improve the site, and meet legal/regulatory obligations." },
      { heading:"4. Cookies", body:"The site stores your language preference in your browser's local storage; no third-party advertising or tracking cookies are used in this build." },
      { heading:"5. Sharing", body:"We do not sell personal data. It may be shared with service providers strictly to operate the site, or where required by law." },
      { heading:"6. Retention", body:"Contact-form data is retained only as long as needed to handle the inquiry, unless a longer period is required by law." },
      { heading:"7. Your rights", body:"Subject to applicable law (including Vietnam's Decree 13/2023/ND-CP on personal data protection), you may request access to, correction of, or deletion of your data by writing to contact@tuzod.capital." },
      { heading:"8. International visitors", body:"If you access this site from outside Vietnam, your data may be processed in Vietnam; by using the site you consent to that transfer." },
      { heading:"9. Changes to this policy", body:"We may update this page; the \"last edited\" date above will change accordingly." }
    ]
  },
  termsPage: {
    meta:{ updated:"Template — last edited 20 Nov 2026" },
    intro:"This page is a template and does not constitute legal or investment advice. It must be reviewed by qualified counsel before this site goes live.",
    sections: [
      { heading:"1. No offer, no advice", body:"Nothing on this site is an offer or solicitation to buy or sell any security, nor investment, legal or tax advice. Consult your own advisors before making any financial decision." },
      { heading:"2. Acceptance of terms", body:"By using this site you agree to these terms. If you disagree, please do not use the site." },
      { heading:"3. Intellectual property", body:"All content, logos and marks on this site belong to TUZOD Capital unless stated otherwise, and may not be reproduced without permission." },
      { heading:"4. Permitted use", body:"You may browse the site for personal, non-commercial information purposes only." },
      { heading:"5. Forward-looking statements", body:"Any forward-looking statement on this site reflects current views only and involves risks and uncertainties; actual results may differ materially." },
      { heading:"6. No warranty", body:"The site is provided \"as is\" without warranties of any kind, express or implied." },
      { heading:"7. Limitation of liability", body:"To the fullest extent permitted by law, TUZOD Capital is not liable for any damages arising from use of this site." },
      { heading:"8. Governing law", body:"These terms are governed by the laws of Vietnam." },
      { heading:"9. Changes to these terms", body:"We may update these terms; continued use after a change constitutes acceptance." }
    ]
  },
  chatbot: {
    title:"TUZOD Assistant", greeting:"Hi — I can answer quick questions about TUZOD Capital: our vision, governance model, structure or how to reach us. Try a topic below, or type your question.",
    placeholder:"Type a question…", fallback:"I don't have an answer for that yet — please reach us directly at contact@tuzod.capital and our team will follow up.",
    topics: [
      { label:"About TUZOD", key:"about", keywords:["about","who","vision","mission","company"] },
      { label:"Governance & risk", key:"model", keywords:["governance","risk","model","defense","compliance"] },
      { label:"Structure", key:"structure", keywords:["structure","organization","team","division","ceo"] },
      { label:"Core values", key:"values", keywords:["value","values","culture","integrity"] },
      { label:"Contact", key:"contact", keywords:["contact","email","reach","office"] },
      { label:"Privacy", key:"privacy", keywords:["privacy","data","cookie"] }
    ],
    answers: {
      about:"TUZOD Capital's vision is to become Vietnam's most trusted capital management firm through investment discipline and transparency. See the About page for our full vision and mission.",
      model:"We run a three-lines-of-defense model: Investment decides, Risk & Compliance independently challenges, and Internal Audit checks both. Full detail is on the Governance & Risk page.",
      structure:"Six divisions report to the CEO — Investment, Risk & Compliance, Finance, Operations & IT, People & Administration, and Business & Investor Relations. See the Structure page for the full chart.",
      values:"Five core values guide us: Integrity, Discipline, Transparency, Partnership and Advancement. Details are on the About page.",
      contact:"Reach us at contact@tuzod.capital, or use the form on the Contact page.",
      privacy:"See our Privacy Policy page for how this site handles your data."
    }
  },
  footer: { tagline:"Disciplined Capital. Systematic Governance.", disclaimer:"This site is a working draft. Figures and office details will be finalized before public launch.", colExplore:"Explore", colLegal:"Legal", colContact:"Contact", copyright:"© 2026 TUZOD Capital. All rights reserved." }
},

/* ============================== VIETNAMESE ============================== */
vi: {
  brand: { name:"TUZOD", suffix:"CAPITAL", tagline:"Kỷ luật đầu tư. Quản trị có hệ thống." },
  nav: { home:"Trang chủ", about:"Về chúng tôi", model:"Quản trị & Rủi ro", structure:"Cơ cấu tổ chức", contact:"Liên hệ", menu:"Menu", language:"Ngôn ngữ" },
  home: {
    hero: {
      kicker:"QUẢN LÝ VỐN · QUẢN TRỊ RỦI RO CÓ HỆ THỐNG",
      title:"Tự chủ tài chính, vận hành có hệ thống.",
      sub:"TUZOD Capital xây dựng và bảo toàn giá trị tài sản cho nhà đầu tư thông qua quy trình đầu tư có kỷ luật và hệ thống — nơi người ra quyết định và người kiểm soát rủi ro luôn được tách bạch.",
      ctaPrimary:"Tìm hiểu mô hình quản trị", ctaSecondary:"Liên hệ với chúng tôi"
    },
    stats:{ items:[
      { num:"3", label:"Tuyến kiểm soát" }, { num:"5", label:"Giá trị cốt lõi" },
      { num:"6", label:"Khối chức năng" }, { num:"12", label:"Nhóm rủi ro được giám sát" }
    ]},
    modelPreview:{
      eyebrow:"CÁCH CHÚNG TÔI ĐƯỢC QUẢN TRỊ", title:"Mô hình ba tuyến kiểm soát", sub:"Mọi quyết định đầu tư đều được một bộ phận rủi ro độc lập rà soát, và mọi tuyến kiểm soát đều được kiểm toán nội bộ đánh giá lại.",
      cards:[
        { num:"TUYẾN 1", title:"Khối Đầu tư", desc:"Nghiên cứu, quản lý danh mục và phát triển cơ hội đầu tư — nơi ra quyết định đầu tư và chịu trách nhiệm về kết quả." },
        { num:"TUYẾN 2", title:"Rủi ro & Tuân thủ", desc:"Giám sát rủi ro độc lập, pháp chế-tuân thủ và an toàn thông tin — phản biện Tuyến 1 trước và sau khi vốn được giải ngân." },
        { num:"TUYẾN 3", title:"Kiểm toán Nội bộ", desc:"Báo cáo lên Ủy ban Kiểm toán và HĐQT, kiểm tra xem Tuyến 1 và 2 có thực sự vận hành đúng thiết kế hay không." }
      ]
    },
    valuesPreview:{
      eyebrow:"GIÁ TRỊ CỦA CHÚNG TÔI", title:"Năm giá trị cốt lõi", sub:"Tiêu chuẩn hành xử, không phải khẩu hiệu — áp dụng trong tuyển dụng, đánh giá hiệu suất và quyết định đầu tư hằng ngày.",
      items:[
        { title:"Chính trực", desc:"Trung thực với nhà đầu tư, đồng nghiệp và chính mình, kể cả khi điều đó bất lợi trước mắt." },
        { title:"Kỷ luật", desc:"Tuân thủ quy trình đã thống nhất, không để cảm xúc thị trường chi phối quyết định đầu tư." },
        { title:"Minh bạch", desc:"Công khai cơ sở ra quyết định và rủi ro liên quan, không che giấu thông tin bất lợi." },
        { title:"Đồng hành", desc:"Lợi ích của nhà đầu tư và công ty gắn liền với nhau trong dài hạn, không vì lợi ích ngắn hạn." },
        { title:"Vươn tầm", desc:"Không ngừng nâng cấp năng lực phân tích, công nghệ và quản trị để theo kịp một thị trường vốn luôn thay đổi." }
      ]
    },
    cta:{ title:"Muốn xem toàn bộ bức tranh quản trị?", sub:"Xem cách quyết định, giám sát rủi ro và kiểm toán được tách bạch về mặt cấu trúc.", primary:"Xem cơ cấu tổ chức", secondary:"Liên hệ ngay" },
    quickLinks: { eyebrow:"BẮT ĐẦU TỪ ĐÂU", title:"Bốn điểm khởi đầu", items:["Tầm nhìn, sứ mệnh và 5 giá trị cốt lõi đứng sau mọi quyết định của chúng tôi.", "Mô hình 3 tuyến phòng vệ giữ cho người ra quyết định và người đánh giá rủi ro luôn tách biệt.", "6 khối chức năng, một đường báo cáo duy nhất lên CEO.", "Liên hệ đội ngũ của chúng tôi về quan hệ nhà đầu tư hoặc các yêu cầu khác."] },
    faq: { eyebrow:"GIẢI ĐÁP NHANH", title:"Các câu hỏi thường gặp", sub:"Đây cũng là các câu trả lời mà chatbot của chúng tôi đưa ra — mở rộng một câu hỏi bên dưới, hoặc mở khung chat để hỏi cụ thể hơn." }
  },
  aboutPage: {
    hero:{ eyebrow:"VỀ TUZOD CAPITAL", title:"Tầm nhìn, sứ mệnh và giá trị cốt lõi", sub:"Ba tuyên bố ngắn gọn định hình mọi quyết định của chúng tôi — từ cách chọn một khoản đầu tư đến cách đối xử với nhà đầu tư, đối tác và chính đội ngũ của mình." },
    vision:{ eyebrow:"TẦM NHÌN", title:"Chúng tôi hướng đến điều gì", text:"Trở thành công ty quản lý vốn được tin cậy hàng đầu tại Việt Nam nhờ kỷ luật đầu tư và sự minh bạch trong từng quyết định — nơi tăng trưởng của nhà đầu tư luôn song hành với quản trị rủi ro vững chắc." },
    mission:{ eyebrow:"SỨ MỆNH", title:"Chúng tôi làm gì", text:"Xây dựng và bảo toàn giá trị tài sản cho nhà đầu tư thông qua quy trình đầu tư có hệ thống, tách bạch rõ ràng giữa người ra quyết định và người kiểm soát rủi ro, đồng thời không ngừng nâng cao năng lực quản trị để thích ứng với một thị trường vốn luôn biến động." },
    name:{
      eyebrow:"Ý NGHĨA CÁI TÊN", title:"Câu chuyện phía sau TUZOD", intro:"TUZOD được chọn có chủ đích, sau khi cả tuzod.capital lẫn tuzod.com đều còn trống — điều hiếm gặp trong một thị trường tên miền gần như đã bão hòa.",
      pillars:[
        { word:"TU — Tự chủ", text:"Viết tắt gợi từ \"Tự chủ\": tự do tài chính và khả năng tự quyết — cho công ty và cho nhà đầu tư đặt niềm tin." },
        { word:"ZOD — Hệ thống", text:"Gợi liên tưởng \"zone/code\": một hệ thống có ranh giới, vận hành theo quy tắc — kỷ luật và cấu trúc đằng sau mọi quyết định." }
      ],
      slogan:"Kỷ luật đầu tư. Quản trị có hệ thống."
    },
    values:{ eyebrow:"GIÁ TRỊ CỐT LÕI", title:"Năm tiêu chuẩn chúng tôi tự đặt ra cho mình", sub:"Áp dụng trong tuyển dụng, đánh giá hiệu suất và quyết định đầu tư — không phải khẩu hiệu treo tường rồi bị lãng quên.",
      items:[
        { title:"Chính trực", desc:"Trung thực với nhà đầu tư, đồng nghiệp và chính mình, kể cả khi điều đó bất lợi trước mắt." },
        { title:"Kỷ luật", desc:"Tuân thủ quy trình đã thống nhất, không để cảm xúc thị trường chi phối quyết định đầu tư." },
        { title:"Minh bạch", desc:"Công khai cơ sở ra quyết định và rủi ro liên quan, không che giấu thông tin bất lợi." },
        { title:"Đồng hành", desc:"Lợi ích của nhà đầu tư và công ty gắn liền với nhau trong dài hạn, không vì lợi ích ngắn hạn." },
        { title:"Vươn tầm", desc:"Không ngừng nâng cấp năng lực phân tích, công nghệ và quản trị để theo kịp một thị trường vốn luôn thay đổi." }
      ]
    },
    culture:{ eyebrow:"VĂN HÓA", title:"Cách chúng tôi làm việc", text:"Văn hóa công ty cụ thể hóa năm giá trị cốt lõi ở trên thành hành vi hằng ngày, không phải khẩu hiệu treo tường.",
      points:[
        "Tinh thần làm chủ (ownership) — mỗi thành viên chịu trách nhiệm về kết quả, không chỉ về đầu việc.",
        "Đánh giá theo năng lực và phản hồi trực tiếp, không theo thâm niên hay cấp bậc.",
        "Hợp tác liên khối giữa Đầu tư, Rủi ro, Tài chính và Vận hành là yêu cầu bắt buộc, không phải tùy chọn.",
        "Nhịp độ làm việc bền vững — một sự nghiệp dài hơi tốt hơn một giai đoạn kiệt sức."
      ]
    }
  },
  modelPage:{
    hero:{ eyebrow:"QUẢN TRỊ & RỦI RO", title:"Cách quyết định, rủi ro và kiểm toán được tách bạch", sub:"TUZOD Capital vận hành theo mô hình ba tuyến kiểm soát: người ra quyết định không bao giờ là người chấm điểm rủi ro, và một tuyến thứ ba độc lập kiểm tra cả hai." },
    intro:{ title:"Vì sao phải tách tuyến", text:"Quyết định đầu tư và đánh giá rủi ro của chính quyết định đó không bao giờ nên nằm trong tay cùng một người. Nguyên tắc thiết kế duy nhất này định hình toàn bộ tổ chức — xem đầy đủ tại trang Cơ cấu tổ chức." },
    lines:[
      { num:"TUYẾN 1", title:"Khối Đầu tư", desc:"Chịu trách nhiệm ra quyết định đầu tư và kết quả của quyết định đó.", points:["Nghiên cứu & phân tích","Quản lý danh mục","Phát triển cơ hội đầu tư"] },
      { num:"TUYẾN 2", title:"Rủi ro & Tuân thủ", desc:"Phản biện độc lập với Tuyến 1, trước và sau khi vốn được giải ngân.", points:["Quản trị rủi ro","Pháp chế & tuân thủ","An toàn thông tin"] },
      { num:"TUYẾN 3", title:"Kiểm toán Nội bộ", desc:"Báo cáo lên Ủy ban Kiểm toán và HĐQT; kiểm tra xem Tuyến 1-2 có vận hành đúng thiết kế hay không.", points:["Kiểm tra độc lập","Báo cáo chuyên môn lên HĐQT, không phải TGĐ","Báo cáo hành chính lên TGĐ"] }
    ],
    riskIntro:{ eyebrow:"KHUNG QUẢN TRỊ RỦI RO", title:"Cách chúng tôi đánh giá rủi ro", sub:"Thang điểm 1–5 thống nhất cho cả Khả năng và Tác động giúp các đánh giá có thể so sánh được giữa mọi khối." },
    riskScale:{ title:"Phương pháp chấm điểm", text:"Điểm = Khả năng × Tác động, mỗi yếu tố theo thang 1–5. Bốn mức kết quả: Thấp (1–3), Trung bình (4–7), Cao (8–14), Nghiêm trọng (15–25). Mọi rủi ro ở mức \"Nghiêm trọng\" bắt buộc có đối sách được HĐQT phê duyệt." },
    riskCategories:[
      { title:"Đầu tư & Thị trường", level:"critical", desc:"Rủi ro thị trường, tập trung danh mục, thanh khoản đầu tư và rủi ro đối tác/tín dụng." },
      { title:"Vận hành", level:"critical", desc:"Xử lý giao dịch, CNTT & an ninh mạng, gian lận nội bộ, và phụ thuộc nhân sự chủ chốt." },
      { title:"Pháp lý & Tuân thủ", level:"high", desc:"Rủi ro pháp lý-hợp đồng và tuân thủ quy định tại mọi thị trường công ty hoạt động." },
      { title:"Chiến lược, Danh tiếng & Tài chính doanh nghiệp", level:"high", desc:"Rủi ro danh tiếng và tình hình thanh khoản, vốn của chính công ty." }
    ],
    riskFoot:"Mỗi nhóm được rà soát tối thiểu 1 lần/năm, do Khối Rủi ro & Tuân thủ chủ trì."
  },
  structurePage:{
    hero:{ eyebrow:"CƠ CẤU TỔ CHỨC", title:"Sáu khối, một đường báo cáo về Tổng Giám đốc", sub:"Mô hình mục tiêu được xây dựng quanh một nguyên tắc không thể thỏa hiệp: người quyết định một khoản đầu tư không bao giờ là người chấm điểm rủi ro của chính khoản đầu tư đó." },
    governance:{ title:"Chuỗi quản trị", text:"ĐHĐCĐ → HĐQT (UB Đầu tư · UB Kiểm toán · UB Nhân sự-Lương thưởng) → Tổng Giám đốc. Ban Kiểm soát do ĐHĐCĐ bầu độc lập, giám sát song song với HĐQT. Kiểm toán Nội bộ báo cáo chuyên môn lên UB Kiểm toán/HĐQT, báo cáo hành chính lên TGĐ." },
    blocks:[
      { role:"Đầu tư", head:"Giám đốc Đầu tư (CIO)", desc:"Tuyến kiểm soát 1.", points:["Nghiên cứu & phân tích","Quản lý danh mục","Phát triển cơ hội đầu tư"] },
      { role:"Rủi ro & Tuân thủ", head:"Giám đốc Rủi ro (CRO)", desc:"Tuyến kiểm soát 2.", points:["Quản trị rủi ro","Pháp chế & tuân thủ","Bảo mật & an toàn dữ liệu"] },
      { role:"Tài chính", head:"Giám đốc Tài chính (CFO)", desc:"", points:["Kế toán","FP&A","Kiểm soát ngân sách"] },
      { role:"Vận hành & CNTT", head:"Giám đốc Vận hành (COO)", desc:"", points:["Vận hành / Back office","Hạ tầng công nghệ","An toàn thông tin"] },
      { role:"Nhân sự & Hành chính", head:"—", desc:"", points:["Tuyển dụng & đào tạo","Chính sách nhân sự","Hành chính chung"] },
      { role:"Kinh doanh & Quan hệ Nhà đầu tư", head:"—", desc:"", points:["Phát triển kinh doanh","Quan hệ nhà đầu tư (IR)","Marketing & truyền thông"] }
    ],
    note:"Đây là mô hình mục tiêu: có thể gộp khối ở giai đoạn dưới 25–30 nhân sự (ví dụ Vận hành và Tài chính dưới một COO/CFO kiêm nhiệm), nhưng ranh giới giữa Đầu tư và Rủi ro & Tuân thủ được giữ tách biệt ngay từ đầu."
  },
  contactPage:{
    hero:{ eyebrow:"LIÊN HỆ", title:"Kết nối với TUZOD Capital", sub:"Về quan hệ nhà đầu tư, hợp tác hoặc các câu hỏi chung, vui lòng liên hệ theo thông tin bên dưới." },
    form:{ name:"Họ và tên", email:"Email", subject:"Chủ đề", message:"Nội dung", submit:"Gửi liên hệ", success:"Cảm ơn bạn — chúng tôi đã nhận được nội dung và sẽ phản hồi sớm.", note:"Nội dung gửi qua form này được chuyển trực tiếp đến đội ngũ của chúng tôi một cách an toàn. Bạn cũng có thể liên hệ trực tiếp qua email bên trên.", error:"Đã có lỗi khi gửi — vui lòng thử lại, hoặc gửi email trực tiếp cho chúng tôi." },
    general:{ emailLabel:"Email", email:"contact@tuzod.capital", locationLabel:"Trụ sở", location:"Thành phố Hồ Chí Minh, Việt Nam", note:"Thông tin văn phòng chi tiết sẽ được cập nhật tại đây sau khi hoàn tất." }
  },
  privacyPage:{
    meta:{ updated:"Bản mẫu — cập nhật lần cuối 20/11/2026" },
    intro:"Trang này mô tả, dưới dạng bản mẫu, cách tuzod.capital dự kiến xử lý dữ liệu cá nhân. Nội dung chưa được luật sư rà soát và không nên dùng nguyên trạng trước khi website chính thức ra mắt.",
    sections:[
      { heading:"1. Phạm vi áp dụng", body:"Áp dụng cho người truy cập tuzod.capital và bất kỳ ai gửi thông tin qua form liên hệ." },
      { heading:"2. Thông tin thu thập", body:"Nội dung gửi qua form liên hệ (họ tên, email, chủ đề, nội dung) và dữ liệu kỹ thuật thông thường (địa chỉ IP, loại trình duyệt, trang đã xem) qua log web tiêu chuẩn." },
      { heading:"3. Mục đích sử dụng", body:"Để phản hồi yêu cầu, vận hành và cải thiện website, và tuân thủ nghĩa vụ pháp lý/quy định liên quan." },
      { heading:"4. Cookie", body:"Website lưu lựa chọn ngôn ngữ của bạn trong bộ nhớ cục bộ (local storage) của trình duyệt; bản này không dùng cookie quảng cáo hay theo dõi của bên thứ ba." },
      { heading:"5. Chia sẻ dữ liệu", body:"Chúng tôi không bán dữ liệu cá nhân. Dữ liệu có thể được chia sẻ với nhà cung cấp dịch vụ chỉ để vận hành website, hoặc khi pháp luật yêu cầu." },
      { heading:"6. Lưu trữ", body:"Dữ liệu từ form liên hệ chỉ được lưu trong thời gian cần thiết để xử lý yêu cầu, trừ khi pháp luật yêu cầu thời hạn dài hơn." },
      { heading:"7. Quyền của bạn", body:"Theo quy định pháp luật hiện hành (bao gồm Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân), bạn có quyền yêu cầu truy cập, chỉnh sửa hoặc xóa dữ liệu của mình qua email contact@tuzod.capital." },
      { heading:"8. Người dùng ở nước ngoài", body:"Nếu truy cập website từ ngoài Việt Nam, dữ liệu của bạn có thể được xử lý tại Việt Nam; việc sử dụng website đồng nghĩa bạn đồng ý với việc chuyển dữ liệu này." },
      { heading:"9. Thay đổi chính sách", body:"Chúng tôi có thể cập nhật trang này; ngày \"cập nhật lần cuối\" ở trên sẽ thay đổi tương ứng." }
    ]
  },
  termsPage:{
    meta:{ updated:"Bản mẫu — cập nhật lần cuối 20/11/2026" },
    intro:"Trang này là bản mẫu, không cấu thành tư vấn pháp lý hay đầu tư, và cần được luật sư rà soát trước khi website chính thức ra mắt.",
    sections:[
      { heading:"1. Không phải lời chào mời hay tư vấn", body:"Không nội dung nào trên website này là lời chào mời mua/bán bất kỳ chứng khoán nào, hay tư vấn đầu tư, pháp lý, thuế. Vui lòng tham khảo ý kiến chuyên gia tư vấn trước khi ra quyết định tài chính." },
      { heading:"2. Chấp nhận điều khoản", body:"Việc sử dụng website đồng nghĩa bạn đồng ý với các điều khoản này. Nếu không đồng ý, vui lòng không sử dụng website." },
      { heading:"3. Sở hữu trí tuệ", body:"Toàn bộ nội dung, logo và nhãn hiệu trên website thuộc về TUZOD Capital trừ khi có ghi chú khác, không được sao chép khi chưa có sự cho phép." },
      { heading:"4. Phạm vi sử dụng cho phép", body:"Bạn chỉ được truy cập website cho mục đích tham khảo thông tin cá nhân, phi thương mại." },
      { heading:"5. Tuyên bố dự báo", body:"Mọi tuyên bố mang tính dự báo trên website chỉ phản ánh quan điểm tại thời điểm hiện tại và tiềm ẩn rủi ro, bất định; kết quả thực tế có thể khác biệt đáng kể." },
      { heading:"6. Không bảo đảm", body:"Website được cung cấp \"nguyên trạng\", không có bất kỳ bảo đảm nào, rõ ràng hay ngụ ý." },
      { heading:"7. Giới hạn trách nhiệm", body:"Trong phạm vi pháp luật cho phép, TUZOD Capital không chịu trách nhiệm cho bất kỳ thiệt hại nào phát sinh từ việc sử dụng website." },
      { heading:"8. Luật áp dụng", body:"Các điều khoản này được điều chỉnh bởi pháp luật Việt Nam." },
      { heading:"9. Thay đổi điều khoản", body:"Chúng tôi có thể cập nhật các điều khoản này; việc tiếp tục sử dụng sau khi thay đổi đồng nghĩa bạn chấp nhận điều khoản mới." }
    ]
  },
  chatbot:{
    title:"Trợ lý TUZOD", greeting:"Xin chào — mình có thể trả lời nhanh các câu hỏi về TUZOD Capital: tầm nhìn, mô hình quản trị, cơ cấu tổ chức hoặc cách liên hệ. Chọn một chủ đề bên dưới, hoặc gõ câu hỏi của bạn.",
    placeholder:"Nhập câu hỏi…", fallback:"Mình chưa có câu trả lời cho nội dung này — vui lòng liên hệ trực tiếp qua contact@tuzod.capital, đội ngũ sẽ phản hồi sớm.",
    topics:[
      { label:"Về TUZOD", key:"about", keywords:["về","giới thiệu","tầm nhìn","sứ mệnh","công ty"] },
      { label:"Quản trị & rủi ro", key:"model", keywords:["quản trị","rủi ro","mô hình","tuyến","tuân thủ"] },
      { label:"Cơ cấu tổ chức", key:"structure", keywords:["cơ cấu","tổ chức","đội ngũ","khối","tổng giám đốc"] },
      { label:"Giá trị cốt lõi", key:"values", keywords:["giá trị","văn hóa","chính trực"] },
      { label:"Liên hệ", key:"contact", keywords:["liên hệ","email","văn phòng"] },
      { label:"Quyền riêng tư", key:"privacy", keywords:["riêng tư","dữ liệu","cookie"] }
    ],
    answers:{
      about:"Tầm nhìn của TUZOD Capital là trở thành công ty quản lý vốn được tin cậy hàng đầu tại Việt Nam nhờ kỷ luật đầu tư và minh bạch. Xem đầy đủ tầm nhìn/sứ mệnh tại trang Về chúng tôi.",
      model:"Chúng tôi vận hành theo mô hình ba tuyến kiểm soát: Đầu tư ra quyết định, Rủi ro & Tuân thủ phản biện độc lập, Kiểm toán Nội bộ kiểm tra cả hai. Chi tiết tại trang Quản trị & Rủi ro.",
      structure:"Sáu khối báo cáo về Tổng Giám đốc: Đầu tư, Rủi ro & Tuân thủ, Tài chính, Vận hành & CNTT, Nhân sự & Hành chính, Kinh doanh & Quan hệ Nhà đầu tư. Xem sơ đồ đầy đủ tại trang Cơ cấu tổ chức.",
      values:"Năm giá trị cốt lõi dẫn dắt chúng tôi: Chính trực, Kỷ luật, Minh bạch, Đồng hành và Vươn tầm. Chi tiết tại trang Về chúng tôi.",
      contact:"Liên hệ qua contact@tuzod.capital, hoặc dùng form tại trang Liên hệ.",
      privacy:"Xem trang Chính sách Quyền riêng tư để biết cách website xử lý dữ liệu của bạn."
    }
  },
  footer:{ tagline:"Kỷ luật đầu tư. Quản trị có hệ thống.", disclaimer:"Website đang trong giai đoạn hoàn thiện. Số liệu và thông tin văn phòng sẽ được chốt trước khi ra mắt chính thức.", colExplore:"Khám phá", colLegal:"Pháp lý", colContact:"Liên hệ", copyright:"© 2026 TUZOD Capital. Bảo lưu mọi quyền." }
},

/* ============================== 中文 (简体) ============================== */
zh: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"纪律资本，系统治理。" },
  nav:{ home:"首页", about:"关于我们", model:"治理与风险", structure:"组织架构", contact:"联系我们", menu:"菜单", language:"语言" },
  home:{
    hero:{ kicker:"资产管理 · 系统化风险治理", title:"财务自主，系统化运营。",
      sub:"TUZOD Capital 通过有纪律、系统化的投资流程为投资者创造并保全价值——决策者与风险控制者始终严格分离。",
      ctaPrimary:"了解我们的治理模式", ctaSecondary:"联系我们" },
    stats:{ items:[ {num:"3",label:"道防线"}, {num:"5",label:"项核心价值观"}, {num:"6",label:"个职能板块"}, {num:"12",label:"类受监控风险"} ] },
    modelPreview:{ eyebrow:"我们如何被治理", title:"三道防线治理模型", sub:"每一项投资决策都由独立的风险部门复核，每一道防线都接受内部审计的再评估。",
      cards:[
        { num:"第一道", title:"投资板块", desc:"研究、投资组合管理与项目开发——负责做出投资决策并对结果负责。" },
        { num:"第二道", title:"风险与合规", desc:"独立的风险监督、法务合规与信息安全——在资金投放前后对第一道防线进行制衡。" },
        { num:"第三道", title:"内部审计", desc:"向审计委员会和董事会报告，核查第一、二道防线是否按设计有效运作。" }
      ] },
    valuesPreview:{ eyebrow:"我们的理念", title:"五项核心价值观", sub:"行为准则，而非口号——贯穿于招聘、绩效评估和日常投资决策。",
      items:[
        { title:"诚信", desc:"对投资者、同事和自己坦诚,即便短期内代价不小。" },
        { title:"纪律", desc:"遵循既定流程,绝不让市场情绪左右投资决策。" },
        { title:"透明", desc:"公开决策依据与相关风险,不隐瞒不利信息。" },
        { title:"共赢", desc:"投资者利益与公司利益长期一致,而非着眼下一季度。" },
        { title:"进取", desc:"持续提升分析、技术与治理能力,跟上不断变化的资本市场。" }
      ] },
    cta:{ title:"想了解完整的治理架构？", sub:"查看决策、风险监督与审计如何在结构上保持独立。", primary:"查看组织架构", secondary:"立即联系" },
    quickLinks: { eyebrow:"由此开始", title:"四个入口", items:["我们的愿景、使命，以及贯穿每一项决策的五大核心价值观。", "三道防线模型，确保决策者与风险监督者始终分离。", "六大职能部门，统一向首席执行官汇报。", "联系我们的团队，获取投资者关系或一般咨询支持。"] },
    faq: { eyebrow:"快速解答", title:"常见问题解答", sub:"以下解答与我们聊天机器人提供的回答相同——点击展开，或打开聊天窗口咨询更具体的问题。" }
  },
  aboutPage:{
    hero:{ eyebrow:"关于 TUZOD CAPITAL", title:"愿景、使命与价值观", sub:"三句简短的宣言塑造了我们的每一个决策——从如何挑选一项投资，到如何对待投资者、合作伙伴和我们自己的团队。" },
    vision:{ eyebrow:"愿景", title:"我们的目标", text:"凭借投资纪律和每一项决策的透明度，成为越南最受信赖的资产管理公司——在这里，投资者的增长始终与稳健的风险治理并行。" },
    mission:{ eyebrow:"使命", title:"我们的工作", text:"通过系统化的投资流程，明确区分决策者与风险控制者，为投资者创造并保全资产价值，同时不断提升治理能力以适应不断变化的资本市场。" },
    name:{ eyebrow:"TUZOD 的含义", title:"名字背后的故事", intro:"在 tuzod.capital 与 tuzod.com 两个域名同时可注册——在高度饱和的域名市场中实属罕见——之后，我们有意地选择了 TUZOD 这个名字。",
      pillars:[
        { word:"TU — 自主", text:"取自“Tự chủ”(自主)：财务独立与自主决策的能力——属于公司，也属于信任我们的投资者。" },
        { word:"ZOD — 体系", text:"让人联想到“zone/code”：一个有边界、按规则运行的体系——支撑每一项决策的纪律与结构。" }
      ], slogan:"纪律资本，系统治理。" },
    values:{ eyebrow:"核心价值观", title:"我们对自己设定的五项标准", sub:"贯穿于招聘、绩效评估和投资决策——而不是挂在墙上被遗忘的口号。",
      items:[
        { title:"诚信", desc:"对投资者、同事和自己坦诚,即便短期内代价不小。" },
        { title:"纪律", desc:"遵循既定流程,绝不让市场情绪左右投资决策。" },
        { title:"透明", desc:"公开决策依据与相关风险,不隐瞒不利信息。" },
        { title:"共赢", desc:"投资者利益与公司利益长期一致,而非着眼下一季度。" },
        { title:"进取", desc:"持续提升分析、技术与治理能力,跟上不断变化的资本市场。" }
      ] },
    culture:{ eyebrow:"企业文化", title:"我们的工作方式", text:"企业文化将上述五项核心价值观转化为日常行为,而非墙上的标语。",
      points:[ "主人翁精神——每位成员对结果负责,而不只是完成任务。", "以能力和直接反馈为导向,而非论资排辈。", "投资、风险、财务与运营各部门之间的协作是必须的,而非可选项。", "可持续的工作节奏——长久的职业生涯胜过短暂的透支。" ] }
  },
  modelPage:{
    hero:{ eyebrow:"治理与风险", title:"决策、风险与审计如何保持独立", sub:"TUZOD Capital 建立在三道防线模型之上：做决策的人绝不会是评估风险的人，第三道独立防线对两者进行核查。" },
    intro:{ title:"为什么要分离防线", text:"投资决策与对该决策风险的判断绝不应由同一人承担。这一设计原则塑造了我们整个组织——详见组织架构页面。" },
    lines:[
      { num:"第一道", title:"投资板块", desc:"负责投资决策及其结果。", points:["研究与分析","投资组合管理","项目开发"] },
      { num:"第二道", title:"风险与合规", desc:"在资金投放前后独立制衡第一道防线。", points:["风险管理","法务与合规","信息安全"] },
      { num:"第三道", title:"内部审计", desc:"向审计委员会和董事会报告；核查第一、二道防线是否按设计运作。", points:["独立核查","专业报告线归董事会,而非总经理","行政上归总经理管理"] }
    ],
    riskIntro:{ eyebrow:"风险管理框架", title:"我们如何评估风险", sub:"统一的1–5级评分体系用于可能性与影响,使各部门之间的判断具有可比性。" },
    riskScale:{ title:"评分方法", text:"风险分值 = 可能性 × 影响,两者均采用1–5级评分。得出四个等级：低(1–3)、中(4–7)、高(8–14)、严重(15–25)。所有“严重”级风险必须有经董事会批准的应对方案。" },
    riskCategories:[
      { title:"投资与市场", level:"critical", desc:"市场风险、投资组合集中度、投资流动性及交易对手/信用风险。" },
      { title:"运营", level:"critical", desc:"交易处理、信息技术与网络安全、内部舞弊及关键人员依赖风险。" },
      { title:"法律与合规", level:"high", desc:"合同与法律风险,以及在各运营市场的监管合规。" },
      { title:"战略、声誉与企业财务", level:"high", desc:"声誉风险,以及公司自身的流动性与资本状况。" }
    ], riskFoot:"每个类别每年至少复核一次,由风险与合规板块牵头。"
  },
  structurePage:{
    hero:{ eyebrow:"组织架构", title:"六大板块，统一向总经理汇报", sub:"围绕一项不可妥协的原则建立的目标运营模型：决定一项投资的人，绝不会是评估该投资风险的人。" },
    governance:{ title:"治理链条", text:"股东大会 → 董事会（投资委员会 · 审计委员会 · 提名与薪酬委员会）→ 总经理。监事会由股东大会独立选举产生,与董事会并行监督。内部审计在专业上向审计委员会/董事会报告,行政上向总经理报告。" },
    blocks:[
      { role:"投资", head:"首席投资官 (CIO)", desc:"第一道防线。", points:["研究与分析","投资组合管理","投资机会开发"] },
      { role:"风险与合规", head:"首席风险官 (CRO)", desc:"第二道防线。", points:["风险管理","法务与合规","信息安全"] },
      { role:"财务", head:"首席财务官 (CFO)", desc:"", points:["会计","财务规划与分析","预算控制"] },
      { role:"运营与信息技术", head:"首席运营官 (COO)", desc:"", points:["运营 / 后台","技术基础设施","信息安全运维"] },
      { role:"人力资源与行政", head:"—", desc:"", points:["招聘与培训","人力资源政策","综合行政"] },
      { role:"业务拓展与投资者关系", head:"—", desc:"", points:["业务拓展","投资者关系","市场营销与传播"] }
    ], note:"这是目标模型：在人员规模约25–30人以下时,部分板块可合并(例如运营与财务由一位COO/CFO兼管),但投资与风险合规之间的边界从一开始就必须保持独立。"
  },
  contactPage:{
    hero:{ eyebrow:"联系我们", title:"与 TUZOD Capital 取得联系", sub:"如有投资者关系、合作或一般性咨询,请通过以下方式联系我们。" },
    form:{ name:"姓名", email:"邮箱", subject:"主题", message:"留言内容", submit:"发送留言", success:"感谢您——我们已收到您的留言,会尽快回复。", note:"通过此安全表单提交的内容将直接发送给我们的团队。您也可以直接通过上方邮箱联系我们。", error:"发送时出现问题——请重试,或直接发送邮件联系我们。" },
    general:{ emailLabel:"邮箱", email:"contact@tuzod.capital", locationLabel:"总部所在地", location:"越南，胡志明市", note:"详细办公地址信息将在确定后在此更新。" }
  },
  privacyPage:{ meta:{ updated:"模板版本 — 最后编辑于 2026年11月20日" },
    intro:"本页面以模板形式说明 tuzod.capital 将如何处理个人数据。内容尚未经过专业法律审核,正式上线前不应直接采用。",
    sections:[
      { heading:"1. 适用范围", body:"适用于访问 tuzod.capital 的访客,以及通过联系表单提交信息的任何人。" },
      { heading:"2. 我们收集的信息", body:"联系表单提交的信息(姓名、邮箱、主题、内容)以及通过常规网络日志获取的技术数据(IP地址、浏览器类型、访问页面)。" },
      { heading:"3. 使用目的", body:"用于回应咨询、运营和改进网站,以及履行相关法律法规义务。" },
      { heading:"4. Cookie", body:"网站将您的语言偏好保存在浏览器本地存储中;本版本不使用第三方广告或追踪类 Cookie。" },
      { heading:"5. 信息共享", body:"我们不会出售个人数据。数据可能仅出于运营网站的目的与服务提供商共享,或根据法律要求共享。" },
      { heading:"6. 数据保留", body:"联系表单数据仅在处理咨询所需的时间内保留,法律另有要求的除外。" },
      { heading:"7. 您的权利", body:"根据适用法律(包括越南关于个人数据保护的第13/2023/ND-CP号法令),您可致信 contact@tuzod.capital 申请访问、更正或删除您的数据。" },
      { heading:"8. 境外访客", body:"若您从越南境外访问本网站,您的数据可能在越南境内处理;使用本网站即表示您同意此类数据传输。" },
      { heading:"9. 政策变更", body:"我们可能更新本页面;上方的“最后编辑”日期将相应变更。" }
    ] },
  termsPage:{ meta:{ updated:"模板版本 — 最后编辑于 2026年11月20日" },
    intro:"本页面为模板,不构成法律或投资建议,网站正式上线前须经专业法律顾问审核。",
    sections:[
      { heading:"1. 非要约、非建议", body:"本网站任何内容均不构成购买或出售任何证券的要约或招揽,也不构成投资、法律或税务建议。请在做出任何财务决策前咨询您自己的顾问。" },
      { heading:"2. 条款接受", body:"使用本网站即表示您同意本条款。如不同意,请勿使用本网站。" },
      { heading:"3. 知识产权", body:"除另有说明外,本网站所有内容、标志及商标均归 TUZOD Capital 所有,未经许可不得转载。" },
      { heading:"4. 允许的使用方式", body:"您仅可出于个人、非商业性信息查阅目的浏览本网站。" },
      { heading:"5. 前瞻性陈述", body:"本网站中任何前瞻性陈述仅反映当前观点,涉及风险与不确定性;实际结果可能存在重大差异。" },
      { heading:"6. 不作担保", body:"本网站按“现状”提供,不作任何明示或暗示的担保。" },
      { heading:"7. 责任限制", body:"在法律允许的最大范围内,TUZOD Capital 不对因使用本网站而产生的任何损害承担责任。" },
      { heading:"8. 适用法律", body:"本条款受越南法律管辖。" },
      { heading:"9. 条款变更", body:"我们可能更新本条款;变更后继续使用即视为接受新条款。" }
    ] },
  chatbot:{ title:"TUZOD 智能助手", greeting:"您好——我可以快速解答关于 TUZOD Capital 的问题：愿景、治理模式、组织架构或联系方式。请选择下方话题,或直接输入您的问题。",
    placeholder:"请输入问题…", fallback:"我暂时无法回答这个问题——请直接联系 contact@tuzod.capital,我们的团队会尽快跟进。",
    topics:[
      { label:"关于 TUZOD", key:"about", keywords:["关于","介绍","愿景","使命","公司"] },
      { label:"治理与风险", key:"model", keywords:["治理","风险","模型","防线","合规"] },
      { label:"组织架构", key:"structure", keywords:["架构","组织","团队","板块","总经理"] },
      { label:"核心价值观", key:"values", keywords:["价值观","文化","诚信"] },
      { label:"联系我们", key:"contact", keywords:["联系","邮箱","办公室"] },
      { label:"隐私政策", key:"privacy", keywords:["隐私","数据","cookie"] }
    ],
    answers:{
      about:"TUZOD Capital 的愿景是凭借投资纪律和透明度,成为越南最受信赖的资产管理公司。完整的愿景与使命请见“关于我们”页面。",
      model:"我们采用三道防线模型：投资板块做决策,风险与合规板块独立制衡,内部审计核查两者。详情见“治理与风险”页面。",
      structure:"六大板块向总经理汇报：投资、风险与合规、财务、运营与信息技术、人力资源与行政、业务拓展与投资者关系。完整架构见“组织架构”页面。",
      values:"五项核心价值观指引我们：诚信、纪律、透明、共赢与进取。详情见“关于我们”页面。",
      contact:"请通过 contact@tuzod.capital 联系我们,或使用“联系我们”页面的表单。",
      privacy:"请查看隐私政策页面,了解本网站如何处理您的数据。"
    } },
  footer:{ tagline:"纪律资本，系统治理。", disclaimer:"本网站仍在完善阶段。相关数据与办公地址信息将在正式发布前确定。", colExplore:"探索", colLegal:"法律", colContact:"联系方式", copyright:"© 2026 TUZOD Capital. 保留所有权利。" }
},

/* ============================== ITALIANO ============================== */
it: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"Capitale disciplinato. Governance sistematica." },
  nav:{ home:"Home", about:"Chi siamo", model:"Governance e Rischio", structure:"Struttura", contact:"Contatti", menu:"Menu", language:"Lingua" },
  home:{
    hero:{ kicker:"GESTIONE DEL CAPITALE · GOVERNANCE SISTEMATICA DEL RISCHIO", title:"Autonomia finanziaria, costruita su un sistema.",
      sub:"TUZOD Capital costruisce e preserva il valore degli investitori attraverso un processo d'investimento disciplinato e sistematico, in cui chi decide e chi controlla il rischio restano sempre separati.",
      ctaPrimary:"Scopri il nostro modello di governance", ctaSecondary:"Contattaci" },
    stats:{ items:[ {num:"3",label:"Linee di difesa"}, {num:"5",label:"Valori fondamentali"}, {num:"6",label:"Divisioni funzionali"}, {num:"12",label:"Categorie di rischio monitorate"} ] },
    modelPreview:{ eyebrow:"COME SIAMO GOVERNATI", title:"Un modello a tre linee di difesa", sub:"Ogni decisione d'investimento è verificata da una funzione di rischio separata, e ogni controllo è riesaminato da una revisione interna indipendente.",
      cards:[
        { num:"LINEA 1", title:"Investimenti", desc:"Ricerca, gestione del portafoglio e sviluppo di opportunità — la divisione che decide e risponde dei risultati." },
        { num:"LINEA 2", title:"Rischio e Compliance", desc:"Supervisione indipendente del rischio, legale/compliance e sicurezza informativa — sfida la Linea 1 prima e dopo l'impegno di capitale." },
        { num:"LINEA 3", title:"Revisione Interna", desc:"Riporta al Comitato di Revisione e al CdA, verificando che le Linee 1 e 2 funzionino davvero come previsto." }
      ] },
    valuesPreview:{ eyebrow:"I NOSTRI PRINCIPI", title:"Cinque valori fondamentali", sub:"Standard di comportamento, non slogan — applicati nelle assunzioni, nelle valutazioni e nelle decisioni quotidiane.",
      items:[
        { title:"Integrità", desc:"Onesti con investitori, colleghi e noi stessi, anche quando costa nel breve termine." },
        { title:"Disciplina", desc:"Seguire il processo concordato, senza lasciare che l'emotività di mercato guidi le decisioni." },
        { title:"Trasparenza", desc:"Comunicare le basi delle decisioni e i rischi coinvolti, senza nascondere informazioni sfavorevoli." },
        { title:"Partnership", desc:"Gli interessi degli investitori e i nostri sono allineati nel lungo periodo, non nel prossimo trimestre." },
        { title:"Crescita continua", desc:"Aggiornare costantemente analisi, tecnologia e governance per stare al passo con il mercato." }
      ] },
    cta:{ title:"Vuoi il quadro completo della governance?", sub:"Scopri come decisione, controllo del rischio e revisione restano strutturalmente separati.", primary:"Vedi la struttura organizzativa", secondary:"Contattaci" },
    quickLinks: { eyebrow:"DA DOVE PARTIRE", title:"Quattro punti di partenza", items:["La nostra visione, missione e i cinque valori alla base di ogni decisione.", "Il modello delle tre linee di difesa che mantiene separati chi decide e chi valuta il rischio.", "Sei divisioni funzionali, un'unica linea di riporto al CEO.", "Contatta il nostro team per relazioni con gli investitori o richieste generali."] },
    faq: { eyebrow:"RISPOSTE RAPIDE", title:"Domande frequenti", sub:"Le stesse risposte fornite dal nostro chatbot — espandi una domanda qui sotto, oppure apri la chat per qualcosa di più specifico." }
  },
  aboutPage:{
    hero:{ eyebrow:"CHI È TUZOD CAPITAL", title:"Visione, missione e i valori che le sostengono", sub:"Tre brevi dichiarazioni guidano ogni nostra decisione — dalla scelta di un investimento al modo in cui trattiamo investitori, partner e il nostro team." },
    vision:{ eyebrow:"VISIONE", title:"Dove vogliamo arrivare", text:"Diventare la società di gestione del capitale più affidabile del Vietnam grazie alla disciplina d'investimento e alla trasparenza in ogni decisione — dove la crescita degli investitori procede sempre insieme a una solida governance del rischio." },
    mission:{ eyebrow:"MISSIONE", title:"Cosa facciamo", text:"Costruiamo e preserviamo il valore per gli investitori attraverso un processo d'investimento sistematico che separa chiaramente chi decide da chi controlla il rischio, rafforzando costantemente la nostra governance per adattarci a un mercato dei capitali in continua evoluzione." },
    name:{ eyebrow:"IL SIGNIFICATO DI TUZOD", title:"La storia dietro al nome", intro:"TUZOD è stato scelto con cura, dopo che sia tuzod.capital sia tuzod.com risultavano entrambi disponibili — una rarità in un mercato di domini ormai saturo.",
      pillars:[
        { word:"TU — Autonomia", text:"Da \"Tự chủ\": indipendenza finanziaria e capacità di autodeterminazione — per l'azienda e per gli investitori che le danno fiducia." },
        { word:"ZOD — Sistema", text:"Evoca \"zone/code\": un sistema delimitato e basato su regole — la disciplina e la struttura dietro ogni decisione." }
      ], slogan:"Capitale disciplinato. Governance sistematica." },
    values:{ eyebrow:"VALORI FONDAMENTALI", title:"Cinque standard a cui ci atteniamo", sub:"Applicati nelle assunzioni, nelle valutazioni e nelle decisioni d'investimento — non uno slogan appeso al muro e dimenticato.",
      items:[
        { title:"Integrità", desc:"Onesti con investitori, colleghi e noi stessi, anche quando costa nel breve termine." },
        { title:"Disciplina", desc:"Seguire il processo concordato, senza lasciare che l'emotività di mercato guidi le decisioni." },
        { title:"Trasparenza", desc:"Comunicare le basi delle decisioni e i rischi coinvolti, senza nascondere informazioni sfavorevoli." },
        { title:"Partnership", desc:"Gli interessi degli investitori e i nostri sono allineati nel lungo periodo, non nel prossimo trimestre." },
        { title:"Crescita continua", desc:"Aggiornare costantemente analisi, tecnologia e governance per stare al passo con il mercato." }
      ] },
    culture:{ eyebrow:"CULTURA", title:"Come lavoriamo", text:"La nostra cultura trasforma i cinque valori in comportamenti quotidiani, non in poster appesi al muro.",
      points:[ "Ownership — ogni persona risponde dei risultati, non solo dei compiti.", "Merito e feedback diretto, non gerarchia o anzianità.", "La collaborazione tra Investimenti, Rischio, Finanza e Operations è richiesta, non facoltativa.", "Un ritmo di lavoro sostenibile — una carriera lunga vale più di un burnout." ] }
  },
  modelPage:{
    hero:{ eyebrow:"GOVERNANCE E RISCHIO", title:"Come decisione, rischio e revisione restano separati", sub:"TUZOD Capital si basa su un modello a tre linee di difesa: chi decide non è mai chi valuta il rischio, e una terza linea indipendente controlla entrambi." },
    intro:{ title:"Perché separare le linee", text:"Una decisione d'investimento e il giudizio sul suo rischio non dovrebbero mai appartenere alla stessa persona. Questa singola regola di design plasma tutta la nostra organizzazione — vedi la pagina Struttura per il dettaglio completo." },
    lines:[
      { num:"LINEA 1", title:"Investimenti", desc:"Responsabile della decisione d'investimento e del suo esito.", points:["Ricerca e analisi","Gestione del portafoglio","Origination di opportunità"] },
      { num:"LINEA 2", title:"Rischio e Compliance", desc:"Sfida in modo indipendente la Linea 1, prima e dopo l'impegno di capitale.", points:["Gestione del rischio","Legale e compliance","Sicurezza informativa"] },
      { num:"LINEA 3", title:"Revisione Interna", desc:"Riporta al Comitato di Revisione e al CdA; verifica che le Linee 1–2 funzionino come previsto.", points:["Verifica indipendente","Riporto professionale al CdA, non al CEO","Riporto amministrativo al CEO"] }
    ],
    riskIntro:{ eyebrow:"FRAMEWORK DI RISCHIO", title:"Come valutiamo il rischio", sub:"Una scala 1–5 coerente per probabilità e impatto rende i giudizi comparabili tra tutte le divisioni." },
    riskScale:{ title:"Metodo di valutazione", text:"Punteggio = Probabilità × Impatto, su scala 1–5 ciascuno. Quattro fasce risultanti: Basso (1–3), Medio (4–7), Alto (8–14), Critico (15–25). Ogni rischio \"Critico\" richiede un piano di mitigazione approvato dal CdA." },
    riskCategories:[
      { title:"Investimenti e Mercato", level:"critical", desc:"Rischio di mercato, concentrazione del portafoglio, liquidità d'investimento ed esposizione di controparte/credito." },
      { title:"Operativo", level:"critical", desc:"Elaborazione delle transazioni, IT e cybersecurity, frode interna e dipendenza da figure chiave." },
      { title:"Legale e Compliance", level:"high", desc:"Esposizione contrattuale e legale, e compliance regolamentare in ogni giurisdizione in cui operiamo." },
      { title:"Strategico, Reputazionale e Finanza Aziendale", level:"high", desc:"Rischio reputazionale e la posizione di liquidità e capitale della società stessa." }
    ], riskFoot:"Ogni categoria viene riesaminata almeno una volta all'anno, a cura della divisione Rischio e Compliance."
  },
  structurePage:{
    hero:{ eyebrow:"STRUTTURA ORGANIZZATIVA", title:"Sei divisioni, un'unica linea di riporto al CEO", sub:"Un modello operativo target costruito attorno a una regola non negoziabile: chi decide un investimento non è mai chi ne valuta il rischio." },
    governance:{ title:"Catena di governance", text:"Assemblea degli Azionisti → Consiglio di Amministrazione (Comitato Investimenti · Comitato di Revisione · Comitato Nomine e Remunerazione) → CEO. Il Collegio Sindacale è eletto in modo indipendente dagli azionisti e vigila in parallelo al CdA. La Revisione Interna riporta professionalmente al Comitato di Revisione/CdA e amministrativamente al CEO." },
    blocks:[
      { role:"Investimenti", head:"Chief Investment Officer", desc:"Linea di difesa 1.", points:["Ricerca e analisi","Gestione del portafoglio","Sviluppo opportunità d'investimento"] },
      { role:"Rischio e Compliance", head:"Chief Risk Officer", desc:"Linea di difesa 2.", points:["Gestione del rischio","Legale e compliance","Sicurezza informativa"] },
      { role:"Finanza", head:"Chief Financial Officer", desc:"", points:["Contabilità","FP&A","Controllo di budget"] },
      { role:"Operations e IT", head:"Chief Operating Officer", desc:"", points:["Operations / back office","Infrastruttura tecnologica","Sicurezza informativa operativa"] },
      { role:"Persone e Amministrazione", head:"—", desc:"", points:["Recruiting e formazione","Politiche HR","Amministrazione generale"] },
      { role:"Business e Investor Relations", head:"—", desc:"", points:["Sviluppo commerciale","Investor relations","Marketing e comunicazione"] }
    ], note:"È un modello target: le divisioni possono essere accorpate sotto i 25–30 dipendenti circa (es. Operations e Finanza sotto un unico COO/CFO), ma il confine tra Investimenti e Rischio & Compliance resta separato fin dall'inizio."
  },
  contactPage:{
    hero:{ eyebrow:"CONTATTI", title:"Parla con TUZOD Capital", sub:"Per investor relations, partnership o informazioni generali, contattaci qui sotto." },
    form:{ name:"Nome completo", email:"Email", subject:"Oggetto", message:"Messaggio", submit:"Invia messaggio", success:"Grazie — il tuo messaggio è stato ricevuto. Ti risponderemo a breve.", note:"I messaggi inviati tramite questo modulo sicuro arrivano direttamente al nostro team. Puoi anche contattarci direttamente all'indirizzo email indicato sopra.", error:"Si è verificato un problema nell'invio del messaggio — riprova, oppure scrivici direttamente via email." },
    general:{ emailLabel:"Email", email:"contact@tuzod.capital", locationLabel:"Sede", location:"Ho Chi Minh City, Vietnam", note:"Le informazioni dettagliate sull'ufficio saranno pubblicate qui una volta definite." }
  },
  privacyPage:{ meta:{ updated:"Modello — ultima modifica 20 nov 2026" },
    intro:"Questa pagina descrive, in forma di modello, come tuzod.capital tratterebbe i dati personali. Non è ancora stata revisionata da un legale qualificato e non va utilizzata così com'è prima della pubblicazione del sito definitivo.",
    sections:[
      { heading:"1. Ambito di applicazione", body:"Si applica ai visitatori di tuzod.capital e a chiunque invii informazioni tramite il modulo di contatto." },
      { heading:"2. Dati raccolti", body:"Dati inviati tramite il modulo di contatto (nome, email, oggetto, messaggio) e dati tecnici standard (indirizzo IP, tipo di browser, pagine visitate) tramite i normali log web." },
      { heading:"3. Finalità del trattamento", body:"Rispondere alle richieste, gestire e migliorare il sito, e adempiere agli obblighi legali/normativi." },
      { heading:"4. Cookie", body:"Il sito salva la preferenza linguistica nell'archiviazione locale del browser; questa versione non utilizza cookie pubblicitari o di tracciamento di terze parti." },
      { heading:"5. Condivisione", body:"Non vendiamo dati personali. Possono essere condivisi con fornitori di servizi strettamente per la gestione del sito, o se richiesto dalla legge." },
      { heading:"6. Conservazione", body:"I dati del modulo di contatto sono conservati solo per il tempo necessario a gestire la richiesta, salvo termini più lunghi previsti dalla legge." },
      { heading:"7. I tuoi diritti", body:"In base alla normativa applicabile (incluso il Decreto 13/2023/ND-CP del Vietnam sulla protezione dei dati personali), puoi richiedere accesso, correzione o cancellazione dei tuoi dati scrivendo a contact@tuzod.capital." },
      { heading:"8. Visitatori internazionali", body:"Se accedi al sito dall'estero, i tuoi dati potrebbero essere trattati in Vietnam; usando il sito acconsenti a tale trasferimento." },
      { heading:"9. Modifiche a questa informativa", body:"Potremmo aggiornare questa pagina; la data di \"ultima modifica\" sopra indicata cambierà di conseguenza." }
    ] },
  termsPage:{ meta:{ updated:"Modello — ultima modifica 20 nov 2026" },
    intro:"Questa pagina è un modello e non costituisce consulenza legale o d'investimento. Deve essere revisionata da un legale qualificato prima della pubblicazione del sito.",
    sections:[
      { heading:"1. Nessuna offerta, nessuna consulenza", body:"Nulla su questo sito costituisce un'offerta o sollecitazione all'acquisto o vendita di strumenti finanziari, né consulenza d'investimento, legale o fiscale. Consulta i tuoi consulenti prima di ogni decisione finanziaria." },
      { heading:"2. Accettazione dei termini", body:"Utilizzando questo sito accetti questi termini. In caso di disaccordo, ti preghiamo di non utilizzare il sito." },
      { heading:"3. Proprietà intellettuale", body:"Tutti i contenuti, loghi e marchi di questo sito appartengono a TUZOD Capital salvo diversa indicazione, e non possono essere riprodotti senza autorizzazione." },
      { heading:"4. Uso consentito", body:"Puoi navigare il sito solo per finalità informative personali e non commerciali." },
      { heading:"5. Dichiarazioni previsionali", body:"Qualsiasi dichiarazione previsionale su questo sito riflette solo le opinioni attuali e comporta rischi e incertezze; i risultati effettivi potrebbero differire significativamente." },
      { heading:"6. Nessuna garanzia", body:"Il sito è fornito \"così com'è\" senza garanzie di alcun tipo, esplicite o implicite." },
      { heading:"7. Limitazione di responsabilità", body:"Nei limiti massimi consentiti dalla legge, TUZOD Capital non è responsabile per eventuali danni derivanti dall'uso del sito." },
      { heading:"8. Legge applicabile", body:"Questi termini sono regolati dalla legge vietnamita." },
      { heading:"9. Modifiche ai termini", body:"Potremmo aggiornare questi termini; l'uso continuato dopo una modifica costituisce accettazione." }
    ] },
  chatbot:{ title:"Assistente TUZOD", greeting:"Ciao — posso rispondere a domande rapide su TUZOD Capital: visione, modello di governance, struttura o come contattarci. Scegli un argomento qui sotto, o scrivi la tua domanda.",
    placeholder:"Scrivi una domanda…", fallback:"Non ho ancora una risposta per questo — contattaci direttamente a contact@tuzod.capital e il nostro team ti risponderà.",
    topics:[
      { label:"Chi siamo", key:"about", keywords:["chi","visione","missione","azienda"] },
      { label:"Governance e rischio", key:"model", keywords:["governance","rischio","modello","difesa","compliance"] },
      { label:"Struttura", key:"structure", keywords:["struttura","organizzazione","team","divisione","ceo"] },
      { label:"Valori", key:"values", keywords:["valore","valori","cultura","integrità"] },
      { label:"Contatti", key:"contact", keywords:["contatto","email","ufficio"] },
      { label:"Privacy", key:"privacy", keywords:["privacy","dati","cookie"] }
    ],
    answers:{
      about:"La visione di TUZOD Capital è diventare la società di gestione del capitale più affidabile del Vietnam grazie a disciplina e trasparenza. Visione e missione complete nella pagina Chi siamo.",
      model:"Operiamo con un modello a tre linee di difesa: Investimenti decide, Rischio e Compliance verifica in modo indipendente, Revisione Interna controlla entrambi. Dettagli nella pagina Governance e Rischio.",
      structure:"Sei divisioni riportano al CEO: Investimenti, Rischio e Compliance, Finanza, Operations e IT, Persone e Amministrazione, Business e Investor Relations. Organigramma completo nella pagina Struttura.",
      values:"Cinque valori ci guidano: Integrità, Disciplina, Trasparenza, Partnership e Crescita continua. Dettagli nella pagina Chi siamo.",
      contact:"Contattaci a contact@tuzod.capital, o usa il modulo nella pagina Contatti.",
      privacy:"Consulta la pagina Privacy Policy per sapere come trattiamo i tuoi dati."
    } },
  footer:{ tagline:"Capitale disciplinato. Governance sistematica.", disclaimer:"Questo sito è una bozza di lavoro. Dati e informazioni sugli uffici saranno definiti prima del lancio pubblico.", colExplore:"Esplora", colLegal:"Legale", colContact:"Contatti", copyright:"© 2026 TUZOD Capital. Tutti i diritti riservati." }
},

/* ============================== 한국어 ============================== */
ko: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"원칙 있는 자본, 체계적인 거버넌스." },
  nav:{ home:"홈", about:"회사 소개", model:"거버넌스 및 리스크", structure:"조직 구조", contact:"문의", menu:"메뉴", language:"언어" },
  home:{
    hero:{ kicker:"자산운용 · 체계적 리스크 거버넌스", title:"재무적 자립, 체계 위에 세우다.",
      sub:"TUZOD Capital은 원칙 있고 체계적인 투자 프로세스를 통해 투자자 가치를 만들고 지킵니다 — 의사결정자와 리스크 관리자는 항상 분리되어 있습니다.",
      ctaPrimary:"거버넌스 모델 살펴보기", ctaSecondary:"문의하기" },
    stats:{ items:[ {num:"3",label:"방어선"}, {num:"5",label:"핵심 가치"}, {num:"6",label:"기능 조직"}, {num:"12",label:"모니터링 리스크 범주"} ] },
    modelPreview:{ eyebrow:"거버넌스 방식", title:"3중 방어선 모델", sub:"모든 투자 결정은 독립된 리스크 조직의 검토를 받고, 모든 통제는 내부감사의 재평가를 받습니다.",
      cards:[
        { num:"1차 방어선", title:"투자", desc:"리서치, 포트폴리오 관리, 투자 기회 발굴 — 투자를 결정하고 그 결과에 책임지는 조직." },
        { num:"2차 방어선", title:"리스크 & 컴플라이언스", desc:"독립적인 리스크 감독, 법무·컴플라이언스, 정보보안 — 자본 투입 전후로 1차 방어선을 검증." },
        { num:"3차 방어선", title:"내부감사", desc:"감사위원회와 이사회에 보고하며, 1·2차 방어선이 설계대로 작동하는지 점검." }
      ] },
    valuesPreview:{ eyebrow:"우리가 지키는 것", title:"다섯 가지 핵심 가치", sub:"구호가 아닌 행동 기준 — 채용, 성과 평가, 일상적 투자 결정에 그대로 적용됩니다.",
      items:[
        { title:"진정성", desc:"단기적으로 손해를 보더라도 투자자, 동료, 그리고 스스로에게 정직합니다." },
        { title:"원칙", desc:"합의된 프로세스를 따르며, 시장 감정이 투자 결정을 좌우하게 두지 않습니다." },
        { title:"투명성", desc:"의사결정의 근거와 관련 리스크를 공개하며, 불리한 정보를 숨기지 않습니다." },
        { title:"동반성장", desc:"투자자의 이익과 회사의 이익을 다음 분기가 아닌 장기적으로 일치시킵니다." },
        { title:"도약", desc:"끊임없이 변화하는 자본시장에 발맞춰 분석력, 기술, 거버넌스를 지속적으로 고도화합니다." }
      ] },
    cta:{ title:"거버넌스 전체 구조가 궁금하신가요?", sub:"의사결정, 리스크 감독, 감사가 구조적으로 어떻게 분리되어 있는지 확인하세요.", primary:"조직 구조 보기", secondary:"지금 문의하기" },
    quickLinks: { eyebrow:"시작하는 방법", title:"네 가지 시작점", items:["모든 결정의 바탕이 되는 우리의 비전, 미션, 그리고 5가지 핵심 가치.", "의사결정자와 리스크 감독자를 항상 분리하는 3단계 방어선 모델.", "CEO에게 단일 보고 라인을 갖는 6개 기능 부문.", "투자자 관계 또는 일반 문의는 저희 팀에 연락해 주세요."] },
    faq: { eyebrow:"빠른 답변", title:"자주 묻는 질문", sub:"챗봇이 제공하는 답변과 동일합니다 — 아래 질문을 펼쳐보거나, 더 구체적인 내용은 채팅을 열어 문의하세요." }
  },
  aboutPage:{
    hero:{ eyebrow:"TUZOD CAPITAL 소개", title:"비전, 미션, 그리고 그 뒤의 가치", sub:"세 가지 짧은 선언이 우리의 모든 결정을 이끕니다 — 투자 대상을 고르는 방식부터 투자자, 파트너, 그리고 우리 팀을 대하는 방식까지." },
    vision:{ eyebrow:"비전", title:"우리가 지향하는 것", text:"투자 원칙과 모든 결정의 투명성을 바탕으로 베트남에서 가장 신뢰받는 자산운용사가 되는 것 — 투자자의 성장이 언제나 탄탄한 리스크 거버넌스와 함께 가는 곳." },
    mission:{ eyebrow:"미션", title:"우리가 하는 일", text:"의사결정자와 리스크 관리자를 명확히 분리하는 체계적인 투자 프로세스를 통해 투자자 자산 가치를 만들고 지키며, 끊임없이 변화하는 자본시장에 대응하기 위해 거버넌스 역량을 지속적으로 강화합니다." },
    name:{ eyebrow:"TUZOD의 의미", title:"이름에 담긴 이야기", intro:"포화 상태인 도메인 시장에서 보기 드물게 tuzod.capital과 tuzod.com이 동시에 등록 가능하다는 것을 확인한 뒤, 의도를 담아 TUZOD라는 이름을 선택했습니다.",
      pillars:[
        { word:"TU — 자립", text:"“Tự chủ”(자립)에서 따온 말: 재무적 독립과 스스로 결정하는 능력 — 회사와, 회사를 신뢰하는 투자자 모두를 위한 것입니다." },
        { word:"ZOD — 체계", text:"“zone/code”를 연상시키는 말: 경계가 명확하고 규칙에 따라 움직이는 체계 — 모든 결정 뒤에 있는 원칙과 구조입니다." }
      ], slogan:"원칙 있는 자본, 체계적인 거버넌스." },
    values:{ eyebrow:"핵심 가치", title:"스스로에게 세운 다섯 가지 기준", sub:"채용, 성과 평가, 투자 결정에 적용되는 기준 — 벽에 걸어두고 잊히는 구호가 아닙니다.",
      items:[
        { title:"진정성", desc:"단기적으로 손해를 보더라도 투자자, 동료, 그리고 스스로에게 정직합니다." },
        { title:"원칙", desc:"합의된 프로세스를 따르며, 시장 감정이 투자 결정을 좌우하게 두지 않습니다." },
        { title:"투명성", desc:"의사결정의 근거와 관련 리스크를 공개하며, 불리한 정보를 숨기지 않습니다." },
        { title:"동반성장", desc:"투자자의 이익과 회사의 이익을 다음 분기가 아닌 장기적으로 일치시킵니다." },
        { title:"도약", desc:"끊임없이 변화하는 자본시장에 발맞춰 분석력, 기술, 거버넌스를 지속적으로 고도화합니다." }
      ] },
    culture:{ eyebrow:"조직 문화", title:"우리가 일하는 방식", text:"조직 문화는 위 다섯 가지 핵심 가치를 벽보가 아닌 일상의 행동으로 구체화합니다.",
      points:[ "주인의식 — 각자 업무가 아닌 결과에 대해 책임을 집니다.", "연공서열이 아닌 실력과 직접적인 피드백을 중시합니다.", "투자·리스크·재무·운영 조직 간 협업은 선택이 아닌 필수입니다.", "지속 가능한 업무 속도 — 번아웃보다 긴 커리어가 낫습니다." ] }
  },
  modelPage:{
    hero:{ eyebrow:"거버넌스 및 리스크", title:"의사결정, 리스크, 감사는 어떻게 분리되는가", sub:"TUZOD Capital은 3중 방어선 모델 위에 세워져 있습니다: 결정하는 사람은 결코 리스크를 평가하는 사람이 아니며, 독립된 제3의 방어선이 둘 다를 점검합니다." },
    intro:{ title:"왜 방어선을 분리하는가", text:"투자 결정과 그 결정의 리스크에 대한 판단은 결코 같은 사람에게 맡겨서는 안 됩니다. 이 단 하나의 설계 원칙이 우리 조직 전체를 형성합니다 — 자세한 내용은 조직 구조 페이지를 참고하세요." },
    lines:[
      { num:"1차 방어선", title:"투자", desc:"투자 결정과 그 결과에 대한 책임을 집니다.", points:["리서치 및 분석","포트폴리오 관리","투자 기회 발굴"] },
      { num:"2차 방어선", title:"리스크 & 컴플라이언스", desc:"자본 투입 전후로 1차 방어선을 독립적으로 검증합니다.", points:["리스크 관리","법무 및 컴플라이언스","정보보안"] },
      { num:"3차 방어선", title:"내부감사", desc:"감사위원회와 이사회에 보고하며, 1·2차 방어선이 설계대로 작동하는지 점검합니다.", points:["독립적 점검","대표이사가 아닌 이사회에 전문적으로 보고","행정적으로는 대표이사 산하"] }
    ],
    riskIntro:{ eyebrow:"리스크 관리 체계", title:"리스크 평가 방식", sub:"발생가능성과 영향도 모두에 동일한 1~5점 척도를 적용해 모든 조직 간 판단을 비교 가능하게 합니다." },
    riskScale:{ title:"평가 방법", text:"점수 = 발생가능성 × 영향도, 각각 1~5점 척도. 결과는 네 단계로 분류됩니다: 낮음(1–3), 보통(4–7), 높음(8–14), 심각(15–25). “심각” 등급 리스크는 반드시 이사회 승인을 받은 대응 계획이 있어야 합니다." },
    riskCategories:[
      { title:"투자 및 시장", level:"critical", desc:"시장 리스크, 포트폴리오 집중도, 투자 유동성, 거래상대방·신용 리스크." },
      { title:"운영", level:"critical", desc:"거래 처리, IT 및 사이버보안, 내부 부정, 핵심 인력 의존 리스크." },
      { title:"법무 및 컴플라이언스", level:"high", desc:"계약·법적 리스크와 회사가 활동하는 모든 관할권에서의 규제 준수." },
      { title:"전략·평판·기업 재무", level:"high", desc:"평판 리스크와 회사 자체의 유동성·자본 상태." }
    ], riskFoot:"각 범주는 리스크 & 컴플라이언스 조직 주관으로 최소 연 1회 재검토됩니다."
  },
  structurePage:{
    hero:{ eyebrow:"조직 구조", title:"6개 조직, 대표이사로 일원화된 보고 체계", sub:"하나의 타협 불가능한 원칙을 중심으로 설계된 목표 운영 모델: 투자를 결정하는 사람은 결코 그 투자의 리스크를 평가하는 사람이 아닙니다." },
    governance:{ title:"거버넌스 체계", text:"주주총회 → 이사회 (투자위원회 · 감사위원회 · 인사·보수위원회) → 대표이사. 감사위원회(감사실)는 주주총회에서 독립적으로 선임되어 이사회와 병행하여 감독합니다. 내부감사는 전문적으로는 감사위원회/이사회에, 행정적으로는 대표이사에게 보고합니다." },
    blocks:[
      { role:"투자", head:"최고투자책임자 (CIO)", desc:"1차 방어선.", points:["리서치 및 분석","포트폴리오 관리","투자 기회 개발"] },
      { role:"리스크 & 컴플라이언스", head:"최고리스크책임자 (CRO)", desc:"2차 방어선.", points:["리스크 관리","법무 및 컴플라이언스","정보보안"] },
      { role:"재무", head:"최고재무책임자 (CFO)", desc:"", points:["회계","재무계획 및 분석(FP&A)","예산 통제"] },
      { role:"운영 & IT", head:"최고운영책임자 (COO)", desc:"", points:["운영 / 백오피스","기술 인프라","정보보안 운영"] },
      { role:"인사 & 총무", head:"—", desc:"", points:["채용 및 교육","인사 정책","일반 총무"] },
      { role:"사업개발 & 투자자관계(IR)", head:"—", desc:"", points:["사업 개발","투자자 관계(IR)","마케팅 및 커뮤니케이션"] }
    ], note:"이는 목표 모델입니다. 인원 25~30명 이하 단계에서는 일부 조직을 통합할 수 있으나(예: 운영과 재무를 한 명의 COO/CFO가 겸임), 투자와 리스크·컴플라이언스 간의 경계는 처음부터 분리해 유지합니다."
  },
  contactPage:{
    hero:{ eyebrow:"문의", title:"TUZOD Capital에 문의하기", sub:"투자자 관계, 파트너십 또는 일반 문의는 아래 정보로 연락해 주세요." },
    form:{ name:"성명", email:"이메일", subject:"제목", message:"문의 내용", submit:"보내기", success:"감사합니다 — 문의가 접수되었습니다. 곧 답변드리겠습니다.", note:"이 보안 양식을 통해 제출된 내용은 저희 팀에 바로 전달됩니다. 위의 이메일로 직접 연락하셔도 됩니다.", error:"메시지 전송 중 문제가 발생했습니다 — 다시 시도하시거나 이메일로 직접 연락해 주세요." },
    general:{ emailLabel:"이메일", email:"contact@tuzod.capital", locationLabel:"본사 위치", location:"베트남 호치민시", note:"상세 사무실 정보는 확정되는 대로 이곳에 게시됩니다." }
  },
  privacyPage:{ meta:{ updated:"템플릿 — 최종 수정 2026년 11월 20일" },
    intro:"이 페이지는 tuzod.capital이 개인정보를 어떻게 처리할지를 템플릿 형태로 설명한 것입니다. 아직 전문 법률 검토를 거치지 않았으므로 정식 공개 전에는 그대로 사용해서는 안 됩니다.",
    sections:[
      { heading:"1. 적용 범위", body:"tuzod.capital 방문자와 문의 양식을 통해 정보를 제출하는 모든 사람에게 적용됩니다." },
      { heading:"2. 수집하는 정보", body:"문의 양식 제출 정보(성명, 이메일, 제목, 내용)와 일반적인 웹 로그를 통한 기술 정보(IP 주소, 브라우저 종류, 방문 페이지)." },
      { heading:"3. 이용 목적", body:"문의에 응답하고, 웹사이트를 운영·개선하며, 관련 법적·규제 의무를 이행하기 위함입니다." },
      { heading:"4. 쿠키", body:"웹사이트는 언어 설정을 브라우저 로컬 저장소에 저장하며, 본 버전은 제3자 광고·추적 쿠키를 사용하지 않습니다." },
      { heading:"5. 정보 공유", body:"개인정보를 판매하지 않습니다. 웹사이트 운영을 위해 필요한 범위 내에서 서비스 제공업체와 공유되거나, 법률상 요구되는 경우에만 공유될 수 있습니다." },
      { heading:"6. 보관 기간", body:"문의 양식 데이터는 처리에 필요한 기간 동안만 보관하며, 법률에서 더 긴 기간을 요구하는 경우는 예외입니다." },
      { heading:"7. 귀하의 권리", body:"관련 법률(베트남 개인정보 보호에 관한 Decree 13/2023/ND-CP 포함)에 따라 contact@tuzod.capital로 연락하여 본인 데이터의 열람, 정정, 삭제를 요청할 수 있습니다." },
      { heading:"8. 해외 방문자", body:"베트남 외부에서 접속하는 경우 귀하의 데이터는 베트남 내에서 처리될 수 있으며, 웹사이트 이용은 이러한 이전에 대한 동의로 간주됩니다." },
      { heading:"9. 정책 변경", body:"본 페이지는 업데이트될 수 있으며, 위의 “최종 수정” 날짜가 이에 따라 변경됩니다." }
    ] },
  termsPage:{ meta:{ updated:"템플릿 — 최종 수정 2026년 11월 20일" },
    intro:"이 페이지는 템플릿이며 법률 자문이나 투자 자문을 구성하지 않습니다. 웹사이트 정식 공개 전 전문 법률 검토가 필요합니다.",
    sections:[
      { heading:"1. 권유나 자문이 아님", body:"본 웹사이트의 어떠한 내용도 증권의 매수·매도 권유이거나 투자·법률·세무 자문이 아닙니다. 재무적 결정을 내리기 전 본인의 자문가와 상담하시기 바랍니다." },
      { heading:"2. 약관 동의", body:"본 웹사이트를 이용함으로써 본 약관에 동의하는 것으로 간주됩니다. 동의하지 않을 경우 이용을 삼가 주세요." },
      { heading:"3. 지적재산권", body:"별도 명시가 없는 한 본 웹사이트의 모든 콘텐츠, 로고, 상표는 TUZOD Capital의 소유이며 허가 없이 복제할 수 없습니다." },
      { heading:"4. 허용되는 이용", body:"본 웹사이트는 개인적, 비상업적 정보 열람 목적으로만 이용할 수 있습니다." },
      { heading:"5. 미래 예측 진술", body:"본 웹사이트의 모든 미래 예측 진술은 현재 시점의 견해만을 반영하며 위험과 불확실성을 내포합니다. 실제 결과는 크게 다를 수 있습니다." },
      { heading:"6. 보증의 부재", body:"본 웹사이트는 명시적이든 묵시적이든 어떠한 보증 없이 “있는 그대로” 제공됩니다." },
      { heading:"7. 책임의 제한", body:"관련 법률이 허용하는 최대 범위 내에서, TUZOD Capital은 본 웹사이트 이용으로 발생하는 어떠한 손해에 대해서도 책임지지 않습니다." },
      { heading:"8. 준거법", body:"본 약관은 베트남 법률의 적용을 받습니다." },
      { heading:"9. 약관 변경", body:"본 약관은 업데이트될 수 있으며, 변경 후 계속 이용하는 것은 새 약관에 대한 동의로 간주됩니다." }
    ] },
  chatbot:{ title:"TUZOD 어시스턴트", greeting:"안녕하세요 — TUZOD Capital에 대한 간단한 질문에 답해드릴 수 있습니다: 비전, 거버넌스 모델, 조직 구조, 연락 방법 등. 아래 주제를 선택하거나 직접 질문을 입력해 주세요.",
    placeholder:"질문을 입력하세요…", fallback:"아직 이 질문에 대한 답변을 준비하지 못했습니다 — contact@tuzod.capital로 직접 문의해 주시면 담당자가 곧 답변드리겠습니다.",
    topics:[
      { label:"TUZOD 소개", key:"about", keywords:["소개","비전","미션","회사"] },
      { label:"거버넌스 및 리스크", key:"model", keywords:["거버넌스","리스크","모델","방어선","컴플라이언스"] },
      { label:"조직 구조", key:"structure", keywords:["구조","조직","팀","부서","대표이사"] },
      { label:"핵심 가치", key:"values", keywords:["가치","문화","진정성"] },
      { label:"문의", key:"contact", keywords:["문의","이메일","사무실"] },
      { label:"개인정보", key:"privacy", keywords:["개인정보","데이터","쿠키"] }
    ],
    answers:{
      about:"TUZOD Capital의 비전은 투자 원칙과 투명성을 바탕으로 베트남에서 가장 신뢰받는 자산운용사가 되는 것입니다. 전체 비전과 미션은 회사 소개 페이지에서 확인하세요.",
      model:"저희는 3중 방어선 모델로 운영됩니다: 투자 조직이 결정하고, 리스크·컴플라이언스 조직이 독립적으로 검증하며, 내부감사가 둘 다 점검합니다. 자세한 내용은 거버넌스 및 리스크 페이지를 참고하세요.",
      structure:"6개 조직이 대표이사에게 보고합니다: 투자, 리스크 & 컴플라이언스, 재무, 운영 & IT, 인사 & 총무, 사업개발 & 투자자관계. 전체 조직도는 조직 구조 페이지에서 확인하세요.",
      values:"다섯 가지 핵심 가치가 저희를 이끕니다: 진정성, 원칙, 투명성, 동반성장, 도약. 자세한 내용은 회사 소개 페이지를 참고하세요.",
      contact:"contact@tuzod.capital로 문의하시거나, 문의 페이지의 양식을 이용해 주세요.",
      privacy:"웹사이트가 귀하의 데이터를 어떻게 처리하는지는 개인정보 처리방침 페이지를 참고하세요."
    } },
  footer:{ tagline:"원칙 있는 자본, 체계적인 거버넌스.", disclaimer:"본 웹사이트는 아직 보완 중입니다. 수치 및 사무실 정보는 정식 공개 전에 확정됩니다.", colExplore:"둘러보기", colLegal:"법적 고지", colContact:"문의", copyright:"© 2026 TUZOD Capital. All rights reserved." }
},

/* ============================== 日本語 ============================== */
ja: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"規律ある資本、体系的なガバナンス。" },
  nav:{ home:"ホーム", about:"会社概要", model:"ガバナンスとリスク", structure:"組織構造", contact:"お問い合わせ", menu:"メニュー", language:"言語" },
  home:{
    hero:{ kicker:"資産運用 · 体系的リスクガバナンス", title:"財務的自立を、仕組みの上に。",
      sub:"TUZOD Capitalは、規律ある体系的な投資プロセスを通じて投資家の価値を築き、守ります — 意思決定者とリスク管理者は常に分離されています。",
      ctaPrimary:"ガバナンスモデルを見る", ctaSecondary:"お問い合わせ" },
    stats:{ items:[ {num:"3",label:"つの防衛ライン"}, {num:"5",label:"つのコアバリュー"}, {num:"6",label:"つの機能部門"}, {num:"12",label:"のリスクカテゴリーを監視"} ] },
    modelPreview:{ eyebrow:"ガバナンスの仕組み", title:"スリーラインズ・オブ・ディフェンスモデル", sub:"すべての投資判断は独立したリスク部門によって検証され、すべての統制は内部監査によって再評価されます。",
      cards:[
        { num:"第1線", title:"投資部門", desc:"リサーチ、ポートフォリオ管理、案件発掘 — 投資を決定し、その結果に責任を負う部門。" },
        { num:"第2線", title:"リスク・コンプライアンス", desc:"独立したリスク監督、法務・コンプライアンス、情報セキュリティ — 資本投下の前後で第1線を検証。" },
        { num:"第3線", title:"内部監査", desc:"監査委員会と取締役会に報告し、第1線・第2線が設計通りに機能しているかを検証。" }
      ] },
    valuesPreview:{ eyebrow:"大切にしていること", title:"5つのコアバリュー", sub:"スローガンではなく行動基準 — 採用、評価、日々の投資判断に適用されます。",
      items:[
        { title:"誠実さ", desc:"短期的に不利になっても、投資家、同僚、そして自分自身に対して正直であること。" },
        { title:"規律", desc:"合意されたプロセスに従い、市場の感情に投資判断を左右させないこと。" },
        { title:"透明性", desc:"意思決定の根拠と関連するリスクを開示し、不利な情報を隠さないこと。" },
        { title:"協働", desc:"投資家の利益と会社の利益を、四半期単位ではなく長期的に一致させること。" },
        { title:"向上心", desc:"変化し続ける資本市場に対応するため、分析力・技術・ガバナンスを絶えず高めること。" }
      ] },
    cta:{ title:"ガバナンスの全体像を見たいですか？", sub:"意思決定、リスク監督、監査が構造的にどう分離されているかをご覧ください。", primary:"組織構造を見る", secondary:"お問い合わせ" },
    quickLinks: { eyebrow:"はじめにご覧ください", title:"4つの入り口", items:["すべての意思決定の土台となるビジョン、ミッション、そして5つのコアバリュー。", "意思決定者とリスク監督者を常に分離する「3つの防衛線」モデル。", "CEOへの単一の報告ラインを持つ6つの機能部門。", "投資家向け対応や一般的なお問い合わせはチームまでご連絡ください。"] },
    faq: { eyebrow:"クイック回答", title:"よくある質問", sub:"チャットボットと同じ回答内容です — 下の質問を開くか、より具体的な内容はチャットでお尋ねください。" }
  },
  aboutPage:{
    hero:{ eyebrow:"TUZOD CAPITALについて", title:"ビジョン、ミッション、そしてその土台となる価値観", sub:"3つの短い宣言が、私たちのあらゆる意思決定を形づくります — 投資先の選定から、投資家・パートナー・そして自社チームへの向き合い方まで。" },
    vision:{ eyebrow:"ビジョン", title:"目指す姿", text:"投資における規律とあらゆる意思決定における透明性を通じて、ベトナムで最も信頼される資産運用会社になること — 投資家の成長が、常に健全なリスクガバナンスと共にある場所。" },
    mission:{ eyebrow:"ミッション", title:"私たちが行うこと", text:"意思決定者とリスク管理者を明確に分離した体系的な投資プロセスを通じて投資家の資産価値を築き、守り、変化し続ける資本市場に対応するためガバナンス能力を絶えず強化します。" },
    name:{ eyebrow:"TUZODの由来", title:"名前に込められた物語", intro:"飽和した市場では珍しく、tuzod.capitalとtuzod.comの両方が同時に取得可能であることを確認した上で、意図を持ってTUZODという名前を選びました。",
      pillars:[
        { word:"TU — 自立", text:"「Tự chủ」（自立）に由来：財務的独立と自己決定の力 — 会社にとっても、信頼を寄せる投資家にとっても。" },
        { word:"ZOD — 体系", text:"「zone/code」を想起させる言葉：境界があり規則に基づいて動く体系 — あらゆる意思決定の背後にある規律と構造。" }
      ], slogan:"規律ある資本、体系的なガバナンス。" },
    values:{ eyebrow:"コアバリュー", title:"私たちが自らに課す5つの基準", sub:"採用、評価、投資判断に適用される基準 — 壁に掲げて忘れられるスローガンではありません。",
      items:[
        { title:"誠実さ", desc:"短期的に不利になっても、投資家、同僚、そして自分自身に対して正直であること。" },
        { title:"規律", desc:"合意されたプロセスに従い、市場の感情に投資判断を左右させないこと。" },
        { title:"透明性", desc:"意思決定の根拠と関連するリスクを開示し、不利な情報を隠さないこと。" },
        { title:"協働", desc:"投資家の利益と会社の利益を、四半期単位ではなく長期的に一致させること。" },
        { title:"向上心", desc:"変化し続ける資本市場に対応するため、分析力・技術・ガバナンスを絶えず高めること。" }
      ] },
    culture:{ eyebrow:"企業文化", title:"私たちの働き方", text:"企業文化は、上記5つのコアバリューを壁の標語ではなく日々の行動に落とし込みます。",
      points:[ "オーナーシップ — 一人ひとりがタスクではなく成果に責任を持つ。", "年功序列ではなく、実力と直接的なフィードバックを重視する。", "投資・リスク・財務・運用部門間の協働は必須であり、任意ではない。", "持続可能なペースでの働き方 — 燃え尽きるより、長く続くキャリアを。" ] }
  },
  modelPage:{
    hero:{ eyebrow:"ガバナンスとリスク", title:"意思決定・リスク・監査はどう分離されているか", sub:"TUZOD Capitalはスリーラインズ・オブ・ディフェンスモデルの上に成り立っています：決定する者は決してリスクを評価する者ではなく、独立した第3の防衛ラインが両者を検証します。" },
    intro:{ title:"なぜラインを分離するのか", text:"投資判断と、その判断に伴うリスクの評価は、決して同じ人物に委ねてはなりません。このただ一つの設計原則が組織全体の形を決めています — 詳細は組織構造ページをご覧ください。" },
    lines:[
      { num:"第1線", title:"投資部門", desc:"投資判断とその結果に責任を負う。", points:["リサーチ・分析","ポートフォリオ管理","投資案件の発掘"] },
      { num:"第2線", title:"リスク・コンプライアンス", desc:"資本投下の前後で第1線を独立して検証する。", points:["リスク管理","法務・コンプライアンス","情報セキュリティ"] },
      { num:"第3線", title:"内部監査", desc:"監査委員会と取締役会に報告し、第1・2線が設計通りに機能しているかを検証する。", points:["独立した検証","職務上の報告先はCEOではなく取締役会","管理上はCEOの下に位置づけ"] }
    ],
    riskIntro:{ eyebrow:"リスク管理フレームワーク", title:"リスク評価の方法", sub:"発生可能性と影響度の両方に一貫した1〜5段階評価を用いることで、全部門の判断を比較可能にします。" },
    riskScale:{ title:"評価手法", text:"スコア＝発生可能性×影響度（各1〜5段階）。結果は4段階に分類：低（1〜3）、中（4〜7）、高（8〜14）、重大（15〜25）。「重大」に分類されたリスクには取締役会承認済みの対応計画が必須です。" },
    riskCategories:[
      { title:"投資・市場", level:"critical", desc:"市場リスク、ポートフォリオの集中、投資の流動性、カウンターパーティ・信用リスク。" },
      { title:"オペレーション", level:"critical", desc:"取引処理、IT・サイバーセキュリティ、内部不正、キーパーソンへの依存リスク。" },
      { title:"法務・コンプライアンス", level:"high", desc:"契約・法的リスクと、事業を展開するすべての法域における規制遵守。" },
      { title:"戦略・レピュテーション・企業財務", level:"high", desc:"レピュテーションリスクと、会社自体の流動性・資本状況。" }
    ], riskFoot:"各カテゴリーはリスク・コンプライアンス部門が主管し、年1回以上見直されます。"
  },
  structurePage:{
    hero:{ eyebrow:"組織構造", title:"6つの部門、CEOへの一本化された報告ライン", sub:"一つの譲れない原則を中心に設計された目標運営モデル：ある投資を決定する者は、決してその投資のリスクを評価する者ではない。" },
    governance:{ title:"ガバナンス体系", text:"株主総会 → 取締役会（投資委員会・監査委員会・人事報酬委員会）→ CEO。監査役会は株主総会により独立して選任され、取締役会と並行して監督を行う。内部監査は職務上監査委員会・取締役会に、管理上はCEOに報告する。" },
    blocks:[
      { role:"投資", head:"最高投資責任者（CIO）", desc:"第1防衛ライン。", points:["リサーチ・分析","ポートフォリオ管理","投資機会の開発"] },
      { role:"リスク・コンプライアンス", head:"最高リスク責任者（CRO）", desc:"第2防衛ライン。", points:["リスク管理","法務・コンプライアンス","情報セキュリティ"] },
      { role:"財務", head:"最高財務責任者（CFO）", desc:"", points:["経理","FP&A","予算統制"] },
      { role:"運用・IT", head:"最高執行責任者（COO）", desc:"", points:["運用／バックオフィス","技術インフラ","情報セキュリティ運用"] },
      { role:"人事・総務", head:"—", desc:"", points:["採用・研修","人事制度","一般総務"] },
      { role:"事業開発・IR", head:"—", desc:"", points:["事業開発","投資家対応（IR）","マーケティング・広報"] }
    ], note:"これは目標モデルです。人員25〜30名程度までは部門を統合できますが（例：運用と財務を1名のCOO/CFOが兼任）、投資部門とリスク・コンプライアンス部門の境界は当初から分離して維持します。"
  },
  contactPage:{
    hero:{ eyebrow:"お問い合わせ", title:"TUZOD Capitalへのお問い合わせ", sub:"投資家対応、提携、一般的なお問い合わせについては、以下よりご連絡ください。" },
    form:{ name:"氏名", email:"メールアドレス", subject:"件名", message:"お問い合わせ内容", submit:"送信する", success:"ありがとうございます — お問い合わせを受け付けました。追ってご連絡いたします。", note:"このセキュアなフォームから送信された内容は、直接担当チームに届きます。上記のメールアドレスへ直接ご連絡いただくことも可能です。", error:"送信中に問題が発生しました — もう一度お試しいただくか、メールで直接ご連絡ください。" },
    general:{ emailLabel:"メール", email:"contact@tuzod.capital", locationLabel:"拠点", location:"ベトナム・ホーチミン市", note:"詳細なオフィス情報は確定次第こちらに掲載します。" }
  },
  privacyPage:{ meta:{ updated:"テンプレート — 最終更新 2026年11月20日" },
    intro:"本ページは、tuzod.capitalが個人情報をどのように取り扱うかをテンプレートとして示したものです。専門の法律家によるレビューはまだ行われておらず、サイト正式公開前にそのまま利用すべきではありません。",
    sections:[
      { heading:"1. 適用範囲", body:"tuzod.capitalの訪問者、および問い合わせフォームから情報を送信するすべての方に適用されます。" },
      { heading:"2. 収集する情報", body:"問い合わせフォームの送信内容（氏名、メールアドレス、件名、本文）と、通常のウェブログによる技術情報（IPアドレス、ブラウザ種別、閲覧ページ）。" },
      { heading:"3. 利用目的", body:"お問い合わせへの対応、サイトの運営・改善、関連する法令・規制上の義務の履行のため。" },
      { heading:"4. Cookie", body:"本サイトは言語設定をブラウザのローカルストレージに保存します。本バージョンでは第三者による広告・追跡用Cookieは使用していません。" },
      { heading:"5. データの共有", body:"個人情報を販売することはありません。サイト運営に必要な範囲でサービス提供者と共有する場合、または法令により求められる場合に限り共有されます。" },
      { heading:"6. 保存期間", body:"問い合わせフォームのデータは、対応に必要な期間のみ保存します。法令でより長い期間が求められる場合を除きます。" },
      { heading:"7. お客様の権利", body:"適用される法令（ベトナムの個人データ保護に関する政令13/2023/ND-CPを含む）に基づき、contact@tuzod.capitalまでご連絡いただくことで、ご自身のデータへのアクセス、訂正、削除を請求できます。" },
      { heading:"8. 海外からのアクセス", body:"ベトナム国外からアクセスされた場合、お客様のデータはベトナム国内で処理される場合があります。本サイトのご利用をもって、かかる越境移転に同意したものとみなします。" },
      { heading:"9. 本ポリシーの変更", body:"本ページは更新されることがあり、その場合は上記の「最終更新」日が変更されます。" }
    ] },
  termsPage:{ meta:{ updated:"テンプレート — 最終更新 2026年11月20日" },
    intro:"本ページはテンプレートであり、法的助言または投資助言を構成するものではありません。サイトの正式公開前に、専門の法律家によるレビューが必要です。",
    sections:[
      { heading:"1. 勧誘・助言ではないこと", body:"本サイトのいかなる内容も、有価証券の売買の勧誘、または投資・法律・税務上の助言を構成するものではありません。財務上の意思決定を行う前に、ご自身の専門家にご相談ください。" },
      { heading:"2. 規約への同意", body:"本サイトをご利用いただくことで、本規約に同意したものとみなします。同意いただけない場合は、本サイトのご利用をお控えください。" },
      { heading:"3. 知的財産権", body:"特に明示されない限り、本サイト上のすべてのコンテンツ、ロゴ、商標はTUZOD Capitalに帰属し、許可なく複製することはできません。" },
      { heading:"4. 許可される利用", body:"本サイトは個人的・非商業的な情報閲覧目的でのみ閲覧できます。" },
      { heading:"5. 将来予測に関する記述", body:"本サイト上のあらゆる将来予測に関する記述は現時点での見解を反映したものに過ぎず、リスクと不確実性を伴います。実際の結果は大きく異なる場合があります。" },
      { heading:"6. 保証の否認", body:"本サイトは、明示または黙示を問わずいかなる保証もなく「現状有姿」で提供されます。" },
      { heading:"7. 責任の制限", body:"適用法が許す最大限の範囲において、TUZOD Capitalは本サイトの利用から生じるいかなる損害についても責任を負いません。" },
      { heading:"8. 準拠法", body:"本規約はベトナム法に準拠します。" },
      { heading:"9. 規約の変更", body:"本規約は更新されることがあり、変更後も本サイトの利用を継続した場合、新しい規約に同意したものとみなされます。" }
    ] },
  chatbot:{ title:"TUZODアシスタント", greeting:"こんにちは — TUZOD Capitalに関する簡単なご質問にお答えします：ビジョン、ガバナンスモデル、組織構造、お問い合わせ方法など。下記のトピックを選ぶか、質問を直接ご入力ください。",
    placeholder:"質問を入力…", fallback:"その質問にはまだお答えできません — contact@tuzod.capitalまで直接ご連絡いただければ、担当者より折り返しご連絡いたします。",
    topics:[
      { label:"TUZODについて", key:"about", keywords:["会社","ビジョン","ミッション","概要"] },
      { label:"ガバナンスとリスク", key:"model", keywords:["ガバナンス","リスク","モデル","防衛","コンプライアンス"] },
      { label:"組織構造", key:"structure", keywords:["組織","構造","チーム","部門","ceo"] },
      { label:"コアバリュー", key:"values", keywords:["価値観","文化","誠実"] },
      { label:"お問い合わせ", key:"contact", keywords:["問い合わせ","メール","オフィス"] },
      { label:"プライバシー", key:"privacy", keywords:["プライバシー","データ","cookie"] }
    ],
    answers:{
      about:"TUZOD Capitalのビジョンは、投資における規律と透明性を通じてベトナムで最も信頼される資産運用会社になることです。詳しいビジョンとミッションは会社概要ページをご覧ください。",
      model:"当社はスリーラインズ・オブ・ディフェンスモデルで運営されています：投資部門が決定し、リスク・コンプライアンス部門が独立して検証し、内部監査が両方をチェックします。詳細はガバナンスとリスクページをご覧ください。",
      structure:"6つの部門がCEOに報告します：投資、リスク・コンプライアンス、財務、運用・IT、人事・総務、事業開発・IR。詳しい組織図は組織構造ページをご覧ください。",
      values:"5つのコアバリューが私たちを導いています：誠実さ、規律、透明性、協働、向上心。詳細は会社概要ページをご覧ください。",
      contact:"contact@tuzod.capitalまでご連絡いただくか、お問い合わせページのフォームをご利用ください。",
      privacy:"本サイトがお客様のデータをどのように扱うかについては、プライバシーポリシーページをご覧ください。"
    } },
  footer:{ tagline:"規律ある資本、体系的なガバナンス。", disclaimer:"本サイトは現在整備中です。数値やオフィス情報は正式公開前に確定します。", colExplore:"ページ一覧", colLegal:"法的情報", colContact:"お問い合わせ", copyright:"© 2026 TUZOD Capital. All rights reserved." }
},

/* ============================== FRANÇAIS ============================== */
fr: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"Capital discipliné. Gouvernance systématique." },
  nav:{ home:"Accueil", about:"À propos", model:"Gouvernance et Risque", structure:"Structure", contact:"Contact", menu:"Menu", language:"Langue" },
  home:{
    hero:{ kicker:"GESTION DE CAPITAL · GOUVERNANCE SYSTÉMATIQUE DU RISQUE", title:"L'autonomie financière, bâtie sur un système.",
      sub:"TUZOD Capital construit et préserve la valeur des investisseurs grâce à un processus d'investissement discipliné et systématique, où décideurs et contrôleurs du risque restent toujours séparés.",
      ctaPrimary:"Découvrir notre modèle de gouvernance", ctaSecondary:"Nous contacter" },
    stats:{ items:[ {num:"3",label:"lignes de défense"}, {num:"5",label:"valeurs fondamentales"}, {num:"6",label:"divisions fonctionnelles"}, {num:"12",label:"catégories de risque suivies"} ] },
    modelPreview:{ eyebrow:"NOTRE GOUVERNANCE", title:"Un modèle à trois lignes de défense", sub:"Chaque décision d'investissement est vérifiée par une fonction risque distincte, et chaque contrôle est réexaminé par un audit interne indépendant.",
      cards:[
        { num:"LIGNE 1", title:"Investissement", desc:"Recherche, gestion de portefeuille et sourcing d'opportunités — la division qui décide et répond des résultats." },
        { num:"LIGNE 2", title:"Risque et Conformité", desc:"Supervision indépendante du risque, juridique/conformité et sécurité de l'information — challenge la Ligne 1 avant et après l'engagement de capital." },
        { num:"LIGNE 3", title:"Audit Interne", desc:"Rapporte au Comité d'Audit et au Conseil, en vérifiant que les Lignes 1 et 2 fonctionnent réellement comme prévu." }
      ] },
    valuesPreview:{ eyebrow:"NOS PRINCIPES", title:"Cinq valeurs fondamentales", sub:"Des normes de comportement, pas des slogans — appliquées au recrutement, à l'évaluation et aux décisions d'investissement quotidiennes.",
      items:[
        { title:"Intégrité", desc:"Honnêtes envers les investisseurs, les collègues et nous-mêmes, même au prix d'un coût à court terme." },
        { title:"Discipline", desc:"Suivre le processus convenu, sans jamais laisser l'émotion du marché guider une décision." },
        { title:"Transparence", desc:"Communiquer la base des décisions et les risques associés, sans dissimuler d'information défavorable." },
        { title:"Partenariat", desc:"Les intérêts des investisseurs et les nôtres sont alignés sur le long terme, pas sur le prochain trimestre." },
        { title:"Progression", desc:"Faire évoluer en continu notre analyse, notre technologie et notre gouvernance pour suivre le marché." }
      ] },
    cta:{ title:"Vous voulez voir toute la gouvernance ?", sub:"Découvrez comment décision, contrôle du risque et audit restent structurellement séparés.", primary:"Voir la structure organisationnelle", secondary:"Nous contacter" },
    quickLinks: { eyebrow:"PAR OÙ COMMENCER", title:"Quatre points d'entrée", items:["Notre vision, notre mission et les cinq valeurs qui guident chaque décision.", "Le modèle des trois lignes de défense qui maintient séparés décideurs et contrôleurs de risque.", "Six divisions fonctionnelles, une seule ligne de reporting vers le CEO.", "Contactez notre équipe pour les relations investisseurs ou toute autre demande."] },
    faq: { eyebrow:"RÉPONSES RAPIDES", title:"Questions fréquentes", sub:"Les mêmes réponses que notre chatbot — développez une question ci-dessous, ou ouvrez le chat pour une demande plus précise." }
  },
  aboutPage:{
    hero:{ eyebrow:"À PROPOS DE TUZOD CAPITAL", title:"Vision, mission et les valeurs qui les portent", sub:"Trois déclarations courtes façonnent chacune de nos décisions — du choix d'un investissement à la façon dont nous traitons investisseurs, partenaires et notre propre équipe." },
    vision:{ eyebrow:"VISION", title:"Où nous allons", text:"Devenir la société de gestion de capital la plus fiable du Vietnam grâce à la discipline d'investissement et à la transparence de chaque décision — où la croissance des investisseurs va toujours de pair avec une gouvernance du risque solide." },
    mission:{ eyebrow:"MISSION", title:"Ce que nous faisons", text:"Nous construisons et préservons la valeur des investisseurs grâce à un processus d'investissement systématique qui sépare clairement décideurs et contrôleurs du risque, tout en renforçant continuellement notre gouvernance pour nous adapter à un marché des capitaux en constante évolution." },
    name:{ eyebrow:"LA SIGNIFICATION DE TUZOD", title:"L'histoire derrière le nom", intro:"TUZOD a été choisi délibérément après avoir constaté que tuzod.capital et tuzod.com étaient tous deux disponibles — une rareté sur un marché de noms de domaine largement saturé.",
      pillars:[
        { word:"TU — Autonomie", text:"Abréviation évoquant « Tự chủ » (autonomie) : indépendance financière et capacité de décider par soi-même — pour l'entreprise comme pour les investisseurs qui lui font confiance." },
        { word:"ZOD — Système", text:"Évoque « zone/code » : un système borné, régi par des règles — la discipline et la structure derrière chaque décision." }
      ], slogan:"Capital discipliné. Gouvernance systématique." },
    values:{ eyebrow:"VALEURS FONDAMENTALES", title:"Cinq standards que nous nous imposons", sub:"Appliqués au recrutement, à l'évaluation et aux décisions d'investissement — pas un slogan affiché puis oublié.",
      items:[
        { title:"Intégrité", desc:"Honnêtes envers les investisseurs, les collègues et nous-mêmes, même au prix d'un coût à court terme." },
        { title:"Discipline", desc:"Suivre le processus convenu, sans jamais laisser l'émotion du marché guider une décision." },
        { title:"Transparence", desc:"Communiquer la base des décisions et les risques associés, sans dissimuler d'information défavorable." },
        { title:"Partenariat", desc:"Les intérêts des investisseurs et les nôtres sont alignés sur le long terme, pas sur le prochain trimestre." },
        { title:"Progression", desc:"Faire évoluer en continu notre analyse, notre technologie et notre gouvernance pour suivre le marché." }
      ] },
    culture:{ eyebrow:"CULTURE", title:"Comment nous travaillons", text:"Notre culture traduit les cinq valeurs ci-dessus en comportements quotidiens, pas en affiches murales.",
      points:[ "Responsabilisation — chacun répond des résultats, pas seulement des tâches.", "Mérite et retour direct priment sur la hiérarchie ou l'ancienneté.", "La collaboration entre Investissement, Risque, Finance et Opérations est requise, pas optionnelle.", "Un rythme de travail soutenable — une longue carrière vaut mieux qu'un épuisement rapide." ] }
  },
  modelPage:{
    hero:{ eyebrow:"GOUVERNANCE ET RISQUE", title:"Comment décision, risque et audit restent séparés", sub:"TUZOD Capital repose sur un modèle à trois lignes de défense : celui qui décide n'est jamais celui qui évalue le risque, et une troisième ligne indépendante contrôle les deux." },
    intro:{ title:"Pourquoi séparer les lignes", text:"Une décision d'investissement et le jugement sur son risque ne devraient jamais revenir à la même personne. Cette unique règle de conception façonne toute notre organisation — voir le détail complet sur la page Structure." },
    lines:[
      { num:"LIGNE 1", title:"Investissement", desc:"Responsable de la décision d'investissement et de son résultat.", points:["Recherche et analyse","Gestion de portefeuille","Sourcing d'opportunités"] },
      { num:"LIGNE 2", title:"Risque et Conformité", desc:"Challenge indépendamment la Ligne 1, avant et après l'engagement de capital.", points:["Gestion du risque","Juridique et conformité","Sécurité de l'information"] },
      { num:"LIGNE 3", title:"Audit Interne", desc:"Rapporte au Comité d'Audit et au Conseil ; vérifie que les Lignes 1-2 fonctionnent comme prévu.", points:["Vérification indépendante","Rapport fonctionnel au Conseil, pas au PDG","Rattachement administratif au PDG"] }
    ],
    riskIntro:{ eyebrow:"CADRE DE RISQUE", title:"Comment nous évaluons le risque", sub:"Une échelle cohérente de 1 à 5 pour la probabilité et l'impact rend les jugements comparables entre toutes les divisions." },
    riskScale:{ title:"Méthode de notation", text:"Score = Probabilité × Impact, chacun sur une échelle de 1 à 5. Quatre niveaux résultants : Faible (1–3), Moyen (4–7), Élevé (8–14), Critique (15–25). Tout risque « Critique » exige un plan d'atténuation approuvé par le Conseil." },
    riskCategories:[
      { title:"Investissement et Marché", level:"critical", desc:"Risque de marché, concentration du portefeuille, liquidité des investissements et exposition de contrepartie/crédit." },
      { title:"Opérationnel", level:"critical", desc:"Traitement des transactions, IT et cybersécurité, fraude interne et dépendance aux personnes clés." },
      { title:"Juridique et Conformité", level:"high", desc:"Exposition contractuelle et juridique, et conformité réglementaire dans chaque juridiction où nous opérons." },
      { title:"Stratégique, Réputationnel et Finance d'entreprise", level:"high", desc:"Risque réputationnel et position de liquidité et de capital de la société elle-même." }
    ], riskFoot:"Chaque catégorie est revue au moins une fois par an, sous la responsabilité de la division Risque et Conformité."
  },
  structurePage:{
    hero:{ eyebrow:"STRUCTURE ORGANISATIONNELLE", title:"Six divisions, une seule ligne de reporting au PDG", sub:"Un modèle opérationnel cible construit autour d'une règle non négociable : celui qui décide d'un investissement n'est jamais celui qui en évalue le risque." },
    governance:{ title:"Chaîne de gouvernance", text:"Assemblée Générale des Actionnaires → Conseil d'Administration (Comité d'Investissement · Comité d'Audit · Comité des Nominations et Rémunérations) → PDG. Le Conseil de Surveillance est élu indépendamment par les actionnaires et supervise en parallèle du Conseil. L'Audit Interne rapporte fonctionnellement au Comité d'Audit/Conseil et administrativement au PDG." },
    blocks:[
      { role:"Investissement", head:"Directeur des Investissements (CIO)", desc:"Ligne de défense 1.", points:["Recherche et analyse","Gestion de portefeuille","Développement d'opportunités d'investissement"] },
      { role:"Risque et Conformité", head:"Directeur des Risques (CRO)", desc:"Ligne de défense 2.", points:["Gestion du risque","Juridique et conformité","Sécurité de l'information"] },
      { role:"Finance", head:"Directeur Financier (CFO)", desc:"", points:["Comptabilité","FP&A","Contrôle budgétaire"] },
      { role:"Opérations et IT", head:"Directeur des Opérations (COO)", desc:"", points:["Opérations / back office","Infrastructure technologique","Sécurité informatique opérationnelle"] },
      { role:"RH et Administration", head:"—", desc:"", points:["Recrutement et formation","Politique RH","Administration générale"] },
      { role:"Développement commercial et Relations Investisseurs", head:"—", desc:"", points:["Développement commercial","Relations investisseurs","Marketing et communication"] }
    ], note:"Il s'agit d'un modèle cible : les divisions peuvent être fusionnées en dessous d'environ 25 à 30 collaborateurs (par ex. Opérations et Finance sous un même COO/CFO), mais la frontière entre Investissement et Risque & Conformité reste séparée dès le départ."
  },
  contactPage:{
    hero:{ eyebrow:"CONTACT", title:"Échangez avec TUZOD Capital", sub:"Pour les relations investisseurs, un partenariat ou toute question générale, contactez-nous ci-dessous." },
    form:{ name:"Nom complet", email:"E-mail", subject:"Objet", message:"Message", submit:"Envoyer le message", success:"Merci — votre message a bien été reçu. Nous reviendrons vers vous rapidement.", note:"Les messages envoyés via ce formulaire sécurisé sont transmis directement à notre équipe. Vous pouvez aussi nous contacter directement à l'adresse e-mail indiquée ci-dessus.", error:"Une erreur est survenue lors de l'envoi — veuillez réessayer, ou écrivez-nous directement par e-mail." },
    general:{ emailLabel:"E-mail", email:"contact@tuzod.capital", locationLabel:"Basé à", location:"Hô-Chi-Minh-Ville, Vietnam", note:"Les informations détaillées sur nos bureaux seront publiées ici une fois finalisées." }
  },
  privacyPage:{ meta:{ updated:"Modèle — dernière modification le 20 nov. 2026" },
    intro:"Cette page décrit, sous forme de modèle, la façon dont tuzod.capital traiterait les données personnelles. Elle n'a pas encore été revue par un conseil juridique qualifié et ne doit pas être utilisée telle quelle avant la publication du site définitif.",
    sections:[
      { heading:"1. Champ d'application", body:"S'applique aux visiteurs de tuzod.capital et à toute personne soumettant des informations via le formulaire de contact." },
      { heading:"2. Informations collectées", body:"Les données soumises via le formulaire de contact (nom, e-mail, objet, message) et des données techniques standard (adresse IP, type de navigateur, pages visitées) via les journaux web habituels." },
      { heading:"3. Utilisation des données", body:"Pour répondre aux demandes, exploiter et améliorer le site, et satisfaire aux obligations légales/réglementaires." },
      { heading:"4. Cookies", body:"Le site enregistre votre préférence de langue dans le stockage local de votre navigateur ; cette version n'utilise aucun cookie publicitaire ou de suivi tiers." },
      { heading:"5. Partage", body:"Nous ne vendons pas de données personnelles. Elles peuvent être partagées avec des prestataires strictement pour l'exploitation du site, ou lorsque la loi l'exige." },
      { heading:"6. Conservation", body:"Les données du formulaire de contact sont conservées uniquement le temps nécessaire au traitement de la demande, sauf durée plus longue exigée par la loi." },
      { heading:"7. Vos droits", body:"Conformément à la loi applicable (y compris le décret vietnamien 13/2023/ND-CP sur la protection des données personnelles), vous pouvez demander l'accès, la correction ou la suppression de vos données en écrivant à contact@tuzod.capital." },
      { heading:"8. Visiteurs internationaux", body:"Si vous accédez à ce site depuis l'étranger, vos données peuvent être traitées au Vietnam ; l'utilisation du site vaut consentement à ce transfert." },
      { heading:"9. Modifications de cette politique", body:"Nous pouvons mettre à jour cette page ; la date de « dernière modification » ci-dessus sera alors actualisée." }
    ] },
  termsPage:{ meta:{ updated:"Modèle — dernière modification le 20 nov. 2026" },
    intro:"Cette page est un modèle et ne constitue ni un conseil juridique ni un conseil en investissement. Elle doit être revue par un conseil juridique qualifié avant la mise en ligne du site.",
    sections:[
      { heading:"1. Ni offre, ni conseil", body:"Rien sur ce site ne constitue une offre ou une sollicitation d'achat ou de vente de valeurs mobilières, ni un conseil en investissement, juridique ou fiscal. Consultez vos propres conseillers avant toute décision financière." },
      { heading:"2. Acceptation des conditions", body:"En utilisant ce site, vous acceptez les présentes conditions. Si vous n'êtes pas d'accord, veuillez ne pas utiliser le site." },
      { heading:"3. Propriété intellectuelle", body:"Sauf indication contraire, tout le contenu, les logos et les marques de ce site appartiennent à TUZOD Capital et ne peuvent être reproduits sans autorisation." },
      { heading:"4. Utilisation autorisée", body:"Vous pouvez consulter ce site uniquement à des fins d'information personnelle et non commerciale." },
      { heading:"5. Déclarations prospectives", body:"Toute déclaration prospective sur ce site ne reflète que les points de vue actuels et comporte des risques et incertitudes ; les résultats réels peuvent différer sensiblement." },
      { heading:"6. Absence de garantie", body:"Le site est fourni « en l'état », sans garantie d'aucune sorte, expresse ou implicite." },
      { heading:"7. Limitation de responsabilité", body:"Dans toute la mesure permise par la loi, TUZOD Capital ne peut être tenu responsable d'aucun dommage résultant de l'utilisation de ce site." },
      { heading:"8. Droit applicable", body:"Les présentes conditions sont régies par le droit vietnamien." },
      { heading:"9. Modifications des conditions", body:"Nous pouvons mettre à jour ces conditions ; la poursuite de l'utilisation après une modification vaut acceptation." }
    ] },
  chatbot:{ title:"Assistant TUZOD", greeting:"Bonjour — je peux répondre rapidement à vos questions sur TUZOD Capital : notre vision, notre modèle de gouvernance, notre structure ou comment nous joindre. Choisissez un sujet ci-dessous, ou tapez votre question.",
    placeholder:"Tapez une question…", fallback:"Je n'ai pas encore de réponse à cela — contactez-nous directement à contact@tuzod.capital, notre équipe reviendra vers vous.",
    topics:[
      { label:"À propos", key:"about", keywords:["propos","vision","mission","entreprise"] },
      { label:"Gouvernance et risque", key:"model", keywords:["gouvernance","risque","modèle","défense","conformité"] },
      { label:"Structure", key:"structure", keywords:["structure","organisation","équipe","division","pdg"] },
      { label:"Valeurs", key:"values", keywords:["valeur","valeurs","culture","intégrité"] },
      { label:"Contact", key:"contact", keywords:["contact","email","bureau"] },
      { label:"Confidentialité", key:"privacy", keywords:["confidentialité","données","cookie"] }
    ],
    answers:{
      about:"La vision de TUZOD Capital est de devenir la société de gestion de capital la plus fiable du Vietnam grâce à la discipline et à la transparence. Vision et mission complètes sur la page À propos.",
      model:"Nous fonctionnons avec un modèle à trois lignes de défense : l'Investissement décide, le Risque et Conformité challenge de façon indépendante, l'Audit Interne contrôle les deux. Détails sur la page Gouvernance et Risque.",
      structure:"Six divisions rapportent au PDG : Investissement, Risque et Conformité, Finance, Opérations et IT, RH et Administration, Développement commercial et Relations Investisseurs. Organigramme complet sur la page Structure.",
      values:"Cinq valeurs nous guident : Intégrité, Discipline, Transparence, Partenariat et Progression. Détails sur la page À propos.",
      contact:"Contactez-nous à contact@tuzod.capital, ou utilisez le formulaire de la page Contact.",
      privacy:"Consultez notre Politique de confidentialité pour savoir comment ce site traite vos données."
    } },
  footer:{ tagline:"Capital discipliné. Gouvernance systématique.", disclaimer:"Ce site est une ébauche de travail. Les chiffres et informations sur les bureaux seront finalisés avant le lancement public.", colExplore:"Explorer", colLegal:"Mentions légales", colContact:"Contact", copyright:"© 2026 TUZOD Capital. Tous droits réservés." }
},

/* ============================== DEUTSCH ============================== */
de: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"Diszipliniertes Kapital. Systematische Governance." },
  nav:{ home:"Startseite", about:"Über uns", model:"Governance & Risiko", structure:"Struktur", contact:"Kontakt", menu:"Menü", language:"Sprache" },
  home:{
    hero:{ kicker:"KAPITALVERWALTUNG · SYSTEMATISCHE RISIKOGOVERNANCE", title:"Finanzielle Autonomie, auf einem System aufgebaut.",
      sub:"TUZOD Capital schafft und bewahrt Investorenwert durch einen disziplinierten, systematischen Investmentprozess — Entscheider und Risikokontrolleure bleiben dabei stets getrennt.",
      ctaPrimary:"Unser Governance-Modell entdecken", ctaSecondary:"Kontakt aufnehmen" },
    stats:{ items:[ {num:"3",label:"Verteidigungslinien"}, {num:"5",label:"Kernwerte"}, {num:"6",label:"Funktionsbereiche"}, {num:"12",label:"überwachte Risikokategorien"} ] },
    modelPreview:{ eyebrow:"UNSERE GOVERNANCE", title:"Ein Drei-Linien-Verteidigungsmodell", sub:"Jede Investitionsentscheidung wird von einer unabhängigen Risikofunktion geprüft, jede Kontrolle von einer unabhängigen internen Revision überprüft.",
      cards:[
        { num:"LINIE 1", title:"Investment", desc:"Research, Portfoliomanagement und Dealsourcing — der Bereich, der Investitionsentscheidungen trifft und für deren Ergebnis verantwortlich ist." },
        { num:"LINIE 2", title:"Risiko & Compliance", desc:"Unabhängige Risikoüberwachung, Recht/Compliance und Informationssicherheit — fordert Linie 1 vor und nach Kapitaleinsatz heraus." },
        { num:"LINIE 3", title:"Interne Revision", desc:"Berichtet an den Prüfungsausschuss und den Vorstand und prüft, ob Linie 1 und 2 tatsächlich wie vorgesehen funktionieren." }
      ] },
    valuesPreview:{ eyebrow:"WOFÜR WIR STEHEN", title:"Fünf Kernwerte", sub:"Verhaltensstandards, keine Slogans — angewendet bei Einstellungen, Leistungsbeurteilungen und täglichen Investitionsentscheidungen.",
      items:[
        { title:"Integrität", desc:"Ehrlich gegenüber Investoren, Kollegen und uns selbst, auch wenn es kurzfristig etwas kostet." },
        { title:"Disziplin", desc:"Dem vereinbarten Prozess folgen und Marktemotionen nie eine Entscheidung bestimmen lassen." },
        { title:"Transparenz", desc:"Entscheidungsgrundlagen und damit verbundene Risiken offenlegen, ungünstige Informationen nie verbergen." },
        { title:"Partnerschaft", desc:"Interessen der Investoren und unsere eigenen sind langfristig ausgerichtet, nicht aufs nächste Quartal." },
        { title:"Weiterentwicklung", desc:"Analyse, Technologie und Governance kontinuierlich weiterentwickeln, um mit dem Markt Schritt zu halten." }
      ] },
    cta:{ title:"Das vollständige Governance-Bild sehen?", sub:"Erfahren Sie, wie Entscheidung, Risikokontrolle und Revision strukturell getrennt bleiben.", primary:"Organisationsstruktur ansehen", secondary:"Kontakt aufnehmen" },
    quickLinks: { eyebrow:"EINSTIEGSPUNKTE", title:"Vier Ausgangspunkte", items:["Unsere Vision, Mission und die fünf Werte hinter jeder Entscheidung.", "Das Drei-Linien-Modell, das Entscheider und Risikoprüfer konsequent trennt.", "Sechs Funktionsbereiche mit einer einzigen Berichtslinie an den CEO.", "Kontaktieren Sie unser Team für Investor Relations oder allgemeine Anfragen."] },
    faq: { eyebrow:"SCHNELLE ANTWORTEN", title:"Häufig gestellte Fragen", sub:"Dieselben Antworten wie unser Chatbot — klappen Sie eine Frage unten auf oder öffnen Sie den Chat für etwas Spezifischeres." }
  },
  aboutPage:{
    hero:{ eyebrow:"ÜBER TUZOD CAPITAL", title:"Vision, Mission und die Werte dahinter", sub:"Drei kurze Aussagen prägen jede unserer Entscheidungen — von der Wahl einer Investition bis zum Umgang mit Investoren, Partnern und dem eigenen Team." },
    vision:{ eyebrow:"VISION", title:"Wohin wir wollen", text:"Durch Investmentdisziplin und Transparenz bei jeder Entscheidung Vietnams vertrauenswürdigste Kapitalverwaltungsgesellschaft zu werden — wo Investorenwachstum stets mit solider Risikogovernance einhergeht." },
    mission:{ eyebrow:"MISSION", title:"Was wir tun", text:"Wir schaffen und bewahren Investorenwert durch einen systematischen Investmentprozess, der Entscheider klar von Risikokontrolleuren trennt, und stärken unsere Governance kontinuierlich, um uns an einen sich stetig wandelnden Kapitalmarkt anzupassen." },
    name:{ eyebrow:"WAS TUZOD BEDEUTET", title:"Die Geschichte hinter dem Namen", intro:"TUZOD wurde bewusst gewählt, nachdem sowohl tuzod.capital als auch tuzod.com verfügbar waren — eine Seltenheit in einem weitgehend gesättigten Domainmarkt.",
      pillars:[
        { word:"TU — Autonomie", text:"Angelehnt an „Tự chủ“ (Autonomie): finanzielle Unabhängigkeit und Selbstbestimmung — für das Unternehmen und für die Investoren, die ihm vertrauen." },
        { word:"ZOD — System", text:"Erinnert an „zone/code“: ein begrenztes, regelbasiertes System — die Disziplin und Struktur hinter jeder Entscheidung." }
      ], slogan:"Diszipliniertes Kapital. Systematische Governance." },
    values:{ eyebrow:"KERNWERTE", title:"Fünf Standards, an denen wir uns messen", sub:"Angewendet bei Einstellungen, Leistungsbeurteilungen und Investitionsentscheidungen — kein Plakat an der Wand, das in Vergessenheit gerät.",
      items:[
        { title:"Integrität", desc:"Ehrlich gegenüber Investoren, Kollegen und uns selbst, auch wenn es kurzfristig etwas kostet." },
        { title:"Disziplin", desc:"Dem vereinbarten Prozess folgen und Marktemotionen nie eine Entscheidung bestimmen lassen." },
        { title:"Transparenz", desc:"Entscheidungsgrundlagen und damit verbundene Risiken offenlegen, ungünstige Informationen nie verbergen." },
        { title:"Partnerschaft", desc:"Interessen der Investoren und unsere eigenen sind langfristig ausgerichtet, nicht aufs nächste Quartal." },
        { title:"Weiterentwicklung", desc:"Analyse, Technologie und Governance kontinuierlich weiterentwickeln, um mit dem Markt Schritt zu halten." }
      ] },
    culture:{ eyebrow:"KULTUR", title:"Wie wir arbeiten", text:"Unsere Kultur übersetzt die fünf Kernwerte in tägliches Verhalten, nicht in Wandplakate.",
      points:[ "Ownership — jede Person verantwortet Ergebnisse, nicht nur Aufgaben.", "Leistung und direktes Feedback statt Hierarchie oder Betriebszugehörigkeit.", "Zusammenarbeit zwischen Investment, Risiko, Finanzen und Betrieb ist Pflicht, keine Option.", "Ein nachhaltiges Arbeitstempo — eine lange Karriere ist besser als ein Burnout." ] }
  },
  modelPage:{
    hero:{ eyebrow:"GOVERNANCE & RISIKO", title:"Wie Entscheidung, Risiko und Revision getrennt bleiben", sub:"TUZOD Capital basiert auf einem Drei-Linien-Verteidigungsmodell: Wer entscheidet, bewertet nie selbst das Risiko, und eine dritte, unabhängige Linie prüft beides." },
    intro:{ title:"Warum die Linien getrennt sind", text:"Eine Investitionsentscheidung und die Beurteilung ihres Risikos sollten nie bei derselben Person liegen. Diese eine Gestaltungsregel prägt unsere gesamte Organisation — Details auf der Seite Struktur." },
    lines:[
      { num:"LINIE 1", title:"Investment", desc:"Verantwortlich für die Investitionsentscheidung und ihr Ergebnis.", points:["Research & Analyse","Portfoliomanagement","Dealsourcing"] },
      { num:"LINIE 2", title:"Risiko & Compliance", desc:"Fordert Linie 1 unabhängig heraus, vor und nach Kapitaleinsatz.", points:["Risikomanagement","Recht & Compliance","Informationssicherheit"] },
      { num:"LINIE 3", title:"Interne Revision", desc:"Berichtet an Prüfungsausschuss und Vorstand; prüft, ob Linie 1–2 wie vorgesehen funktionieren.", points:["Unabhängige Prüfung","Fachliche Berichtslinie an den Vorstand, nicht an den CEO","Administrativ dem CEO zugeordnet"] }
    ],
    riskIntro:{ eyebrow:"RISIKORAHMEN", title:"Wie wir Risiken bewerten", sub:"Eine einheitliche 1–5-Skala für Eintrittswahrscheinlichkeit und Auswirkung macht Einschätzungen über alle Bereiche hinweg vergleichbar." },
    riskScale:{ title:"Bewertungsmethode", text:"Score = Eintrittswahrscheinlichkeit × Auswirkung, jeweils auf einer Skala von 1–5. Vier resultierende Stufen: Niedrig (1–3), Mittel (4–7), Hoch (8–14), Kritisch (15–25). Jedes „kritische“ Risiko erfordert einen vom Vorstand genehmigten Maßnahmenplan." },
    riskCategories:[
      { title:"Investment & Markt", level:"critical", desc:"Marktrisiko, Portfoliokonzentration, Investmentliquidität und Kontrahenten-/Kreditrisiko." },
      { title:"Operativ", level:"critical", desc:"Transaktionsabwicklung, IT & Cybersicherheit, interner Betrug und Schlüsselpersonenabhängigkeit." },
      { title:"Recht & Compliance", level:"high", desc:"Vertrags- und Rechtsrisiken sowie regulatorische Compliance in allen Jurisdiktionen, in denen wir tätig sind." },
      { title:"Strategisch, Reputation & Unternehmensfinanzen", level:"high", desc:"Reputationsrisiko sowie die eigene Liquiditäts- und Kapitalposition des Unternehmens." }
    ], riskFoot:"Jede Kategorie wird mindestens einmal jährlich überprüft, federführend durch den Bereich Risiko & Compliance."
  },
  structurePage:{
    hero:{ eyebrow:"ORGANISATIONSSTRUKTUR", title:"Sechs Bereiche, eine Berichtslinie zum CEO", sub:"Ein Zielmodell, das um eine nicht verhandelbare Regel herum aufgebaut ist: Wer eine Investition entscheidet, bewertet nie deren Risiko." },
    governance:{ title:"Governance-Kette", text:"Hauptversammlung → Vorstand (Investitionsausschuss · Prüfungsausschuss · Nominierungs- und Vergütungsausschuss) → CEO. Der Aufsichtsrat wird unabhängig von den Aktionären gewählt und überwacht parallel zum Vorstand. Die Interne Revision berichtet fachlich an den Prüfungsausschuss/Vorstand und administrativ an den CEO." },
    blocks:[
      { role:"Investment", head:"Chief Investment Officer", desc:"Verteidigungslinie 1.", points:["Research & Analyse","Portfoliomanagement","Entwicklung von Investitionsmöglichkeiten"] },
      { role:"Risiko & Compliance", head:"Chief Risk Officer", desc:"Verteidigungslinie 2.", points:["Risikomanagement","Recht & Compliance","Informationssicherheit"] },
      { role:"Finanzen", head:"Chief Financial Officer", desc:"", points:["Buchhaltung","FP&A","Budgetkontrolle"] },
      { role:"Betrieb & IT", head:"Chief Operating Officer", desc:"", points:["Betrieb / Back Office","Technologieinfrastruktur","Informationssicherheitsbetrieb"] },
      { role:"Personal & Verwaltung", head:"—", desc:"", points:["Recruiting & Schulung","HR-Richtlinien","Allgemeine Verwaltung"] },
      { role:"Geschäftsentwicklung & Investor Relations", head:"—", desc:"", points:["Geschäftsentwicklung","Investor Relations","Marketing & Kommunikation"] }
    ], note:"Dies ist ein Zielmodell: Bereiche können unterhalb von etwa 25–30 Mitarbeitenden zusammengelegt werden (z. B. Betrieb und Finanzen unter einem COO/CFO), doch die Grenze zwischen Investment und Risiko & Compliance bleibt von Anfang an getrennt."
  },
  contactPage:{
    hero:{ eyebrow:"KONTAKT", title:"Sprechen Sie mit TUZOD Capital", sub:"Für Investor Relations, Partnerschaften oder allgemeine Anfragen erreichen Sie uns unten." },
    form:{ name:"Vollständiger Name", email:"E-Mail", subject:"Betreff", message:"Nachricht", submit:"Nachricht senden", success:"Danke — Ihre Nachricht ist eingegangen. Wir melden uns in Kürze bei Ihnen.", note:"Nachrichten über dieses sichere Formular gehen direkt an unser Team. Sie können uns auch direkt über die oben genannte E-Mail-Adresse erreichen.", error:"Beim Senden ist ein Fehler aufgetreten — bitte versuchen Sie es erneut oder schreiben Sie uns direkt per E-Mail." },
    general:{ emailLabel:"E-Mail", email:"contact@tuzod.capital", locationLabel:"Standort", location:"Ho-Chi-Minh-Stadt, Vietnam", note:"Detaillierte Büroinformationen werden hier veröffentlicht, sobald sie feststehen." }
  },
  privacyPage:{ meta:{ updated:"Vorlage — zuletzt bearbeitet am 20. Nov. 2026" },
    intro:"Diese Seite beschreibt in Form einer Vorlage, wie tuzod.capital personenbezogene Daten verarbeiten würde. Sie wurde noch nicht von qualifiziertem Rechtsbeistand geprüft und sollte vor Veröffentlichung der Live-Seite nicht unverändert verwendet werden.",
    sections:[
      { heading:"1. Geltungsbereich", body:"Gilt für Besucher von tuzod.capital sowie für alle, die Informationen über das Kontaktformular übermitteln." },
      { heading:"2. Erhobene Informationen", body:"Über das Kontaktformular übermittelte Angaben (Name, E-Mail, Betreff, Nachricht) sowie übliche technische Daten (IP-Adresse, Browsertyp, besuchte Seiten) über normale Web-Logs." },
      { heading:"3. Nutzungszweck", body:"Zur Beantwortung von Anfragen, zum Betrieb und zur Verbesserung der Website sowie zur Erfüllung rechtlicher/regulatorischer Pflichten." },
      { heading:"4. Cookies", body:"Die Website speichert Ihre Sprachpräferenz im lokalen Speicher Ihres Browsers; diese Version verwendet keine Werbe- oder Tracking-Cookies von Drittanbietern." },
      { heading:"5. Weitergabe", body:"Wir verkaufen keine personenbezogenen Daten. Sie können ausschließlich zum Betrieb der Website an Dienstleister weitergegeben werden oder wenn das Gesetz dies verlangt." },
      { heading:"6. Speicherdauer", body:"Daten aus dem Kontaktformular werden nur so lange gespeichert, wie es für die Bearbeitung der Anfrage erforderlich ist, sofern das Gesetz keine längere Frist vorschreibt." },
      { heading:"7. Ihre Rechte", body:"Nach geltendem Recht (einschließlich des vietnamesischen Dekrets 13/2023/ND-CP zum Schutz personenbezogener Daten) können Sie Zugang, Berichtigung oder Löschung Ihrer Daten beantragen, indem Sie an contact@tuzod.capital schreiben." },
      { heading:"8. Besucher aus dem Ausland", body:"Wenn Sie von außerhalb Vietnams auf diese Website zugreifen, können Ihre Daten in Vietnam verarbeitet werden; die Nutzung der Website gilt als Zustimmung zu dieser Übermittlung." },
      { heading:"9. Änderungen dieser Richtlinie", body:"Wir können diese Seite aktualisieren; das oben genannte Datum „zuletzt bearbeitet“ ändert sich entsprechend." }
    ] },
  termsPage:{ meta:{ updated:"Vorlage — zuletzt bearbeitet am 20. Nov. 2026" },
    intro:"Diese Seite ist eine Vorlage und stellt keine Rechts- oder Anlageberatung dar. Sie muss vor dem Livegang der Website von qualifiziertem Rechtsbeistand geprüft werden.",
    sections:[
      { heading:"1. Kein Angebot, keine Beratung", body:"Nichts auf dieser Website stellt ein Angebot oder eine Aufforderung zum Kauf oder Verkauf von Wertpapieren dar, noch eine Anlage-, Rechts- oder Steuerberatung. Konsultieren Sie vor finanziellen Entscheidungen Ihre eigenen Berater." },
      { heading:"2. Annahme der Bedingungen", body:"Durch die Nutzung dieser Website akzeptieren Sie diese Bedingungen. Falls nicht, nutzen Sie die Website bitte nicht." },
      { heading:"3. Geistiges Eigentum", body:"Sofern nicht anders angegeben, gehören alle Inhalte, Logos und Marken dieser Website TUZOD Capital und dürfen nicht ohne Genehmigung reproduziert werden." },
      { heading:"4. Zulässige Nutzung", body:"Sie dürfen die Website ausschließlich zu persönlichen, nichtkommerziellen Informationszwecken nutzen." },
      { heading:"5. Zukunftsgerichtete Aussagen", body:"Jede zukunftsgerichtete Aussage auf dieser Website spiegelt nur die aktuelle Einschätzung wider und ist mit Risiken und Unsicherheiten verbunden; tatsächliche Ergebnisse können wesentlich abweichen." },
      { heading:"6. Keine Gewährleistung", body:"Die Website wird „wie besehen“ ohne jegliche ausdrückliche oder stillschweigende Gewährleistung bereitgestellt." },
      { heading:"7. Haftungsbeschränkung", body:"Soweit gesetzlich zulässig, haftet TUZOD Capital nicht für Schäden, die aus der Nutzung dieser Website entstehen." },
      { heading:"8. Anwendbares Recht", body:"Diese Bedingungen unterliegen vietnamesischem Recht." },
      { heading:"9. Änderungen dieser Bedingungen", body:"Wir können diese Bedingungen aktualisieren; die fortgesetzte Nutzung nach einer Änderung gilt als Zustimmung." }
    ] },
  chatbot:{ title:"TUZOD-Assistent", greeting:"Hallo — ich kann kurze Fragen zu TUZOD Capital beantworten: Vision, Governance-Modell, Struktur oder Kontaktmöglichkeiten. Wählen Sie unten ein Thema oder tippen Sie Ihre Frage.",
    placeholder:"Frage eingeben…", fallback:"Dafür habe ich noch keine Antwort — bitte kontaktieren Sie uns direkt unter contact@tuzod.capital, unser Team meldet sich bei Ihnen.",
    topics:[
      { label:"Über TUZOD", key:"about", keywords:["über","vision","mission","unternehmen"] },
      { label:"Governance & Risiko", key:"model", keywords:["governance","risiko","modell","verteidigung","compliance"] },
      { label:"Struktur", key:"structure", keywords:["struktur","organisation","team","bereich","ceo"] },
      { label:"Kernwerte", key:"values", keywords:["wert","werte","kultur","integrität"] },
      { label:"Kontakt", key:"contact", keywords:["kontakt","email","büro"] },
      { label:"Datenschutz", key:"privacy", keywords:["datenschutz","daten","cookie"] }
    ],
    answers:{
      about:"Die Vision von TUZOD Capital ist es, durch Investmentdisziplin und Transparenz Vietnams vertrauenswürdigste Kapitalverwaltungsgesellschaft zu werden. Vollständige Vision und Mission auf der Seite Über uns.",
      model:"Wir arbeiten mit einem Drei-Linien-Verteidigungsmodell: Investment entscheidet, Risiko & Compliance prüft unabhängig, Interne Revision kontrolliert beides. Details auf der Seite Governance & Risiko.",
      structure:"Sechs Bereiche berichten an den CEO: Investment, Risiko & Compliance, Finanzen, Betrieb & IT, Personal & Verwaltung, Geschäftsentwicklung & Investor Relations. Vollständiges Organigramm auf der Seite Struktur.",
      values:"Fünf Kernwerte leiten uns: Integrität, Disziplin, Transparenz, Partnerschaft und Weiterentwicklung. Details auf der Seite Über uns.",
      contact:"Kontaktieren Sie uns unter contact@tuzod.capital oder nutzen Sie das Formular auf der Kontaktseite.",
      privacy:"Lesen Sie unsere Datenschutzerklärung, um zu erfahren, wie diese Website Ihre Daten verarbeitet."
    } },
  footer:{ tagline:"Diszipliniertes Kapital. Systematische Governance.", disclaimer:"Diese Website befindet sich in Bearbeitung. Zahlen und Büroinformationen werden vor dem öffentlichen Start finalisiert.", colExplore:"Entdecken", colLegal:"Rechtliches", colContact:"Kontakt", copyright:"© 2026 TUZOD Capital. Alle Rechte vorbehalten." }
},

/* ============================== ESPAÑOL ============================== */
es: {
  brand:{ name:"TUZOD", suffix:"CAPITAL", tagline:"Capital disciplinado. Gobernanza sistemática." },
  nav:{ home:"Inicio", about:"Nosotros", model:"Gobernanza y Riesgo", structure:"Estructura", contact:"Contacto", menu:"Menú", language:"Idioma" },
  home:{
    hero:{ kicker:"GESTIÓN DE CAPITAL · GOBERNANZA SISTEMÁTICA DEL RIESGO", title:"Autonomía financiera, construida sobre un sistema.",
      sub:"TUZOD Capital construye y preserva el valor de los inversores mediante un proceso de inversión disciplinado y sistemático, donde quienes deciden y quienes controlan el riesgo siempre permanecen separados.",
      ctaPrimary:"Explorar nuestro modelo de gobernanza", ctaSecondary:"Contáctanos" },
    stats:{ items:[ {num:"3",label:"líneas de defensa"}, {num:"5",label:"valores fundamentales"}, {num:"6",label:"divisiones funcionales"}, {num:"12",label:"categorías de riesgo monitoreadas"} ] },
    modelPreview:{ eyebrow:"CÓMO NOS GOBERNAMOS", title:"Un modelo de tres líneas de defensa", sub:"Cada decisión de inversión es verificada por una función de riesgo independiente, y cada control es revisado por una auditoría interna independiente.",
      cards:[
        { num:"LÍNEA 1", title:"Inversión", desc:"Investigación, gestión de carteras y originación de oportunidades — la división que decide y responde por los resultados." },
        { num:"LÍNEA 2", title:"Riesgo y Cumplimiento", desc:"Supervisión independiente del riesgo, legal/cumplimiento y seguridad de la información — cuestiona a la Línea 1 antes y después de comprometer el capital." },
        { num:"LÍNEA 3", title:"Auditoría Interna", desc:"Reporta al Comité de Auditoría y al Directorio, verificando que las Líneas 1 y 2 funcionen realmente como fueron diseñadas." }
      ] },
    valuesPreview:{ eyebrow:"EN LO QUE CREEMOS", title:"Cinco valores fundamentales", sub:"Estándares de comportamiento, no eslóganes — aplicados en la contratación, la evaluación de desempeño y las decisiones de inversión diarias.",
      items:[
        { title:"Integridad", desc:"Honestos con los inversores, colegas y nosotros mismos, aun cuando cueste a corto plazo." },
        { title:"Disciplina", desc:"Seguir el proceso acordado, sin dejar que la emoción del mercado guíe una decisión." },
        { title:"Transparencia", desc:"Divulgar la base de las decisiones y los riesgos involucrados, sin ocultar información desfavorable." },
        { title:"Alianza", desc:"Los intereses de los inversores y los nuestros están alineados a largo plazo, no para el próximo trimestre." },
        { title:"Superación", desc:"Mejorar continuamente el análisis, la tecnología y la gobernanza para mantener el ritmo del mercado." }
      ] },
    cta:{ title:"¿Quieres ver toda la gobernanza?", sub:"Descubre cómo la decisión, la supervisión del riesgo y la auditoría se mantienen estructuralmente separadas.", primary:"Ver estructura organizacional", secondary:"Contáctanos" },
    quickLinks: { eyebrow:"POR DÓNDE EMPEZAR", title:"Cuatro puntos de partida", items:["Nuestra visión, misión y los cinco valores detrás de cada decisión.", "El modelo de tres líneas de defensa que mantiene separados a quienes deciden y a quienes evalúan el riesgo.", "Seis divisiones funcionales, una única línea de reporte al CEO.", "Contacta a nuestro equipo para relaciones con inversores o consultas generales."] },
    faq: { eyebrow:"RESPUESTAS RÁPIDAS", title:"Preguntas frecuentes", sub:"Las mismas respuestas que ofrece nuestro chatbot — despliega una pregunta abajo, o abre el chat para algo más específico." }
  },
  aboutPage:{
    hero:{ eyebrow:"SOBRE TUZOD CAPITAL", title:"Visión, misión y los valores detrás de ellas", sub:"Tres breves declaraciones dan forma a cada una de nuestras decisiones — desde elegir una inversión hasta cómo tratamos a inversores, socios y a nuestro propio equipo." },
    vision:{ eyebrow:"VISIÓN", title:"Hacia dónde vamos", text:"Convertirnos en la firma de gestión de capital más confiable de Vietnam gracias a la disciplina de inversión y la transparencia en cada decisión — donde el crecimiento del inversor siempre va de la mano de una sólida gobernanza del riesgo." },
    mission:{ eyebrow:"MISIÓN", title:"Lo que hacemos", text:"Construimos y preservamos el valor de los inversores mediante un proceso de inversión sistemático que separa claramente a quienes deciden de quienes controlan el riesgo, fortaleciendo continuamente nuestra gobernanza para adaptarnos a un mercado de capitales en constante cambio." },
    name:{ eyebrow:"EL SIGNIFICADO DE TUZOD", title:"La historia detrás del nombre", intro:"TUZOD fue elegido de forma deliberada, tras comprobar que tanto tuzod.capital como tuzod.com estaban disponibles — algo poco común en un mercado de dominios prácticamente saturado.",
      pillars:[
        { word:"TU — Autonomía", text:"Alude a \"Tự chủ\" (autonomía): independencia financiera y capacidad de autodeterminación — para la firma y para los inversores que confían en ella." },
        { word:"ZOD — Sistema", text:"Evoca \"zone/code\": un sistema delimitado y basado en reglas — la disciplina y la estructura detrás de cada decisión." }
      ], slogan:"Capital disciplinado. Gobernanza sistemática." },
    values:{ eyebrow:"VALORES FUNDAMENTALES", title:"Cinco estándares que nos exigimos", sub:"Aplicados en la contratación, la evaluación de desempeño y las decisiones de inversión — no un eslogan colgado en la pared y olvidado.",
      items:[
        { title:"Integridad", desc:"Honestos con los inversores, colegas y nosotros mismos, aun cuando cueste a corto plazo." },
        { title:"Disciplina", desc:"Seguir el proceso acordado, sin dejar que la emoción del mercado guíe una decisión." },
        { title:"Transparencia", desc:"Divulgar la base de las decisiones y los riesgos involucrados, sin ocultar información desfavorable." },
        { title:"Alianza", desc:"Los intereses de los inversores y los nuestros están alineados a largo plazo, no para el próximo trimestre." },
        { title:"Superación", desc:"Mejorar continuamente el análisis, la tecnología y la gobernanza para mantener el ritmo del mercado." }
      ] },
    culture:{ eyebrow:"CULTURA", title:"Cómo trabajamos", text:"Nuestra cultura convierte los cinco valores anteriores en comportamientos diarios, no en carteles en la pared.",
      points:[ "Sentido de pertenencia (ownership) — cada persona responde por los resultados, no solo por las tareas.", "Mérito y retroalimentación directa, por encima de la jerarquía o la antigüedad.", "La colaboración entre Inversión, Riesgo, Finanzas y Operaciones es obligatoria, no opcional.", "Un ritmo de trabajo sostenible — una carrera larga vale más que un agotamiento rápido." ] }
  },
  modelPage:{
    hero:{ eyebrow:"GOBERNANZA Y RIESGO", title:"Cómo se mantienen separados la decisión, el riesgo y la auditoría", sub:"TUZOD Capital se basa en un modelo de tres líneas de defensa: quien decide nunca es quien evalúa el riesgo, y una tercera línea independiente verifica ambas." },
    intro:{ title:"Por qué separamos las líneas", text:"Una decisión de inversión y el juicio sobre su riesgo nunca deberían recaer en la misma persona. Esta única regla de diseño da forma a toda nuestra organización — ver el detalle completo en la página Estructura." },
    lines:[
      { num:"LÍNEA 1", title:"Inversión", desc:"Responsable de la decisión de inversión y de su resultado.", points:["Investigación y análisis","Gestión de carteras","Originación de oportunidades"] },
      { num:"LÍNEA 2", title:"Riesgo y Cumplimiento", desc:"Cuestiona de forma independiente a la Línea 1, antes y después de comprometer el capital.", points:["Gestión de riesgos","Legal y cumplimiento","Seguridad de la información"] },
      { num:"LÍNEA 3", title:"Auditoría Interna", desc:"Reporta al Comité de Auditoría y al Directorio; verifica que las Líneas 1-2 funcionen según lo diseñado.", points:["Verificación independiente","Línea de reporte funcional al Directorio, no al CEO","Dependencia administrativa del CEO"] }
    ],
    riskIntro:{ eyebrow:"MARCO DE RIESGO", title:"Cómo evaluamos el riesgo", sub:"Una escala coherente de 1 a 5 para probabilidad e impacto hace que los juicios sean comparables entre todas las divisiones." },
    riskScale:{ title:"Método de puntuación", text:"Puntaje = Probabilidad × Impacto, cada uno en escala de 1 a 5. Cuatro niveles resultantes: Bajo (1–3), Medio (4–7), Alto (8–14), Crítico (15–25). Todo riesgo \"Crítico\" requiere un plan de mitigación aprobado por el Directorio." },
    riskCategories:[
      { title:"Inversión y Mercado", level:"critical", desc:"Riesgo de mercado, concentración de cartera, liquidez de inversión y exposición de contraparte/crédito." },
      { title:"Operacional", level:"critical", desc:"Procesamiento de transacciones, TI y ciberseguridad, fraude interno y dependencia de personal clave." },
      { title:"Legal y Cumplimiento", level:"high", desc:"Exposición contractual y legal, y cumplimiento regulatorio en cada jurisdicción donde operamos." },
      { title:"Estratégico, Reputacional y Finanzas Corporativas", level:"high", desc:"Riesgo reputacional y la posición de liquidez y capital de la propia empresa." }
    ], riskFoot:"Cada categoría se revisa al menos una vez al año, liderada por la división de Riesgo y Cumplimiento."
  },
  structurePage:{
    hero:{ eyebrow:"ESTRUCTURA ORGANIZACIONAL", title:"Seis divisiones, una sola línea de reporte al CEO", sub:"Un modelo operativo objetivo construido en torno a una regla innegociable: quien decide una inversión nunca es quien evalúa su riesgo." },
    governance:{ title:"Cadena de gobernanza", text:"Junta General de Accionistas → Directorio (Comité de Inversión · Comité de Auditoría · Comité de Nombramientos y Remuneraciones) → CEO. El Consejo de Supervisión es elegido de forma independiente por los accionistas y supervisa en paralelo al Directorio. Auditoría Interna reporta funcionalmente al Comité de Auditoría/Directorio y administrativamente al CEO." },
    blocks:[
      { role:"Inversión", head:"Director de Inversiones (CIO)", desc:"Línea de defensa 1.", points:["Investigación y análisis","Gestión de carteras","Desarrollo de oportunidades de inversión"] },
      { role:"Riesgo y Cumplimiento", head:"Director de Riesgos (CRO)", desc:"Línea de defensa 2.", points:["Gestión de riesgos","Legal y cumplimiento","Seguridad de la información"] },
      { role:"Finanzas", head:"Director Financiero (CFO)", desc:"", points:["Contabilidad","FP&A","Control presupuestario"] },
      { role:"Operaciones y TI", head:"Director de Operaciones (COO)", desc:"", points:["Operaciones / back office","Infraestructura tecnológica","Operación de seguridad de la información"] },
      { role:"Personas y Administración", head:"—", desc:"", points:["Reclutamiento y capacitación","Políticas de RR.HH.","Administración general"] },
      { role:"Desarrollo de Negocio y Relación con Inversores", head:"—", desc:"", points:["Desarrollo de negocio","Relación con inversores","Marketing y comunicación"] }
    ], note:"Este es un modelo objetivo: las divisiones pueden combinarse por debajo de aproximadamente 25-30 empleados (p. ej., Operaciones y Finanzas bajo un mismo COO/CFO), pero el límite entre Inversión y Riesgo y Cumplimiento se mantiene separado desde el principio."
  },
  contactPage:{
    hero:{ eyebrow:"CONTACTO", title:"Habla con TUZOD Capital", sub:"Para relaciones con inversores, alianzas o consultas generales, contáctanos a continuación." },
    form:{ name:"Nombre completo", email:"Correo electrónico", subject:"Asunto", message:"Mensaje", submit:"Enviar mensaje", success:"Gracias — hemos recibido tu mensaje. Te responderemos pronto.", note:"Los mensajes enviados a través de este formulario seguro llegan directamente a nuestro equipo. También puedes escribirnos directamente al correo indicado arriba.", error:"Ocurrió un problema al enviar el mensaje — inténtalo de nuevo o escríbenos directamente por correo." },
    general:{ emailLabel:"Correo", email:"contact@tuzod.capital", locationLabel:"Con sede en", location:"Ciudad Ho Chi Minh, Vietnam", note:"La información detallada de la oficina se publicará aquí una vez finalizada." }
  },
  privacyPage:{ meta:{ updated:"Plantilla — última edición 20 nov 2026" },
    intro:"Esta página describe, a modo de plantilla, cómo tuzod.capital trataría los datos personales. Aún no ha sido revisada por asesoría legal calificada y no debe usarse tal cual antes de publicar el sitio definitivo.",
    sections:[
      { heading:"1. Alcance", body:"Aplica a los visitantes de tuzod.capital y a quienes envíen información a través del formulario de contacto." },
      { heading:"2. Información que recopilamos", body:"Los datos enviados por el formulario de contacto (nombre, correo, asunto, mensaje) y datos técnicos estándar (dirección IP, tipo de navegador, páginas visitadas) mediante registros web habituales." },
      { heading:"3. Cómo la usamos", body:"Para responder consultas, operar y mejorar el sitio, y cumplir obligaciones legales/regulatorias." },
      { heading:"4. Cookies", body:"El sitio guarda tu preferencia de idioma en el almacenamiento local de tu navegador; esta versión no utiliza cookies de publicidad o rastreo de terceros." },
      { heading:"5. Compartición de datos", body:"No vendemos datos personales. Pueden compartirse con proveedores de servicios estrictamente para operar el sitio, o cuando la ley lo exija." },
      { heading:"6. Conservación", body:"Los datos del formulario de contacto se conservan solo el tiempo necesario para atender la consulta, salvo que la ley exija un plazo mayor." },
      { heading:"7. Tus derechos", body:"Conforme a la ley aplicable (incluido el Decreto 13/2023/ND-CP de Vietnam sobre protección de datos personales), puedes solicitar acceso, corrección o eliminación de tus datos escribiendo a contact@tuzod.capital." },
      { heading:"8. Visitantes internacionales", body:"Si accedes a este sitio desde fuera de Vietnam, tus datos podrían procesarse en Vietnam; el uso del sitio implica tu consentimiento a esa transferencia." },
      { heading:"9. Cambios a esta política", body:"Podemos actualizar esta página; la fecha de \"última edición\" indicada arriba cambiará en consecuencia." }
    ] },
  termsPage:{ meta:{ updated:"Plantilla — última edición 20 nov 2026" },
    intro:"Esta página es una plantilla y no constituye asesoría legal ni de inversión. Debe ser revisada por asesoría legal calificada antes de publicar el sitio.",
    sections:[
      { heading:"1. Ni oferta ni asesoría", body:"Nada en este sitio constituye una oferta o solicitud de compra o venta de valores, ni asesoría de inversión, legal o fiscal. Consulta a tus propios asesores antes de tomar decisiones financieras." },
      { heading:"2. Aceptación de los términos", body:"Al usar este sitio aceptas estos términos. Si no estás de acuerdo, por favor no uses el sitio." },
      { heading:"3. Propiedad intelectual", body:"Todo el contenido, logotipos y marcas de este sitio pertenecen a TUZOD Capital salvo que se indique lo contrario, y no pueden reproducirse sin permiso." },
      { heading:"4. Uso permitido", body:"Puedes navegar el sitio únicamente con fines informativos personales y no comerciales." },
      { heading:"5. Declaraciones prospectivas", body:"Cualquier declaración prospectiva en este sitio refleja únicamente opiniones actuales e implica riesgos e incertidumbres; los resultados reales pueden diferir significativamente." },
      { heading:"6. Sin garantías", body:"El sitio se proporciona \"tal cual\", sin garantías de ningún tipo, expresas o implícitas." },
      { heading:"7. Limitación de responsabilidad", body:"En la máxima medida permitida por la ley, TUZOD Capital no será responsable por daños derivados del uso de este sitio." },
      { heading:"8. Ley aplicable", body:"Estos términos se rigen por las leyes de Vietnam." },
      { heading:"9. Cambios a estos términos", body:"Podemos actualizar estos términos; el uso continuado tras un cambio constituye su aceptación." }
    ] },
  chatbot:{ title:"Asistente TUZOD", greeting:"Hola — puedo responder preguntas rápidas sobre TUZOD Capital: nuestra visión, modelo de gobernanza, estructura o cómo contactarnos. Elige un tema abajo, o escribe tu pregunta.",
    placeholder:"Escribe una pregunta…", fallback:"Aún no tengo una respuesta para eso — contáctanos directamente a contact@tuzod.capital y nuestro equipo te responderá.",
    topics:[
      { label:"Sobre TUZOD", key:"about", keywords:["sobre","quiénes","visión","misión","empresa"] },
      { label:"Gobernanza y riesgo", key:"model", keywords:["gobernanza","riesgo","modelo","defensa","cumplimiento"] },
      { label:"Estructura", key:"structure", keywords:["estructura","organización","equipo","división","ceo"] },
      { label:"Valores", key:"values", keywords:["valor","valores","cultura","integridad"] },
      { label:"Contacto", key:"contact", keywords:["contacto","correo","oficina"] },
      { label:"Privacidad", key:"privacy", keywords:["privacidad","datos","cookie"] }
    ],
    answers:{
      about:"La visión de TUZOD Capital es convertirse en la firma de gestión de capital más confiable de Vietnam gracias a la disciplina y la transparencia. Visión y misión completas en la página Nosotros.",
      model:"Operamos con un modelo de tres líneas de defensa: Inversión decide, Riesgo y Cumplimiento cuestiona de forma independiente, Auditoría Interna verifica ambas. Detalles en la página Gobernanza y Riesgo.",
      structure:"Seis divisiones reportan al CEO: Inversión, Riesgo y Cumplimiento, Finanzas, Operaciones y TI, Personas y Administración, Desarrollo de Negocio y Relación con Inversores. Organigrama completo en la página Estructura.",
      values:"Cinco valores fundamentales nos guían: Integridad, Disciplina, Transparencia, Alianza y Superación. Detalles en la página Nosotros.",
      contact:"Contáctanos a contact@tuzod.capital, o usa el formulario en la página Contacto.",
      privacy:"Consulta nuestra Política de Privacidad para saber cómo este sitio trata tus datos."
    } },
  footer:{ tagline:"Capital disciplinado. Gobernanza sistemática.", disclaimer:"Este sitio está en fase de desarrollo. Las cifras y datos de oficinas se definirán antes del lanzamiento público.", colExplore:"Explorar", colLegal:"Legal", colContact:"Contacto", copyright:"© 2026 TUZOD Capital. Todos los derechos reservados." }
},

};

