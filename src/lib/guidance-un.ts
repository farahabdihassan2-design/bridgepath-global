import type { Guidance } from "./guidance";
export const additionalUnGuidance: Record<string, Guidance> = {
  Russian: {
    heading: "Двигайтесь вперёд с уверенностью.",
    intro: "Право на работу, доступ к платежам и безопасное трудоустройство — на вашем языке.",
    legal: "Юридический контрольный список",
    payment: "Подготовка платежей и счетов",
    compliance: "Проверка условий найма",
    progress: "завершено",
    legalSteps: [
      [
        "Подтвердите документы личности",
        "Соберите имеющиеся документы и уточните допустимые альтернативы у квалифицированного консультанта.",
      ],
      [
        "Проверьте статус и право на работу",
        "Уточните, позволяет ли ваш визовый или резидентский статус выбранный вид работы.",
      ],
      [
        "Проверьте разрешения и местные требования",
        "Уточните разрешение на работу, налоговую регистрацию и профессиональные лицензии у компетентных органов.",
      ],
      [
        "Изучите письменный договор",
        "До подписания согласуйте оплату, обязанности, рабочие часы и доступный порядок подачи жалоб.",
      ],
    ],
    paymentSteps: [
      [
        "Подготовьте банковский или мобильный счёт",
        "Уточните принимаемые документы, комиссии и ограничения у регулируемых провайдеров.",
      ],
      [
        "Проверьте трансграничные выплаты",
        "Уточните доступность, обмен валют, комиссии и проверку получателя.",
      ],
      [
        "Проверьте налоги и счета",
        "Уточните регистрацию, отчётность и требования к счетам у местного налогового консультанта.",
      ],
      [
        "Подготовьте счёт за услуги",
        "Укажите обе стороны, описание услуг, валюту, условия оплаты и необходимые регистрационные данные.",
      ],
    ],
    complianceSteps: [
      [
        "Проверьте конкретное право на работу",
        "С согласия кандидата проверьте разрешение на работу и срок его действия, визовые или резидентские основания и процедуры лицензирования у трудовых и миграционных органов выбранной страны.",
      ],
      [
        "Отбирайте по навыкам",
        "Оценивайте профессиональные компетенции и необходимые адаптации, а не гражданство или только местные дипломы.",
      ],
      [
        "Согласуйте справедливую оплачиваемую работу",
        "Зафиксируйте оплату, часы, надзор, сроки продления и критерии перехода на постоянную работу. Постоянная должность не гарантирована.",
      ],
      [
        "Защитите данные и контролируйте продления",
        "Собирайте только необходимые данные, ограничьте доступ, назначьте даты проверки и безопасный канал жалоб.",
      ],
    ],
    caution:
      "Общие рекомендации, не юридическая или налоговая консультация. Правила зависят от статуса, страны и вида работы. Подтвердите актуальные требования у компетентных органов.",
  },
  Spanish: {
    heading: "Avanza con claridad.",
    intro: "Autorización de trabajo, acceso a pagos e incorporación segura — en tu idioma.",
    legal: "Lista de acciones legales",
    payment: "Preparación de pagos y facturas",
    compliance: "Asistente de cumplimiento laboral",
    progress: "completado",
    legalSteps: [
      [
        "Confirma tus documentos de identidad",
        "Reúne los documentos disponibles y consulta alternativas aceptadas con un asesor cualificado.",
      ],
      [
        "Comprueba tu situación y derecho a trabajar",
        "Confirma si tu situación de visado o residencia permite la vía de trabajo elegida.",
      ],
      [
        "Confirma permisos y requisitos locales",
        "Consulta la autorización de trabajo, el registro fiscal y las licencias profesionales con las autoridades competentes.",
      ],
      [
        "Revisa un acuerdo escrito",
        "Confirma una remuneración justa, funciones, horarios y un procedimiento accesible de reclamación antes de firmar.",
      ],
    ],
    paymentSteps: [
      [
        "Prepara una cuenta bancaria o de dinero móvil",
        "Pregunta a proveedores regulados qué documentos aceptan y compara comisiones y restricciones.",
      ],
      [
        "Confirma los pagos transfronterizos",
        "Comprueba disponibilidad, cambio de divisas, comisiones y verificación del destinatario.",
      ],
      [
        "Comprueba obligaciones fiscales y de facturación",
        "Confirma registro, declaraciones y requisitos de facturación con un asesor fiscal local.",
      ],
      [
        "Prepara tu factura de servicios",
        "Incluye ambas partes, descripción del servicio, moneda, condiciones de pago y datos de registro aplicables.",
      ],
    ],
    complianceSteps: [
      [
        "Verifica el derecho específico a trabajar",
        "Con el consentimiento del candidato, verifica la autorización de trabajo y su vigencia, la elegibilidad del visado o residencia y los procedimientos de licencia profesional con las autoridades laborales y migratorias del país seleccionado.",
      ],
      [
        "Selecciona según las competencias",
        "Evalúa competencias relevantes y ajustes razonables, no la nacionalidad ni únicamente títulos locales.",
      ],
      [
        "Acuerda una vía justa y remunerada",
        "Documenta remuneración, horarios, supervisión, renovaciones y criterios de incorporación. No prometas un puesto permanente.",
      ],
      [
        "Protege datos y supervisa renovaciones",
        "Recoge solo datos necesarios, restringe el acceso, fija revisiones y ofrece un canal seguro de reclamación.",
      ],
    ],
    caution:
      "Orientación general, no asesoramiento jurídico ni fiscal. Las reglas varían según situación, país y vía de trabajo. Confirma los requisitos actuales con la autoridad competente.",
  },
};
