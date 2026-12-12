<script setup lang="ts">
import { useData } from 'vitepress';
import { computed, nextTick, ref } from 'vue';
import { productDestination } from '../product-routes';

const { lang } = useData();

// Prefixes internal paths with the current locale (no-op for English).
// Quiz links are hardcoded as English-rooted paths; without this the result
// page sends every non-EN visitor back to the English copies.
const localeUrl = (path: string): string => {
    const base = lang.value.split('-')[0];
    const localized = base === 'en' ? path : `/${base}${path}`;
    return productDestination(localized) ?? localized;
};

// --- i18n ---
const i18n: Record<string, Record<string, string>> = {
    'en-US': {
        // Questions
        q_formFactor: 'What style are you looking for?',
        o_inEar: 'In-ear (sealed fit)',
        o_inEar_d: 'Like AirPods Pro — best sound isolation & ANC',
        o_openFit: 'Open-fit (no seal)',
        o_openFit_d: 'Like AirPods 4 — natural feel, less isolation',
        o_overEar: 'Over-ear headphones',
        o_overEar_d: 'Like AirPods Max — premium, full-size',
        q_device: 'What will you primarily use them with?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'iOS devices only',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, etc.',
        o_appleMix: 'Multiple Apple devices',
        o_appleMix_d: 'iPhone + Mac, want seamless switching',
        o_other: 'Windows / Android',
        o_other_d: 'Non-Apple devices',
        q_useCase: 'What will you mainly use them for?',
        o_commute: 'Commute / travel',
        o_commute_d: 'Transparency mode matters, ANC for transit noise',
        o_gym: 'Gym / sports',
        o_gym_d: 'Sweatproof, durable, secure fit',
        o_calls: 'Phone calls / meetings',
        o_calls_d: 'Best microphone quality matters',
        o_casual: 'Casual listening',
        o_casual_d: 'All-around everyday use',
        q_priority: 'What matters most to you?',
        o_anc: 'Best noise cancelling',
        o_anc_d: 'Block out as much noise as possible',
        o_features: 'Most features',
        o_features_d: 'iCloud Connect, adaptive audio, latest tech',
        o_stable: 'Most stable & proven',
        o_stable_d: 'Reliable, well-tested, community favorite',
        o_latest: 'Latest & newest',
        o_latest_d: 'Newest design, latest model — AirPods Pro 3 look',
        o_budget: 'Best value',
        o_budget_d: 'Good quality without spending too much',
        q_sound: 'What sound do you prefer?',
        o_bass: 'Bass-heavy',
        o_bass_d: 'Punchy lows, great for hip-hop/EDM',
        o_balanced: 'Balanced',
        o_balanced_d: 'Even sound, best transparency mode',
        q_ordering: 'How do you want to order?',
        q_ordering_hint:
            'Agents like ZentBuy let you order from Weidian stores, consolidate shipping, and get QC photos before shipping.',
        o_agent: 'Through an agent (ZentBuy)',
        o_agent_d: 'Consolidate shipping, QC photos, more options',
        o_direct: 'Direct from a trusted seller',
        o_direct_d: 'Order from seller websites directly',
        o_alibaba: 'Via Alibaba',
        o_alibaba_d: 'Easy ordering, familiar platform',
        o_unsure: 'Not sure yet',
        o_unsure_d: "I'll decide later",
        q_seller: 'What matters most in a seller?',
        o_price: 'Cheapest prices',
        o_price_d: 'Lowest prices across the board',
        o_shipping: 'Fastest shipping',
        o_shipping_d: 'Quickest delivery times',
        o_support: 'Best customer support',
        o_support_d: 'Great support & most payment options',
        o_any: "Don't mind",
        o_any_d: "They're all good — just show me the result",
        q_payment: 'Do you need a specific payment method?',
        q_payment_hint:
            'Payment methods vary by seller and country. Check the current checkout before ordering.',
        o_card: 'Credit / Debit Card',
        o_card_d: 'Accepted by all sellers',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity & Jenny',
        o_regional: 'Regional (PIX, Swish, PayU, etc.)',
        o_regional_d: 'HiCity has the most regional options',
        o_payAny: "Don't care",
        o_payAny_d: 'Any payment method is fine',
        // Results
        learnMore: 'Learn more',
        orderLink: 'Learn more about ordering options.',
        readyToBuy: 'Ready to buy?',
        ourPick: 'Our Pick',
        fromEarhive: 'from Earhive',
        orderViaZentBuy: 'Order via ZentBuy',
        viewWeidianLinks: 'View Weidian links',
        howToBuyGuide: 'How to Buy Guide',
        orderFrom: 'Order from',
        allSellerLinks: 'All seller links',
        sellerUnavailable: 'No current listing from this seller. Check the other sellers below.',
        alibabaUnavailable: 'Not currently listed on Alibaba. Order directly from a trusted seller below:',
        onlySeller: 'The only seller with this version right now.',
        comparePayments: 'Compare payment methods',
        bestPrices: 'Best prices',
        fastestShipping: 'Fastest shipping',
        bestSupport: 'Best support',
        orUseZentBuy: 'Or use ZentBuy (agent)',
        allLinksWeidian: 'All links & Weidian',
        weidianStore: 'Weidian Store (via ZentBuy)',
        zentbuySignup: 'Sign up for ZentBuy — 40% off shipping coupon',
        stillHaveQuestions: 'Still have questions?',
        joinDiscord: 'Join the Discord',
        askOwners: 'Unsure between two picks? Ask 73k owners on Discord',
        back: 'Back',
        changeLastAnswer: 'Change last answer',
        startOver: 'Start over',
        step: 'Step',
        of: 'of',
    },
    'es-ES': {
        q_formFactor: '\u00bfQu\u00e9 estilo buscas?',
        o_inEar: 'In-ear (ajuste sellado)',
        o_inEar_d: 'Como AirPods Pro — mejor aislamiento y ANC',
        o_openFit: 'Abierto (sin sello)',
        o_openFit_d: 'Como AirPods 4 — sensaci\u00f3n natural, menos aislamiento',
        o_overEar: 'Auriculares over-ear',
        o_overEar_d: 'Como AirPods Max — premium, tama\u00f1o completo',
        q_device: '\u00bfCon qu\u00e9 dispositivo los usar\u00e1s principalmente?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Solo dispositivos iOS',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, etc.',
        o_appleMix: 'Varios dispositivos Apple',
        o_appleMix_d: 'iPhone + Mac, cambio fluido',
        o_other: 'Windows / Android',
        o_other_d: 'Dispositivos no Apple',
        q_useCase: '\u00bfCu\u00e1l ser\u00e1 tu uso principal?',
        o_commute: 'Viajes / transporte',
        o_commute_d: 'Modo transparencia importante, ANC para el transporte',
        o_gym: 'Gimnasio / deporte',
        o_gym_d: 'Resistente al sudor, duradero',
        o_calls: 'Llamadas / reuniones',
        o_calls_d: 'La mejor calidad de micr\u00f3fono importa',
        o_casual: 'Uso casual',
        o_casual_d: 'Uso diario general',
        q_priority: '\u00bfQu\u00e9 es lo m\u00e1s importante para ti?',
        o_anc: 'Mejor cancelaci\u00f3n de ruido',
        o_anc_d: 'Bloquear el mayor ruido posible',
        o_features: 'M\u00e1s funciones',
        o_features_d: 'iCloud Connect, audio adaptativo, \u00faltima tecnolog\u00eda',
        o_stable: 'M\u00e1s estable y probado',
        o_stable_d: 'Fiable, bien probado, favorito de la comunidad',
        o_latest: '\u00daltimo y m\u00e1s nuevo',
        o_latest_d: 'Dise\u00f1o m\u00e1s reciente — look de AirPods Pro 3',
        o_budget: 'Mejor relaci\u00f3n calidad-precio',
        o_budget_d: 'Buena calidad sin gastar mucho',
        q_sound: '\u00bfQu\u00e9 sonido prefieres?',
        o_bass: 'Graves potentes',
        o_bass_d: 'Bajos fuertes, genial para hip-hop/EDM',
        o_balanced: 'Equilibrado',
        o_balanced_d: 'Sonido uniforme, mejor modo transparencia',
        q_ordering: '\u00bfC\u00f3mo quieres hacer el pedido?',
        q_ordering_hint:
            'Agentes como ZentBuy te permiten pedir en tiendas Weidian, consolidar env\u00edos y obtener fotos QC antes del env\u00edo.',
        o_agent: 'A trav\u00e9s de un agente (ZentBuy)',
        o_agent_d: 'Consolidar env\u00edos, fotos QC, m\u00e1s opciones',
        o_direct: 'Directo de un vendedor',
        o_direct_d: 'Pedir directamente en sitios web de vendedores',
        o_alibaba: 'V\u00eda Alibaba',
        o_alibaba_d: 'Pedido f\u00e1cil, plataforma conocida',
        o_unsure: 'A\u00fan no estoy seguro',
        o_unsure_d: 'Lo decidir\u00e9 despu\u00e9s',
        q_seller: '\u00bfQu\u00e9 es lo m\u00e1s importante en un vendedor?',
        o_price: 'Precios m\u00e1s baratos',
        o_price_d: 'Los precios m\u00e1s bajos',
        o_shipping: 'Env\u00edo m\u00e1s r\u00e1pido',
        o_shipping_d: 'Los tiempos de entrega m\u00e1s r\u00e1pidos',
        o_support: 'Mejor atenci\u00f3n al cliente',
        o_support_d: 'Gran soporte y m\u00e1s m\u00e9todos de pago',
        o_any: 'No me importa',
        o_any_d: 'Todos son buenos — muestra el resultado',
        q_payment: '\u00bfNecesitas un m\u00e9todo de pago espec\u00edfico?',
        q_payment_hint:
            'Los m\u00e9todos de pago var\u00edan seg\u00fan el vendedor y el pa\u00eds. Revisa la p\u00e1gina de pago actual antes de hacer el pedido.',
        o_card: 'Tarjeta de cr\u00e9dito/d\u00e9bito',
        o_card_d: 'Aceptada por todos los vendedores',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity y Jenny',
        o_regional: 'Regional (PIX, Swish, PayU, etc.)',
        o_regional_d: 'HiCity tiene m\u00e1s opciones regionales',
        o_payAny: 'No me importa',
        o_payAny_d: 'Cualquier m\u00e9todo de pago est\u00e1 bien',
        learnMore: 'M\u00e1s informaci\u00f3n',
        orderLink: 'M\u00e1s sobre opciones de pedido.',
        readyToBuy: '\u00bfListo para comprar?',
        ourPick: 'Nuestra Elecci\u00f3n',
        fromEarhive: 'en Earhive',
        orderViaZentBuy: 'Pedir v\u00eda ZentBuy',
        viewWeidianLinks: 'Ver enlaces Weidian',
        howToBuyGuide: 'Gu\u00eda de compra',
        orderFrom: 'Pedir en',
        allSellerLinks: 'Todos los enlaces',
        sellerUnavailable: 'Este vendedor no tiene un anuncio disponible. Consulta los demás vendedores abajo.',
        alibabaUnavailable: 'No está disponible actualmente en Alibaba. Haz tu pedido directamente con un vendedor de confianza abajo:',
        onlySeller: 'El único vendedor que tiene esta versión ahora mismo.',
        comparePayments: 'Comparar m\u00e9todos de pago',
        bestPrices: 'Mejores precios',
        fastestShipping: 'Env\u00edo m\u00e1s r\u00e1pido',
        bestSupport: 'Mejor soporte',
        orUseZentBuy: 'O usa ZentBuy (agente)',
        allLinksWeidian: 'Todos los enlaces y Weidian',
        back: 'Atr\u00e1s',
        changeLastAnswer: 'Cambiar \u00faltima respuesta',
        weidianStore: 'Tienda Weidian (v\u00eda ZentBuy)',
        zentbuySignup: 'Reg\u00edstrate en ZentBuy — cup\u00f3n de 40% de descuento en el env\u00edo',
        stillHaveQuestions: '\u00bfA\u00fan tienes preguntas?',
        joinDiscord: '\u00danete al Discord',
        askOwners: '\u00bfDudas entre dos opciones? Pregunta a 73 mil usuarios en Discord',
        startOver: 'Empezar de nuevo',
        step: 'Paso',
        of: 'de',
    },
    'pt-BR': {
        q_formFactor: 'Qual estilo voc\u00ea procura?',
        o_inEar: 'In-ear (ajuste vedado)',
        o_inEar_d: 'Como AirPods Pro — melhor isolamento e ANC',
        o_openFit: 'Aberto (sem veda\u00e7\u00e3o)',
        o_openFit_d: 'Como AirPods 4 — sensa\u00e7\u00e3o natural, menos isolamento',
        o_overEar: 'Fones over-ear',
        o_overEar_d: 'Como AirPods Max — premium, tamanho completo',
        q_device: 'Com qual dispositivo voc\u00ea vai usar principalmente?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Apenas dispositivos iOS',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, etc.',
        o_appleMix: 'V\u00e1rios dispositivos Apple',
        o_appleMix_d: 'iPhone + Mac, troca autom\u00e1tica',
        o_other: 'Windows / Android',
        o_other_d: 'Dispositivos n\u00e3o Apple',
        q_useCase: 'Qual ser\u00e1 seu uso principal?',
        o_commute: 'Viagens / transporte',
        o_commute_d: 'Modo transpar\u00eancia importante, ANC para transporte',
        o_gym: 'Academia / esportes',
        o_gym_d: '\u00c0 prova de suor, dur\u00e1vel',
        o_calls: 'Liga\u00e7\u00f5es / reuni\u00f5es',
        o_calls_d: 'Melhor qualidade de microfone importa',
        o_casual: 'Uso casual',
        o_casual_d: 'Uso di\u00e1rio geral',
        q_priority: 'O que \u00e9 mais importante para voc\u00ea?',
        o_anc: 'Melhor cancelamento de ru\u00eddo',
        o_anc_d: 'Bloquear o m\u00e1ximo de ru\u00eddo poss\u00edvel',
        o_features: 'Mais recursos',
        o_features_d: 'iCloud Connect, \u00e1udio adaptativo, \u00faltima tecnologia',
        o_stable: 'Mais est\u00e1vel e comprovado',
        o_stable_d: 'Confi\u00e1vel, bem testado, favorito da comunidade',
        o_latest: 'Mais recente e novo',
        o_latest_d: 'Design mais recente — visual do AirPods Pro 3',
        o_budget: 'Melhor custo-benef\u00edcio',
        o_budget_d: 'Boa qualidade sem gastar muito',
        q_sound: 'Que som voc\u00ea prefere?',
        o_bass: 'Graves potentes',
        o_bass_d: 'Baixos fortes, \u00f3timo para hip-hop/EDM',
        o_balanced: 'Equilibrado',
        o_balanced_d: 'Som uniforme, melhor modo transpar\u00eancia',
        q_ordering: 'Como voc\u00ea quer fazer o pedido?',
        q_ordering_hint:
            'Agentes como ZentBuy permitem encomendar em lojas Weidian, consolidar envios e receber fotos QC antes do envio.',
        o_agent: 'Atrav\u00e9s de um agente (ZentBuy)',
        o_agent_d: 'Consolidar envios, fotos QC, mais op\u00e7\u00f5es',
        o_direct: 'Direto de um vendedor',
        o_direct_d: 'Pedir diretamente nos sites dos vendedores',
        o_alibaba: 'Via Alibaba',
        o_alibaba_d: 'Pedido f\u00e1cil, plataforma conhecida',
        o_unsure: 'Ainda n\u00e3o sei',
        o_unsure_d: 'Vou decidir depois',
        q_seller: 'O que \u00e9 mais importante em um vendedor?',
        o_price: 'Pre\u00e7os mais baratos',
        o_price_d: 'Os pre\u00e7os mais baixos',
        o_shipping: 'Envio mais r\u00e1pido',
        o_shipping_d: 'Os tempos de entrega mais r\u00e1pidos',
        o_support: 'Melhor suporte ao cliente',
        o_support_d: '\u00d3timo suporte e mais m\u00e9todos de pagamento',
        o_any: 'Tanto faz',
        o_any_d: 'Todos s\u00e3o bons — mostre o resultado',
        q_payment: 'Precisa de um m\u00e9todo de pagamento espec\u00edfico?',
        q_payment_hint:
            'Os m\u00e9todos de pagamento variam conforme o vendedor e o pa\u00eds. Confira o checkout atual antes de fazer o pedido.',
        o_card: 'Cart\u00e3o de cr\u00e9dito/d\u00e9bito',
        o_card_d: 'Aceito por todos os vendedores',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity e Jenny',
        o_regional: 'Regional (PIX, Swish, PayU, etc.)',
        o_regional_d: 'HiCity tem mais op\u00e7\u00f5es regionais',
        o_payAny: 'Tanto faz',
        o_payAny_d: 'Qualquer m\u00e9todo de pagamento serve',
        learnMore: 'Saiba mais',
        orderLink: 'Mais sobre op\u00e7\u00f5es de pedido.',
        readyToBuy: 'Pronto para comprar?',
        ourPick: 'Nossa Escolha',
        fromEarhive: 'na Earhive',
        orderViaZentBuy: 'Pedir via ZentBuy',
        viewWeidianLinks: 'Ver links Weidian',
        howToBuyGuide: 'Guia de compra',
        orderFrom: 'Pedir na',
        allSellerLinks: 'Todos os links',
        sellerUnavailable: 'Este vendedor não tem um anúncio disponível. Confira os outros vendedores abaixo.',
        alibabaUnavailable: 'Não está listado atualmente no Alibaba. Faça o pedido diretamente com um vendedor confiável abaixo:',
        onlySeller: 'O único vendedor com esta versão no momento.',
        comparePayments: 'Comparar m\u00e9todos de pagamento',
        bestPrices: 'Melhores pre\u00e7os',
        fastestShipping: 'Envio mais r\u00e1pido',
        bestSupport: 'Melhor suporte',
        orUseZentBuy: 'Ou use ZentBuy (agente)',
        allLinksWeidian: 'Todos os links e Weidian',
        back: 'Voltar',
        changeLastAnswer: 'Mudar \u00faltima resposta',
        weidianStore: 'Loja Weidian (via ZentBuy)',
        zentbuySignup: 'Cadastre-se no ZentBuy — cupom de 40% de desconto no frete',
        stillHaveQuestions: 'Ainda com d\u00favidas?',
        joinDiscord: 'Entrar no Discord',
        askOwners: 'Em d\u00favida entre duas op\u00e7\u00f5es? Pergunte a 73 mil donos no Discord',
        startOver: 'Recome\u00e7ar',
        step: 'Passo',
        of: 'de',
    },
    'da-DK': {
        q_formFactor: 'Hvilken stil leder du efter?',
        o_inEar: 'In-ear (forseglet)',
        o_inEar_d: 'Som AirPods Pro — bedste lydisolering og ANC',
        o_openFit: '\u00c5ben pasform (ingen forsegling)',
        o_openFit_d: 'Som AirPods 4 — naturlig f\u00f8lelse, mindre isolering',
        o_overEar: 'Over-ear hovedtelefoner',
        o_overEar_d: 'Som AirPods Max — premium, fuld st\u00f8rrelse',
        q_device: 'Hvad vil du prim\u00e6rt bruge dem med?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Kun iOS-enheder',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, etc.',
        o_appleMix: 'Flere Apple-enheder',
        o_appleMix_d: 'iPhone + Mac, problemfri skift',
        o_other: 'Windows / Android',
        o_other_d: 'Ikke-Apple enheder',
        q_useCase: 'Hvad vil du prim\u00e6rt bruge dem til?',
        o_commute: 'Pendling / rejser',
        o_commute_d: 'Transparency mode vigtigt, ANC til transport',
        o_gym: 'Fitness / sport',
        o_gym_d: 'Svedresistent, holdbar',
        o_calls: 'Telefonopkald / m\u00f8der',
        o_calls_d: 'Bedste mikrofonkvalitet er vigtigt',
        o_casual: 'Casual brug',
        o_casual_d: 'Daglig generel brug',
        q_priority: 'Hvad er vigtigst for dig?',
        o_anc: 'Bedste st\u00f8jreduktion',
        o_anc_d: 'Bloker s\u00e5 meget st\u00f8j som muligt',
        o_features: 'Flest funktioner',
        o_features_d: 'iCloud Connect, adaptiv lyd, nyeste teknologi',
        o_stable: 'Mest stabil og gennempr\u00f8vet',
        o_stable_d: 'P\u00e5lidelig, veltestet, f\u00e6llesskabets favorit',
        o_latest: 'Nyeste og seneste',
        o_latest_d: 'Nyeste design — AirPods Pro 3 look',
        o_budget: 'Bedste v\u00e6rdi',
        o_budget_d: 'God kvalitet uden at bruge for meget',
        q_sound: 'Hvilken lyd foretr\u00e6kker du?',
        o_bass: 'Bas-tung',
        o_bass_d: 'Kraftige basser, godt til hip-hop/EDM',
        o_balanced: 'Balanceret',
        o_balanced_d: 'J\u00e6vn lyd, bedste transparency mode',
        q_ordering: 'Hvordan vil du bestille?',
        q_ordering_hint:
            'Agenter som ZentBuy lader dig bestille fra Weidian-butikker, konsolidere forsendelser og f\u00e5 QC-billeder f\u00f8r afsendelse.',
        o_agent: 'Gennem en agent (ZentBuy)',
        o_agent_d: 'Konsolider forsendelser, QC-billeder, flere muligheder',
        o_direct: 'Direkte fra en s\u00e6lger',
        o_direct_d: 'Bestil direkte fra s\u00e6lgers hjemmesider',
        o_alibaba: 'Via Alibaba',
        o_alibaba_d: 'Nem bestilling, kendt platform',
        o_unsure: 'Ikke sikker endnu',
        o_unsure_d: 'Jeg beslutter senere',
        q_seller: 'Hvad er vigtigst ved en s\u00e6lger?',
        o_price: 'Billigste priser',
        o_price_d: 'De laveste priser',
        o_shipping: 'Hurtigste forsendelse',
        o_shipping_d: 'De hurtigste leveringstider',
        o_support: 'Bedste kundesupport',
        o_support_d: 'God support og flest betalingsmuligheder',
        o_any: 'Ligegyldigt',
        o_any_d: 'De er alle gode — vis mig resultatet',
        q_payment: 'Har du brug for en bestemt betalingsmetode?',
        q_payment_hint:
            'Betalingsmetoderne varierer efter s\u00e6lger og land. Tjek de aktuelle muligheder i kassen, f\u00f8r du bestiller.',
        o_card: 'Kredit-/debetkort',
        o_card_d: 'Accepteret af alle s\u00e6lgere',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity og Jenny',
        o_regional: 'Regional (PIX, Swish, PayU, etc.)',
        o_regional_d: 'HiCity har flest regionale muligheder',
        o_payAny: 'Ligegyldigt',
        o_payAny_d: 'Enhver betalingsmetode er fin',
        learnMore: 'L\u00e6s mere',
        orderLink: 'Mere om bestillingsmuligheder.',
        readyToBuy: 'Klar til at k\u00f8be?',
        ourPick: 'Vores Valg',
        fromEarhive: 'fra Earhive',
        orderViaZentBuy: 'Bestil via ZentBuy',
        viewWeidianLinks: 'Se Weidian-links',
        howToBuyGuide: 'K\u00f8bsguide',
        orderFrom: 'Bestil fra',
        allSellerLinks: 'Alle s\u00e6lgerlinks',
        sellerUnavailable: 'Denne sælger har ingen aktuel produktside. Se de andre sælgere nedenfor.',
        alibabaUnavailable: 'Ikke tilgængelig på Alibaba i øjeblikket. Bestil direkte fra en pålidelig sælger nedenfor:',
        onlySeller: 'Den eneste sælger, der har denne version lige nu.',
        comparePayments: 'Sammenlign betalingsmetoder',
        bestPrices: 'Bedste priser',
        fastestShipping: 'Hurtigste forsendelse',
        bestSupport: 'Bedste support',
        orUseZentBuy: 'Eller brug ZentBuy (agent)',
        allLinksWeidian: 'Alle links og Weidian',
        back: 'Tilbage',
        changeLastAnswer: '\u00c6ndr sidste svar',
        weidianStore: 'Weidian-butik (via ZentBuy)',
        zentbuySignup: 'Tilmeld dig ZentBuy — kupon med 40% rabat p\u00e5 fragten',
        stillHaveQuestions: 'Stadig sp\u00f8rgsm\u00e5l?',
        joinDiscord: 'Tilmeld dig Discord',
        askOwners: 'I tvivl mellem to valg? Sp\u00f8rg 73.000 ejere p\u00e5 Discord',
        startOver: 'Start forfra',
        step: 'Trin',
        of: 'af',
    },
    'fr-FR': {
        q_formFactor: 'Quel style recherchez-vous ?',
        o_inEar: 'Intra-auriculaire (ajustement scell\u00e9)',
        o_inEar_d: 'Comme les AirPods Pro — meilleur isolement et ANC',
        o_openFit: 'Ouvert (sans scellement)',
        o_openFit_d: "Comme les AirPods 4 — sensation naturelle, moins d'isolation",
        o_overEar: 'Casque circum-aural',
        o_overEar_d: 'Comme les AirPods Max — premium, taille compl\u00e8te',
        q_device: 'Avec quel appareil les utiliserez-vous principalement ?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Appareils iOS uniquement',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, etc.',
        o_appleMix: 'Plusieurs appareils Apple',
        o_appleMix_d: 'iPhone + Mac, commutation fluide',
        o_other: 'Windows / Android',
        o_other_d: 'Appareils non Apple',
        q_useCase: 'Quelle sera votre utilisation principale ?',
        o_commute: 'Trajet / voyage',
        o_commute_d: 'Mode transparence important, ANC pour les transports',
        o_gym: 'Sport / fitness',
        o_gym_d: 'R\u00e9sistant \u00e0 la transpiration, durable',
        o_calls: 'Appels / r\u00e9unions',
        o_calls_d: 'La meilleure qualit\u00e9 de micro compte',
        o_casual: '\u00c9coute casual',
        o_casual_d: 'Utilisation quotidienne g\u00e9n\u00e9rale',
        q_priority: "Qu'est-ce qui compte le plus pour vous ?",
        o_anc: 'Meilleure r\u00e9duction de bruit',
        o_anc_d: 'Bloquer le maximum de bruit',
        o_features: 'Plus de fonctionnalit\u00e9s',
        o_features_d: 'iCloud Connect, audio adaptatif, derni\u00e8re technologie',
        o_stable: 'Le plus stable et prouv\u00e9',
        o_stable_d: 'Fiable, bien test\u00e9, favori de la communaut\u00e9',
        o_latest: 'Le plus r\u00e9cent',
        o_latest_d: 'Design le plus r\u00e9cent — look AirPods Pro 3',
        o_budget: 'Meilleur rapport qualit\u00e9-prix',
        o_budget_d: 'Bonne qualit\u00e9 sans trop d\u00e9penser',
        q_sound: 'Quel son pr\u00e9f\u00e9rez-vous ?',
        o_bass: 'Basses puissantes',
        o_bass_d: 'Basses lourdes, id\u00e9al pour hip-hop/EDM',
        o_balanced: '\u00c9quilibr\u00e9',
        o_balanced_d: 'Son uniforme, meilleur mode transparence',
        q_ordering: 'Comment voulez-vous commander ?',
        q_ordering_hint:
            "Les agents comme ZentBuy vous permettent de commander dans les boutiques Weidian, consolider les envois et recevoir des photos QC avant l'exp\u00e9dition.",
        o_agent: 'Via un agent (ZentBuy)',
        o_agent_d: "Consolider les envois, photos QC, plus d'options",
        o_direct: 'Direct chez un vendeur',
        o_direct_d: 'Commander directement sur les sites des vendeurs',
        o_alibaba: 'Via Alibaba',
        o_alibaba_d: 'Commande facile, plateforme connue',
        o_unsure: 'Pas encore s\u00fbr',
        o_unsure_d: 'Je d\u00e9ciderai plus tard',
        q_seller: "Qu'est-ce qui compte le plus chez un vendeur ?",
        o_price: 'Prix les plus bas',
        o_price_d: 'Les prix les plus bas',
        o_shipping: 'Livraison la plus rapide',
        o_shipping_d: 'Les d\u00e9lais les plus courts',
        o_support: 'Meilleur support client',
        o_support_d: 'Excellent support et plus de m\u00e9thodes de paiement',
        o_any: 'Peu importe',
        o_any_d: 'Ils sont tous bons — montrez le r\u00e9sultat',
        q_payment: "Avez-vous besoin d'un mode de paiement sp\u00e9cifique ?",
        q_payment_hint:
            'Les moyens de paiement varient selon le vendeur et le pays. V\u00e9rifiez la page de paiement actuelle avant de commander.',
        o_card: 'Carte de cr\u00e9dit/d\u00e9bit',
        o_card_d: 'Accept\u00e9e par tous les vendeurs',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity et Jenny',
        o_regional: 'R\u00e9gional (PIX, Swish, PayU, etc.)',
        o_regional_d: "HiCity a le plus d'options r\u00e9gionales",
        o_payAny: 'Peu importe',
        o_payAny_d: "N'importe quel moyen de paiement",
        learnMore: 'En savoir plus',
        orderLink: 'Plus sur les options de commande.',
        readyToBuy: 'Pr\u00eat \u00e0 acheter ?',
        ourPick: 'Notre Choix',
        fromEarhive: 'chez Earhive',
        orderViaZentBuy: 'Commander via ZentBuy',
        viewWeidianLinks: 'Voir les liens Weidian',
        howToBuyGuide: "Guide d'achat",
        orderFrom: 'Commander chez',
        allSellerLinks: 'Tous les liens',
        sellerUnavailable: 'Aucune offre disponible chez ce vendeur. Consultez les autres vendeurs ci-dessous.',
        alibabaUnavailable: 'Actuellement indisponible sur Alibaba. Commandez directement auprès d’un vendeur de confiance ci-dessous :',
        onlySeller: 'Le seul vendeur qui propose cette version pour le moment.',
        comparePayments: 'Comparer les m\u00e9thodes de paiement',
        bestPrices: 'Meilleurs prix',
        fastestShipping: 'Livraison la plus rapide',
        bestSupport: 'Meilleur support',
        orUseZentBuy: 'Ou utilisez ZentBuy (agent)',
        allLinksWeidian: 'Tous les liens et Weidian',
        back: 'Retour',
        changeLastAnswer: 'Modifier la derni\u00e8re r\u00e9ponse',
        weidianStore: 'Boutique Weidian (via ZentBuy)',
        zentbuySignup: "S'inscrire sur ZentBuy — coupon de 40 % sur la livraison",
        stillHaveQuestions: 'Encore des questions ?',
        joinDiscord: 'Rejoindre le Discord',
        askOwners:
            'Vous h\u00e9sitez entre deux mod\u00e8les\u00a0? Demandez \u00e0 73\u00a0000 propri\u00e9taires sur Discord',
        startOver: 'Recommencer',
        step: '\u00c9tape',
        of: 'sur',
    },
    'pl-PL': {
        q_formFactor: 'Jakiego stylu szukasz?',
        o_inEar: 'Dokana\u0142owe (zamkni\u0119te)',
        o_inEar_d: 'Jak AirPods Pro — najlepsza izolacja i ANC',
        o_openFit: 'Otwarte (bez uszczelnienia)',
        o_openFit_d: 'Jak AirPods 4 — naturalne uczucie, mniejsza izolacja',
        o_overEar: 'Nauszne',
        o_overEar_d: 'Jak AirPods Max — premium, pe\u0142nowymiarowe',
        q_device: 'Z jakim urz\u0105dzeniem b\u0119dziesz ich u\u017cywa\u0107?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Tylko urz\u0105dzenia iOS',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini, itp.',
        o_appleMix: 'Wiele urz\u0105dze\u0144 Apple',
        o_appleMix_d: 'iPhone + Mac, p\u0142ynne prze\u0142\u0105czanie',
        o_other: 'Windows / Android',
        o_other_d: 'Urz\u0105dzenia inne ni\u017c Apple',
        q_useCase: 'Do czego b\u0119dziesz ich g\u0142\u00f3wnie u\u017cywa\u0107?',
        o_commute: 'Dojazdy / podr\u00f3\u017ce',
        o_commute_d: 'Tryb transparentno\u015bci wa\u017cny, ANC w transporcie',
        o_gym: 'Si\u0142ownia / sport',
        o_gym_d: 'Odporny na pot, wytrzyma\u0142y',
        o_calls: 'Rozmowy / spotkania',
        o_calls_d: 'Najlepsza jako\u015b\u0107 mikrofonu si\u0119 liczy',
        o_casual: 'Codzienne s\u0142uchanie',
        o_casual_d: 'Og\u00f3lne codzienne u\u017cytkowanie',
        q_priority: 'Co jest dla Ciebie najwa\u017cniejsze?',
        o_anc: 'Najlepsza redukcja szumu',
        o_anc_d: 'Zablokuj jak najwi\u0119cej ha\u0142asu',
        o_features: 'Najwi\u0119cej funkcji',
        o_features_d: 'iCloud Connect, adaptacyjny d\u017awi\u0119k, najnowsza technologia',
        o_stable: 'Najbardziej stabilny i sprawdzony',
        o_stable_d: 'Niezawodny, dobrze przetestowany, ulubieniec spo\u0142eczno\u015bci',
        o_latest: 'Najnowszy',
        o_latest_d: 'Najnowszy design — wygl\u0105d AirPods Pro 3',
        o_budget: 'Najlepszy stosunek jako\u015bci do ceny',
        o_budget_d: 'Dobra jako\u015b\u0107 bez du\u017cych wydatk\u00f3w',
        q_sound: 'Jaki d\u017awi\u0119k preferujesz?',
        o_bass: 'Basowy',
        o_bass_d: 'Mocne basy, \u015bwietne do hip-hop/EDM',
        o_balanced: 'Zbalansowany',
        o_balanced_d: 'R\u00f3wny d\u017awi\u0119k, najlepszy tryb transparentno\u015bci',
        q_ordering: 'Jak chcesz zam\u00f3wi\u0107?',
        q_ordering_hint:
            'Agenci jak ZentBuy pozwalaj\u0105 zam\u00f3wi\u0107 ze sklep\u00f3w Weidian, konsolidowa\u0107 wysy\u0142ki i otrzyma\u0107 zdj\u0119cia QC przed wys\u0142aniem.',
        o_agent: 'Przez agenta (ZentBuy)',
        o_agent_d: 'Konsolidacja wysy\u0142ek, zdj\u0119cia QC, wi\u0119cej opcji',
        o_direct: 'Bezpo\u015brednio od sprzedawcy',
        o_direct_d: 'Zam\u00f3w bezpo\u015brednio na stronach sprzedawc\u00f3w',
        o_alibaba: 'Przez Alibab\u0119',
        o_alibaba_d: '\u0141atwe zamawianie, znana platforma',
        o_unsure: 'Jeszcze nie wiem',
        o_unsure_d: 'Zdecyduj\u0119 p\u00f3\u017aniej',
        q_seller: 'Co jest najwa\u017cniejsze u sprzedawcy?',
        o_price: 'Najni\u017csze ceny',
        o_price_d: 'Najni\u017csze ceny ze wszystkich',
        o_shipping: 'Najszybsza wysy\u0142ka',
        o_shipping_d: 'Najkr\u00f3tsze czasy dostawy',
        o_support: 'Najlepsze wsparcie klienta',
        o_support_d: '\u015awietne wsparcie i najwi\u0119cej metod p\u0142atno\u015bci',
        o_any: 'Nie ma znaczenia',
        o_any_d: 'Wszyscy s\u0105 dobrzy — poka\u017c wynik',
        q_payment: 'Potrzebujesz konkretnej metody p\u0142atno\u015bci?',
        q_payment_hint:
            'Metody p\u0142atno\u015bci zale\u017c\u0105 od sprzedawcy i kraju. Przed zam\u00f3wieniem sprawd\u017a aktualne opcje na stronie p\u0142atno\u015bci.',
        o_card: 'Karta kredytowa/debetowa',
        o_card_d: 'Akceptowana przez wszystkich sprzedawc\u00f3w',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity i Jenny',
        o_regional: 'Regionalne (PIX, Swish, PayU, itp.)',
        o_regional_d: 'HiCity ma najwi\u0119cej opcji regionalnych',
        o_payAny: 'Nie wa\u017cne',
        o_payAny_d: 'Ka\u017cda metoda p\u0142atno\u015bci jest ok',
        learnMore: 'Dowiedz si\u0119 wi\u0119cej',
        orderLink: 'Wi\u0119cej o opcjach zamawiania.',
        readyToBuy: 'Gotowy do zakupu?',
        ourPick: 'Nasz Wyb\u00f3r',
        fromEarhive: 'w Earhive',
        orderViaZentBuy: 'Zam\u00f3w przez ZentBuy',
        viewWeidianLinks: 'Zobacz linki Weidian',
        howToBuyGuide: 'Poradnik zakupowy',
        orderFrom: 'Zam\u00f3w w',
        allSellerLinks: 'Wszystkie linki',
        sellerUnavailable: 'Ten sprzedawca nie ma aktualnej oferty. Sprawdź pozostałych sprzedawców poniżej.',
        alibabaUnavailable: 'Obecnie niedostępne na Alibaba. Zamów bezpośrednio u zaufanego sprzedawcy poniżej:',
        onlySeller: 'Jedyny sprzedawca, który ma obecnie tę wersję.',
        comparePayments: 'Por\u00f3wnaj metody p\u0142atno\u015bci',
        bestPrices: 'Najlepsze ceny',
        fastestShipping: 'Najszybsza wysy\u0142ka',
        bestSupport: 'Najlepsze wsparcie',
        orUseZentBuy: 'Lub u\u017cyj ZentBuy (agent)',
        allLinksWeidian: 'Wszystkie linki i Weidian',
        back: 'Wstecz',
        changeLastAnswer: 'Zmie\u0144 ostatni\u0105 odpowied\u017a',
        weidianStore: 'Sklep Weidian (przez ZentBuy)',
        zentbuySignup: 'Zarejestruj si\u0119 w ZentBuy — kupon 40% zni\u017cki na wysy\u0142k\u0119',
        stillHaveQuestions: 'Masz pytania?',
        joinDiscord: 'Do\u0142\u0105cz do Discorda',
        askOwners:
            'Wahasz si\u0119 mi\u0119dzy dwiema opcjami? Zapytaj 73 tys. w\u0142a\u015bcicieli na Discordzie',
        startOver: 'Zacznij od nowa',
        step: 'Krok',
        of: 'z',
    },
    'ru-RU': {
        q_formFactor:
            '\u041a\u0430\u043a\u043e\u0439 \u0441\u0442\u0438\u043b\u044c \u0432\u044b \u0438\u0449\u0435\u0442\u0435?',
        o_inEar:
            '\u0412\u043d\u0443\u0442\u0440\u0438\u043a\u0430\u043d\u0430\u043b\u044c\u043d\u044b\u0435 (\u0433\u0435\u0440\u043c\u0435\u0442\u0438\u0447\u043d\u044b\u0435)',
        o_inEar_d:
            '\u041a\u0430\u043a AirPods Pro — \u043b\u0443\u0447\u0448\u0430\u044f \u0438\u0437\u043e\u043b\u044f\u0446\u0438\u044f \u0438 ANC',
        o_openFit:
            '\u041e\u0442\u043a\u0440\u044b\u0442\u044b\u0435 (\u0431\u0435\u0437 \u0443\u043f\u043b\u043e\u0442\u043d\u0435\u043d\u0438\u044f)',
        o_openFit_d:
            '\u041a\u0430\u043a AirPods 4 — \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0435 \u043e\u0449\u0443\u0449\u0435\u043d\u0438\u0435, \u043c\u0435\u043d\u044c\u0448\u0435 \u0438\u0437\u043e\u043b\u044f\u0446\u0438\u0438',
        o_overEar:
            '\u041d\u0430\u043a\u043b\u0430\u0434\u043d\u044b\u0435 \u043d\u0430\u0443\u0448\u043d\u0438\u043a\u0438',
        o_overEar_d:
            '\u041a\u0430\u043a AirPods Max — \u043f\u0440\u0435\u043c\u0438\u0443\u043c, \u043f\u043e\u043b\u043d\u043e\u0440\u0430\u0437\u043c\u0435\u0440\u043d\u044b\u0435',
        q_device:
            '\u0421 \u043a\u0430\u043a\u0438\u043c \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u043e\u043c \u0432\u044b \u0431\u0443\u0434\u0435\u0442\u0435 \u0438\u0445 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d:
            '\u0422\u043e\u043b\u044c\u043a\u043e \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430 iOS',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini \u0438 \u0442.\u0434.',
        o_appleMix:
            '\u041d\u0435\u0441\u043a\u043e\u043b\u044c\u043a\u043e \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432 Apple',
        o_appleMix_d:
            'iPhone + Mac, \u043f\u043b\u0430\u0432\u043d\u043e\u0435 \u043f\u0435\u0440\u0435\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u0435',
        o_other: 'Windows / Android',
        o_other_d:
            '\u041d\u0435 Apple \u0443\u0441\u0442\u0440\u043e\u0439\u0441\u0442\u0432\u0430',
        q_useCase:
            '\u041a\u0430\u043a \u0432\u044b \u0431\u0443\u0434\u0435\u0442\u0435 \u0438\u0445 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c?',
        o_commute:
            '\u041f\u043e\u0435\u0437\u0434\u043a\u0438 / \u0442\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442',
        o_commute_d:
            '\u0420\u0435\u0436\u0438\u043c \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0441\u0442\u0438 \u0432\u0430\u0436\u0435\u043d, ANC \u0434\u043b\u044f \u0442\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442\u0430',
        o_gym: '\u0421\u043f\u043e\u0440\u0442\u0437\u0430\u043b / \u0441\u043f\u043e\u0440\u0442',
        o_gym_d:
            '\u0412\u043b\u0430\u0433\u043e\u0437\u0430\u0449\u0438\u0442\u0430, \u043f\u0440\u043e\u0447\u043d\u043e\u0441\u0442\u044c',
        o_calls:
            '\u0417\u0432\u043e\u043d\u043a\u0438 / \u0432\u0441\u0442\u0440\u0435\u0447\u0438',
        o_calls_d:
            '\u041b\u0443\u0447\u0448\u0435\u0435 \u043a\u0430\u0447\u0435\u0441\u0442\u0432\u043e \u043c\u0438\u043a\u0440\u043e\u0444\u043e\u043d\u0430 \u0432\u0430\u0436\u043d\u043e',
        o_casual:
            '\u041f\u043e\u0432\u0441\u0435\u0434\u043d\u0435\u0432\u043d\u043e\u0435 \u043f\u0440\u043e\u0441\u043b\u0443\u0448\u0438\u0432\u0430\u043d\u0438\u0435',
        o_casual_d:
            '\u041e\u0431\u0449\u0435\u0435 \u0435\u0436\u0435\u0434\u043d\u0435\u0432\u043d\u043e\u0435 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u043d\u0438\u0435',
        q_priority:
            '\u0427\u0442\u043e \u0434\u043b\u044f \u0432\u0430\u0441 \u0432\u0430\u0436\u043d\u0435\u0435 \u0432\u0441\u0435\u0433\u043e?',
        o_anc: '\u041b\u0443\u0447\u0448\u0435\u0435 \u0448\u0443\u043c\u043e\u043f\u043e\u0434\u0430\u0432\u043b\u0435\u043d\u0438\u0435',
        o_anc_d:
            '\u0411\u043b\u043e\u043a\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043c\u0430\u043a\u0441\u0438\u043c\u0443\u043c \u0448\u0443\u043c\u0430',
        o_features:
            '\u0411\u043e\u043b\u044c\u0448\u0435 \u0444\u0443\u043d\u043a\u0446\u0438\u0439',
        o_features_d:
            'iCloud Connect, \u0430\u0434\u0430\u043f\u0442\u0438\u0432\u043d\u043e\u0435 \u0430\u0443\u0434\u0438\u043e, \u043d\u043e\u0432\u0435\u0439\u0448\u0438\u0435 \u0442\u0435\u0445\u043d\u043e\u043b\u043e\u0433\u0438\u0438',
        o_stable:
            '\u0421\u0430\u043c\u044b\u0439 \u0441\u0442\u0430\u0431\u0438\u043b\u044c\u043d\u044b\u0439 \u0438 \u043f\u0440\u043e\u0432\u0435\u0440\u0435\u043d\u043d\u044b\u0439',
        o_stable_d:
            '\u041d\u0430\u0434\u0451\u0436\u043d\u044b\u0439, \u0445\u043e\u0440\u043e\u0448\u043e \u043f\u0440\u043e\u0442\u0435\u0441\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439, \u0444\u0430\u0432\u043e\u0440\u0438\u0442 \u0441\u043e\u043e\u0431\u0449\u0435\u0441\u0442\u0432\u0430',
        o_latest: '\u041d\u043e\u0432\u0435\u0439\u0448\u0438\u0439',
        o_latest_d:
            '\u041d\u043e\u0432\u0435\u0439\u0448\u0438\u0439 \u0434\u0438\u0437\u0430\u0439\u043d — \u0432\u043d\u0435\u0448\u043d\u0438\u0439 \u0432\u0438\u0434 AirPods Pro 3',
        o_budget:
            '\u041b\u0443\u0447\u0448\u0435\u0435 \u0441\u043e\u043e\u0442\u043d\u043e\u0448\u0435\u043d\u0438\u0435 \u0446\u0435\u043d\u0430/\u043a\u0430\u0447\u0435\u0441\u0442\u0432\u043e',
        o_budget_d:
            '\u0425\u043e\u0440\u043e\u0448\u0435\u0435 \u043a\u0430\u0447\u0435\u0441\u0442\u0432\u043e \u0431\u0435\u0437 \u0431\u043e\u043b\u044c\u0448\u0438\u0445 \u0437\u0430\u0442\u0440\u0430\u0442',
        q_sound:
            '\u041a\u0430\u043a\u043e\u0439 \u0437\u0432\u0443\u043a \u043f\u0440\u0435\u0434\u043f\u043e\u0447\u0438\u0442\u0430\u0435\u0442\u0435?',
        o_bass: '\u0411\u0430\u0441\u043e\u0432\u044b\u0439',
        o_bass_d:
            '\u041c\u043e\u0449\u043d\u044b\u0435 \u0431\u0430\u0441\u044b, \u043e\u0442\u043b\u0438\u0447\u043d\u043e \u0434\u043b\u044f \u0445\u0438\u043f-\u0445\u043e\u043f/EDM',
        o_balanced:
            '\u0421\u0431\u0430\u043b\u0430\u043d\u0441\u0438\u0440\u043e\u0432\u0430\u043d\u043d\u044b\u0439',
        o_balanced_d:
            '\u0420\u0430\u0432\u043d\u043e\u043c\u0435\u0440\u043d\u044b\u0439 \u0437\u0432\u0443\u043a, \u043b\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0436\u0438\u043c \u043f\u0440\u043e\u0437\u0440\u0430\u0447\u043d\u043e\u0441\u0442\u0438',
        q_ordering:
            '\u041a\u0430\u043a \u0432\u044b \u0445\u043e\u0442\u0438\u0442\u0435 \u0437\u0430\u043a\u0430\u0437\u0430\u0442\u044c?',
        q_ordering_hint:
            '\u0410\u0433\u0435\u043d\u0442\u044b \u043a\u0430\u043a ZentBuy \u043f\u043e\u0437\u0432\u043e\u043b\u044f\u044e\u0442 \u0437\u0430\u043a\u0430\u0437\u044b\u0432\u0430\u0442\u044c \u0438\u0437 \u043c\u0430\u0433\u0430\u0437\u0438\u043d\u043e\u0432 Weidian, \u043a\u043e\u043d\u0441\u043e\u043b\u0438\u0434\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u0438 \u0438 \u043f\u043e\u043b\u0443\u0447\u0430\u0442\u044c \u0444\u043e\u0442\u043e QC \u043f\u0435\u0440\u0435\u0434 \u043e\u0442\u043f\u0440\u0430\u0432\u043a\u043e\u0439.',
        o_agent: '\u0427\u0435\u0440\u0435\u0437 \u0430\u0433\u0435\u043d\u0442\u0430 (ZentBuy)',
        o_agent_d:
            '\u041a\u043e\u043d\u0441\u043e\u043b\u0438\u0434\u0430\u0446\u0438\u044f \u043e\u0442\u043f\u0440\u0430\u0432\u043e\u043a, \u0444\u043e\u0442\u043e QC, \u0431\u043e\u043b\u044c\u0448\u0435 \u0432\u0430\u0440\u0438\u0430\u043d\u0442\u043e\u0432',
        o_direct:
            '\u041d\u0430\u043f\u0440\u044f\u043c\u0443\u044e \u043e\u0442 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430',
        o_direct_d:
            '\u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u043d\u0430 \u0441\u0430\u0439\u0442\u0430\u0445 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u043e\u0432',
        o_alibaba: '\u0427\u0435\u0440\u0435\u0437 Alibaba',
        o_alibaba_d:
            '\u041f\u0440\u043e\u0441\u0442\u043e\u0439 \u0437\u0430\u043a\u0430\u0437, \u0437\u043d\u0430\u043a\u043e\u043c\u0430\u044f \u043f\u043b\u0430\u0442\u0444\u043e\u0440\u043c\u0430',
        o_unsure: '\u0415\u0449\u0451 \u043d\u0435 \u0443\u0432\u0435\u0440\u0435\u043d',
        o_unsure_d: '\u0420\u0435\u0448\u0443 \u043f\u043e\u0437\u0436\u0435',
        q_seller:
            '\u0427\u0442\u043e \u0432\u0430\u0436\u043d\u0435\u0435 \u0432\u0441\u0435\u0433\u043e \u0432 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0435?',
        o_price:
            '\u0421\u0430\u043c\u044b\u0435 \u043d\u0438\u0437\u043a\u0438\u0435 \u0446\u0435\u043d\u044b',
        o_price_d:
            '\u0421\u0430\u043c\u044b\u0435 \u043d\u0438\u0437\u043a\u0438\u0435 \u0446\u0435\u043d\u044b \u0438\u0437 \u0432\u0441\u0435\u0445',
        o_shipping:
            '\u0411\u044b\u0441\u0442\u0440\u0435\u0439\u0448\u0430\u044f \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0430',
        o_shipping_d:
            '\u0421\u0430\u043c\u044b\u0435 \u0431\u044b\u0441\u0442\u0440\u044b\u0435 \u0441\u0440\u043e\u043a\u0438 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0438',
        o_support:
            '\u041b\u0443\u0447\u0448\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430',
        o_support_d:
            '\u041e\u0442\u043b\u0438\u0447\u043d\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430 \u0438 \u0431\u043e\u043b\u044c\u0448\u0435 \u0441\u043f\u043e\u0441\u043e\u0431\u043e\u0432 \u043e\u043f\u043b\u0430\u0442\u044b',
        o_any: '\u041d\u0435 \u0432\u0430\u0436\u043d\u043e',
        o_any_d:
            '\u0412\u0441\u0435 \u0445\u043e\u0440\u043e\u0448\u0438 — \u043f\u043e\u043a\u0430\u0436\u0438\u0442\u0435 \u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442',
        q_payment:
            '\u041d\u0443\u0436\u0435\u043d \u043a\u043e\u043d\u043a\u0440\u0435\u0442\u043d\u044b\u0439 \u0441\u043f\u043e\u0441\u043e\u0431 \u043e\u043f\u043b\u0430\u0442\u044b?',
        q_payment_hint:
            '\u0421\u043f\u043e\u0441\u043e\u0431\u044b \u043e\u043f\u043b\u0430\u0442\u044b \u0437\u0430\u0432\u0438\u0441\u044f\u0442 \u043e\u0442 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430 \u0438 \u0441\u0442\u0440\u0430\u043d\u044b. \u041f\u0435\u0440\u0435\u0434 \u0437\u0430\u043a\u0430\u0437\u043e\u043c \u043f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 \u0430\u043a\u0442\u0443\u0430\u043b\u044c\u043d\u044b\u0435 \u0432\u0430\u0440\u0438\u0430\u043d\u0442\u044b \u043d\u0430 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u044f.',
        o_card: '\u041a\u0440\u0435\u0434\u0438\u0442\u043d\u0430\u044f/\u0434\u0435\u0431\u0435\u0442\u043e\u0432\u0430\u044f \u043a\u0430\u0440\u0442\u0430',
        o_card_d:
            '\u041f\u0440\u0438\u043d\u0438\u043c\u0430\u0435\u0442\u0441\u044f \u0432\u0441\u0435\u043c\u0438 \u043f\u0440\u043e\u0434\u0430\u0432\u0446\u0430\u043c\u0438',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity \u0438 Jenny',
        o_regional:
            '\u0420\u0435\u0433\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0435 (PIX, Swish, PayU \u0438 \u0442.\u0434.)',
        o_regional_d:
            'HiCity \u0438\u043c\u0435\u0435\u0442 \u0431\u043e\u043b\u044c\u0448\u0435 \u0440\u0435\u0433\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u043e\u043f\u0446\u0438\u0439',
        o_payAny: '\u041d\u0435 \u0432\u0430\u0436\u043d\u043e',
        o_payAny_d:
            '\u041b\u044e\u0431\u043e\u0439 \u0441\u043f\u043e\u0441\u043e\u0431 \u043e\u043f\u043b\u0430\u0442\u044b',
        learnMore: '\u0423\u0437\u043d\u0430\u0442\u044c \u0431\u043e\u043b\u044c\u0448\u0435',
        orderLink:
            '\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435 \u043e \u0432\u0430\u0440\u0438\u0430\u043d\u0442\u0430\u0445 \u0437\u0430\u043a\u0430\u0437\u0430.',
        readyToBuy: '\u0413\u043e\u0442\u043e\u0432\u044b \u043a\u0443\u043f\u0438\u0442\u044c?',
        ourPick: '\u041d\u0430\u0448 \u0412\u044b\u0431\u043e\u0440',
        fromEarhive: '\u0432 Earhive',
        orderViaZentBuy:
            '\u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u0447\u0435\u0440\u0435\u0437 ZentBuy',
        viewWeidianLinks:
            '\u0421\u043c\u043e\u0442\u0440\u0435\u0442\u044c \u0441\u0441\u044b\u043b\u043a\u0438 Weidian',
        howToBuyGuide:
            '\u0413\u0430\u0439\u0434 \u043f\u043e \u043f\u043e\u043a\u0443\u043f\u043a\u0435',
        orderFrom: '\u0417\u0430\u043a\u0430\u0437\u0430\u0442\u044c \u0432',
        allSellerLinks: '\u0412\u0441\u0435 \u0441\u0441\u044b\u043b\u043a\u0438',
        sellerUnavailable: 'У этого продавца нет актуального предложения. Посмотрите других продавцов ниже.',
        alibabaUnavailable: 'Сейчас нет на Alibaba. Закажите напрямую у проверенного продавца ниже:',
        onlySeller: 'Сейчас эта версия есть только у этого продавца.',
        comparePayments:
            '\u0421\u0440\u0430\u0432\u043d\u0438\u0442\u044c \u0441\u043f\u043e\u0441\u043e\u0431\u044b \u043e\u043f\u043b\u0430\u0442\u044b',
        bestPrices: '\u041b\u0443\u0447\u0448\u0438\u0435 \u0446\u0435\u043d\u044b',
        fastestShipping:
            '\u0411\u044b\u0441\u0442\u0440\u0435\u0439\u0448\u0430\u044f \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0430',
        bestSupport:
            '\u041b\u0443\u0447\u0448\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430',
        orUseZentBuy:
            '\u0418\u043b\u0438 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0439\u0442\u0435 ZentBuy (\u0430\u0433\u0435\u043d\u0442)',
        allLinksWeidian: '\u0412\u0441\u0435 \u0441\u0441\u044b\u043b\u043a\u0438 \u0438 Weidian',
        back: '\u041d\u0430\u0437\u0430\u0434',
        changeLastAnswer:
            '\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u043f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0439 \u043e\u0442\u0432\u0435\u0442',
        weidianStore:
            '\u041c\u0430\u0433\u0430\u0437\u0438\u043d Weidian (\u0447\u0435\u0440\u0435\u0437 ZentBuy)',
        zentbuySignup:
            '\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f \u0432 ZentBuy — \u043a\u0443\u043f\u043e\u043d \u043d\u0430 \u0441\u043a\u0438\u0434\u043a\u0443 40% \u043d\u0430 \u0434\u043e\u0441\u0442\u0430\u0432\u043a\u0443',
        stillHaveQuestions:
            '\u041e\u0441\u0442\u0430\u043b\u0438\u0441\u044c \u0432\u043e\u043f\u0440\u043e\u0441\u044b?',
        joinDiscord:
            '\u041f\u0440\u0438\u0441\u043e\u0435\u0434\u0438\u043d\u0438\u0442\u044c\u0441\u044f \u043a Discord',
        askOwners:
            '\u0421\u043e\u043c\u043d\u0435\u0432\u0430\u0435\u0442\u0435\u0441\u044c \u043c\u0435\u0436\u0434\u0443 \u0434\u0432\u0443\u043c\u044f \u0432\u0430\u0440\u0438\u0430\u043d\u0442\u0430\u043c\u0438? \u0421\u043f\u0440\u043e\u0441\u0438\u0442\u0435 73 \u0442\u044b\u0441. \u0432\u043b\u0430\u0434\u0435\u043b\u044c\u0446\u0435\u0432 \u0432 Discord',
        startOver:
            '\u041d\u0430\u0447\u0430\u0442\u044c \u0441\u043d\u0430\u0447\u0430\u043b\u0430',
        step: '\u0428\u0430\u0433',
        of: '\u0438\u0437',
    },
    'de-DE': {
        q_formFactor: 'Welchen Stil suchst du?',
        o_inEar: 'In-Ear (geschlossene Passform)',
        o_inEar_d: 'Wie AirPods Pro \u2014 beste Schallisolierung & ANC',
        o_openFit: 'Offene Passform (ohne Abdichtung)',
        o_openFit_d: 'Wie AirPods 4 \u2014 nat\u00fcrliches Gef\u00fchl, weniger Isolierung',
        o_overEar: 'Over-Ear-Kopfh\u00f6rer',
        o_overEar_d: 'Wie AirPods Max \u2014 Premium, volle Gr\u00f6\u00dfe',
        q_device: 'Womit wirst du sie haupts\u00e4chlich verwenden?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Nur iOS-Ger\u00e4te',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini usw.',
        o_appleMix: 'Mehrere Apple-Ger\u00e4te',
        o_appleMix_d: 'iPhone + Mac, nahtloser Wechsel',
        o_other: 'Windows / Android',
        o_other_d: 'Nicht-Apple-Ger\u00e4te',
        q_useCase: 'Wof\u00fcr wirst du sie haupts\u00e4chlich nutzen?',
        o_commute: 'Pendeln / Reisen',
        o_commute_d: 'Transparenzmodus wichtig, ANC f\u00fcr unterwegs',
        o_gym: 'Fitness / Sport',
        o_gym_d: 'Schwei\u00dfresistent, langlebig',
        o_calls: 'Telefonate / Meetings',
        o_calls_d: 'Beste Mikrofonqualit\u00e4t z\u00e4hlt',
        o_casual: 'Allt\u00e4gliches H\u00f6ren',
        o_casual_d: 'Allgemeine t\u00e4gliche Nutzung',
        q_priority: 'Was ist dir am wichtigsten?',
        o_anc: 'Beste Ger\u00e4uschunterdr\u00fcckung',
        o_anc_d: 'So viel L\u00e4rm wie m\u00f6glich ausblenden',
        o_features: 'Meiste Funktionen',
        o_features_d: 'iCloud Connect, adaptives Audio, neueste Technik',
        o_stable: 'Am stabilsten & bew\u00e4hrtesten',
        o_stable_d: 'Zuverl\u00e4ssig, gut getestet, Community-Favorit',
        o_latest: 'Neuestes Modell',
        o_latest_d: 'Neuestes Design \u2014 AirPods Pro 3 Look',
        o_budget: 'Bestes Preis-Leistungs-Verh\u00e4ltnis',
        o_budget_d: 'Gute Qualit\u00e4t, ohne viel auszugeben',
        q_sound: 'Welchen Klang bevorzugst du?',
        o_bass: 'Basslastig',
        o_bass_d: 'Kr\u00e4ftige B\u00e4sse, ideal f\u00fcr Hip-Hop/EDM',
        o_balanced: 'Ausgewogen',
        o_balanced_d: 'Gleichm\u00e4\u00dfiger Klang, bester Transparenzmodus',
        q_ordering: 'Wie m\u00f6chtest du bestellen?',
        q_ordering_hint:
            'Agenten wie ZentBuy erm\u00f6glichen Bestellungen aus Weidian-Shops, geb\u00fcndelten Versand und QC-Fotos vor dem Versand.',
        o_agent: '\u00dcber einen Agenten (ZentBuy)',
        o_agent_d: 'Versand b\u00fcndeln, QC-Fotos, mehr Auswahl',
        o_direct: 'Direkt beim Verk\u00e4ufer',
        o_direct_d: 'Direkt auf den Websites der Verk\u00e4ufer bestellen',
        o_alibaba: '\u00dcber Alibaba',
        o_alibaba_d: 'Einfache Bestellung, bekannte Plattform',
        o_unsure: 'Noch unsicher',
        o_unsure_d: 'Entscheide ich sp\u00e4ter',
        q_seller: 'Was ist dir bei einem Verk\u00e4ufer am wichtigsten?',
        o_price: 'G\u00fcnstigste Preise',
        o_price_d: 'Die niedrigsten Preise insgesamt',
        o_shipping: 'Schnellster Versand',
        o_shipping_d: 'Die k\u00fcrzesten Lieferzeiten',
        o_support: 'Bester Kundensupport',
        o_support_d: 'Top-Support und die meisten Zahlungsoptionen',
        o_any: 'Egal',
        o_any_d: 'Sind alle gut \u2014 zeig mir das Ergebnis',
        q_payment: 'Brauchst du eine bestimmte Zahlungsmethode?',
        q_payment_hint:
            'Die Zahlungsmethoden h\u00e4ngen von Verk\u00e4ufer und Land ab. Pr\u00fcfe vor der Bestellung die aktuellen Optionen an der Kasse.',
        o_card: 'Kredit-/Debitkarte',
        o_card_d: 'Von allen Verk\u00e4ufern akzeptiert',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity & Jenny',
        o_regional: 'Regional (PIX, Swish, PayU usw.)',
        o_regional_d: 'HiCity hat die meisten regionalen Optionen',
        o_payAny: 'Egal',
        o_payAny_d: 'Jede Zahlungsmethode ist okay',
        learnMore: 'Mehr erfahren',
        orderLink: 'Mehr zu den Bestellm\u00f6glichkeiten.',
        readyToBuy: 'Bereit zum Kauf?',
        ourPick: 'Unsere Empfehlung',
        fromEarhive: 'bei Earhive',
        orderViaZentBuy: '\u00dcber ZentBuy bestellen',
        viewWeidianLinks: 'Weidian-Links ansehen',
        howToBuyGuide: 'Kaufanleitung',
        orderFrom: 'Bestellen bei',
        allSellerLinks: 'Alle Verk\u00e4ufer-Links',
        sellerUnavailable: 'Für diesen Verkäufer gibt es kein aktuelles Angebot. Sieh dir unten die anderen Verkäufer an.',
        alibabaUnavailable: 'Derzeit nicht auf Alibaba gelistet. Bestelle direkt bei einem vertrauenswürdigen Verkäufer unten:',
        onlySeller: 'Derzeit der einzige Verkäufer mit dieser Version.',
        comparePayments: 'Zahlungsmethoden vergleichen',
        bestPrices: 'Beste Preise',
        fastestShipping: 'Schnellster Versand',
        bestSupport: 'Bester Support',
        orUseZentBuy: 'Oder ZentBuy nutzen (Agent)',
        allLinksWeidian: 'Alle Links & Weidian',
        back: 'Zur\u00fcck',
        changeLastAnswer: 'Letzte Antwort \u00e4ndern',
        weidianStore: 'Weidian-Shop (\u00fcber ZentBuy)',
        zentbuySignup: 'Bei ZentBuy registrieren \u2014 40 % Versandrabatt-Gutschein',
        stillHaveQuestions: 'Noch Fragen?',
        joinDiscord: 'Discord beitreten',
        askOwners: 'Unsicher zwischen zwei Modellen? Frag 73.000 Besitzer auf Discord',
        startOver: 'Neu starten',
        step: 'Schritt',
        of: 'von',
    },
    'tr-TR': {
        q_formFactor: 'Hangi tarz\u0131 ar\u0131yorsun?',
        o_inEar: 'Kulak i\u00e7i (kapal\u0131 oturum)',
        o_inEar_d: 'AirPods Pro gibi \u2014 en iyi ses yal\u0131t\u0131m\u0131 ve ANC',
        o_openFit: 'A\u00e7\u0131k oturum (s\u0131zd\u0131rmazl\u0131ks\u0131z)',
        o_openFit_d: 'AirPods 4 gibi \u2014 do\u011fal his, daha az yal\u0131t\u0131m',
        o_overEar: 'Kulak \u00fcst\u00fc kulakl\u0131k',
        o_overEar_d: 'AirPods Max gibi \u2014 premium, tam boyut',
        q_device: 'A\u011f\u0131rl\u0131kl\u0131 olarak hangi cihazla kullanacaks\u0131n?',
        o_iphone: 'iPhone / iPad',
        o_iphone_d: 'Yaln\u0131zca iOS cihazlar\u0131',
        o_mac: 'Mac (macOS)',
        o_mac_d: 'MacBook, iMac, Mac Mini vb.',
        o_appleMix: 'Birden fazla Apple cihaz\u0131',
        o_appleMix_d: 'iPhone + Mac, kesintisiz ge\u00e7i\u015f',
        o_other: 'Windows / Android',
        o_other_d: 'Apple d\u0131\u015f\u0131 cihazlar',
        q_useCase: 'Esas olarak ne i\u00e7in kullanacaks\u0131n?',
        o_commute: 'Yolculuk / seyahat',
        o_commute_d: '\u015eeffafl\u0131k modu \u00f6nemli, ula\u015f\u0131mda ANC',
        o_gym: 'Spor salonu / spor',
        o_gym_d: 'Tere dayan\u0131kl\u0131, sa\u011flam',
        o_calls: 'Telefon / toplant\u0131lar',
        o_calls_d: 'En iyi mikrofon kalitesi \u00f6nemli',
        o_casual: 'G\u00fcnl\u00fck dinleme',
        o_casual_d: 'Genel g\u00fcnl\u00fck kullan\u0131m',
        q_priority: 'Senin i\u00e7in en \u00f6nemli olan ne?',
        o_anc: 'En iyi g\u00fcr\u00fclt\u00fc engelleme',
        o_anc_d: 'M\u00fcmk\u00fcn oldu\u011funca \u00e7ok g\u00fcr\u00fclt\u00fcy\u00fc engelle',
        o_features: 'En fazla \u00f6zellik',
        o_features_d: 'iCloud Connect, uyarlanabilir ses, en yeni teknoloji',
        o_stable: 'En kararl\u0131 ve kan\u0131tlanm\u0131\u015f',
        o_stable_d: 'G\u00fcvenilir, iyi test edilmi\u015f, topluluk favorisi',
        o_latest: 'En yeni model',
        o_latest_d: 'En yeni tasar\u0131m \u2014 AirPods Pro 3 g\u00f6r\u00fcn\u00fcm\u00fc',
        o_budget: 'En iyi fiyat-performans',
        o_budget_d: 'Fazla harcamadan iyi kalite',
        q_sound: 'Hangi ses t\u00fcr\u00fcn\u00fc tercih edersin?',
        o_bass: 'Bas a\u011f\u0131rl\u0131kl\u0131',
        o_bass_d: 'G\u00fc\u00e7l\u00fc baslar, hip-hop/EDM i\u00e7in harika',
        o_balanced: 'Dengeli',
        o_balanced_d: 'D\u00fczg\u00fcn ses, en iyi \u015feffafl\u0131k modu',
        q_ordering: 'Nas\u0131l sipari\u015f vermek istersin?',
        q_ordering_hint:
            'ZentBuy gibi arac\u0131lar Weidian ma\u011fazalar\u0131ndan sipari\u015f vermeyi, kargolar\u0131 birle\u015ftirmeyi ve g\u00f6nderi \u00f6ncesi QC foto\u011fraflar\u0131 almay\u0131 sa\u011flar.',
        o_agent: 'Arac\u0131 \u00fczerinden (ZentBuy)',
        o_agent_d: 'Kargo birle\u015ftirme, QC foto\u011fraflar\u0131, daha fazla se\u00e7enek',
        o_direct: 'Do\u011frudan sat\u0131c\u0131dan',
        o_direct_d: 'Sat\u0131c\u0131 web sitelerinden do\u011frudan sipari\u015f ver',
        o_alibaba: 'Alibaba \u00fczerinden',
        o_alibaba_d: 'Kolay sipari\u015f, bilinen platform',
        o_unsure: 'Hen\u00fcz emin de\u011filim',
        o_unsure_d: 'Sonra karar veririm',
        q_seller: 'Bir sat\u0131c\u0131da senin i\u00e7in en \u00f6nemli olan ne?',
        o_price: 'En ucuz fiyatlar',
        o_price_d: 'Genel olarak en d\u00fc\u015f\u00fck fiyatlar',
        o_shipping: 'En h\u0131zl\u0131 kargo',
        o_shipping_d: 'En k\u0131sa teslimat s\u00fcreleri',
        o_support: 'En iyi m\u00fc\u015fteri deste\u011fi',
        o_support_d: 'Harika destek ve en fazla \u00f6deme se\u00e7ene\u011fi',
        o_any: 'Farketmez',
        o_any_d: 'Hepsi iyi \u2014 sonucu g\u00f6ster',
        q_payment: 'Belirli bir \u00f6deme y\u00f6ntemi gerekiyor mu?',
        q_payment_hint:
            '\u00d6deme y\u00f6ntemleri sat\u0131c\u0131ya ve \u00fclkeye g\u00f6re de\u011fi\u015fir. Sipari\u015f vermeden \u00f6nce \u00f6deme sayfas\u0131ndaki g\u00fcncel se\u00e7enekleri kontrol edin.',
        o_card: 'Kredi / Banka kart\u0131',
        o_card_d: 'T\u00fcm sat\u0131c\u0131lar taraf\u0131ndan kabul edilir',
        o_alipay: 'AliPay',
        o_alipay_d: 'Earhive, HiCity ve Jenny',
        o_regional: 'B\u00f6lgesel (PIX, Swish, PayU vb.)',
        o_regional_d: 'HiCity en fazla b\u00f6lgesel se\u00e7ene\u011fe sahip',
        o_payAny: 'Farketmez',
        o_payAny_d: 'Herhangi bir \u00f6deme y\u00f6ntemi olur',
        learnMore: 'Daha fazla bilgi',
        orderLink: 'Sipari\u015f se\u00e7enekleri hakk\u0131nda daha fazla bilgi.',
        readyToBuy: 'Sat\u0131n almaya haz\u0131r m\u0131s\u0131n?',
        ourPick: 'Bizim Tercihimiz',
        fromEarhive: "Earhive'den",
        orderViaZentBuy: 'ZentBuy ile sipari\u015f ver',
        viewWeidianLinks: 'Weidian linklerini g\u00f6r',
        howToBuyGuide: 'Sat\u0131n Alma Rehberi',
        orderFrom: 'Sipari\u015f ver:',
        allSellerLinks: 'T\u00fcm sat\u0131c\u0131 linkleri',
        sellerUnavailable: 'Bu satıcıda güncel bir ürün ilanı yok. Aşağıdaki diğer satıcılara bakın.',
        alibabaUnavailable: 'Şu anda Alibaba’da listelenmiyor. Aşağıdaki güvenilir satıcılardan doğrudan sipariş verin:',
        onlySeller: 'Şu anda bu sürümü satan tek satıcı.',
        comparePayments: '\u00d6deme y\u00f6ntemlerini kar\u015f\u0131la\u015ft\u0131r',
        bestPrices: 'En iyi fiyatlar',
        fastestShipping: 'En h\u0131zl\u0131 kargo',
        bestSupport: 'En iyi destek',
        orUseZentBuy: 'Veya ZentBuy kullan (arac\u0131)',
        allLinksWeidian: 'T\u00fcm linkler ve Weidian',
        back: 'Geri',
        changeLastAnswer: 'Son cevab\u0131 de\u011fi\u015ftir',
        weidianStore: 'Weidian Ma\u011fazas\u0131 (ZentBuy ile)',
        zentbuySignup: "ZentBuy'a kaydol \u2014 %40 kargo indirimi kuponu",
        stillHaveQuestions: 'Sorular\u0131n\u0131z var m\u0131?',
        joinDiscord: "Discord'a kat\u0131l",
        askOwners:
            "\u0130ki se\u00e7enek aras\u0131nda karars\u0131z m\u0131s\u0131n\u0131z? Discord'da 73 bin kullan\u0131c\u0131ya sorun",
        startOver: 'Ba\u015ftan ba\u015fla',
        step: 'Ad\u0131m',
        of: '/',
    },
};

function t(key: string): string {
    const locale = i18n[lang.value] || i18n['en-US'];
    return locale[key] || i18n['en-US'][key] || key;
}

// --- Direct product links per seller ---
// A seller key is omitted when that seller doesn't stock the product —
// The quiz then recommends a seller that does list it (see recommendedSeller).
const productLinks: Record<string, { earhive?: string; jenny?: string; hicity?: string }> = {
    'pro2-v5.4-huilian': {
        earhive: 'https://airreps.link/eprov54hl',
        jenny: 'https://airreps.link/jprov54hl',
        hicity: 'https://airreps.link/hcprov54hl',
    },
    'pro2-v5.3-tb': {
        earhive: 'https://airreps.link/eprov53tb',
        jenny: 'https://airreps.link/jprov53tb',
        hicity: 'https://airreps.link/hcprov53tb',
    },
    'pro2-v5.3-huilian': {
        earhive: 'https://airreps.link/eprov53hl',
        jenny: 'https://airreps.link/jprov53hl',
    },
    'pro3-v7-tb': {
        earhive: 'https://airreps.link/eprov7tb',
        jenny: 'https://airreps.link/jprov7tb',
        hicity: 'https://airreps.link/hcprov7tb',
    },
    'pro3-v7-huilian': {
        earhive: 'https://airreps.link/eprov7hl',
        jenny: 'https://airreps.link/jprov7hl',
        hicity: 'https://airreps.link/hcprov7hl',
    },
    'pro3-v6-tb': {
        earhive: 'https://airreps.link/eprov6tb',
        jenny: 'https://airreps.link/jprov6tb',
        hicity: 'https://airreps.link/hcprov6tb',
    },
    'pro3-v6-huilian': {
        earhive: 'https://airreps.link/eprov6hl',
        jenny: 'https://airreps.link/jprov6hl',
        hicity: 'https://airreps.link/hcprov6hl',
    },
    'pro3-v5.5': {
        earhive: 'https://airreps.link/eprov55',
        jenny: 'https://airreps.link/jprov55',
        hicity: 'https://airreps.link/hcprov55',
    },
    'airpods4-v3-tb': {
        earhive: 'https://airreps.link/e4v3tb',
        jenny: 'https://airreps.link/j4v3tb',
        hicity: 'https://airreps.link/hc4v3tb',
    },
    'airpods4-v2-tb': {
        earhive: 'https://airreps.link/e4v2tb',
        jenny: 'https://airreps.link/j4v2tb',
        hicity: 'https://airreps.link/hc4v2tb',
    },
    'airpods4-v2-huilian': {
        earhive: 'https://airreps.link/e4v2hl',
        jenny: 'https://airreps.link/j4v2hl',
        hicity: 'https://airreps.link/hc4v2hl',
    },
    'max-v3-tb': {
        earhive: 'https://airreps.link/emaxv3tb',
        jenny: 'https://airreps.link/jmaxv3tb',
        hicity: 'https://airreps.link/hcmaxv3tb',
    },
    'max-v3p-tb': {
        earhive: 'https://airreps.link/emaxv3p',
        jenny: 'https://airreps.link/jmaxv3p',
    },
};

// --- Pricing data (from earhive.com/store; Jenny-exclusives from jenny.airreps.info) ---
const prices: Record<string, number> = {
    'pro3-se': 48,
    'pro2-v5.4-huilian': 58,
    'pro2-v5.3-tb': 55,
    'pro2-v5.3-huilian': 56,
    'pro3-v7-tb': 67,
    'pro3-v7-huilian': 67,
    'pro3-v6-tb': 37,
    'pro3-v6-huilian': 43,
    'pro3-v5.5': 27,
    'airpods4-v3-tb': 52,
    'airpods4-v2-huilian': 39,
    'airpods4-v2-tb': 29,
    'max-v3-tb': 126,
    'max-v3p-tb': 85,
    'gen2-v3e': 26,
};

// --- Seller data ---
const sellers = {
    earhive: {
        name: 'Earhive',
        url: 'https://earhive.com',
        weidian: 'https://airreps.link/earhivew',
        strength: 'Best prices',
        strengthKey: 'bestPrices',
        payments: [
            'Credit Card',
            'AliPay',
            'Revolut',
            'Wise',
            'Cash App',
            'Bitcoin/Crypto',
            'Bank Transfer',
        ],
    },
    jenny: {
        name: 'Jenny',
        url: 'https://jenny.airreps.info',
        weidian: 'https://airreps.link/jennyw',
        alibaba: 'https://airreps.link/jennyali',
        strength: 'Fastest shipping',
        strengthKey: 'fastestShipping',
        payments: [
            'Credit Card',
            'AliPay',
            'Revolut',
            'Wise',
            'Cash App',
            'Bitcoin/Crypto',
            'Bank Transfer (UK)',
            'Alibaba',
        ],
    },
    hicity: {
        name: 'HiCity',
        url: 'https://hicitypods.com',
        weidian: 'https://airreps.link/hicityw',
        strength: 'Best support & most payment options',
        strengthKey: 'bestSupport',
        payments: [
            'Credit Card',
            'AliPay',
            'Revolut',
            'Wise',
            'Cash App',
            'Bitcoin/Crypto',
            'Trustly',
            'PIX',
            'Boleto',
            'PayU',
            'Bancontact',
            'EPS',
            'Swish',
        ],
    },
};

// Payment methods that are unique to specific sellers
const _regionalPayments = [
    { value: 'pix', label: 'PIX / Boleto (BR)', sellers: ['hicity'] },
    { value: 'payu', label: 'PayU (CZ, PL)', sellers: ['hicity'] },
    { value: 'bancontact', label: 'Bancontact / EPS', sellers: ['hicity'] },
    { value: 'swish', label: 'Swish', sellers: ['hicity'] },
    { value: 'trustly', label: 'Trustly (selected countries)', sellers: ['hicity'] },
];

// --- State ---
const currentStep = ref(0);
const answers = ref<Record<string, string>>({});
const quizContainer = ref<HTMLElement | null>(null);
const questionHeading = ref<HTMLElement | null>(null);
const resultHeading = ref<HTMLElement | null>(null);

// --- Dynamic questions ---
interface QuizOption {
    desc: string;
    label: string;
    value: string;
}

interface QuizQuestion {
    hint?: string;
    id: string;
    options: QuizOption[];
    question: string;
}

const activeQuestions = computed<QuizQuestion[]>(() => {
    const qs: QuizQuestion[] = [
        {
            id: 'formFactor',
            question: t('q_formFactor'),
            options: [
                { value: 'in-ear', label: t('o_inEar'), desc: t('o_inEar_d') },
                { value: 'open-fit', label: t('o_openFit'), desc: t('o_openFit_d') },
                { value: 'over-ear', label: t('o_overEar'), desc: t('o_overEar_d') },
            ],
        },
        {
            id: 'device',
            question: t('q_device'),
            options: [
                { value: 'iphone', label: t('o_iphone'), desc: t('o_iphone_d') },
                { value: 'mac', label: t('o_mac'), desc: t('o_mac_d') },
                { value: 'apple-mix', label: t('o_appleMix'), desc: t('o_appleMix_d') },
                { value: 'other', label: t('o_other'), desc: t('o_other_d') },
            ],
        },
    ];

    // Use case question — only for in-ear
    if (answers.value.formFactor === 'in-ear') {
        qs.push({
            id: 'useCase',
            question: t('q_useCase'),
            options: [
                { value: 'commute', label: t('o_commute'), desc: t('o_commute_d') },
                { value: 'gym', label: t('o_gym'), desc: t('o_gym_d') },
                { value: 'calls', label: t('o_calls'), desc: t('o_calls_d') },
                { value: 'casual', label: t('o_casual'), desc: t('o_casual_d') },
            ],
        });
    }

    // Priority question
    qs.push({
        id: 'priority',
        question: t('q_priority'),
        options: [
            { value: 'anc', label: t('o_anc'), desc: t('o_anc_d') },
            { value: 'features', label: t('o_features'), desc: t('o_features_d') },
            { value: 'stable', label: t('o_stable'), desc: t('o_stable_d') },
            { value: 'latest', label: t('o_latest'), desc: t('o_latest_d') },
            { value: 'budget', label: t('o_budget'), desc: t('o_budget_d') },
        ],
    });

    // Ordering question
    qs.push({
        id: 'ordering',
        question: t('q_ordering'),
        hint: t('q_ordering_hint'),
        options: [
            { value: 'agent', label: t('o_agent'), desc: t('o_agent_d') },
            { value: 'direct', label: t('o_direct'), desc: t('o_direct_d') },
            { value: 'alibaba', label: t('o_alibaba'), desc: t('o_alibaba_d') },
            { value: 'unsure', label: t('o_unsure'), desc: t('o_unsure_d') },
        ],
    });

    // Both agent and direct need a seller recommendation
    if (answers.value.ordering === 'agent' || answers.value.ordering === 'direct') {
        qs.push({
            id: 'sellerPriority',
            question: t('q_seller'),
            options: [
                { value: 'shipping', label: t('o_shipping'), desc: t('o_shipping_d') },
                { value: 'support', label: t('o_support'), desc: t('o_support_d') },
                { value: 'price', label: t('o_price'), desc: t('o_price_d') },
                { value: 'any', label: t('o_any'), desc: t('o_any_d') },
            ],
        });

        // Only ask payment for direct orders when seller isn't already clear
        if (
            answers.value.ordering === 'direct' &&
            (answers.value.sellerPriority === 'support' || answers.value.sellerPriority === 'any')
        ) {
            qs.push({
                id: 'payment',
                question: t('q_payment'),
                hint: t('q_payment_hint'),
                options: [
                    { value: 'card', label: t('o_card'), desc: t('o_card_d') },
                    { value: 'alipay', label: t('o_alipay'), desc: t('o_alipay_d') },
                    { value: 'regional', label: t('o_regional'), desc: t('o_regional_d') },
                    { value: 'any', label: t('o_payAny'), desc: t('o_payAny_d') },
                ],
            });
        }
    }

    return qs;
});

const needsMac = computed(
    () => answers.value.device === 'mac' || answers.value.device === 'apple-mix'
);

const isDone = computed(() => currentStep.value >= activeQuestions.value.length);

// Fair rotation — rotates daily so no single seller is always first/default
const dayIndex = new Date().getDate() % 3;
const sellerOrder = [
    { key: 'earhive', seller: sellers.earhive, labelKey: 'bestPrices' },
    { key: 'jenny', seller: sellers.jenny, labelKey: 'fastestShipping' },
    { key: 'hicity', seller: sellers.hicity, labelKey: 'bestSupport' },
];
const rotatedSellers = [...sellerOrder.slice(dayIndex), ...sellerOrder.slice(0, dayIndex)];
const rotatedDefault = rotatedSellers[0].seller;

// --- Seller recommendation ---
// The seller the answers point to, before checking whether it lists the product
const preferredSeller = computed(() => {
    const { ordering, sellerPriority, payment } = answers.value;

    if (ordering === 'alibaba') {
        return sellers.jenny;
    }

    if (ordering === 'agent' || ordering === 'direct') {
        if (sellerPriority === 'price') {
            return sellers.earhive;
        }
        if (sellerPriority === 'shipping') {
            return sellers.jenny;
        }
        if (sellerPriority === 'support') {
            return sellers.hicity;
        }
        // sellerPriority === 'any' — fair rotation
        if (payment === 'regional') {
            return sellers.hicity;
        }
        return rotatedDefault;
    }

    return null; // unsure
});

// --- Product recommendation ---
type LinksPageKey =
    | 'airpods-2'
    | 'airpods-3'
    | 'airpods-4'
    | 'airpods-max'
    | 'airpods-pro'
    | 'airpods-pro-2'
    | 'airpods-pro-3';

interface ProductRec {
    links: { text: string; url: string }[];
    // Which /links/* page the "all seller links" CTA should point at.
    // Tied to the product (not the answers) because the recommendation can
    // override the form factor — e.g., a Mac+budget in-ear answer lands on
    // a Pro 3, not a Pro 2.
    linksPageKey: LinksPageKey;
    priceKey: string;
    reasons: string[];
    subtitle: string;
    title: string;
}

const product = computed<ProductRec | null>(() => {
    if (!isDone.value) {
        return null;
    }
    const { formFactor, priority, useCase } = answers.value;

    if (formFactor === 'over-ear') {
        if (priority === 'budget') {
            return {
                title: 'AirPods Max V3P TB',
                linksPageKey: 'airpods-max',
                subtitle: 'Airoha 1561M — Budget over-ear with plastic build',
                priceKey: 'max-v3p-tb',
                reasons: [
                    'Hybrid ANC; no head-tracking spatial audio',
                    'Plastic ear cups and headband keep the price down',
                    "Older Airoha 1561M chipset, so it isn't simply the V3 in a plastic case",
                ],
                links: [
                    { text: 'AirPods Max Version Info', url: '/version-info/airpods-max' },
                    { text: 'Build Quality', url: '/introduction/build-quality' },
                ],
            };
        }
        return {
            title: 'AirPods Max V3 TB',
            linksPageKey: 'airpods-max',
            subtitle: 'Airoha 1562AE — Premium over-ear pick',
            priceKey: 'max-v3-tb',
            reasons: [
                'Metal ear cups and headband — premium build quality',
                'Upgraded hybrid ANC with spatial audio & head tracking',
                '20-hour battery (seller-listed)',
                needsMac.value
                    ? 'Works with macOS — check the volume slider fix in troubleshooting'
                    : 'Great with all devices',
            ],
            links: [
                { text: 'AirPods Max Version Info', url: '/version-info/airpods-max' },
                { text: 'ANC Explained', url: '/introduction/anc-explained' },
                ...(needsMac.value
                    ? [
                          {
                              text: 'macOS Volume Fix',
                              url: '/troubleshooting/macOS-volume-slider-fixup',
                          },
                      ]
                    : []),
            ],
        };
    }

    if (formFactor === 'open-fit') {
        if (priority === 'budget') {
            return {
                title: 'AirPods 4 V2 TB',
                linksPageKey: 'airpods-4',
                subtitle: 'Budget open-fit — solid basics',
                priceKey: 'airpods4-v2-tb',
                reasons: [
                    `Cheapest AirPods 4 option at just $${prices['airpods4-v2-tb']}`,
                    'Good entry point for the open-fit form factor',
                    needsMac.value
                        ? `Consider V2 Huilian ($${prices['airpods4-v2-huilian']}) for better Mac support`
                        : 'Great starter pick',
                ],
                links: [
                    { text: 'AirPods 4 Version Info', url: '/version-info/airpods-4' },
                    { text: 'Features Overview', url: '/introduction/features' },
                ],
            };
        }
        return {
            title: 'AirPods 4 V3 TB',
            linksPageKey: 'airpods-4',
            subtitle: 'Airoha 1571AM — Best open-fit overall',
            priceKey: 'airpods4-v3-tb',
            reasons: [
                'USB-C, ANC, transparency mode, spatial audio with head tracking',
                'Conversation awareness, adaptive audio, multipoint for 3 devices',
                needsMac.value
                    ? `Consider V2 Huilian ($${prices['airpods4-v2-huilian']}) for better Mac/iCloud switching support`
                    : 'TB variant offers the strongest open-ear ANC performance',
                'Force touch stem controls, case speaker, FlyCC app',
            ],
            links: [
                { text: 'AirPods 4 Version Info', url: '/version-info/airpods-4' },
                { text: 'Features Overview', url: '/introduction/features' },
                ...(needsMac.value
                    ? [
                          {
                              text: 'macOS Volume Fix',
                              url: '/troubleshooting/macOS-volume-slider-fixup',
                          },
                      ]
                    : []),
            ],
        };
    }

    // --- In-ear logic ---

    // Both V7 builds have the heart rate sensor and head gestures, so gym and calls answers get a matching reason.
    const v7UseCaseReasons = [
        ...(useCase === 'gym' ? ['Optical heart rate sensor — handy for tracking workouts'] : []),
        ...(useCase === 'calls' ? ['Nod or shake your head to answer or decline calls'] : []),
    ];

    // In-ear: latest -> Pro 3 V7 TigerBuilder (newest and best V7 build; Huilian V7 is the runner-up).
    // Mac users get the Huilian V7 instead — the TigerBuilder has no iCloud Connect.
    if (priority === 'latest') {
        if (needsMac.value) {
            return {
                title: 'AirPods Pro 3 V7 Huilian',
                linksPageKey: 'airpods-pro-3',
                subtitle: 'Huilian 377H3 — Newest Pro 3 with iCloud Connect',
                priceKey: 'pro3-v7-huilian',
                reasons: [
                    'Newest AirPods Pro 3 form factor with iCloud Connect for Mac/iPhone switching',
                    'Heart rate sensor, head gestures, AI Hybrid ANC, Live Translation, Starfun app',
                    'Pro 3 iOS popup, low-latency gaming mode and ~7h of playback',
                    ...v7UseCaseReasons,
                    `Also consider: V7 TigerBuilder ($${prices['pro3-v7-tb']}) — the newest and best V7 build, but no iCloud Connect`,
                ],
                links: [
                    { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                    { text: 'Features Overview', url: '/introduction/features' },
                    { text: 'Connectivity Details', url: '/introduction/connectivity' },
                    { text: 'Battery Life', url: '/introduction/battery-life' },
                ],
            };
        }
        return {
            title: 'AirPods Pro 3 V7 TigerBuilder',
            linksPageKey: 'airpods-pro-3',
            subtitle: 'Airoha 1571AM — Newest Pro 3 with heart rate sensor & head gestures',
            priceKey: 'pro3-v7-tb',
            reasons: [
                'Newest AirPods Pro 3 form factor with almost 1:1 hinge',
                'Heart rate sensor, head gestures, conversation awareness, adaptive ANC, Live Translation (865.10 / ULTRA firmware), multipoint for 3 devices',
                'iOS popup and serial number (a stock FlyCC firmware update clears them; restore both in one click with AirReps Studio — or flash V310.1.865.10.ULTRA there — or use FlyCC on Android / the CLI tool)',
                ...v7UseCaseReasons,
                `Also consider: V7 Huilian ($${prices['pro3-v7-huilian']}) for iCloud Connect & smooth Mac integration, or Pro 3 SE ($${prices['pro3-se']}, Jenny-exclusive) — strong ANC and best value under $50`,
            ],
            links: [
                { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                { text: 'Features Overview', url: '/introduction/features' },
                { text: 'ANC Explained', url: '/introduction/anc-explained' },
                { text: 'Battery Life', url: '/introduction/battery-life' },
            ],
        };
    }

    // In-ear: Mac users
    if (needsMac.value) {
        if (priority === 'features') {
            return {
                title: 'AirPods Pro 3 V7 Huilian',
                linksPageKey: 'airpods-pro-3',
                subtitle: 'Huilian 377H3 — Most feature-complete for Apple ecosystem',
                priceKey: 'pro3-v7-huilian',
                reasons: [
                    'iCloud Connect for seamless Mac/iPhone switching',
                    'Heart rate sensor, head gestures, conversation awareness, Live Translation',
                    'AI Hybrid ANC, head-tracking spatial audio, low-latency gaming mode',
                    ...v7UseCaseReasons,
                    `Also consider: Pro 2 V5.4 Huilian ($${prices['pro2-v5.4-huilian']}) — adds adaptive audio for less`,
                ],
                links: [
                    { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                    { text: 'Connectivity Details', url: '/introduction/connectivity' },
                    { text: 'Features Overview', url: '/introduction/features' },
                    { text: 'Battery Life', url: '/introduction/battery-life' },
                ],
            };
        }
        if (priority === 'budget') {
            return {
                title: 'AirPods Pro 3 V6 Huilian',
                linksPageKey: 'airpods-pro-3',
                subtitle: 'Best value in-ear for Mac users with iCloud Connect',
                priceKey: 'pro3-v6-huilian',
                reasons: [
                    'Newest Pro form factor with Huilian chip for Mac compatibility',
                    `iCloud Connect & Live Translation at just $${prices['pro3-v6-huilian']}`,
                    'Good ANC, spatial audio, iOS 27 support',
                    `Step up to V7 Huilian ($${prices['pro3-v7-huilian']}) for heart rate, head gestures & stronger ANC`,
                    `Also consider: AirPods 2 V3E ($${prices['gen2-v3e']}) for ultra-budget`,
                ],
                links: [
                    { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                    { text: 'AirPods Pro 2 Version Info', url: '/version-info/airpods-pro-2' },
                    { text: 'AirPods 2 Version Info (ultra-budget)', url: '/version-info/airpods-2' },
                    { text: 'Build Quality', url: '/introduction/build-quality' },
                    { text: 'Battery Life', url: '/introduction/battery-life' },
                ],
            };
        }
        if (priority === 'anc') {
            return {
                title: 'AirPods Pro 3 V7 Huilian',
                linksPageKey: 'airpods-pro-3',
                subtitle: 'Huilian 377H3 — Strongest ANC with iCloud Connect',
                priceKey: 'pro3-v7-huilian',
                reasons: [
                    'Dual-feed AI Hybrid ANC (~38–42 dB) — well above the Pro 2 V5.3 Huilian (30–32 dB)',
                    'iCloud Connect for seamless Mac/iPhone switching',
                    'Heart rate sensor, head gestures, Live Translation',
                    ...v7UseCaseReasons,
                    `Want the strongest pure ANC instead? Pro 3 V7 TigerBuilder ($${prices['pro3-v7-tb']}) is our #1 ANC pick, but lacks iCloud Connect`,
                ],
                links: [
                    { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                    { text: 'ANC Explained', url: '/introduction/anc-explained' },
                    { text: 'Connectivity Details', url: '/introduction/connectivity' },
                    { text: 'Battery Life', url: '/introduction/battery-life' },
                ],
            };
        }
        // Mac stable
        return {
            title: 'AirPods Pro 2 V5.3 Huilian',
            linksPageKey: 'airpods-pro-2',
            subtitle: 'Huilian 277 — Best in-ear for Mac users',
            priceKey: 'pro2-v5.3-huilian',
            reasons: [
                'Flawless macOS support — iCloud switching, proper volume control',
                '1:1 hinge quality, solid build',
                'ANC at 30-32 dB — good (TB has stronger ANC but lacks Mac support)',
                '6h battery without ANC, 4.5h with ANC',
            ],
            links: [
                { text: 'AirPods Pro 2 Version Info', url: '/version-info/airpods-pro-2' },
                {
                    text: 'macOS Volume Fix (for non-Huilian)',
                    url: '/troubleshooting/macOS-volume-slider-fixup',
                },
                { text: 'ANC Explained', url: '/introduction/anc-explained' },
                { text: 'Battery Life', url: '/introduction/battery-life' },
            ],
        };
    }

    // Non-Mac in-ear
    if (priority === 'anc') {
        return {
            title: 'AirPods Pro 3 V7 TigerBuilder',
            linksPageKey: 'airpods-pro-3',
            subtitle: 'Airoha 1571AM — Best ANC overall with adaptive noise cancelling',
            priceKey: 'pro3-v7-tb',
            reasons: [
                'Strongest overall ANC in the current lineup with adaptive noise cancelling',
                'Newest AirPods Pro 3 form factor with almost 1:1 hinge, heart rate sensor, head gestures & Live Translation (865.10 / ULTRA firmware)',
                'Multipoint for 3 devices, conversation awareness, AirReps Studio & FlyCC (a stock FlyCC update clears iOS popup & serial; restore both in one click in AirReps Studio — or flash V310.1.865.10.ULTRA — or use FlyCC on Android / the CLI tool)',
                ...v7UseCaseReasons,
                `Also consider: Pro 3 V7 Huilian ($${prices['pro3-v7-huilian']}) for iCloud Connect & smooth Mac integration, or Pro 3 SE ($${prices['pro3-se']}, Jenny-exclusive) for strong ANC under $50`,
            ],
            links: [
                { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                { text: 'ANC Explained', url: '/introduction/anc-explained' },
                { text: 'Features Overview', url: '/introduction/features' },
                { text: 'Battery Life', url: '/introduction/battery-life' },
            ],
        };
    }

    if (priority === 'stable') {
        // HR listings are unavailable; recommend the available TB model.
        return {
            title: 'AirPods Pro 2 V5.3 TB',
            linksPageKey: 'airpods-pro-2',
            subtitle: 'Airoha 1571AM — Community favorite, proven stability',
            priceKey: 'pro2-v5.3-tb',
            reasons: [
                'Best ANC of the Pro 2 lineup: 34.5 dB average, 41 dB peak',
                '8h battery without ANC, 6h with ANC — longest in the Pro 2 lineup',
                'Sweatproof white case, excellent spatial audio with ST gyroscope',
                'The most tried-and-tested version — proven stability',
                ...(useCase === 'gym'
                    ? ['Sweatproof design, durable build — great for workouts']
                    : []),
            ],
            links: [
                { text: 'AirPods Pro 2 Version Info', url: '/version-info/airpods-pro-2' },
                { text: 'ANC Explained', url: '/introduction/anc-explained' },
                { text: 'Battery Life', url: '/introduction/battery-life' },
            ],
        };
    }

    if (priority === 'features') {
        return {
            title: 'AirPods Pro 3 V7 Huilian',
            linksPageKey: 'airpods-pro-3',
            subtitle: 'Huilian 377H3 — Maximum features',
            priceKey: 'pro3-v7-huilian',
            reasons: [
                'Heart rate sensor, head gestures, conversation awareness, Live Translation',
                'iCloud Connect, Pro 3 iOS popup, Starfun app',
                'AI Hybrid ANC, head-tracking spatial audio, low-latency gaming mode',
                ...v7UseCaseReasons,
                `Also consider: Pro 3 V7 TigerBuilder ($${prices['pro3-v7-tb']}) — the newest and best V7 build with adaptive ANC & multipoint for 3 devices, but no iCloud Connect; or Pro 2 V5.4 Huilian ($${prices['pro2-v5.4-huilian']}) for adaptive audio`,
            ],
            links: [
                { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
                { text: 'Features Overview', url: '/introduction/features' },
                { text: 'Connectivity Details', url: '/introduction/connectivity' },
                { text: 'Battery Life', url: '/introduction/battery-life' },
            ],
        };
    }

    // Budget non-Mac in-ear
    return {
        title: 'AirPods Pro 3 V5.5',
        linksPageKey: 'airpods-pro-3',
        subtitle: 'Pro 3 form factor at the lowest price',
        priceKey: 'pro3-v5.5',
        reasons: [
            `Pro 3 form factor at just $${prices['pro3-v5.5']}`,
            'Decent ANC, transparency mode, Pro 3 iOS popup',
            `Step up to V6 TB ($${prices['pro3-v6-tb']}) for stronger ANC and better build`,
            `Also consider: AirPods 2 V3E ($${prices['gen2-v3e']}) for ultra-budget, or the flagship V7 TigerBuilder ($${prices['pro3-v7-tb']}) — the newest and best Pro 3`,
        ],
        links: [
            { text: 'AirPods Pro 3 Version Info', url: '/version-info/airpods-pro-3' },
            { text: 'AirPods Pro 2 Version Info', url: '/version-info/airpods-pro-2' },
            { text: 'AirPods 2 Version Info (ultra-budget)', url: '/version-info/airpods-2' },
            { text: 'Sound Quality', url: '/introduction/sound-quality' },
            { text: 'Build Quality', url: '/introduction/build-quality' },
            { text: 'Battery Life', url: '/introduction/battery-life' },
        ],
    };
});

// Screen-reader announcement — the question/result swaps in place, so without a
// live region SR users don't know the quiz advanced (WCAG 4.1.3).
const srAnnouncement = computed(() => {
    if (isDone.value) {
        return product.value ? `${t('ourPick')}: ${product.value.title}` : '';
    }
    const q = activeQuestions.value[currentStep.value];
    return q ? `${t('step')} ${currentStep.value + 1}: ${q.question}` : '';
});

function sellerLink(seller: (typeof sellers)[keyof typeof sellers] | null) {
    if (!(product.value && seller)) {
        return null;
    }
    const sellerKey = Object.keys(sellers).find(
        (k) => sellers[k as keyof typeof sellers] === seller
    ) as keyof typeof sellers | undefined;
    if (!sellerKey) {
        return null;
    }
    const links = productLinks[product.value.priceKey];
    if (!links) {
        return null;
    }
    return links[sellerKey] || null;
}

// Sellers that sell a pick on their own website but not yet on their Weidian or
// Alibaba listings. All three sellers stock Pro 3 V7 TB on Weidian as of Nov 2026.
const websiteOnly: Record<string, string[]> = {};

// Whether the seller has the pick where this reader will order it
function sellerHasPick(seller: (typeof sellers)[keyof typeof sellers] | null) {
    if (!sellerLink(seller)) {
        return false;
    }
    const ordering = answers.value.ordering;
    if (ordering !== 'agent' && ordering !== 'alibaba') {
        return true;
    }
    const sellerKey = Object.keys(sellers).find(
        (k) => sellers[k as keyof typeof sellers] === seller
    );
    return !(websiteOnly[product.value?.priceKey ?? ''] ?? []).includes(sellerKey ?? '');
}

// When the preferred seller has no listing for the pick (e.g. the Jenny-only
// Pro 3 SE), send the reader to a seller that has one, in today's
// rotation order, instead of a dead end
const recommendedSeller = computed(() => {
    const preferred = preferredSeller.value;
    if (!preferred || sellerHasPick(preferred)) {
        return preferred;
    }
    return rotatedSellers.find((s) => sellerHasPick(s.seller))?.seller ?? preferred;
});

const isOnlySeller = computed(
    () =>
        recommendedSeller.value !== preferredSeller.value &&
        rotatedSellers.filter((s) => sellerHasPick(s.seller)).length === 1
);

// Get direct product link for the recommended seller
const directProductLink = computed(() =>
    sellerHasPick(recommendedSeller.value) ? sellerLink(recommendedSeller.value) : null
);

// Alibaba answer: the sellers with an Alibaba store (only Jenny now; Earhive's
// Alibaba store no longer takes payments) that list the recommended pick
const alibabaSellers = computed(() => [sellers.jenny].filter((seller) => sellerHasPick(seller)));

// Sellers that stock the recommended pick directly (in today's rotation order).
// Used for the "Unsure" ordering branch and as an Alibaba fallback when empty.
const availableDirectSellers = computed(() => {
    const matching = rotatedSellers.filter((s) => Boolean(sellerLink(s.seller)));
    return matching.length ? matching : rotatedSellers;
});

function productToLinksPage(): LinksPageKey {
    return product.value?.linksPageKey ?? 'airpods-pro-2';
}

function focusCurrentStep() {
    nextTick(() => {
        const heading = isDone.value ? resultHeading.value : questionHeading.value;
        heading?.focus({ preventScroll: true });
        const container = quizContainer.value;
        if (container && typeof window !== 'undefined') {
            const top = container.getBoundingClientRect().top;
            if (top < 80 || top > window.innerHeight - 120) {
                container.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
}

function selectOption(questionId: string, value: string) {
    answers.value[questionId] = value;
    currentStep.value++;
    focusCurrentStep();
}

function goBack() {
    if (currentStep.value > 0) {
        currentStep.value--;
        // Remove this answer and any answers from questions that may no longer exist
        const removedId = activeQuestions.value[currentStep.value]?.id;
        if (removedId) {
            delete answers.value[removedId];
        }
        // Also clean up any orphaned answers from dynamic questions
        const validIds = new Set(activeQuestions.value.map((q) => q.id));
        for (const key of Object.keys(answers.value)) {
            if (!validIds.has(key)) {
                delete answers.value[key];
            }
        }
        focusCurrentStep();
    }
}

function restart() {
    currentStep.value = 0;
    answers.value = {};
    focusCurrentStep();
}
</script>

<template>
  <div ref="quizContainer" class="quiz-container">
    <!-- Progress bar -->
    <div
      class="quiz-progress"
      role="progressbar"
      :aria-label="`${t('step')} ${Math.min(currentStep + 1, activeQuestions.length)} ${t('of')} ${activeQuestions.length}`"
      :aria-valuenow="isDone ? activeQuestions.length : currentStep"
      aria-valuemin="0"
      :aria-valuemax="activeQuestions.length"
    >
      <div
        class="quiz-progress-bar"
        :style="{ width: isDone ? '100%' : `${(currentStep / activeQuestions.length) * 100}%` }"
      />
    </div>
    <p class="quiz-sr-only" aria-live="polite" role="status">{{ srAnnouncement }}</p>
    <div v-if="!isDone" class="quiz-step-count">
      {{ t('step') }} {{ currentStep + 1 }}
    </div>

    <!-- Question -->
    <div v-if="!isDone" class="quiz-question">
      <h2 ref="questionHeading" tabindex="-1">{{ activeQuestions[currentStep].question }}</h2>
      <p v-if="activeQuestions[currentStep].hint" class="quiz-hint">
        {{ activeQuestions[currentStep].hint }}
        <a :href="localeUrl('/ordering/how-to-buy')">{{ t('orderLink') }}</a>
      </p>
      <div class="quiz-options">
        <button
          v-for="option in activeQuestions[currentStep].options"
          :key="option.value"
          type="button"
          class="quiz-option"
          @click="selectOption(activeQuestions[currentStep].id, option.value)"
        >
          <span class="quiz-option-label">{{ option.label }}</span>
          <span class="quiz-option-desc">{{ option.desc }}</span>
        </button>
      </div>
      <button v-if="currentStep > 0" type="button" class="quiz-back" @click="goBack">&larr; {{ t('back') }}</button>
    </div>

    <!-- Result -->
    <div v-else-if="product" class="quiz-result">
      <div class="quiz-result-header">
        <span class="quiz-result-badge">{{ t('ourPick') }}</span>
        <h2 ref="resultHeading" tabindex="-1">{{ product.title }}</h2>
        <p class="quiz-result-subtitle">{{ product.subtitle }}</p>
        <div v-if="prices[product.priceKey]" class="quiz-result-price">
          ~${{ prices[product.priceKey] }}
        </div>
      </div>

      <ul class="quiz-reasons">
        <li v-for="(reason, i) in product.reasons" :key="i">{{ reason }}</li>
      </ul>

      <div class="quiz-result-buy">
        <h3>{{ t('readyToBuy') }}</h3>

        <!-- Agent ordering with recommended seller -->
        <div v-if="answers.ordering === 'agent' && recommendedSeller" class="quiz-buy-list">
          <a v-if="directProductLink" :href="recommendedSeller.weidian" target="_blank" rel="noopener noreferrer" class="quiz-buy-link primary">
            {{ recommendedSeller.name }} {{ t('weidianStore') }}
          </a>
          <p v-if="directProductLink" class="quiz-seller-note">{{ isOnlySeller ? t('onlySeller') : t(recommendedSeller.strengthKey) }}</p>
          <p v-else class="quiz-seller-note">{{ t('sellerUnavailable') }}</p>
          <a href="https://airreps.link/zentbuy" target="_blank" rel="noopener noreferrer" class="quiz-buy-link zentbuy">
            {{ t('zentbuySignup') }}
          </a>
          <a :href="localeUrl(`/links/${productToLinksPage()}`)" class="quiz-buy-link secondary">
            {{ t('allSellerLinks') }} &rarr;
          </a>
        </div>

        <!-- Alibaba -->
        <div v-else-if="answers.ordering === 'alibaba'" class="quiz-buy-list">
          <template v-if="alibabaSellers.length">
            <a
              v-for="(seller, i) in alibabaSellers"
              :key="seller.alibaba"
              :href="seller.alibaba"
              target="_blank"
              rel="noopener noreferrer"
              :class="['quiz-buy-link', i === 0 ? 'primary' : 'secondary']"
            >
              {{ t('orderFrom') }} {{ seller.name }} (Alibaba)
            </a>
          </template>
          <template v-else>
            <p class="quiz-seller-note">{{ t('alibabaUnavailable') }}</p>
            <a
              v-for="(s, i) in availableDirectSellers"
              :key="s.key"
              :href="sellerLink(s.seller) ?? s.seller.url"
              target="_blank"
              rel="noopener noreferrer"
              :class="['quiz-buy-link', i === 0 ? 'primary' : 'secondary']"
            >
              {{ t('orderFrom') }} {{ s.seller.name }} — {{ t(s.labelKey) }}
            </a>
          </template>
          <a :href="localeUrl(`/links/${productToLinksPage()}`)" class="quiz-buy-link secondary">
            {{ t('allSellerLinks') }} &rarr;
          </a>
          <a :href="localeUrl('/ordering/how-to-buy')" class="quiz-buy-link secondary">
            {{ t('howToBuyGuide') }} &rarr;
          </a>
        </div>

        <!-- Direct seller recommended -->
        <div v-else-if="recommendedSeller" class="quiz-buy-list">
          <a v-if="directProductLink" :href="directProductLink" target="_blank" rel="noopener noreferrer" class="quiz-buy-link primary">
            {{ t('orderFrom') }} {{ recommendedSeller.name }}
          </a>
          <p v-if="directProductLink" class="quiz-seller-note">{{ isOnlySeller ? t('onlySeller') : t(recommendedSeller.strengthKey) }}</p>
          <p v-else class="quiz-seller-note">{{ t('sellerUnavailable') }}</p>
          <a :href="localeUrl(`/links/${productToLinksPage()}`)" class="quiz-buy-link secondary">
            {{ t('allSellerLinks') }} &rarr;
          </a>
          <a :href="localeUrl('/links/info#payment-methods')" class="quiz-buy-link secondary">
            {{ t('comparePayments') }} &rarr;
          </a>
        </div>

        <!-- Unsure / fallback — seller order rotates daily for fairness -->
        <div v-else class="quiz-buy-list">
          <a
            v-for="s in availableDirectSellers"
            :key="s.key"
            :href="sellerLink(s.seller) ?? s.seller.url"
            target="_blank"
            rel="noopener noreferrer"
            class="quiz-buy-link primary"
          >
            {{ s.seller.name }} — {{ t(s.labelKey) }}
          </a>
          <a href="https://airreps.link/zentbuy" target="_blank" rel="noopener noreferrer" class="quiz-buy-link zentbuy">
            {{ t('zentbuySignup') }}
          </a>
          <a :href="localeUrl(`/links/${productToLinksPage()}`)" class="quiz-buy-link secondary">
            {{ t('allLinksWeidian') }} &rarr;
          </a>
        </div>
      </div>

      <p class="quiz-ask-owners">
        <a href="https://airreps.link/dgquiz" target="_blank" rel="noopener noreferrer">
          {{ t('askOwners') }} &rarr;
        </a>
      </p>

      <div class="quiz-result-links">
        <h3>{{ t('learnMore') }}</h3>
        <div class="quiz-link-list">
          <a v-for="link in product.links" :key="link.url" :href="localeUrl(link.url)" class="quiz-link">
            {{ link.text }} &rarr;
          </a>
        </div>
      </div>

      <div class="quiz-result-discord">
        <h3>{{ t('stillHaveQuestions') }}</h3>
        <a
          href="https://airreps.link/discord"
          target="_blank"
          rel="noopener noreferrer"
          class="quiz-discord-cta"
          :aria-label="t('joinDiscord')"
        >
          <svg class="quiz-discord-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 13.83 13.83 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
          </svg>
          <span>{{ t('joinDiscord') }}</span>
        </a>
      </div>

      <div class="quiz-actions">
        <button type="button" class="quiz-back" @click="goBack">&larr; {{ t('changeLastAnswer') }}</button>
        <button type="button" class="quiz-restart" @click="restart">{{ t('startOver') }}</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-container {
  max-width: 640px;
  margin: 1.5rem 0;
  scroll-margin-top: calc(var(--vp-nav-height, 64px) + 24px);
}

.quiz-progress {
  height: 4px;
  background: var(--vp-c-divider);
  border-radius: 2px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.quiz-progress-bar {
  height: 100%;
  background: var(--vp-c-brand-1);
  transition: width 0.3s ease;
}

.quiz-step-count {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1.5rem;
}

/* Visually hidden, but announced by screen readers (aria-live region). */
.quiz-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.quiz-question h2 {
  font-size: 1.3rem;
  margin: 0 0 0.5rem;
  padding-top: 0;
  border-top: 0;
}

.quiz-question h2:focus,
.quiz-result-header h2:focus {
  outline: none;
}

.quiz-question h2:focus-visible,
.quiz-result-header h2:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
  border-radius: 4px;
}

.quiz-hint {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
  margin-bottom: 1rem;
  line-height: 1.5;
}

.quiz-hint a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1rem;
}

.quiz-option {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1rem 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  cursor: pointer;
  box-shadow: var(--depth-ghost-sm);
  transition: border-color 0.2s, background 0.2s, box-shadow 0.18s ease, transform 0.15s ease;
  text-align: left;
  width: 100%;
  font-family: inherit;
  font-size: inherit;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) {
  .quiz-option:hover {
    border-color: var(--vp-c-brand-1);
    background: var(--vp-c-bg-mute);
  }
}

.quiz-option:focus-visible,
.quiz-back:focus-visible,
.quiz-restart:focus-visible,
.quiz-buy-link:focus-visible,
.quiz-link:focus-visible,
.quiz-ask-owners a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.quiz-option-label {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}

.quiz-option-desc {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin-top: 0.2rem;
}

.quiz-back,
.quiz-restart {
  margin-top: 1.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
  font-family: inherit;
  box-shadow: var(--depth-ghost-sm);
  transition: border-color 0.2s, color 0.2s, box-shadow 0.18s ease, transform 0.15s ease;
}

.quiz-back:hover,
.quiz-restart:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.quiz-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.quiz-result-header {
  margin-bottom: 1.25rem;
}

.quiz-result-badge {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-brand-1);
  background: rgba(236, 100, 93, 0.1);
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.quiz-result-header h2 {
  font-size: 1.5rem;
  margin: 0.4rem 0 0.25rem;
  padding-top: 0;
  border-top: 0;
}

.quiz-result-subtitle {
  color: var(--vp-c-text-2);
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
}

.quiz-result-price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-top: 0.4rem;
}

.quiz-price-note {
  font-size: 0.8rem;
  font-weight: 400;
  color: var(--vp-c-text-2);
  margin-left: 0.25rem;
}

.quiz-reasons {
  list-style: none;
  padding: 0;
  margin: 0 0 1.5rem;
}

.quiz-reasons li {
  position: relative;
  padding-left: 1.25rem;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.quiz-reasons li::before {
  content: '\2713';
  position: absolute;
  left: 0;
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.quiz-result-links,
.quiz-result-buy,
.quiz-result-discord {
  margin-bottom: 1.25rem;
}

.quiz-result-discord {
  margin-top: 0.5rem;
}

/* One line under the buy block for readers torn between two picks. */
.quiz-ask-owners {
  margin: -0.5rem 0 1.5rem;
  font-size: 0.9rem;
  line-height: 1.5;
}

.quiz-ask-owners a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
}

.quiz-ask-owners a:hover {
  text-decoration: underline;
}

.quiz-result-links h3,
.quiz-result-buy h3,
.quiz-result-discord h3 {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-text-2);
  margin: 0 0 0.5rem;
}

.quiz-link-list,
.quiz-buy-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quiz-link {
  font-size: 0.9rem;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: opacity 0.2s;
}

.quiz-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.quiz-buy-link {
  display: inline-block;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  text-align: center;
  border: 1px solid transparent;
  box-shadow: var(--depth-ghost-sm);
  transition: opacity 0.2s, box-shadow 0.18s ease, transform 0.15s ease;
}

.quiz-buy-link.primary {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--vp-c-brand-1) 90%, #fff),
    var(--vp-c-brand-1) 58%,
    color-mix(in srgb, var(--vp-c-brand-1) 90%, #000)
  );
  border-color: color-mix(in srgb, var(--vp-c-brand-1) 72%, #000);
  color: #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), inset 0 -2px 2px rgba(0, 0, 0, 0.1),
    0 2px 3px rgba(0, 0, 0, 0.12),
    0 8px 18px -8px color-mix(in srgb, var(--vp-c-brand-1) 42%, transparent);
}

.quiz-buy-link.zentbuy {
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.quiz-buy-link.secondary {
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
}

.quiz-buy-link:hover {
  opacity: 0.85;
}

.quiz-option:active,
.quiz-back:active,
.quiz-restart:active,
.quiz-buy-link.secondary:active,
.quiz-buy-link.zentbuy:active {
  box-shadow: var(--depth-press);
  transform: translateY(1px);
}

.quiz-buy-link.primary:active {
  transform: scale(0.98);
}

.quiz-seller-note {
  font-size: 0.8rem;
  color: var(--vp-c-text-2);
  margin: -0.15rem 0 0.25rem;
  padding: 0;
}

.quiz-discord-cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  width: 100%;
  margin: 0;
  padding: 0.8rem 1rem;
  background: linear-gradient(180deg, #6773f4, #5865F2 58%, #4f5bda);
  border: 1px solid #3f49ae;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -2px 2px rgba(0, 0, 0, 0.1),
    0 2px 3px rgba(0, 0, 0, 0.12), 0 8px 18px -8px rgba(88, 101, 242, 0.45);
  color: #fff;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.1;
  transition: background 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
  box-sizing: border-box;
}

.quiz-discord-cta:hover,
.quiz-discord-cta:focus-visible {
  color: #fff;
  filter: brightness(0.92);
  transform: translateY(-1px);
}

.quiz-discord-cta:focus-visible {
  outline: 2px solid #5865F2;
  outline-offset: 3px;
}

.quiz-discord-cta:active {
  transform: translateY(0);
  box-shadow: 0 2px 6px rgba(88, 101, 242, 0.2);
}

.quiz-discord-icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}

@media (max-width: 480px) {
  .quiz-discord-cta {
    padding: 0.7rem 0.85rem;
    font-size: 0.9rem;
  }

  .quiz-discord-icon {
    width: 20px;
    height: 20px;
  }
}
</style>
