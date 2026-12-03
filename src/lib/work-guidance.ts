import { guidance, regionalResources, type Guidance } from "./guidance";

export const workPathways = [
  "Local Formal Employment",
  "Remote Global Contracting",
  "Paid Returnship Trial",
] as const;
// General preparation prompts, not a country-specific legal determination.
const notes: Record<string, [string, string, string]> = {
  English: [
    "Confirm residence and work authorization, employment terms, payroll tax registration and any local professional licensing with the competent authorities before onboarding.",
    "Confirm self-employment rights and tax residence where you live, client-country contract requirements, cross-border payout access and any licensing needed to deliver the service. Remote work does not automatically remove authorization obligations.",
    "Confirm authorization for a paid trial, applicable labor protections and any professional licensing. Agree written pay, supervision, trial duration and conversion criteria; a permanent offer is not guaranteed.",
  ],
  Arabic: [
    "تحقق من الإقامة وتصريح العمل وشروط التوظيف والتسجيل الضريبي وأي ترخيص مهني محلي لدى الجهات المختصة قبل بدء العمل.",
    "تحقق من حق العمل الحر والإقامة الضريبية في بلد إقامتك، ومتطلبات العقود في بلد العميل والتحويلات الدولية والترخيص المهني. العمل عن بُعد لا يلغي التزامات التصريح تلقائياً.",
    "تحقق من تصريح التجربة المدفوعة وحماية العمال والترخيص المهني. اتفق كتابةً على الأجر والإشراف والمدة ومعايير التحويل؛ الوظيفة الدائمة غير مضمونة.",
  ],
  French: [
    "Confirmez le séjour, le droit au travail, les conditions d’emploi, l’inscription fiscale et les licences professionnelles auprès des autorités compétentes avant l’embauche.",
    "Vérifiez le droit au travail indépendant et la résidence fiscale dans votre pays de résidence, les contrats dans le pays du client, les paiements transfrontaliers et les licences. Le travail à distance ne supprime pas automatiquement les obligations d’autorisation.",
    "Vérifiez l’autorisation pour un essai rémunéré, les protections du travail et les licences. Convenez par écrit du salaire, de la supervision, de la durée et des critères de conversion ; un poste permanent n’est pas garanti.",
  ],
  Swahili: [
    "Thibitisha makazi, ruhusa ya kazi, masharti ya ajira, usajili wa kodi na leseni za taaluma na mamlaka husika kabla ya kuanza kazi.",
    "Thibitisha haki ya kujiajiri na makazi ya kodi unakoishi, masharti ya mkataba katika nchi ya mteja, malipo ya kimataifa na leseni. Kazi ya mbali haiondoi wajibu wa ruhusa moja kwa moja.",
    "Thibitisha ruhusa ya majaribio yanayolipwa, ulinzi wa wafanyakazi na leseni. Andikeni malipo, usimamizi, muda na vigezo vya kuajiri; ajira ya kudumu haijahakikishwa.",
  ],
  Chinese: [
    "入职前，请向主管机构确认居留与工作许可、雇佣条款、工资税登记及当地职业执照要求。",
    "请确认居住地的自雇权利与税务居民身份、客户所在国的合同要求、跨境收款渠道及服务所需执照。远程工作不会自动免除工作许可义务。",
    "请确认有薪试岗许可、劳动保护及职业执照要求，并书面约定报酬、监督、试岗期限与转正标准；永久职位并无保证。",
  ],
  Russian: [
    "До начала работы уточните право на проживание и работу, трудовые условия, регистрацию налогов с зарплаты и профессиональные лицензии у компетентных органов.",
    "Уточните право на самозанятость, налоговое резидентство, требования страны клиента, трансграничные выплаты и лицензии. Удалённая работа не отменяет разрешительные требования.",
    "Уточните разрешение на оплачиваемую пробную работу, трудовые гарантии и лицензии. Письменно согласуйте оплату, надзор, длительность и критерии перехода; постоянное место не гарантировано.",
  ],
  Spanish: [
    "Antes de incorporarte, confirma residencia y autorización de trabajo, condiciones laborales, registro fiscal de nómina y licencias profesionales con las autoridades competentes.",
    "Confirma el derecho al trabajo autónomo, residencia fiscal, requisitos contractuales del país del cliente, pagos transfronterizos y licencias. El trabajo remoto no elimina las obligaciones de autorización.",
    "Confirma la autorización para una prueba remunerada, protección laboral y licencias. Acuerda por escrito remuneración, supervisión, duración y criterios de incorporación; un puesto permanente no está garantizado.",
  ],
};
const globalScope: Record<string, string> = {
  English: "Your residence country and your client’s country",
  Arabic: "بلد إقامتك وبلد العميل",
  French: "Votre pays de résidence et le pays du client",
  Swahili: "Nchi unakoishi na nchi ya mteja",
  Chinese: "您的居住国与客户所在国",
  Russian: "Страна проживания и страна клиента",
  Spanish: "Tu país de residencia y el país del cliente",
};

export function workGuidance(region: string, pathway: string, language = "English") {
  const t = guidance[language] ?? guidance["English"];
  if (!t) throw new Error("Default guidance is missing");
  const index = Math.max(
    0,
    workPathways.findIndex((p) => p === pathway),
  );
  const note = (notes[language] ?? notes["English"])?.[index] ?? "";
  const jurisdiction =
    region === "Global / Remote" ? (globalScope[language] ?? globalScope["English"]) : region;
  const pathwayNote = `${jurisdiction} · ${note}`;
  const scoped: Guidance = {
    ...t,
    complianceSteps: t.complianceSteps.map(([title, description], i) => [
      title,
      i === 0 || i === 2 ? `${description} ${pathwayNote}` : `${jurisdiction} · ${description}`,
    ]),
  };
  const resource = regionalResources[region] ?? {
    name: `${region} — find official labor & work-permit authorities`,
    url: `https://www.google.com/search?q=${encodeURIComponent(`${region} official government labor ministry immigration work permit procedures`)}`,
  };
  return { guidance: scoped, pathwayNote, resource };
}
