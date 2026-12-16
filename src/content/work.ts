import { CaseStudy } from "../types/content";

export const caseStudies: CaseStudy[] = [
  {
    id: "opportunity-radar",
    slug: "ai-opportunity-radar",
    status: "illustrative",
    title: {
      en: "AI Opportunity Radar",
      it: "AI Opportunity Radar",
      ar: "رادار فرص الذكاء الاصطناعي",
    },
    tagline: {
      en: "Strategic prioritization framework for enterprise intelligence investments.",
      it: "Quadro di prioritizzazione strategica per investimenti di intelligenza aziendale.",
      ar: "إطار تحديد الأولويات الاستراتيجية للاستثمار في الذكاء الاصطناعي المؤسسي.",
    },
    summary: {
      en: "A practical scoring model that helps leadership compare, rank, and choose AI projects based on real business value, data readiness, and risk.",
      it: "Un modello di valutazione pratico che aiuta la leadership a confrontare, classificare e scegliere i progetti IA in base a valore reale, prontezza dei dati e rischi.",
      ar: "نموذج تقييم عملي يساعد القيادة على مقارنة مبادرات الذكاء الاصطناعي وترتيبها واختيار الأنسب وفق القيمة الفعلية وجاهزية البيانات والمخاطر.",
    },
    challenge: {
      en: "Leadership teams are flooded with AI pitches built on optimistic ROI guesses, no consistent way to weigh risk, and little clarity on whether the underlying data is even ready.",
      it: "I team direzionali ricevono decine di proposte IA basate su stime di ROI ottimistiche, senza un criterio condiviso per valutare i rischi né certezza che i dati siano davvero pronti.",
      ar: "تتلقى القيادات عشرات المقترحات المبنية على توقعات متفائلة للعائد، دون معيار موحد لتقييم المخاطر أو وضوح حول جاهزية البيانات الأساسية.",
    },
    approach: {
      en: "Constructed a multi-dimensional matrix evaluating Strategic Relevance, Data Gravity, Technical Feasibility, and Governance Constraints before capital commitment.",
      it: "Costruzione di una matrice multidimensionale che valuta rilevanza strategica, gravità dei dati, fattibilità tecnica e vincoli di governance prima dell'allocazione del capitale.",
      ar: "بناء مصفوفة متعددة الأبعاد لتقييم الملاءمة الاستراتيجية، وثقل البيانات، والجدوى التقنية، وقيود الحوكمة قبل الالتزام برأس المال.",
    },
    architecture: {
      en: "Four-tier diagnostic schema: Horizon 1 (Immediate Efficiency), Horizon 2 (Workflow Augmentation), Horizon 3 (Autonomous Re-architecture). Each initiative receives an audit score and prerequisite checklist.",
      it: "Schema diagnostico a quattro livelli: Orizzonte 1 (Efficienza immediata), Orizzonte 2 (Potenziamento dei flussi di lavoro), Orizzonte 3 (Riprogettazione autonoma). Ogni iniziativa riceve un punteggio di audit.",
      ar: "مخطط تشخيصي رباعي المستويات: الأفق 1 (الكفاءة الفورية)، الأفق 2 (تعزيز مسارات العمل)، الأفق 3 (إعادة الهيكلة الذاتية المستقلة). تتلقى كل مبادرة درجة تدقيق وقائمة متطلبات مسبقة.",
    },
    targetOutcomes: {
      en: [
        "Replacement of speculative AI pilots with defensible business cases",
        "Reduction of ungoverned shadow AI experiments across business units",
        "Clear alignment between executive strategy and engineering backlogs",
        "Standardized capital allocation and milestone-based funding gates",
      ],
      it: [
        "Sostituzione di progetti pilota speculativi con business case solidi",
        "Riduzione delle sperimentazioni IA non governate tra le business unit",
        "Allineamento chiaro tra strategia direzionale e roadmap ingegneristica",
        "Allocazione del capitale standardizzata con erogazioni basate su milestone",
      ],
      ar: [
        "استبدال التجارب الاستكشافية غير المجدية بدراسات جدوى اقتصادية دقيقة",
        "الحد من تطبيقات الذكاء الاصطناعي غير الخاضعة للرقابة عبر قطاعات الأعمال",
        "توافق محكم بين الاستراتيجية القيادية وخطط الفرق الهندسية",
        "تخصيص منضبط لرأس المال مع بوابات تمويل مرتبطة بتحقيق الإنجازات",
      ],
    },
    capabilities: {
      en: ["Value Modeling", "Risk Scoring", "Portfolio Strategy", "Data Readiness"],
      it: ["Modellazione del valore", "Valutazione del rischio", "Strategia di portafoglio", "Prontezza dei dati"],
      ar: ["نمذجة القيمة", "تقييم المخاطر", "استراتيجية المحفظة", "جاهزية البيانات"],
    },
    diagramType: "radar",
  },
  {
    id: "copilot-blueprint",
    slug: "enterprise-copilot-blueprint",
    status: "illustrative",
    title: {
      en: "Enterprise Copilot Blueprint",
      it: "Enterprise Copilot Blueprint",
      ar: "مخطط المساعد الذكي للمؤسسات",
    },
    tagline: {
      en: "Reference architecture for grounded, secure, and context-aware enterprise assistance.",
      it: "Architettura di riferimento per un'assistenza aziendale contestuale, sicura e verificabile.",
      ar: "معمارية مرجعية لمساعد رقمي مؤسسي موثوق وآمن ومدرك للسياق.",
    },
    summary: {
      en: "A reference design for an internal company assistant that cites its sources, respects user permissions, and never leaks private data across teams.",
      it: "Un'architettura di riferimento per un assistente aziendale interno che cita sempre le fonti, rispetta i permessi utente e protegge i dati riservati tra i reparti.",
      ar: "تصميم مرجعي لمساعد مؤسسي داخلي يوثّق مصادره دائماً، ويحترم صلاحيات كل مستخدم، ويمنع تسرب البيانات بين الأقسام.",
    },
    challenge: {
      en: "Off-the-shelf language models guess when they don't know internal facts, ignore who is allowed to see what, and can easily expose confidential company material.",
      it: "I modelli linguistici generici improvvisano quando non conoscono le informazioni interne, ignorano chi può accedere a cosa e rischiano di esporre documenti riservati.",
      ar: "النماذج اللغوية العامة تخمّن عند غياب المعلومات الداخلية، ولا تراعي صلاحيات الاطلاع، مما يعرض المستندات السرية للانكشاف.",
    },
    approach: {
      en: "Engineered a layered architecture decoupling user intent parsing, multi-vector contextual retrieval, zero-trust permission filters, and supervised synthesis.",
      it: "Progettazione di un'architettura a livelli che separa l'analisi dell'intento, il recupero contestuale multi-vettore, i filtri zero-trust e la sintesi supervisionata.",
      ar: "هندسة معمارية متعددة الطبقات تفصل بين استيعاب المقصد، والاسترجاع السياقي متعدد المتجهات، وفلاتر الأمان بانعدام الثقة (Zero-Trust)، والتوليف الخاضع للإشراف.",
    },
    architecture: {
      en: "Ingestion pipeline with document chunking, semantic vector index + hybrid lexical search, dynamic authorization gateway, LLM orchestration with structured schema outputs, and full telemetry logging.",
      it: "Pipeline di ingestione con segmentazione dei documenti, indice vettoriale semantico + ricerca lessicale ibrida, gateway di autorizzazione dinamica, orchestrazione LLM con output strutturati e telemetria completa.",
      ar: "مسار استيعاب يشتمل على تقسيم المستندات، وفهرس متجهات دلالي مع بحث لفظي هجين، وبوابة مصادقة ديناميكية، وتنسيق للنماذج بمخرجات منظمة وسجلات مراقبة متكاملة.",
    },
    targetOutcomes: {
      en: [
        "Verifiable source attribution for 100% of generated responses",
        "Zero cross-departmental data leakage through dynamic ACL enforcement",
        "Observable inference latency and cost tracking per business unit",
        "Continuous feedback loop for prompt and embedding evaluation",
      ],
      it: [
        "Attribuzione verificabile delle fonti per il 100% delle risposte generate",
        "Nessuna fuga di dati intersettoriale grazie al controllo dinamico degli accessi",
        "Latenza di inferenza osservabile e monitoraggio dei costi per business unit",
        "Ciclo di feedback continuo per la valutazione di prompt ed embedding",
      ],
      ar: [
        "إسناد موثق للمصادر لجميع الإجابات التوليدية بنسبة 100%",
        "منع تسرب البيانات بين الإدارات عبر تطبيق صارم للتحكم بالوصول",
        "تتبع دقيق لزمن الاستجابة والتكلفة التشغيلية لكل وحدة عمل",
        "حلقة تغذية راجعة مستمرة لتقييم جودة النماذج والتضمينات اللغوية",
      ],
    },
    capabilities: {
      en: ["RAG Architecture", "Zero-Trust Security", "Prompt Engineering", "Evaluation Pipelines"],
      it: ["Architettura RAG", "Sicurezza Zero-Trust", "Prompt Engineering", "Pipeline di valutazione"],
      ar: ["معمارية RAG", "أمان انعدام الثقة", "هندسة الأوامر", "مسارات التقييم"],
    },
    diagramType: "copilot",
  },
  {
    id: "autonomous-operations",
    slug: "autonomous-operations-layer",
    status: "illustrative",
    title: {
      en: "Autonomous Operations Layer",
      it: "Autonomous Operations Layer",
      ar: "طبقة العمليات الذاتية المستقلة",
    },
    tagline: {
      en: "Event-triggered workflow orchestration with guaranteed idempotency and human oversight.",
      it: "Orchestrazione di flussi basata su eventi con idempotenza garantita e supervisione umana.",
      ar: "تنسيق مسارات العمل الموجهة بالأحداث مع ضمان استقرار التنفيذ والإشراف البشري.",
    },
    summary: {
      en: "A resilient operations concept that replaces brittle automation scripts with durable workflows, explicit approval checks, and safe rollbacks.",
      it: "Un modello operativo solido che sostituisce script di automazione fragili con flussi durevoli, controlli di approvazione espliciti e rollback sicuri.",
      ar: "تصميم تشغيلي متين يستبدل برمجيات الأتمتة الهشة بمسارات عمل مستقرة، وموافقات واضحة، وإمكانية التراجع الآمن عند الحاجة.",
    },
    challenge: {
      en: "Traditional RPA and quick glue scripts break silently whenever an upstream field changes, leaving teams to untangle missing records by hand.",
      it: "L'RPA tradizionale e gli script improvvisati si rompono in silenzio appena cambia un campo a monte, costringendo i team a ricostruire a mano i dati mancanti.",
      ar: "تتعطل أدوات الأتمتة التقليدية بصمت بمجرد تغيّر أي حقل في الأنظمة المرتبطة، مما يضطر الفرق لتصحيح السجلات يدوياً.",
    },
    approach: {
      en: "Established event-driven durable workflow execution where multi-step autonomous agent tasks are partitioned into observable checkpoints with automatic compensation logic.",
      it: "Adozione dell'esecuzione di flussi durevoli basati su eventi in cui i compiti multi-step degli agenti sono suddivisi in checkpoint osservabili con logica di compensazione.",
      ar: "تأسيس تنفيذ متين للعمليات المستندة إلى الأحداث، حيث يتم تجزئة مهام الوكلاء متعددة الخطوات إلى نقاط فحص خاضعة للمراقبة مع منطق تعويضي تلقائي.",
    },
    architecture: {
      en: "Distributed event bus, durable state machine runner, agent execution sandbox, policy decision point for high-consequence actions, and an immutable cryptographic audit log.",
      it: "Event bus distribuito, motore di macchine a stati durevoli, sandbox di esecuzione agenti, punto di decisione politica per azioni critiche e registro di audit crittografico immutabile.",
      ar: "ناقل أحداث موزع، ومحرك آلات حالات متين، وبيئة معزولة لتنفيذ الوكلاء، ونقطة اتخاذ قرارات سياسية للإجراءات الحيوية، وسجل تدقيق تشفيري غير قابل للتعديل.",
    },
    targetOutcomes: {
      en: [
        "Durable, fault-tolerant execution across heterogeneous cloud systems",
        "Deterministic human escalation when model confidence falls below threshold",
        "Zero silent automation failures with real-time anomaly alerts",
        "Complete, tamper-evident audit logs for regulatory compliance",
      ],
      it: [
        "Esecuzione resiliente e tollerante ai guasti su sistemi cloud eterogenei",
        "Escalation deterministica all'operatore umano quando la confidenza del modello è insufficiente",
        "Zero guasti silenziosi nell'automazione con allarmi in tempo reale per anomalie",
        "Registri di audit completi e verificabili per conformità normativa",
      ],
      ar: [
        "تنفيذ متين ومقاوم للأعطال عبر البيئات السحابية غير المتجانسة",
        "تصعيد حتمي للمراجعة البشرية عند انخفاض مستوى ثقة النموذج عن الحد المطلوب",
        "القضاء التام على أعطال الأتمتة الصامتة مع تنبيهات فورية للشذوذ",
        "سجلات تدقيق كاملة ومحمية بالوسائل التشفيرية للامتثال التنظيمي",
      ],
    },
    capabilities: {
      en: ["State Orchestration", "Event Architecture", "Agent Sandboxing", "Audit Trails"],
      it: ["Orchestrazione a stati", "Architettura a eventi", "Sandboxing di agenti", "Tracciabilità di audit"],
      ar: ["تنسيق الحالات", "معمارية الأحداث", "عزل الوكلاء", "مسارات التدقيق"],
    },
    diagramType: "autonomous",
  },
];
