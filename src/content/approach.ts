import { ApproachStage } from "../types/content";

export const approachStages: ApproachStage[] = [
  {
    step: "01",
    slug: "discover-opportunity-assessment",
    title: {
      en: "Discover",
      it: "Scoperta",
      ar: "الاستكشاف",
    },
    subtitle: {
      en: "Context qualification and friction mapping",
      it: "Qualificazione del contesto e mappatura delle inefficienze",
      ar: "تحديد السياق ورسم خرائط نقاط الاختناق",
    },
    description: {
      en: "Look closely at how work actually moves through the company and where teams lose time. The goal is to spot where AI solves a real problem—and skip the ideas that only sound good in a slide deck.",
      it: "Osservare da vicino come scorre davvero il lavoro in azienda e dove i team perdono tempo. L'obiettivo è individuare dove l'IA risolve un problema reale, lasciando da parte ciò che funziona solo sulle slide.",
      ar: "النظر عن قرب في كيفية سير العمل فعلياً وأين يضيع وقت الفرق. الهدف هو تمييز المواضع التي يحل فيها الذكاء الاصطناعي مشكلة حقيقية، وتجاوز الأفكار التي تبدو جيدة على الورق فقط.",
    },
    inputs: {
      en: "Workflow telemetry, executive strategy, domain interviews, historical data samples",
      it: "Telemetria dei flussi di lavoro, strategia direzionale, interviste agli esperti, campioni di dati storici",
      ar: "بيانات تدفق العمليات، الاستراتيجية التنفيذية، مقابلات خبراء المجال، عينات البيانات التاريخية",
    },
    outputs: {
      en: "Opportunity qualification register, high-level feasibility report, data readiness scorecard",
      it: "Registro di qualificazione delle opportunità, studio di fattibilità preliminare, scorecard di prontezza dei dati",
      ar: "سجل تأهيل الفرص، تقرير الجدوى الأولي، بطاقة قياس جاهزية البيانات",
    },
    decisionGate: {
      en: "Strategic relevance and demonstrable economic return before exploratory code is written.",
      it: "Rilevanza strategica e ritorno economico dimostrabile prima di scrivere qualsiasi codice esplorativo.",
      ar: "الملاءمة الاستراتيجية والعائد الاقتصادي القابل للإثبات قبل كتابة أي كود استكشافي.",
    },
    deliverables: {
      en: [
        "Context Qualification Register & Strategic Friction Map",
        "Data Gravity & Enterprise Readiness Diagnostic",
        "Executive AI Transformation Charter & Investment Gates",
        "Initial Value Realization & Economic Feasibility Matrix",
      ],
      it: [
        "Registro di qualificazione del contesto e mappa delle inefficienze",
        "Diagnosi di gravità e prontezza dei dati aziendali",
        "Charter di trasformazione IA e banchi di investimento",
        "Matrice iniziale di realizzazione del valore e fattibilità economica",
      ],
      ar: [
        "سجل تأهيل السياق وخريطة الاختناقات التشغيلية",
        "تشخيص جاهزية البيانات وأهميتها الاستراتيجية",
        "ميثاق التحول للذكاء الاصطناعي ومراحل الاستثمار",
        "مصفوفة تحقيق القيمة الأولية والجدوى الاقتصادية",
      ],
    },
    governanceReview: {
      en: "Ethical feasibility & strategic alignment sign-off before allocating exploratory technical capital.",
      it: "Approvazione della fattibilità etica e dell'allineamento strategico prima di allocare capitale tecnico esplorativo.",
      ar: "اعتماد الجدوى الأخلاقية والتوافق الاستراتيجي قبل تخصيص الموارد التقنية الاستكشافية.",
    },
  },
  {
    step: "02",
    slug: "validate-boundary-testing",
    title: {
      en: "Validate",
      it: "Validazione",
      ar: "التحقق والتقييم",
    },
    subtitle: {
      en: "Hypothesis testing and boundary verification",
      it: "Test delle ipotesi e verifica dei confini operativi",
      ar: "اختبار الفرضيات والتحقق من حدود الأمان",
    },
    description: {
      en: "Build focused prototypes against real company constraints—not cherry-picked examples. We test accuracy, hallucinations, speed, and data privacy in a safe sandbox before anything touches live systems.",
      it: "Costruire prototipi mirati su vincoli reali, non su esempi ideali. Verifichiamo accuratezza, allucinazioni, velocità e riservatezza dei dati in un ambiente isolato prima di toccare i sistemi operativi.",
      ar: "بناء نماذج تجريبية مركّزة في ظل قيود العمل الحقيقية لا الأمثلة المنتقاة. نختبر الدقة والأخطاء والسرعة وخصوصية البيانات في بيئة آمنة قبل الاقتراب من الأنظمة الفعلية.",
    },
    inputs: {
      en: "Sanitized domain datasets, evaluation rubrics, target latency/cost thresholds",
      it: "Dataset sanitizzati, criteri di valutazione, soglie prestabilite di latenza e costo",
      ar: "مجموعات بيانات منقحة، معايير تقييم محددة، عتبات مستهدفة للتكلفة وسرعة الاستجابة",
    },
    outputs: {
      en: "Empirical evaluation benchmarks, accuracy matrix, security and compliance risk review",
      it: "Benchmark di valutazione empirica, matrice di accuratezza, analisi dei rischi di sicurezza e conformità",
      ar: "مؤشرات تقييم تجريبية، مصفوفة الدقة والموثوقية، مراجعة مخاطر الأمان والامتثال",
    },
    decisionGate: {
      en: "Accuracy and safety thresholds met under adversarial edge cases.",
      it: "Raggiungimento delle soglie di accuratezza e sicurezza anche in casi limite avversari.",
      ar: "تحقيق عتبات الدقة والأمان في مواجهة الحالات القصوى والمعقدة.",
    },
    deliverables: {
      en: [
        "Adversarial Red-Teaming Benchmark Report",
        "Hallucination & Drift Boundary Matrix",
        "Sandboxed Latency/Cost Optimization Model",
        "Proof-of-Concept Verification Dossier",
      ],
      it: [
        "Report di benchmark per red-teaming avversario",
        "Matrice dei limiti di allucinazione e deviazione",
        "Modello di ottimizzazione costi e latenza in sandbox",
        "Dossier di verifica del proof-of-concept",
      ],
      ar: [
        "تقرير تقييم اختبارات الاختراق والحماية",
        "مصفوفة حدود الهلوسة وانحراف النماذج",
        "نموذج ترشيد التكاليف والسرعة في بيئة تجريبية",
        "ملف توثيق إثبات المفهوم والتحقق",
      ],
    },
    governanceReview: {
      en: "Deterministic safety threshold validation & bias mitigation review under simulated production loads.",
      it: "Verifica delle soglie deterministiche di sicurezza e mitigazione dei bias sotto carichi simulati di produzione.",
      ar: "التحقق من عتبات الأمان الحتمية ومراجعة الحد من التحيز تحت أحمال إنتاج تجريبية.",
    },
  },
  {
    step: "03",
    slug: "design-systems-architecture",
    title: {
      en: "Design",
      it: "Progettazione",
      ar: "التصميم المعماري",
    },
    subtitle: {
      en: "Systems architecture and governance blueprinting",
      it: "Architettura dei sistemi e definizione delle regole di governance",
      ar: "هندسة النظم وتصميم أطر الحوكمة",
    },
    description: {
      en: "Design the production system for reliability: clear agent workflows, human review queues, logging, and clean fallbacks when something unexpected happens.",
      it: "Progettare il sistema per la produzione puntando sull'affidabilità: flussi chiari, code di revisione umana, log completi e percorsi di ripiego puliti in caso di imprevisti.",
      ar: "تصميم النظام ليعمل بثبات في الإنتاج: مسارات واضحة، وقوائم مراجعة بشرية، وسجلات دقيقة، وخطط بديلة سلسة عند حدوث أي طارئ.",
    },
    inputs: {
      en: "Validation benchmarks, integration topologies, enterprise RBAC/compliance policies",
      it: "Benchmark di validazione, topologie di integrazione, policy aziendali RBAC e di conformità",
      ar: "مؤشرات التحقق المعتمدة، مخططات التكامل التقني، سياسات الصلاحيات والامتثال المؤسسي",
    },
    outputs: {
      en: "Production technical architecture, API/event schemas, governance playbook, fallback policies",
      it: "Architettura tecnica di produzione, schemi API/eventi, playbook di governance, policy di fallback",
      ar: "المعمارية التقنية للإنتاج، مخططات الواجهات والأحداث، دليل الحوكمة، سياسات التعامل مع الطوارئ",
    },
    decisionGate: {
      en: "Architectural and security review sign-off with clear failure-mode containment.",
      it: "Approvazione della revisione architetturale e di sicurezza con contenimento garantito dei guasti.",
      ar: "اعتماد المراجعة المعمارية والأمنية مع خطة شاملة لاحتواء حالات الفشل المحتملة.",
    },
    deliverables: {
      en: [
        "Production Multi-Agent Blueprint & Deterministic State Machines",
        "Human-in-the-Loop Supervisory Topology & Escalation Rules",
        "Idempotent Event & Failover Specifications",
        "Telemetry, Observability, and Audit Trail Schemas",
      ],
      it: [
        "Progetto di produzione multi-agente e macchine a stati deterministiche",
        "Topologia di supervisione con controllo umano e regole di escalation",
        "Specifiche per eventi idempotenti e gestione failover",
        "Schemi di telemetria, osservabilità e audit trail",
      ],
      ar: [
        "مخطط إنتاج الأنظمة الوكيلة وآلات الحالات الحتمية",
        "هيكلية الإشراف البشري وقواعد التصعيد",
        "مواصفات الأحداث الحتمية واستعادة التشغيل بعد الأعطال",
        "مخططات المراقبة التشغيلية وسلاسل التدقيق",
      ],
    },
    governanceReview: {
      en: "Comprehensive security, data residency, and EU AI Act / sovereign jurisdictional compliance sign-off.",
      it: "Approvazione completa per sicurezza, residenza dei dati e conformità all'EU AI Act e giurisdizioni sovrane.",
      ar: "اعتماد شامل للأمان ومحلية البيانات والامتثال لقانون الذكاء الاصطناعي الأوروبي والأنظمة السيادية.",
    },
  },
  {
    step: "04",
    slug: "scale-operational-compounding",
    title: {
      en: "Scale",
      it: "Scalabilità",
      ar: "التوسع والتمكين",
    },
    subtitle: {
      en: "Production deployment and operational compounding",
      it: "Distribuzione in produzione e consolidamento operativo",
      ar: "الإطلاق المؤسسي ومضاعفة الأثر التشغيلي",
    },
    description: {
      en: "Roll out gradually to real teams, track inference costs and drift over time, and refine the system with real user feedback so value grows steadily.",
      it: "Rilasciare gradualmente ai team reali, tenere sotto controllo costi e stabilità nel tempo e migliorare il sistema con il feedback quotidiano degli utenti.",
      ar: "الإطلاق التدريجي للفرق الفعلية، ومتابعة التكاليف وثبات الأداء بمرور الوقت، وتحسين النظام باستمرار استناداً إلى ملاحظات المستخدمين.",
    },
    inputs: {
      en: "Production environment, enterprise identity systems, rollout schedule, monitoring infrastructure",
      it: "Ambiente di produzione, sistemi di identità aziendali, piano di rilascio, infrastruttura di monitoraggio",
      ar: "بيئة الإنتاج المعتمدة، أنظمة الهوية المؤسسية، جدول الإطلاق، بنية المراقبة التشغيلية",
    },
    outputs: {
      en: "Operational telemetry dashboards, automated model monitoring, organizational capability playbook",
      it: "Dashboard di telemetria operativa, monitoraggio automatizzato dei modelli, playbook di competenze",
      ar: "لوحات مؤشرات تشغيلية حية، مراقبة آلية لأداء النماذج، أدلة تمكين القدرات المؤسسية",
    },
    decisionGate: {
      en: "Sustained operational SLOs, cost predictability, and organizational adoption metrics.",
      it: "Mantenimento dei livelli di servizio (SLO), prevedibilità dei costi e adozione effettiva.",
      ar: "استدامة معايير جودة الخدمة (SLO)، واستقرار التكاليف، وتحقيق مؤشرات التبني المؤسسي.",
    },
    deliverables: {
      en: [
        "Multi-Cohort Phased Rollout Infrastructure Plan",
        "Real-Time Drift & Hallucination Telemetry Suite",
        "Continuous Unit-Economics Optimization Runbook",
        "Institutional Capability & Skill Transfer Playbook",
      ],
      it: [
        "Piano infrastrutturale di rilascio scaglionato per coorti",
        "Suite di telemetria in tempo reale per deviazione e affidabilità",
        "Runbook di ottimizzazione continua dei costi unitari",
        "Playbook per il trasferimento di competenze istituzionali",
      ],
      ar: [
        "خطة البنية التحتية للإطلاق التدريجي على مراحل",
        "منظومة المراقبة الحية لانحراف النماذج والموثوقية",
        "دليل التشغيل للتحسين المستمر لاقتصاديات التكلفة",
        "دليل نقل المعرفة وبناء القدرات المؤسسية",
      ],
    },
    governanceReview: {
      en: "Continuous auditability, SLA telemetry compliance, and long-term organizational governance review.",
      it: "Auditabilità continua, conformità della telemetria SLA e revisione periodica della governance organizzativa.",
      ar: "قابلية التدقيق المستمر، والامتثال لمؤشرات جودة الخدمة (SLA)، ومراجعة الحوكمة المؤسسية طويلة المدى.",
    },
  },
];
