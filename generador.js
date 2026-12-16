/* =====================================================================
   Freedom Energy Group — Generador de propuestas
   Arma la propuesta igual a la plantilla de Canva (fondos + textos encima),
   con los datos del cotizador. Todo texto se puede editar tocándolo.
   Necesita la carpeta "propuesta/" junto a index.html.
   ===================================================================== */
(function () {
  "use strict";
  const BASE = "propuesta/";
  const PDFJS = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/";

  // ---------------------------------------------------------------------
  // Biblioteca de fichas técnicas (las de la plantilla). "completa" = la
  // imagen ya trae el encabezado naranja; si no, se le pone el encabezado.
  // siempre: "paneles" (si hay paneles) | "todos" | "" (según equipos)
  // ---------------------------------------------------------------------
  // Paneles: sale UNA sola ficha, la de la marca del panel y cuyo rango de vatios incluye los del panel.
  const FICHAS_VER = 4;
  const FICHAS_DEF = [
    { id: "jinko-66hl4m", nombre: "Panel JINKO Tiger Neo 66HL4M 625-650W", cat: 1, paginas: 2, completa: true, siempre: "panel", marca: "JINKO Solar", wMin: 640, wMax: 650, equipos: [] },
    { id: "jinko-66ql6", nombre: "Panel JINKO JKM635-670N-66QL6", cat: 1, paginas: 2, completa: false, siempre: "panel", marca: "JINKO Solar", wMin: 635, wMax: 670, equipos: [] },
    { id: "jinko-78hl4", nombre: "Panel JINKO JKM615-635N-78HL4", cat: 1, paginas: 2, completa: false, siempre: "panel", marca: "JINKO Solar", wMin: 615, wMax: 635, equipos: [] },
    { id: "jinko-72hl4", nombre: "Panel JINKO JKM550-570N-72HL4", cat: 1, paginas: 2, completa: false, siempre: "panel", marca: "JINKO Solar", wMin: 550, wMax: 570, equipos: [] },
    { id: "jinko-66hl5", nombre: "Panel JINKO JKM710-735N-66HL5", cat: 1, paginas: 2, completa: false, siempre: "panel", marca: "JINKO Solar", wMin: 710, wMax: 735, equipos: [] },
    { id: "ja620", nombre: "Panel JA Solar JAM66D45 620W", cat: 1, paginas: 2, completa: true, siempre: "panel", marca: "JA Solar", wMin: 600, wMax: 630, equipos: [] },
    { id: "ja465", nombre: "Panel JA Solar JAM54D41 465W", cat: 1, paginas: 2, completa: false, siempre: "panel", marca: "JA Solar", wMin: 440, wMax: 470, equipos: [] },
    { id: "deye-5-12k-sg05lp2-us", nombre: "Inversor Deye SUN-(5-12)K-SG05LP2-US", cat: 2, paginas: 1, completa: true, siempre: "", equipos: ["inv_deye6", "inv_deye8", "inv_deye10", "inv_deye12"] },
    { id: "deye-sg02lp1", nombre: "Inversor Deye SUN-(8-12)K-SG02LP1 (EU)", cat: 2, paginas: 1, completa: true, siempre: "", equipos: [] },
    { id: "deye-sun76-12k-sg02lp1-ds", nombre: "Inversor Deye SUN-(7.6-12)K-SG02LP1 (EU)", cat: 2, paginas: 2, completa: false, siempre: "", equipos: [] },
    { id: "deye-sun3-12k-sg05lp3", nombre: "Inversor Deye SUN-(3-12)K-SG05LP3 (trifásico)", cat: 2, paginas: 2, completa: false, siempre: "", equipos: [] },
    { id: "ion-hibrido-5-8k", nombre: "Inversor ION híbrido 5K / 8K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_ion5", "inv_ion8"] },
    { id: "ion-lv-us-12k", nombre: "Inversor ION LV-US 12K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_ion12"] },
    { id: "ion-lv-us-13-16k", nombre: "Inversor ION LV-US 13K-16K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_ion16"] },
    { id: "solis-s6-gr1p25-6k", nombre: "Inversor Solis S6-GR1P(2.5-6)K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_sol3", "inv_sol4", "inv_sol5"] },
    { id: "solis-s5-gr1p7-10k", nombre: "Inversor Solis S5-GR1P(7-10)K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_sol7", "inv_sol8", "inv_sol9", "inv_sol10"] },
    { id: "solis-s5-gc25-36k", nombre: "Inversor Solis S5-GC(25-36)K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_sol30"] },
    { id: "solis-s5-gc50-60k", nombre: "Inversor Solis S5-GC(50-60)K", cat: 2, paginas: 2, completa: false, siempre: "", equipos: ["inv_sol60a", "inv_sol60b"] },
    { id: "pytes-v16", nombre: "Batería PYTES V16 (16 kWh, pared)", cat: 3, paginas: 2, completa: true, siempre: "", equipos: ["bat_py16"] },
    { id: "pytes-v10", nombre: "Batería PYTES V10 (10 kWh, pared)", cat: 3, paginas: 2, completa: false, siempre: "", equipos: ["bat_py10"] },
    { id: "pytes-v5", nombre: "Batería PYTES V5 (5 kWh, rack)", cat: 3, paginas: 2, completa: false, siempre: "", equipos: ["bat_py5"] },
    { id: "soluna10", nombre: "Batería Soluna 10 kWh", cat: 3, paginas: 2, completa: true, siempre: "", equipos: [] },
    { id: "ion-bateria", nombre: "Batería ION de pared 5 kWh", cat: 3, paginas: 2, completa: true, siempre: "", equipos: ["bat_ion_p5"] },
    { id: "antai", nombre: "Estructura ANTAI", cat: 4, paginas: 1, completa: true, siempre: "paneles", equipos: [] },
    { id: "estructura", nombre: "Estructura de montaje (sin marca)", cat: 4, paginas: 1, completa: true, siempre: "", equipos: [] },
    { id: "wurth", nombre: "Sellador / adhesivo Würth", cat: 4, paginas: 1, completa: true, siempre: "", equipos: [] },
    { id: "cable", nombre: "Cable solar", cat: 5, paginas: 1, completa: true, siempre: "todos", equipos: [] }
  ];
  const MARCAS_PANEL = ["JINKO Solar", "JA Solar"];
  const GALERIA_DEF = [
    { id: "proyecto-1", nombre: "Proyecto 1 (plantilla)" },
    { id: "proyecto-2", nombre: "Proyecto 2 (plantilla)" }
  ];
  const CATS = { 1: "Panel", 2: "Inversor", 3: "Batería", 4: "Estructura", 5: "Cable", 6: "Otro" };

  // ---------------------------------------------------------------------
  // PROPUESTA EN INGLÉS
  // Textos de la plantilla (español → inglés). Se busca por el texto exacto;
  // "F|" = textos automáticos con {datos}. "pagina.bloque" = solo en esa página.
  // ---------------------------------------------------------------------
  const EN_TXT = {
    "PROPUESTA DE SISTEMA": "SYSTEM PROPOSAL",
    "GENERACIÓN HÍBRIDA": "HYBRID GENERATION",
    "DE INYECCIÓN A RED": "GRID-TIE SOLAR",
    "INTEGRACIÓN DE ALMACENAMIENTO": "STORAGE INTEGRATION",
    "F|Contrato\n{contrato}": "Contract\n{contrato}",
    "Cliente": "Client",
    "Ubicación": "Location",
    "Fecha": "Date",
    "Somos una empresa especializada en soluciones\nde energía solar fotovoltaica, con más de 15 años\nde experiencia en el sector energético.":
      "We are a company specializing in solar\nphotovoltaic energy solutions, with more than\n15 years of experience in the energy sector.",
    "Nuestro objetivo es ayudarte a lograr independencia energética y reducir tu factura eléctrica mediante soluciones eficientes y confiables":
      "Our goal is to help you achieve energy independence and lower your electricity bill through efficient and reliable solutions.",
    "Diseño de sistemas solares": "Solar system design",
    "Ingeniería especializada": "Specialized engineering",
    "Instalación profesional": "Professional installation",
    "Monitoreo y soporte técnico": "Monitoring and tech support",
    "Objetivo": "Project",
    "del proyecto": "objective",
    "El sistema solar propuesto ha sido diseñado para cubrir el\npromedio mensual de energía, basado en el análisis del\nhistorial de consumo eléctrico.":
      "The proposed solar system has been designed to cover your\naverage monthly energy use, based on an analysis of\nyour electricity consumption history.",
    "Esto permitirá reducir significativamente su dependencia de la red eléctrica y disminuir el costo de":
      "This will significantly reduce your dependence on the power grid and lower the cost of your monthly bill.",
    "su factura mensual.": "",
    "Consumo máximo mensual": "Peak monthly consumption",
    "Capacidad de producción estimada": "Estimated production capacity",
    "Producción solar estimada": "Estimated solar production",
    "Almacenamiento en litio": "Lithium storage",
    "Salida de potencia": "Power output",
    "Beneficio principal": "Main benefit",
    "Reducción significativa de la dependencia de la red\neléctrica y disminución del costo mensual de\nenergía.":
      "A significant reduction in your dependence\non the power grid and lower monthly\nenergy costs.",
    "Nota:": "Note:",
    "La producción solar está sujeta a condiciones climáticas e interrupciones por parte de la distribuidora de energía u otro factor":
      "Solar production is subject to weather conditions and to outages by the power distribution company or other factors.",
    "Factura\nenergética\nactual": "Current\nenergy\nbill",
    "Recupera tu inversión": "Recover your investment",
    "en tiempo récord": "in record time",
    "Hemos analizado tu caso y": "We have analyzed your case and",
    "este fue el resultado aplicando la Ley 57-07:": "this is the result under Law 57-07:",
    "Para alcanzar tu": "To achieve your",
    "Alcanza tu": "Achieve your",
    "libertad energética": "energy freedom",
    "Capacidad de ahorro": "Savings capacity",
    "Inversión\nrequerida": "Required\ninvestment",
    "Costo por\nwatt-pico": "Cost per\npeak watt",
    "Anual": "Annual",
    "Inversión total\ndel sistema": "Total system\ninvestment",
    "Ahorro mensual": "Monthly savings",
    "Ahorro anual\nestimado": "Estimated\nannual savings",
    "Recupera hasta el\nde tu inversión": "Recover up to\nof your investment",
    "vía incentivos fiscales": "through tax incentives",
    "Hacer el switch a\nenergía solar te\npuede ayudar a\noptimizar tu\ncarga impositiva": "Switching to\nsolar energy can\nhelp you\noptimize your\ntax burden",
    "Resumen": "Summary",
    "Beneficio\nLey 57-07": "Law 57-07\nbenefit",
    "Distribución\nestimada": "Estimated\ndistribution",
    "Inversión\ntotal": "Total\ninvestment",
    "F|{distribAnual}\n/año": "{distribAnual}\n/year",
    "Proyecto de energía\nsolar diseñado para\nreducir el consumo\neléctrico y fomentar": "Solar energy project\ndesigned to reduce\nelectricity use and\nimprove",
    "el retorno de\ninversión.": "your return on\ninvestment.",
    "Monto aplicable\ncomo incentivo": "Amount eligible\nas a tax",
    "fiscal, sujeto a\naprobación y\ncumplimiento de\nlos requisitos\ncorrespondientes.": "incentive, subject\nto approval and\ncompliance with\nthe applicable\nrequirements.",
    "Aplicable durante\ntres años": "Applied over\nthree years",
    "Monto": "Amount",
    "Cuota fija": "Fixed payment",
    "Tasa de Interés": "Interest rate",
    "F|Este solo cubrirá un monto del 70%\ndel costo total y contempla {plazoAnios} años.": "Financing covers 70% of the total\ncost over a {plazoAnios}-year term.",
    "Descripción del proyecto": "Project description",
    "F|Sistema solar híbrido de {kwp} con\nalmacenamiento en baterías.": "{kwp} hybrid solar system with\nbattery storage.",
    "Sistema solar de inyección a red de": "Grid-tie solar system of",
    "F|Sistema de integración de almacenamiento de {almKwhSp}": "{almKwhSp} storage integration system",
    "Cablería y\ncanalizaciones": "Wiring and\nconduits",
    "Certificadas": "Certified",
    "Protecciones\nEléctricas": "Electrical\nprotection",
    "Instalación y puesta\nen funcionamiento": "Installation and\ncommissioning",
    "*Los equipos mencionados en esta propuesta pueden\nvariar según disponibilidad de inventario.": "*The equipment listed in this proposal may\nchange depending on inventory availability.",
    "*Los equipos mencionados en esta propuesta\npueden variar según disponibilidad de inventario.": "*The equipment listed in this proposal\nmay change depending on inventory availability.",
    "*Los equipos mencionados en esta propuesta pueden variar según\ndisponibilidad de inventario.": "*The equipment listed in this proposal may change depending\non inventory availability.",
    "CAPACIDAD DEL SISTEMA": "SYSTEM CAPACITY",
    "Diseñado para ofrecer autonomía y respaldo energético, sujeto a\nlas condiciones climáticas.": "Designed to provide energy autonomy and backup, subject to\nweather conditions.",
    "Diseñado para que tengas control total de tu energía,\nincluso sin red eléctrica": "Designed to give you full control of your energy,\neven without the power grid",
    "F|Descarga\nmáxima ({dod}%)": "Maximum\ndischarge ({dod}%)",
    "Salida de\npotencia disponible": "Available\npower output",
    "Producción\nsolar promedio": "Average solar\nproduction",
    "Sistema solar propuesto.": "Proposed solar system.",
    "Sistema de almacenamiento.": "Storage system.",
    "Utilizable en salida disponible": "Usable at available output",
    "Ejemplo de autonomía sin radiación solar": "Autonomy example without sunlight",
    "Autonomía (horas)": "Autonomy (hours)",
    "Consumo (kW)": "Load (kW)",
    "El cliente declara haber recibido y comprendido las explicaciones\nproporcionadas por el representante de Freedom Energy Group,\nmanifestando su conformidad y aceptación con la información,\ncondiciones y detalles expuestos.":
      "The client acknowledges having received and understood the\nexplanations provided by the Freedom Energy Group representative,\nand agrees to and accepts the information, terms and details\npresented.",
    "Firma del cliente": "Client signature",
    "Firma del representante": "Representative signature",
    "Alternativas": "Alternatives",
    "Inversión total": "Investment",
    "Acreditación Ley 57-07": "Law 57-07 credit",
    "Nuestro\ncompromiso\ncontigo": "Our\ncommitment\nto you",
    "Instalación, respaldo y servicio\nposventa incluidos.": "Installation, backup and after-sales\nservice included.",
    "Tramitación completa": "Full permit handling",
    "Nos encargamos de todo el proceso con\nla distribuidora eléctrica.": "We handle the entire process with\nthe power distribution company.",
    "Garantía oficial": "Official warranty",
    "Todos los equipos cuentan con garantía\noficial del fabricante.": "All equipment comes with the\nmanufacturer's official warranty.",
    "Supervisión de tu sistema en tiempo real\ndurante 2 años.": "Real-time monitoring of your system\nfor 2 years.",
    "Soporte técnico especializado": "Specialized technical support",
    "Atención rápida y personalizada cuando\nlo necesites.": "Fast, personalized assistance whenever\nyou need it.",
    "Mantenimiento preventivo": "Preventive maintenance",
    "Inspección técnica cada 6 meses durante\nlos primeros 2 años.": "Technical inspection every 6 months\nduring the first 2 years.",
    "Tu inversión, nuestra prioridad": "Your investment, our priority",
    "Estamos contigo durante todo el proceso:\nantes, durante y después de entregado el\nproyecto.": "We are with you throughout the process:\nbefore, during and after the project\nis delivered.",
    "Normas de\ngarantía": "Warranty\nterms",
    "Módulos fotovoltaicos": "Photovoltaic modules",
    "El producto cuenta con una garantía limitada de diez años, lo que significa que,\ndurante este período, los módulos deben estar libres de defectos que afecten su\nfuncionalidad bajo condiciones normales de operación. Si el producto presenta\nalgún defecto que no cumpla con esta garantía, se ofrecerá el servicio de\nreparación, reemplazo o una compensación adecuada.":
      "The product carries a limited ten-year warranty, which means that during this\nperiod the modules must be free of defects that affect their performance under\nnormal operating conditions. If the product has a defect not covered by this\nwarranty, it will be repaired or replaced, or fair compensation will be offered.",
    "Además, se ofrece una garantía de desempeño lineal de veinticinco años. En caso de que se detecte una desviación en el desempeño que no cumpla con los estándares establecidos, se compensará al cliente con la pérdida total de potencia, se reemplazarán los módulos afectados o se les remunerará su valor correspondiente.":
      "A twenty-five-year linear performance warranty is also provided. If a performance deviation that does not meet the established standards is detected, the client will be compensated for the total power loss, the affected modules will be replaced, or their corresponding value will be refunded.",
    "Inversores": "Inverters",
    "Baterías": "Batteries",
    "DISPONIBILIDAD DE NUESTRAS MARCAS": "AVAILABILITY OF OUR BRANDS",
    "En caso de sustitución necesaria, Freedom se compromete a intercambiar componentes de la instalación con marcas de igual Calidad, Potencia y Garantía.":
      "Should a replacement be necessary, Freedom commits to replacing installation components with brands of equal quality, power and warranty.",
    "Notas y\nobservaciones": "Notes and\nremarks",
    "1. Cliente deberá disponer de internet por cable en el punto donde": "1. The client must have a wired internet connection where the",
    "se encuentran los inversores para garantizar monitoreo remoto; de\nno contar con el cable, se aplicarán cargos adicionales por\nreconexión.":
      "inverters are located to ensure remote monitoring;\nif no cable is available, additional charges will\napply for reconnection.",
    "1. Cliente deberá disponer de internet para garantizar monitoreo.": "1. The client must have internet access to ensure monitoring.",
    "2. Cliente deberá disponer de una acometida verificada por ingeniería.": "2. The client must have a service entrance verified by engineering.",
    "3. Si esta propuesta va dirigida a un usuario cuya tarifa es de": "3. If this proposal is addressed to a customer whose rate is",
    "naturaleza comercial, Edenorte podría exigir al cliente una póliza de responsabilidad civil a su nombre para poder habilitar la interconexión.":
      "commercial in nature, Edenorte may require the client to hold a civil liability insurance policy in their own name before it can enable the interconnection.",
    "4. Las EDEs cobran un 25% de penalización por energía mensual": "4. The distribution companies (EDEs) charge a 25% penalty on",
    "inyectada": "monthly energy injected into the grid.",
    "5. Los acuerdos de pagos serán adaptados al tipo de proyecto:": "5. Payment terms will be adapted to the type of project:",
    "Híbrido": "Hybrid",
    "Inyección a red": "Grid-tie",
    "Integración de\nalmacenamiento": "Storage\nintegration",
    "Nota: Solamente pueden optar por los beneficios de la Ley 57-07 art. 12, las empresas que estén al día con los pagos de todas las instancias gubernamentales: Ministerio de Hacienda, Tesorería Nacional, DGII, DGA y TSS.":
      "Note: Only companies that are up to date with their payments to all government agencies (Ministry of Finance, National Treasury, DGII, DGA and TSS) are eligible for the benefits of Law 57-07, Art. 12.",
    "Fichas técnicas": "Datasheets",
    "tu energía,": "your energy,",
    "tus términos": "your terms",
    "Sigamos conversando": "Let's keep talking",
    "Esto permitirá reducir significativamente el costo\nde su factura mensual.": "This will significantly reduce the cost\nof your monthly bill.",
    "Características": "Features",
    "F|Tarifa {tarifa}:": "Rate {tarifa}:",
    "Energía": "Energy",
    "F|- RD${tarEnergia} por cada kWh al mes": "- RD${tarEnergia} per kWh per month",
    "Potencia": "Power",
    "k6.k6b14": "Demand",
    "F|- RD${tarPotencia} fijos por cada kW en pico registrado": "- RD${tarPotencia} fixed per kW of peak demand",
    "Fecha:\nVendedor:\nMoneda:": "Date:\nSales rep:\nCurrency:",
    "Dólar estadounidense": "US dollar",
    "COTIZACIÓN": "PROJECT",
    "DEL PROYECTO": "QUOTE",
    "CANTIDAD": "QUANTITY",
    "DESCRIPCIÓN": "DESCRIPTION",
    "BENEFICIOS LEY 57-07": "LAW 57-07 BENEFITS",
    "OBSERVACIONES": "REMARKS",
    "FORMA DE PAGO": "PAYMENT TERMS",
    "Acreditación": "Tax credit",
    "Sometimiento (5%)": "Filing (5%)",
    "Almacenamiento": "Storage",
    "Inicial (45%)": "Down payment (45%)",
    "Precio por Wp": "Price per Wp",
    "Distribución (3 años)": "Distribution (3 years)",
    "Retorno de Inversión": "Return on investment",
    "Terminación de\ninstalación (50%)": "Installation\ncompletion (50%)",
    "Total con exención": "Total with exemption",
    "INVERSIÓN FINAL-ITBIS INCLUIDO": "FINAL INVESTMENT - ITBIS INCLUDED",
    "Notas:": "Notes:",
    "Cliente deberá disponer de internet por cable en el punto donde se encuentran los inversores para garantizar monitoreo":
      "The client must have a wired internet connection where the inverters are located to ensure remote",
    "remoto; de no contar con el cable, se aplicarán cargos adicionales por reconexión.": "monitoring; if no cable is available, additional reconnection charges will apply.",
    "Cliente deberá disponer de una acometida verificada por ingeniería.": "The client must have a service entrance verified by engineering.",
    "Si esta propuesta va dirigida a un usuario cuya tarifa es de naturaleza comercial, Edenorte podría exigir al cliente una póliza":
      "If this proposal is addressed to a customer with a commercial rate, Edenorte may require the client to hold a civil",
    "de responsabilidad civil a su nombre para poder habilitar la interconexión.": "liability insurance policy in their name before enabling the interconnection.",
    "Las EDEs cobran un 25% de penalización por energía mensual inyectada": "The distribution companies (EDEs) charge a 25% penalty on monthly energy injected into the grid.",
    "Los acuerdos de pagos serán adaptados al tipo de proyecto.": "Payment terms will be adapted to the type of project."
  };
  // Títulos que vienen dibujados dentro de las imágenes de fondo: se tapan y se escriben en inglés
  // r = rectángulo que se tapa [x0, y0, x1, y1] en pt; t = textos (y = línea base)
  // Pedacitos del fondo sin el texto en español (para tapar sin que se note)
  const EN_PARCHE = {
    banner: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCADIAOwDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD2roO/4DNLtI64/A5pBTq/nFprXofr107piY96Mcc9aM0daPdl0KUuiE/OlxzikyO1LU6sStuJilxSUtNaIYn+NFLgegzQKIpuPvFJdROneilxQQMnn6Z707N6dBNidj9KUAE8nApOtLScmpWWw4LS4h9uaOM4BzSH73U4NKOKaWiE42dwwM5oxx1pe1FNbhfoJQelLRxmjlsJpMSilozT3auJ6ifSilpMAHipdlpsV0CiiigQUUUUAFFFFAAOtOpvv6c0u7IBGCPVTxT5Xa7Bq4Yox/n2pCwAySAB3NLSi9NCUIOlBAzk9qWkPDdOtUlpoFlbUKM4GTRS4wTyMip3G2A6Ug60ooFCi9x8txfwprHjnAA7ntS5+bHFFRzdCtthKWimjPOatIEtBe9LSdxR3ptW6k81w47cCj6Udu9FGvTcLpai5pM/OB7UvI44/Cmk47CmwhsPFJikPXH4fXr/AIUZAHNOSvoFri478YpKdSYPfj696mTSd0NiUUUUhBRRRQAUUUUAFL0GKQdQetFHNLYasL39KDyc0nPHNBPND3sgsg6HmlpKMenSktEu7FZC0dKQHA9frR3/AMarpcSWoZzkUUfhgego5xQ0rjv/AMAOM0Dpyc0c5oqOXsO6SuFFFFVZ2Qrah1B55H+f6Uvakx+JxRUpJBoLSUHJIPTHagjnqarqNJPcXp7UmOSaO9FDd9g1VrC0YHek55oOccU3dO/YE9RaTufc80nVupFLS00kK4UUfnRQC1dgooooAKKKKADtQOTRSipu3oyluG0+ooII9KdSEVtZbpDshueehoIweopcUYrGSstNxWVxOozj86Bk8jH507FJgf19KfMwVlsJR19vrS4pQKqC0swsugm0+oo2n1FOxS1TilshpLsMIIGeKQc9iPrTsUYrNR6MVkJtPqKNp9RTsUGtlGPYdl2GDkZ6UDGcGnUmB0rN6PQTQn4ijFKBS0NJoVkNIx0o7H6U7FG0ntUarVBKzQmAMAUUu2kNNaktgefWkxQPvD60o9qNth6tAQcdqTPP8qd2puOaPQGFFFFN6AtQpRSClo8x3HCjtRRmqTHzBijFFLSauJyEoxTqSlyi5hMUYpaTNNOw+YWikzRmnzXHzC4pKM0ZpILi0UmaM1aYcwUlGaOD36UcorhSfWlpNoznvjFQ0O1xV5p5zt4pgGDxTwRSvcTQp6VG3XpUhIxTDQJIYO/XinCiigqwUUZopWBxEIpKU0lTP3UkiWrMKWkoq+gkLS5ptGaaWlwbHZpc03NJmktwJM0E0zNKWJ64/Cne4WDNGaTNJSvpcEx2aM02lzQ9G0xpi5ozSZpKdxi5opM0UMSFzSZAYDHWilycEetNSAKWm9qKVx3HZpM0lB+6R6ikhC5pc02igB2aSkooKTDIz15paTjPNFD8gcri0nTqaKCAeuT9aElfUObQKKKWle+xNrifjnHpn+tBOATS0UJDV9huaXtRS0K73BpLYaTzxS8Z74zjNGKXtyMihOXVk2b0G59Tzj0NGRTsHucmjFVHXcd33Ex096MH0pwoptWQk29xMH0owfSlpDUJsYncZ4opAeSO+f6UtO1gfQKKKKACiiigAooooAKKKKACiiigAooooAKKKmjtpZE3rsx7uB/Wmk3sJyS3IhS00UtSpX6GlgNAINIaXBrSLE5WFooFOxRy3JuJikb7pp4HFGzd8uQM9z0pco07DMUuKdjAoNJIkbiilpKbHYQ0lKaSs72GhOfWigHIoqvTrqJ6/IKKKKACiiigAooooAKKKKACiiigAooooAKMD0H5CiihNrYVkwyB1pe1JRnHam23ZdS07i0tJ2zQDQK1x49aCcEDHHrSA0Fjg7Tg1d7EtMXOKXcKjJozSuOxIWphOaSkOexpJj5bDqM0maM0N3AWkoozUWTC4nA9cniijrRTtpZA3pYKKKKBWYUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUh+5nI/D/69LR2pahZdhDyRgn19qXOKMUdupH0prfml/wBp6i5570E8c9PWgAdqXtTvdlppoYDk9Pel59DS4pahvsZjefSkz+FOo/Gm32RVr7ifQH8KMcf/WNLgd6UUWd9GJrsN59DRg/3TT6TmqaQrDRyflBP0Bo+nNKBijFS3fQaEwfQ/lR9OmPTFOpCKb20HbuJRS4pD6d6BWDr0Bx60Hjk8D1NOPtSEZpILdxKKCD1FFPlsD2CiiigQUUUUAFFFFABS0lLT6AFIeh+lKaQ9D9KV76Ak07i96Wk70ooBBiloopWATFFLRRYq4lLRRmmIKMUZozTEGKMUuaOKzZcbCHA60fSl4oFJXuWxpHNJjB9eM1IRTcd8c1tYzuxKO1LiikISkI54pTTSOaPMlsKKKKVhhRRRQAUUUUAFOptL3p9ACil59KOfSlyhzCUtH4UcjtTsK4UZpM0Uhi5opKKADNLmm0UAOopuaM0AOzRmkzSUAOzTlamZozQO5NkEdaQkVFuNGT61VwuOJ5puaM0nXrUjuh1JSZpaaZLEooPX8MUUXAKKKKQBRRRQAUfgKKKoAoxRRWY7BxjpRRRQFg7UUUVQgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z",
    header: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCACEAYYDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7+ooooAKKKKACiikz8wFAC0UUUAFFFFABRRmigAooozzigAooooAQsAcEjPpS0lFAC0Ugxk0tABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRSZG7HeloAKKM0UAFFFFABRRnNFABRjmiigApMGlooATBoxS0UAA4ooprttXNAAzhetFVGZmbJ6UUAXaKKKAEopaTtQAUtJRQAUUUUALSUUUAIpUj5fWlpAOOmKWgBaSiigBaKKSgAopaSgAA9qKKKAFopKAMCgBaKTjNFAC0UlFAC0UlFAC0UlFAC0UlGRnGRmgBaSiigAPSiiigAooooAB7UtAooAM0U0nJozQA6igUUAFFGaQn0oACwHJ6VVeQsxHanSvn5QaioAKKKKAL1FFFACUUtFACUtFFABSUtFJgJRRkUcUIA+tLRRTAKKKKACiiigBKKWjigBKKOKMigBaKT6CloAQ9aWiigAooozQAlFLRQAlFLxRQAlGaDSHrQAtFJR+FAC0lJS/jQAUtNJo69qAHdKCaSigAFFFFABSg8c0lFAATk4qOWTaNo60sj7Fz3qtksc+tABRS4NAFACYop1FAFyiiigBMUUUUALkZopMc5ooAWkPpRRnPOeKAEx9aMfWl70UrAA4paKKYBRRRQAUUUUAFNPJpaTA3Z70AFAwc0UDuaAFFAOen0opaACiiigAopD97v0ooAWkzziijtQAGkGKWkAwOmPagAoNFHWgBMGjGT3pfpRQA3FGOetOo7+9ACYpB1I5p1GDmgBMUtFFABRS0UAJTScU/FRv0pICByWOTnFIOe1KeRQKYBRRRmgAoppPPFFAF6iiigApKWk5zQAUUUHPYUAFA60UUAFFGaB0pXAWkpaKYBRRRQAUUetFACUUtFACUCikUEDmgBaWkpaACiiigBO9FHeigAopBkDml75oAKKKKAENGRnGeaO9Jg7vb+dAxe9FFAGKBBRRS0AJR+NLSdzSAKWkopgFKDTaQnFAD8d6Y9NMnFN35pAIRkmmEYNOzim0wCkPWlzSHrQAlFFFAF0dKWkHSloAKKKKACikoyBQAtIaXNJQAmKUUlIvBI561KSQD6KKKoAooooAKKKKACiiigAooooAKKKKACiiigAoopKAAkDrQCO1FFAC0nFLkUlACUUUZzQAUZoooAKXNJRmgAo/CjOelFACHNAx3opaAEIz3pjZFPpjGgCEyc4xSBiTxTmAz0FJjFACEnNKKKMUAIRzRg0tJQAlFGRminYC6OlFA6UUgClpKKACk60tGKQBRRRQAlJ3paKAFooooQBS5pKKYC0n8VApe9JgFFJRQgFopKKYBS0lFAC0lFFABRRRQAUdqKKAEpaO9FACUUUd6m4Cg9qKKKoBDSHpSmkpNXExFPFOpoGCTS0xIWmlsUhNRsaChS/NIWzTG4WlH3aRLHdaTFKKWmNDcUmKkppAoAYaaac1NoAQ4zwP8A69FJg0VSbFoXhS0maCcds1JQUUDPcYopMApaO1JznpQJhSE0uD6Ug3bsbeKaE2KKWkGe4pe9IaCigZ9KKYwopOfSlHHWhALkUneko5z04pN2AWiig59KYBRRRQAUUUUAFJS0h69KTAKKKOaAFopPwopiuLSUmTjoaWkncYUUhpCTnjmiwmxc0ZpueOhpe9AxaQmgk+nammhAKWxTS1NY00mmKw4mkpM0ZoGKRxQBxR2opN2G7PQWlNJSE+lNCSFBzS02loEhCKaRTqQ0FDcUU7rRUuMnsxqUVuifPNOHSiiqJCiiigAooooAKKKKACiiigAzS5oooASiiigAooooAUmjNFFABmjNFFABmjNFFACUUUUAFFFFABSHrRRQADpS0UUAB6U2iigAooooAD0qNjg0UUAR5ooooAKKKKAFHSloooAKKKKACiiigAoxRRQAUUUUAf/Z"
  };
  const EN_TAPAR = (() => {
    const amort = [{ r: [124, 215.5, 498, 264.5], fondo: "#333333", radio: 24.5,
      t: [{ x: 124, w: 374, y: 249.5, size: 22.5, weight: 800, color: "#ffffff", align: "center", ls: ".03em", text: "AMORTIZATION SCHEDULE" }] }];
    const somos = [
      { r: [96, 64, 440, 161], fondo: "#ffffff", t: [
        { x: 101.8, y: 91.2, size: 25, weight: 800, color: "#333333", text: "WHO" },
        { x: 130, y: 154.6, size: 74, weight: 400, color: "#fdae30", text: "WE ARE", ls: "-.01em" }] },
      { r: [346.56, 355.2, 459.84, 451.2], img: EN_PARCHE.banner, t: [
        { x: 349.4, y: 374.4, size: 19, weight: 300, color: "#ffffff", text: "WE ARE" },
        { x: 349.4, y: 398.4, size: 17.5, weight: 800, color: "#ffffff", text: "ENERGY" },
        { x: 349.4, y: 422.4, size: 17.5, weight: 800, color: "#ffffff", text: "THAT SETS" },
        { x: 349.4, y: 446.4, size: 17.5, weight: 800, color: "#ffffff", text: "YOU FREE" }] },
      { r: [232.5, 477, 435, 514], fondo: "#ffffff", t: [
        { x: 235.2, y: 508.8, size: 37, weight: 900, color: "#fcaf30", text: "SERVICES" }] }
    ];
    const galeria = [
      { r: [309.6, 24.0, 496.8, 87.36], img: EN_PARCHE.header, t: [
        { x: 314.4, y: 40.8, size: 11.2, weight: 400, color: "#1f1f1f", ls: ".16em", text: "SOLAR ENERGY" },
        { x: 314.4, y: 61.4, size: 11.2, weight: 400, color: "#1f1f1f", ls: ".16em", text: "FOR A BRIGHTER" },
        { x: 314.4, y: 81.6, size: 11.6, weight: 700, color: "#f39a2e", ls: ".16em", text: "FUTURE" }] }
    ].concat([[79, 82.6, 162, "SOLAR PV", "SYSTEM"], [216, 219.4, 300, "CLEAN, RENEWABLE", "ENERGY"],
      [346.5, 350.9, 436, "GREATER ENERGY", "EFFICIENCY"], [493, 496.8, 603, "YOUR PROJECT,", "OUR ENERGY"]].map(([x0, x, x1, a, b]) => ({
      r: [x0, 727, x1, 752], fondo: "#212528", t: [
        { x, y: 736.8, size: 6.6, weight: 500, color: "#ffffff", ls: ".05em", text: a },
        { x, y: 746.9, size: 6.6, weight: 500, color: "#ffffff", ls: ".05em", text: b }] })));
    return { "c-02.jpg": somos, "i-02.jpg": somos, "r-02.jpg": somos, "c-07.jpg": amort, "i-07.jpg": amort, "r-05.jpg": amort, "c-08.jpg": galeria };
  })();
  // Palabras de los datos automáticos (equipos, unidades) que salen en español
  function enTexto(s) {
    if (s == null) return s;
    return String(s)
      .replace(/kWh\/mes/g, "kWh/mo").replace(/kWh\/día/g, "kWh/day").replace(/kWh al mes/g, "kWh per month")
      .replace(/\b(\d+(?:\.\d+)?) años\b/g, "$1 years").replace(/\bHORAS\b/g, "HOURS");
  }
  // Textos que en inglés quedan más cortos o más largos: se corren un poco (pt)
  const EN_MOVER = {
    "k11.k11b3": 8
  };
  const hay = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // Traduce un texto de la plantilla (si no está en la lista, queda igual)
  function enPlantilla(b, pagKey) {
    const id = pagKey + "." + b.id, out = {};
    if (hay(EN_MOVER, id)) out.x = b.x + EN_MOVER[id];
    if (hay(EN_TXT, id)) out.text = EN_TXT[id];
    else if (b.f) { if (hay(EN_TXT, "F|" + b.f)) out.f = EN_TXT["F|" + b.f]; }
    else if (hay(EN_TXT, b.text)) out.text = EN_TXT[b.text];
    return out;
  }

  // Idioma de la propuesta que se está armando: L("español", "english")
  let EN_ON = false;
  const L = (es, en) => EN_ON ? en : es;

  let TPL = null;           // window.PLANTILLAS
  let estado = null;        // { propId, optId }
  let ultimoCtx = null;
  let bloqueActivo = null;
  // Edición total (Ctrl+E): tamaño, negrita, color y mover cualquier texto, también en la preliminar
  let movDoc = {}, moverTextos = false, estDoc = {}, modoTotal = false;

  // ---------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  // Redondeo como en Excel: 5.715 → 5.72 (evita el error de decimales de la computadora)
  const red = (v, d) => { const x = Number(Number(v || 0).toPrecision(12)); const f = Math.pow(10, d); return Math.sign(x) * Math.round(Math.abs(x) * f + 1e-9) / f; };
  const fx = (v, d) => red(v, d).toFixed(d);
  const n2 = (v) => red(v, 2).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const nt = (v) => red(v, 2).toLocaleString("en-US", { maximumFractionDigits: 2 });
  // Moneda de la propuesta: dólares (normal) o pesos dominicanos con la tasa de venta de la cotización
  let TASA_RD = 0;
  const usd = (v) => TASA_RD ? "RD$" + n2((Number(v) || 0) * TASA_RD) : "US$" + n2(v);
  const usdReal = (v) => "US$" + n2(v);
  const rd = (v) => "RD$" + n2(v);
  const hoyTexto = () => { const d = new Date(); return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; };
  function cargarScript(src) {
    return new Promise((res, rej) => {
      if ([...document.scripts].some(s => s.src && s.src.endsWith(src))) return res();
      const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("No se pudo cargar " + src));
      document.head.appendChild(s);
    });
  }
  async function cargarPlantillas() {
    if (TPL) return TPL;
    if (!window.PLANTILLAS) await cargarScript(BASE + "plantillas.js");
    TPL = window.PLANTILLAS;
    return TPL;
  }

  // ---------------------------------------------------------------------
  // Biblioteca (lista en "settings", imágenes subidas en la nube)
  // ---------------------------------------------------------------------
  function biblio() {
    if (!Array.isArray(settings.fichas)) settings.fichas = [];
    // Actualización de la biblioteca: las fichas de fábrica toman la configuración nueva
    if ((settings.fichasVer || 1) < FICHAS_VER) {
      settings.fichas = settings.fichas.filter(f => !FICHAS_DEF.some(d => d.id === f.id) && f.id !== "ja620");
      settings.fichas = JSON.parse(JSON.stringify(FICHAS_DEF)).concat(settings.fichas);
      settings.fichasVer = FICHAS_VER;
      setTimeout(saveSettings, 0);
    }
    FICHAS_DEF.forEach(d => { if (!settings.fichas.some(f => f.id === d.id)) settings.fichas.push(JSON.parse(JSON.stringify(d))); });
    if (!Array.isArray(settings.galeria)) settings.galeria = [];
    GALERIA_DEF.forEach(d => { if (!settings.galeria.some(f => f.id === d.id)) settings.galeria.push(Object.assign({}, d)); });
    return settings;
  }
  const esPropia = (f) => !FICHAS_DEF.some(d => d.id === f.id) && !GALERIA_DEF.some(d => d.id === f.id);

  // Imágenes subidas: memoria → este navegador (IndexedDB) → nube (tabla "ajustes", fila arch_<id>)
  const mem = new Map();
  let dbProm = null;
  function idb() {
    if (!dbProm) dbProm = new Promise((res, rej) => {
      try {
        const r = indexedDB.open("feg_archivos", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("a");
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
      } catch (e) { rej(e); }
    });
    return dbProm;
  }
  async function idbOp(mode, fn) {
    try {
      const db = await idb();
      return await new Promise((res) => {
        const t = db.transaction("a", mode); const st = t.objectStore("a");
        const q = fn(st); t.oncomplete = () => res(q && q.result); t.onerror = () => res(null);
      });
    } catch (e) { return null; }
  }
  async function getArchivo(id) {
    if (!id) return null;
    if (mem.has(id)) return mem.get(id);
    let v = await idbOp("readonly", st => st.get(id));
    if (!v && typeof cloudOn === "function" && cloudOn()) {
      try {
        const rows = await cloudFetch("ajustes?id=eq." + encodeURIComponent("arch_" + id) + "&select=data");
        v = rows && rows[0] && rows[0].data;
        if (v) idbOp("readwrite", st => st.put(v, id));
      } catch (e) { }
    }
    if (v) mem.set(id, v);
    return v || null;
  }
  // Guardar: queda listo al instante en este equipo y se sube a la nube por detrás (sin hacer esperar a nadie).
  // Si no hay conexión, queda pendiente y se vuelve a intentar solo.
  const PEND_ARCH = "feg_arch_pendientes";
  const pendLeer = () => { try { return JSON.parse(localStorage.getItem(PEND_ARCH) || "[]"); } catch (e) { return []; } };
  const pendGuardar = (l) => { try { localStorage.setItem(PEND_ARCH, JSON.stringify([...new Set(l)])); } catch (e) { } };
  let colaNube = Promise.resolve(), subiendo = 0;
  function subirNube(id, data) {
    if (!(typeof cloudOn === "function" && cloudOn())) { pendGuardar(pendLeer().concat(id)); return Promise.resolve(); }
    pendGuardar(pendLeer().concat(id)); subiendo++;
    colaNube = colaNube.then(async () => {
      try {
        const d = data || mem.get(id) || await idbOp("readonly", st => st.get(id)); if (!d) { pendGuardar(pendLeer().filter(x => x !== id)); return; }
        await cloudFetch("ajustes", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify([{ id: "arch_" + id, data: d, updated_at: new Date().toISOString() }]) });
        pendGuardar(pendLeer().filter(x => x !== id));
      } catch (e) { if (!subirNube.avisado) { subirNube.avisado = true; showToast("Archivo guardado en este equipo; se subirá a la nube cuando haya conexión", "info"); } }
      finally { subiendo--; }
    });
    return colaNube;
  }
  function reintentarPendientes() { const l = pendLeer(); if (l.length) { subirNube.avisado = false; l.forEach(id => subirNube(id)); } }
  setTimeout(reintentarPendientes, 8000);
  setInterval(reintentarPendientes, 5 * 60000);
  addEventListener("online", reintentarPendientes);
  addEventListener("beforeunload", (e) => { if (subiendo > 0) { e.preventDefault(); e.returnValue = "Todavía se están subiendo archivos a la nube."; } });
  async function putArchivo(id, data) {
    mem.set(id, data);
    await idbOp("readwrite", st => st.put(data, id));
    subirNube(id, data);   // sin esperar
  }
  async function delArchivo(id) {
    mem.delete(id);
    await idbOp("readwrite", st => st.delete(id));
    if (typeof cloudOn === "function" && cloudOn()) {
      try { await cloudFetch("ajustes?id=eq." + encodeURIComponent("arch_" + id), { method: "DELETE", headers: { Prefer: "return=minimal" } }); } catch (e) { }
    }
  }

  // PDF o imagen → imágenes JPG (una por página). Optimizado: tamaño justo, compresión asíncrona y páginas en paralelo.
  const blobADataUrl = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
  const canvasAJpg = (c, q) => new Promise(res => {
    const seguro = () => { try { const u = c.toDataURL("image/jpeg", q); return u.length > 2000 ? u : c.toDataURL("image/png"); } catch (e) { return ""; } };
    if (c.toBlob) c.toBlob(b => b && b.size > 1500 ? blobADataUrl(b).then(res, () => res(seguro())) : res(seguro()), "image/jpeg", q);
    else res(seguro());
  });
  // ¿La página salió negra o vacía? (pasa en algunos equipos con aceleración gráfica)
  function paginaNegra(c) {
    try {
      const m = document.createElement("canvas"); m.width = 48; m.height = 64;
      const x = m.getContext("2d"); x.drawImage(c, 0, 0, 48, 64);
      const d = x.getImageData(0, 0, 48, 64).data; let osc = 0;
      for (let k = 0; k < d.length; k += 4) if (d[k] + d[k + 1] + d[k + 2] < 60) osc++;
      return osc / (d.length / 4) > 0.82;
    } catch (e) { return false; }
  }
  // Lienzo blanco normal (sin "alpha: false": en algunos navegadores eso deja la ficha en negro)
  function lienzoBlanco(w, h) {
    const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    const cx = c.getContext("2d", { willReadFrequently: false }); cx.fillStyle = "#ffffff"; cx.fillRect(0, 0, c.width, c.height);
    return [c, cx];
  }
  // pdf.js se carga antes de que haga falta, cuando la página está tranquila
  const cargarPdfJs = () => window.pdfjsLib ? Promise.resolve() : cargarScript(PDFJS + "pdf.min.js").then(() => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS + "pdf.worker.min.js"; });
  setTimeout(() => { (window.requestIdleCallback || setTimeout)(() => cargarPdfJs().catch(() => { })); }, 6000);
  async function archivoAImagenes(file, maxW, maxPag) {
    const Q = 0.8, W = Math.min(maxW, 1800);
    if (file.type === "application/pdf" || /\.pdf$/i.test(file.name)) {
      await cargarPdfJs();
      const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
      const n = Math.min(pdf.numPages, maxPag), out = new Array(n);
      const pagina = async (i) => {
        const pg = await pdf.getPage(i);
        const v1 = pg.getViewport({ scale: 1 });
        // 1.º intento normal; si sale negra, 2.º intento más liviano y en modo impresión
        for (const [ancho, intent] of [[W, "display"], [Math.min(W, 1000), "print"]]) {
          const vp = pg.getViewport({ scale: Math.min(ancho / v1.width, 3) });
          const [c, cx] = lienzoBlanco(vp.width, vp.height);
          await pg.render({ canvasContext: cx, viewport: vp, intent, background: "rgb(255,255,255)" }).promise;
          const negra = paginaNegra(c);
          if (!negra || intent === "print") { out[i - 1] = await canvasAJpg(c, Q); if (negra) out.negras = (out.negras || 0) + 1; }
          c.width = c.height = 0;
          if (!negra) break;
        }
        pg.cleanup && pg.cleanup();
      };
      for (let i = 1; i <= n; i++) await pagina(i);   // una por una: más seguro en equipos con poca memoria
      try { pdf.destroy(); } catch (e) { }
      return out;
    }
    // Foto: si ya es un JPG liviano y del tamaño justo, se usa tal cual (sin volver a comprimir)
    let bmp = null;
    try { bmp = await createImageBitmap(file); } catch (e) { }
    const ancho = bmp ? bmp.width : 0;
    if (bmp && /jpe?g$/i.test(file.type) && ancho <= W && file.size < 700 * 1024) { bmp.close && bmp.close(); return [await blobADataUrl(file)]; }
    if (bmp) {
      const sc = Math.min(1, W / bmp.width);
      const [c, cx] = lienzoBlanco(bmp.width * sc, bmp.height * sc);
      cx.imageSmoothingQuality = "high"; cx.drawImage(bmp, 0, 0, c.width, c.height); bmp.close && bmp.close();
      const r = await canvasAJpg(c, Q); c.width = c.height = 0; return [r];
    }
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("Imagen no válida")); i.src = url; });
      const sc = Math.min(1, W / img.naturalWidth);
      const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc);
      const cx = c.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(img, 0, 0, c.width, c.height);
      return [await canvasAJpg(c, Q)];
    } finally { URL.revokeObjectURL(url); }
  }

  // ---------------------------------------------------------------------
  // Datos de la propuesta (los mismos números del cotizador)
  // ---------------------------------------------------------------------
  function nombreEquipo(name, unidad) {
    // "ION de 16K" → "ION 16kW" ; "Soluna 32K" → "Soluna 32 kWh"
    let s = String(name || "").replace(/\s+de\s+(?=\d)/i, " ");
    s = s.replace(/(\d+(?:\.\d+)?)\s*K\b/i, unidad === "kWh" ? "$1 kWh" : "$1kW");
    return s.trim();
  }
  function lineaInversores(combo) {
    if (!combo.length) return "";
    const total = combo.reduce((a, c) => a + c.qty, 0);
    const hib = combo.every(c => c.inv.type === "hibrido");
    const tipo = hib ? (total === 1 ? L("Inversor Híbrido", "Hybrid Inverter") : L("Inversores Híbridos", "Hybrid Inverters")) : (total === 1 ? L("Inversor de inyección", "Grid-tie Inverter") : L("Inversores de inyección", "Grid-tie Inverters"));
    const modelos = combo.length === 1 ? nombreEquipo(combo[0].inv.name, "kW") : combo.map(c => `${c.qty}× ${nombreEquipo(c.inv.name, "kW")}`).join(" + ");
    return `${total} ${tipo}\n${modelos}`;
  }
  function lineaBaterias(bat, qty) {
    if (!bat || !(qty > 0)) return "";
    return `${qty} ${qty === 1 ? L("Batería de Litio", "Lithium Battery") : L("Baterías de Litio", "Lithium Batteries")}\n${nombreEquipo(bat.name, "kWh")}`;
  }
  const lineaPaneles = (qty, w, marca) => qty > 0 ? `${qty} ${L("Paneles Solares", "Solar Panels")}\n${marca || MARCAS_PANEL[0]} ${w}W` : "";
  const marcaPanelActual = () => { const el = document.getElementById("panelMarca"); return (el && el.value) || MARCAS_PANEL[0]; };
  // Textos de la página "Descripción del proyecto" (formato de la última propuesta)
  function marcaEquipo(name) { const w = String(name || "").split(/\s+/)[0]; return /^h[ií]brido$/i.test(w) ? "Solis" : w; }
  function descInversores(combo) {
    if (!combo.length) return "";
    const total = combo.reduce((a, c) => a + c.qty, 0);
    const hib = combo.every(c => c.inv.type === "hibrido");
    const tipo = hib ? (total === 1 ? L("Inversor Híbrido", "Hybrid Inverter") : L("Inversores Híbridos", "Hybrid Inverters")) : (total === 1 ? L("Inversor de inyección", "Grid-tie Inverter") : L("Inversores de inyección", "Grid-tie Inverters"));
    const mod = (inv) => `${marcaEquipo(inv.name)} ${L("de ", "")}${nt(inv.kw)}kW`;
    return combo.length === 1 ? `${total} ${tipo} ${mod(combo[0].inv)}` : `${total} ${tipo} (${combo.map(c => `${c.qty} ${mod(c.inv)}`).join(" + ")})`;
  }
  function descBaterias(bat, qty) {
    if (!bat || !(qty > 0)) return "";
    const nom = String(bat.name).replace(/\s+de\s+(?=\d)/i, " ").replace(/(\d+(?:\.\d+)?)\s*K\b/i, "$1kWh");
    return `${qty} ${qty === 1 ? L("Batería de Litio", "Lithium Battery") : L("Baterías de Litio", "Lithium Batteries")} ${nom}`;
  }

  // Valores de una opción guardada (para la página de Alternativas)
  function resumenOpcion(o) {
    const combo = (o.inverterRows || []).map(x => ({ inv: getInverter(x.invId), qty: Number(x.qty) || 0 })).filter(c => c.inv && c.qty > 0);
    const bat = o.batteryId && o.batteryId !== "none" ? getBattery(o.batteryId) : null;
    const bq = bat ? (parseInt(o.batteryQty, 10) || 0) : 0;
    const kwh = bat ? (Number(bat.kwh) || 0) * bq : 0;
    const kwp = Number(o.potenciaKw) || 0;
    const panelQty = parseInt(o.panelQty, 10) || 0;
    let titulo;
    if (o.modalidad === "ongrid") titulo = L(`INYECCIÓN A RED DE ${fx(kwp, 2)} kWp`, `${fx(kwp, 2)} kWp GRID-TIE SYSTEM`);
    else if (o.modalidad === "integracion") titulo = L(`INTEGRACIÓN DE ALMACENAMIENTO DE ${nt(kwh)} kWh`, `${nt(kwh)} kWh STORAGE INTEGRATION`);
    else titulo = kwh > 0 ? L(`GENERACIÓN HÍBRIDA DE ${fx(kwp, 2)} kWp`, `${fx(kwp, 2)} kWp HYBRID GENERATION`) : L("GENERACIÓN HÍBRIDA SIN ALMACENAMIENTO", "HYBRID GENERATION, NO STORAGE");
    return {
      titulo,
      paneles: lineaPaneles(panelQty, o.panelW, o.panelMarca),
      inversor: lineaInversores(combo),
      bateria: lineaBaterias(bat, bq),
      prod: o.sinGeneracion || !(o.kwhMes > 0) ? "" : L(`Producción de\n${n2(o.kwhMes)} kWh/mes`, `Production of\n${n2(o.kwhMes)} kWh/mo`),
      alm: kwh > 0 ? `${L("Almacenamiento", "Storage")}\n${nt(kwh)}kWh` : "",
      inv: usd(o.total),
      roi: o.sinGeneracion || !(o.roiConLey > 0) ? "—" : fx(o.roiConLey, 1),
      ley: usd((Number(o.total) || 0) * 0.40)
    };
  }

  function construirContexto() {
    const prop = readQuotes().find(p => p.id === estado.propId);
    if (!prop) return null;
    const opt = prop.options.find(o => o.id === estado.optId);
    if (!opt) return null;
    const r = latestCalculationResult || {};
    const datos = prop.datos || {};
    EN_ON = datos.idioma === "en";
    TASA_RD = datos.moneda === "dop" ? (Number(r.tasaVenta) || Number((opt.params || {}).tasaVenta) || 0) : 0;
    const combo = getInverterCombo();
    const batId = $("quickBatterySelect").value;
    const bat = batId === "none" ? null : getBattery(batId);
    const batQty = bat ? (parseInt($("quickBatteryQty").value, 10) || 0) : 0;
    const almKwh = bat ? (Number(bat.kwh) || 0) * batQty : 0;
    const bc = getBatteryCalc();
    const dod = Math.min(100, Math.max(0, parseFloat(bc.dod) || 0));
    const desc = almKwh * dod / 100;
    const cons = (bc.consumos || []).map(c => parseFloat(c) || 0);
    const horas = cons.map(c => c > 0 ? desc / c : 0);
    const invKw = combo.reduce((a, c) => a + Number(c.inv.kw) * c.qty, 0);
    // Consumo: cada opción tiene el suyo (las viejas usan el de la cotización)
    const consumo = parseFloat(String((opt.consumo !== undefined ? opt.consumo : datos.consumo) || "").replace(/,/g, ""));
    const plazoAnios = (r.plazoMeses || 60) / 12;

    const v = {
      // Varios contratos (uno por factura): salen uno debajo del otro
      contrato: [datos.contrato].concat((datos.facturasExtra || []).map(x => x && x.contrato)).map(x => String(x || "").trim()).filter(Boolean).join("\n"),
      cliente: (prop.clientName || "").trim(),
      ubicacion: (datos.ubicacion || "").trim() || r.province || "",
      fecha: datos.fecha || hoyTexto(),
      kwp: fx(r.potenciaKw, 2) + "kWp",
      almCover: almKwh > 0 ? `/ ${nt(almKwh)}kWh` : "",
      almKwh: almKwh > 0 ? `${nt(almKwh)}kWh` : "",
      almKwhSp: almKwh > 0 ? `${nt(almKwh)} kWh` : "",
      prodMes: `${n2(r.kwhMes)} ${L("kWh/mes", "kWh/mo")}`,
      prodDia: `${n2((r.kwhMes || 0) / 30)} ${L("kWh/día", "kWh/day")}`,
      consumo: consumo > 0 ? `${nt(consumo)} kWh` : "",
      roiLey: `${fx(r.roiConLey, 1)} ${L("años", "years")}`,
      costoWp: TASA_RD ? "RD$" + fx((r.costoPorWp || 0) * TASA_RD, 2) : "US$" + fx(r.costoPorWp, 2),
      inversion: usd(r.totalEjecucion),
      ahorroAnual: rd(r.ahorroAnualDop),
      ahorroMes: rd(r.ahorroMesDop),
      credito: usd(r.creditoFiscalUsd),
      distribAnual: usd(r.deduccionAnualUsd),
      inversionNeta: usd(r.inversionNetaUsd),
      monto70: rd(r.montoFinanciado70),
      cuota70: rd(r.cuota70),
      tasaInteres: n2(r.tasaAnual) + "%",
      plazoAnios: Number.isInteger(plazoAnios) ? String(plazoAnios) : plazoAnios.toFixed(1),
      panelesLinea: lineaPaneles(r.panelQty || 0, r.panelW, marcaPanelActual()),
      inversorLinea: lineaInversores(combo),
      bateriaLinea: lineaBaterias(bat, batQty),
      dod: nt(dod),
      descMax: `${nt(desc)} kWh`,
      salidaKw: `${nt(invKw)} kW`,
      salidaKwCover: `${nt(invKw)}kW`,
      salidaKwSp: `${nt(invKw)} kW`
    };
    const mod0 = r.modalidad || opt.modalidad || "hibrido";
    if (mod0 === "ongrid") { v.descL1 = L(`Sistema solar de inyección a red de ${v.kwp}`, `${v.kwp} grid-tie solar system`); v.descL2 = ""; }
    else if (mod0 === "integracion") { v.descL1 = L(`Sistema de integración de almacenamiento de ${v.almKwhSp}`, `${v.almKwhSp} storage integration system`); v.descL2 = (r.panelQty || 0) > 0 ? L(`con ${v.kwp} de paneles solares.`, `with ${v.kwp} of solar panels.`) : ""; }
    else if (almKwh > 0) { v.descL1 = L(`Sistema solar híbrido de ${v.kwp} con`, `${v.kwp} hybrid solar system with`); v.descL2 = L("almacenamiento en baterías.", "battery storage."); }
    else { v.descL1 = L(`Sistema solar híbrido de ${v.kwp}`, `${v.kwp} hybrid solar system`); v.descL2 = L("sin almacenamiento en baterías.", "without battery storage."); }
    const filas = [];
    if ((r.panelQty || 0) > 0) filas.push({ k: "paneles", t: `${r.panelQty} ${L("Paneles Solares", "Solar Panels")} ${marcaPanelActual()} ${r.panelW}W` });
    if (combo.length) filas.push({ k: "inversor", t: descInversores(combo) });
    if (bat && batQty > 0) filas.push({ k: "bateria", t: descBaterias(bat, batQty) });
    filas.push({ k: "cable", t: L("Cablería y canalizaciones", "Wiring and conduits"), sub: L("Certificadas", "Certified") });
    filas.push({ k: "protecciones", t: L("Protecciones Eléctricas", "Electrical protection"), sub: L("Certificadas", "Certified") });
    filas.push({ k: "instalacion", t: L("Instalación y puesta en funcionamiento", "Installation and commissioning") });
    [0, 1, 2, 3].forEach(k => {
      v["cons" + (k + 1)] = cons[k] > 0 ? `${nt(cons[k])} kW` : "";
      v["h" + (k + 1)] = horas[k] > 0 ? `${nt(horas[k])} ${L("HORAS", "HOURS")}` : "";
    });
    // Alternativas: las otras opciones de esta misma propuesta (máximo 2)
    // Propuesta comercial / industrial
    v.prodMesC = `${n2(r.kwhMes)}${L("kWh/mes", "kWh/mo")}`;
    v.consumoC = consumo > 0 ? `${nt(consumo)}kWh` : "";
    v.consumoTipo = ["prom", "prev"].includes(opt.consumoTit) ? opt.consumoTit : "max";
    v.consumoMeses = Math.max(1, parseInt(opt.consumoMeses, 10) || 5);
    v.consumoTit = v.consumoTipo === "prom" ? L("Promedio de consumo mensual", "Average monthly consumption") : v.consumoTipo === "prev" ? L("Consumo previsto", "Expected consumption") : L("Consumo máximo mensual", "Maximum monthly consumption");
    v.almKwhC = almKwh > 0 ? `${nt(almKwh)} kWh` : "";
    v.tarifa = (datos.tarifa || "BTD").trim();
    v.tarEnergia = (datos.tarEnergia || "9.83").trim();
    v.tarPotencia = (datos.tarPotencia || "10.560").trim();
    v.vendedor = (datos.vendedor || "").trim();
    v.kwpSp = `${fx(r.potenciaKw, 2)} kWp`;
    v.roiNum = (r.roiConLey > 0) ? fx(r.roiConLey, 1) : "—";
    v.pago5 = usd((r.totalEjecucion || 0) * 0.05);
    v.pago45 = usd((r.totalEjecucion || 0) * 0.45);
    v.pago50 = usd((r.totalEjecucion || 0) * 0.50);
    const filasCot = [];
    if ((r.panelQty || 0) > 0) filasCot.push([String(r.panelQty), `${L("Paneles", "Solar panels")} ${marcaPanelActual()} ${r.panelW}W`]);
    if (combo.length) {
      const tot = combo.reduce((a, c) => a + c.qty, 0);
      const mod = (inv) => `${marcaEquipo(inv.name).toUpperCase()} ${nt(inv.kw)}kW`;
      filasCot.push([String(tot), `${tot === 1 ? L("Inversor", "Inverter") : L("Inversores", "Inverters")} ${combo.map(c => (combo.length > 1 ? `${c.qty} ` : "") + mod(c.inv)).join(" + ")}`]);
    }
    if (bat && batQty > 0) filasCot.push([String(batQty), `${batQty === 1 ? L("Batería", "Battery") : L("Baterías", "Batteries")} ${String(bat.name).replace(/\s+de\s+(?=\d)/i, " ").replace(/(\d+(?:\.\d+)?)\s*K\b/i, "$1kWh")}`]);
    if ((r.panelQty || 0) > 0) filasCot.push(["1", L("Estructura ANTAI Certificada", "Certified ANTAI mounting structure")]);
    filasCot.push(["1", L("Transporte/ Montaje/ Cableado/ Materiales Eléctricos", "Transport / Installation / Wiring / Electrical materials")]);
    for (let i = 0; i < 5; i++) { v["q" + (i + 1)] = filasCot[i] ? filasCot[i][0] : ""; v["d" + (i + 1)] = filasCot[i] ? filasCot[i][1] : ""; }

    const otras = prop.options.filter(o => o.id !== opt.id).slice(0, 2);
    otras.forEach((o, i) => { const a = resumenOpcion(o); Object.keys(a).forEach(k => v[`a${i + 1}_${k}`] = a[k]); });
    ["a1", "a2"].forEach((p, i) => { if (!otras[i]) ["titulo", "paneles", "inversor", "bateria", "prod", "alm", "inv", "roi", "ley"].forEach(k => v[`${p}_${k}`] = ""); });

    // Fichas automáticas según los equipos
    const equipos = new Set([...combo.map(c => c.inv.id), ...(bat && batQty > 0 ? [bat.id] : [])]);
    const panelQty = r.panelQty || 0;

    return {
      filasDesc: filas, panelW: r.panelW, marcaPanel: marcaPanelActual(),
      prop, opt, r, datos, v, otras, almKwh, panelQty, equipos,
      modalidad: r.modalidad || opt.modalidad || "hibrido",
      en: EN_ON,
      // Los textos cambiados a mano se guardan aparte para cada idioma
      doc: (() => { const d = Object.assign({ pag: {}, edits: {}, fichas: {}, galeria: null }, opt.doc || {}); if (EN_ON) d.edits = Object.assign({}, d.editsEn || {}); return d; })()
    };
  }

  // La ficha del panel: la de su marca cuyo rango incluye los vatios (si ninguna, la de rango más cercano)
  function fichaPanelId(ctx) {
    if (!(ctx.panelQty > 0)) return null;
    const W = Number(ctx.panelW) || 0;
    const marca = String(ctx.marcaPanel || "").toLowerCase();
    const cands = settings.fichas.filter(f => f.siempre === "panel" && String(f.marca || "").toLowerCase() === marca);
    if (!cands.length) return null;
    const dist = (f) => W < f.wMin ? f.wMin - W : W > f.wMax ? W - f.wMax : 0;
    // Si se conoce el modelo exacto (ej. JKM650N-66QL6-BDV), se prefiere la ficha de esa serie (66QL6)
    const mod = String(ctx.modeloPanel || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (mod) {
      const serie = (f) => String(f.id).toUpperCase().replace(/^[A-Z]+-?/, "").replace(/[^A-Z0-9]/g, "");
      const porSerie = cands.filter(f => serie(f).length >= 3 && mod.includes(serie(f)) && dist(f) === 0);
      if (porSerie.length) return porSerie[0].id;
    }
    return cands.slice().sort((a, b) => dist(a) - dist(b))[0].id;
  }
  function fichaAuto(f, ctx) {
    if (f.siempre === "panel") return f.id === ctx.fichaPanel;
    if (f.siempre === "todos") return true;
    if (f.siempre === "paneles") return ctx.panelQty > 0;
    return (f.equipos || []).some(id => ctx.equipos.has(id));
  }
  const fichaElegida = (f, ctx) => (f.id in ctx.doc.fichas) ? !!ctx.doc.fichas[f.id] : fichaAuto(f, ctx);
  const galeriaElegida = (ctx) => Array.isArray(ctx.doc.galeria) ? ctx.doc.galeria.filter(id => settings.galeria.some(g => g.id === id)) : GALERIA_DEF.map(g => g.id);

  // Lista de páginas en el orden de la plantilla
  // Orden de las páginas: cada página es un bloque y cada ficha técnica (con todas sus hojas) es otro bloque.
  // El orden que elija el usuario se guarda en la opción (doc.orden); lo nuevo se acomoda después de lo que tenía antes.
  const bloqueDe = (p) => p.rol === "fichas" && p.ficha ? "ficha:" + p.ficha.id : p.id;
  function bloques(out) {
    const L = [];
    out.forEach(p => { const b = bloqueDe(p), u = L[L.length - 1]; if (u && u.id === b) u.pags.push(p); else L.push({ id: b, pags: [p] }); });
    return L;
  }
  function ordenar(out, ctx) {
    const orden = Array.isArray(ctx.doc.orden) ? ctx.doc.orden : null;
    if (!orden || !orden.length) return out;
    const def = bloques(out), porId = {}; def.forEach(b => porId[b.id] = b);
    const res = orden.filter(id => porId[id]).map(id => porId[id]);
    def.forEach((b, i) => {
      if (res.includes(b)) return;
      const antes = def.slice(0, i).reverse().find(x => res.includes(x));   // va después del bloque que lo precedía
      res.splice(antes ? res.indexOf(antes) + 1 : 0, 0, b);
    });
    return res.flatMap(b => b.pags);
  }
  function listaPaginas(ctx) {
    let orden = TPL.orden[ctx.modalidad] || TPL.orden.hibrido;
    // BTS-1 y BTS-2 son tarifas sin demanda: aunque el cliente sea comercial, se usa la plantilla residencial
    if (ctx.datos.tipo === "comercial" && !/^BTS-?[12]$/i.test(String(ctx.datos.tarifa || "").trim())) {
      // Propuesta comercial / industrial: otro orden, objetivo con tarifa y página de cotización; sin notas ni alternativas
      const por = {}; orden.forEach(e => { por[e[2]] = e; });
      por.objetivo = ["k", 6, "objetivo"]; por.cotizacion = ["k", 11, "cotizacion"];
      orden = ["portada", "somos", "galeria", "descripcion", "capacidad", "objetivo", "factura", "recupera", "ley", "amortizacion", "cotizacion", "compromiso", "garantia", "fichas", "contraportada"].filter(r => por[r]).map(r => por[r]);
    }
    const out = [];
    orden.forEach(([t, n, rol]) => {
      const key = t + n;
      const base = { rol, key, nombre: TPL.nombres[rol] || rol };
      if (rol === "fichas") {
        fichasOrdenadas().filter(f => fichaElegida(f, ctx)).forEach(f => {
          for (let p = 1; p <= (f.paginas || 1); p++) out.push({ rol, key: `ficha:${f.id}:${p}`, ficha: f, pagina: p, nombre: `Ficha: ${f.nombre}${f.paginas > 1 ? ` (${p}/${f.paginas})` : ""}`, grupo: "fichas" });
        });
        return;
      }
      if (rol === "galeria") {
        // Galería: solo las imágenes 3D que se suben con este proyecto (no hay galería guardada)
        const fotos = (ctx.datos.renders || []).map(x => x.id);
        if (!fotos.length) { out.push(Object.assign(base, { inst: "galeria", nombre: "Imagen 3D del proyecto", nota: "Sube la imagen 3D del proyecto", fija: false, vacia: true })); return; }
        base.nombre = "Imagen 3D del proyecto";
        for (let i = 0; i < fotos.length; i += 2) out.push(Object.assign({}, base, { inst: `galeria#${i / 2}`, fotos: fotos.slice(i, i + 2), nombre: base.nombre + (fotos.length > 2 ? ` ${i / 2 + 1}` : "") }));
        return;
      }
      const p = Object.assign(base, { inst: rol });
      if (rol === "factura" && (ctx.datos.facturasExtra || []).length) {
        // Una página por factura, con la misma plantilla
        p.nombre = base.nombre + " 1";
        const extras = ctx.datos.facturasExtra.map((x, i) => Object.assign({}, base, { inst: "factura#" + (i + 2), facturaId: x.facturaId || "", nombre: base.nombre + " " + (i + 2),
          vacia: !x.facturaId, nota: x.facturaId ? "" : "Sube la factura " + (i + 2) }));
        if (!ctx.datos.facturaId) { p.vacia = true; p.nota = "Sube la factura 1"; }
        out.push(p); extras.forEach(e => out.push(e));
        return;
      }
      if (rol === "factura" && !ctx.datos.facturaId) { p.vacia = true; p.nota = "Sube la factura del cliente"; }
      else if (rol === "factura" && !String(ctx.v.contrato || "").trim()) { p.nota = "Sin contrato (NIC)"; }
      if (rol === "alternativas" && !ctx.otras.length) { p.vacia = true; p.nota = "Solo hay una opción en esta propuesta"; }
      if (rol === "capacidad" && !(ctx.almKwh > 0)) { p.nota = "Sin baterías"; }
      // Todas las páginas importantes salen por defecto; cada quien quita las que no quiera.
      // Solo no salen solas: las que dependen de algo que no hay (factura sin subir, sin imagen 3D, una sola opción)
      // y la de la Ley 57-07, que sigue la casilla del cotizador.
      out.push(p);
    });
    out.forEach(p => {
      const id = p.inst || p.key;
      p.id = id;
      const elegido = ctx.doc.pag[id];
      p.on = !p.vacia && (elegido === undefined ? !p.defOff : !!elegido);
      // Ley 57-07: se decide en el cotizador (casilla “Incluir el incentivo de la Ley 57-07”)
      if (p.rol === "ley") { p.on = !p.vacia && !ctx.datos.sinLey; if (ctx.datos.sinLey) p.nota = "Quitada en el cotizador"; }
      // Financiamiento: se decide en Parámetros del Proyecto (interruptor “Financiamiento”)
      if (p.rol === "amortizacion") { p.on = !p.vacia && !ctx.datos.sinFin; if (ctx.datos.sinFin) p.nota = "Sin financiamiento (Parámetros del Proyecto)"; }
    });
    // Propuesta preliminar: portada, resumen, notas, fichas técnicas y contraportada
    if (!(estado && estado.preliminar)) return ordenar(out, ctx);
    if (estado && estado.preliminar) {
      const de = (rol) => out.find(p => p.rol === rol);
      const propia = (rol, nombre) => ({ rol, id: rol, key: rol, nombre });
      // Hoja de notas: la de la plantilla de esta modalidad (la comercial no la trae en su orden)
      let notas = de("notas");
      if (!notas) {
        const e = (TPL.orden[ctx.modalidad] || TPL.orden.hibrido).find(x => x[2] === "notas");
        if (e) notas = { rol: "notas", key: e[0] + e[1], inst: "notas", id: "notas", nombre: TPL.nombres.notas || "Notas y observaciones" };
      }
      const fichas = out.filter(p => p.rol === "fichas" && p.on);
      return [de("portada"), de("somos"), propia("resumen", "Tu proyecto solar"), propia("equiposPre", "Tus equipos"),
        ctx.almKwh > 0 ? propia("autonomia", "Autonomía de las baterías") : null,
        propia("inversionPre", "Tu inversión"),
        de("compromiso"), notas].concat(fichas, [de("contraportada")]).filter(Boolean).map(p => Object.assign(p, { on: true }));
    }
    return out;
  }

  // ---------------------------------------------------------------------
  // Dibujo de páginas
  // ---------------------------------------------------------------------
  function textoAuto(b, v) {
    return b.f.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  }
  function htmlBloque(b, texto, auto, editado, pagId) {
    const tplMulti = b.text.includes("\n") || b.align === "justify";
    const lh = tplMulti ? b.lh : b.size * 1.2;
    let left = b.x, width = null, align = b.align, ws = "pre";
    if (auto) {
      const fa = b.fa || "l";
      const W = b.fw || (texto.length > 40 ? Math.max(b.w + 40, 300) : 300);
      if (b.fw) ws = "pre-wrap";
      if (fa === "c") { width = W; left = b.x + b.w / 2 - W / 2; align = "center"; }
      else if (fa === "r") { width = W; left = b.x + b.w - W; align = "right"; }
      else { if (b.fw) width = W; align = "left"; }
      if (b.align === "justify") { width = b.w * 1.04 + 2; ws = "pre-wrap"; align = "left"; left = b.x; }
    } else if (tplMulti) {
      width = b.w * 1.04 + 2;
      if (b.align === "center") left = b.x + b.w / 2 - width / 2;
      if (b.align === "justify") ws = "normal";
    }
    if (b.wFijo) { width = b.wFijo; left = b.x; align = b.align; if (!String(texto).includes("\n")) ws = "normal"; }
    if (align === "justify") align = "left";   // nunca justificado: deja huecos entre palabras
    const mv = ((movDoc || {})[pagId] || {})[b.id], es = ((estDoc || {})[pagId] || {})[b.id] || {};
    const fs = es.fs || b.size, k = fs / b.size;
    const st = `left:${left}pt;top:${b.y - b.size}pt;${width ? `width:${(width * Math.max(1, k)).toFixed(1)}pt;` : ""}font-family:'${b.family}';font-weight:${es.fw || b.weight};font-size:${fs}pt;line-height:${(lh * k).toFixed(2)}pt;color:${es.c || b.color};text-align:${align};white-space:${ws}${b.ls ? `;letter-spacing:${b.ls}` : ""}${mv ? `;transform:translate(${mv[0]}pt,${mv[1]}pt)` : ""}`;
    return `<div class="pp-t${editado ? " pp-ed" : ""}${auto ? " pp-auto" : ""}" data-pag="${esc(pagId)}" data-b="${b.id}" data-y="${b.y}" data-fs0="${b.size}" data-lhr="${(lh / b.size).toFixed(4)}" data-fw0="${b.weight}" data-c0="${b.color}"${mv ? ` data-dx="${mv[0]}" data-dy="${mv[1]}"` : ""}${b.pegar ? ` data-pegar="${b.pegar}"${b.linea ? ` data-linea="${b.linea}"` : ""}` : ""} contenteditable="plaintext-only" spellcheck="false" style="${st}">${esc(texto)}</div>`;
  }

  // Bloque de la plantilla en el idioma de la propuesta
  const bloqueIdioma = (tplKey, b) => ajustarBloque(tplKey, EN_ON ? Object.assign({}, b, enPlantilla(b, tplKey)) : b);

  // ---------------------------------------------------------------------
  // SIMETRÍA: textos centrados en su columna, sin justificado (sin huecos entre palabras)
  // y los signos "!" / "40%" pegados al final de su frase. Aplica en español y en inglés.
  // ---------------------------------------------------------------------
  const C = (centro, ancho, extra) => Object.assign({ x: centro - ancho / 2, wFijo: ancho, align: "center" }, extra || {});
  const R = (derecha, ancho, extra) => Object.assign({ x: derecha - ancho, wFijo: ancho, align: "right" }, extra || {});
  const AJUSTES = (() => {
    const cab5 = (n) => ({ [n + "b0"]: C(306, 520), [n + "b1"]: C(306, 520), [n + "b2"]: { pegar: n + "b1" } });
    const pie6 = () => ({
      p6b8: C(129.6, 170, { y: 562.55 }), p6b6: C(308.9, 170), p6b7: C(488.4, 170),
      p6b10: C(129.6, 175, { y: 617 }), p6b11: C(308.9, 100, { y: 617 }), p6b9: C(488.4, 175, { y: 617, f: () => L("{distribAnual}/año", "{distribAnual}/year") }),
      p6b12: C(129.6, 168, { y: 640, lh: 16.8, text: () => L("Proyecto de energía\nsolar diseñado para\nreducir el consumo\neléctrico y fomentar\nel retorno de\ninversión.", "Solar energy project\ndesigned to reduce\nelectricity use and\nimprove your return\non investment.") }),
      p6b16: { text: "" },
      p6b13: C(308.9, 168, { y: 640, lh: 16.8, text: () => L("Monto aplicable\ncomo incentivo\nfiscal, sujeto a\naprobación y\ncumplimiento de\nlos requisitos\ncorrespondientes.", "Amount eligible\nas a tax incentive,\nsubject to approval\nand compliance with\nthe applicable\nrequirements.") }),
      p6b15: { text: "" },
      p6b14: C(488.4, 168, { y: 640, lh: 16.8 }),
      p6b1: { pegar: "p6b0", linea: 1 }
    });
    const amort = (monto, cuota, tasa) => ({ [monto]: R(490, 230, { y: 322.8 }), [cuota]: R(490, 230, { y: 395.8 }), [tasa]: R(490, 230, { y: 468.4 }) });
    const arco = (id, centro) => ({ [id]: C(centro, 400), "Nota:": C(centro, 400) });
    // "Esto permitirá reducir..." en un solo párrafo (ya no se corta en un renglón suelto)
    const reducir = () => ({
      p3b3: { text: () => L("Esto permitirá reducir significativamente su dependencia de la red eléctrica y disminuir el costo de su factura mensual.",
        "This will significantly reduce your dependence on the power grid and lower the cost of your monthly bill.") },
      p3b4: { text: "" }
    });
    return {
      c5: Object.assign(cab5("p5"), { p5b3: C(306, 420), p5b4: C(306, 520),
        p5b8: C(128.4, 170), p5b11: C(128.4, 120), p5b14: C(128.4, 175), p5b16: C(128.4, 175), p5b17: C(128.4, 150),
        p5b9: C(325.2, 150), p5b13: C(325.2, 175), p5b15: C(325.2, 150),
        p5b10: C(505.7, 150), p5b12: C(505.7, 150) }),
      i5: Object.assign(cab5("p5"), { p5b3: C(306, 420), p5b4: C(306, 520),
        p5b8: C(128.4, 170), p5b13: C(128.4, 175), p5b15: C(128.4, 175), p5b16: C(128.4, 150),
        p5b9: C(325.2, 150), p5b12: C(325.2, 175), p5b14: C(325.2, 150),
        p5b10: C(505.7, 150), p5b11: C(505.7, 150) }),
      r4: Object.assign(cab5("p4"), { p4b5: C(302.2, 200), p4b6: C(302.2, 260), p4b7: C(302.2, 200) }),
      c6: pie6(), i6: pie6(),
      c7: amort("p7b0", "p7b2", "p7b4"), i7: amort("p7b1", "p7b3", "p7b4"), r5: amort("p5b1", "p5b3", "p5b4"),
      c12: { p12b1: { pegar: "p12b0" } }, i10: { p10b1: { pegar: "p10b0" } }, r8: { p8b1: { pegar: "p8b0" } },
      // Portada: cada etiqueta (Cliente, Ubicación, Fecha, Contrato) centrada con su dato
      c1: { p1b4: C(56.5, 100), p1b8: C(56.5, 100), p1b5: C(156.8, 95), p1b10: C(156.8, 95), p1b6: C(251.3, 85), p1b9: C(251.3, 85), p1b2: C(340.1, 85) },
      i1: { p1b2: C(56.5, 100), p1b7: C(56.5, 100), p1b3: C(156.8, 95), p1b9: C(156.8, 95), p1b4: C(251.3, 85), p1b8: C(251.3, 85), p1b6: C(343, 85) },
      r1: { p1b3: C(54.5, 100), p1b7: C(54.5, 100), p1b4: C(156.8, 95), p1b9: C(156.8, 95), p1b5: C(251.3, 85), p1b8: C(251.3, 85), p1b2: C(340.2, 85) },
      c3: Object.assign(arco("p3b14", 318), reducir()), i3: Object.assign(arco("p3b13", 318), reducir()), r3: Object.assign(arco("p3b12", 318), reducir()), k6: arco("k6b17", 318.5)
    };
  })();
  // Alternativas: ROI, crédito e inversión centrados debajo de su etiqueta y en la misma línea
  const ETQ_ALT = { roi: /^ROI$/, ley: /^Acreditación/, inv: /^Inversión total$/ };
  function ajusteAlternativa(tplKey, b) {
    // Títulos de cada alternativa centrados sobre su tarjeta
    if (/\{a\d_titulo\}/.test(b.f || "") || (!b.f && b.text === "PROPUESTA DE SISTEMA" && TPL && TPL.paginas[tplKey] && TPL.paginas[tplKey].blocks.some(x => /\{a\d_titulo\}/.test(x.f || ""))))
      return C(300, 440);
    const m = /\{a\d_(roi|ley|inv)\}/.exec(b.f || ""); if (!m || !TPL || !TPL.paginas[tplKey]) return null;
    const et = TPL.paginas[tplKey].blocks.filter(x => !x.f && ETQ_ALT[m[1]].test(x.text) && b.y - x.y > 10 && b.y - x.y < 50)[0];
    return et ? C(et.x + et.w / 2, 130, { y: et.y + 27 }) : null;
  }
  function ajustarBloque(tplKey, b) {
    const alt = ajusteAlternativa(tplKey, b);
    if (alt) return Object.assign({}, b, alt);
    const A = AJUSTES[tplKey];
    const a = A && (A[b.id] || ((b.text === "Nota:" || b.text === "Note:") && A["Nota:"]));
    if (!a) return b;
    const o = Object.assign({}, b);
    Object.keys(a).forEach(k => { o[k] = typeof a[k] === "function" ? a[k]() : a[k]; });
    return o;
  }
  // Pega "!" y "40%" justo al final de la frase que acompañan (se mide ya dibujado)
  function pegarSignos(root) {
    root.querySelectorAll(".pp-t[data-pegar]").forEach(el => {
      const pag = el.closest(".pp-page"); if (!pag) return;
      const t = pag.querySelector(`.pp-t[data-b="${el.dataset.pegar}"]`); if (!t || !t.firstChild) return;
      const rg = document.createRange(); rg.selectNodeContents(t);
      const lineas = Array.from(rg.getClientRects()).filter(r => r.width > 0); if (!lineas.length) return;
      const ln = el.dataset.linea ? lineas[Math.min(lineas.length, +el.dataset.linea) - 1] : lineas[lineas.length - 1];
      const pr = pag.getBoundingClientRect(), k = pr.width / 612; if (!k) return;
      const sep = el.dataset.linea ? parseFloat(el.style.fontSize) * 0.28 : 1;
      el.style.left = ((ln.right - pr.left) / k + sep) + "pt";
    });
  }
  function bloquesPagina(tplKey, pagId, ctx, filtro, cambios) {
    const pg = TPL.paginas[tplKey];
    const ed = ctx.doc.edits[pagId] || {};
    return pg.blocks.filter(b => !filtro || filtro(b)).map(b00 => {
      const b0 = bloqueIdioma(tplKey, b00);
      const b = cambios && cambios[b0.id] ? Object.assign({}, b0, cambios[b0.id]) : b0;
      const auto = !!b.f;
      const def = auto ? textoAuto(b, ctx.v) : b.text;
      const editado = Object.prototype.hasOwnProperty.call(ed, b.id);
      // En pesos las cifras grandes son más largas: se achica solo esa letra para que quepa en su espacio
      const txt = editado ? ed[b.id] : def;
      if (TASA_RD && auto && b.size >= 24 && /RD\$/.test(txt || "") && String(txt).length > 11)
        return htmlBloque(Object.assign({}, b, { size: b.size * 11 / String(txt).length, lh: (b.lh || b.size * 1.2) * 11 / String(txt).length }), txt, auto, editado, pagId);
      return htmlBloque(b, txt, auto, editado, pagId);
    }).join("");
  }

  const sinLey = (ctx) => { const l = (ctx.paginas || []).find(x => x.rol === "ley"); return !!l && !l.on; };
  const rect = (r, extra) => `left:${r[0]}pt;top:${r[1]}pt;width:${r[2] - r[0]}pt;height:${r[3] - r[1]}pt;${extra || ""}`;

  // ---------------------------------------------------------------------
  // Propuesta preliminar: páginas propias con el estilo de la propuesta
  // (fondo con el logo, títulos Montserrat, pastillas naranja y negras)
  // ---------------------------------------------------------------------
  const PM = "font-family:'Montserrat',sans-serif;";
  const pAt = (x, y, w, extra) => `position:absolute;left:${x}pt;top:${y}pt;${w ? `width:${w}pt;` : ""}${extra || ""}`;
  function hojaPre(p, ctx, t1, t2, intro, cuerpo, nota) {
    const v = ctx.v;
    const num = ((document.getElementById("hojaNumero") || {}).textContent || "").trim();
    return `<div class="pp-page" data-id="${esc(p.id)}"><img class="pp-bg" src="${BASE}bg/d-01.jpg" alt="">
      <div style="${pAt(214, 92, 342)}${PM}text-align:right">
        <div style="font-size:8pt;font-weight:700;letter-spacing:.18em;color:#8a8a8a">${L("PROPUESTA PRELIMINAR", "PRELIMINARY PROPOSAL")}</div>
        <div style="font-size:8.5pt;font-weight:400;color:#8a8a8a;margin-top:2pt">${esc(v.fecha)}${num && !/nueva|proceso/.test(num) ? " • " + esc(num) : ""}</div></div>
      <div style="${pAt(56, 160, 500)}${PM}">
        <div style="font-size:26pt;font-weight:700;color:#2b2b2b;line-height:1.08">${t1} <span style="color:#ffab00">${t2}</span></div>
        <div style="width:120pt;height:4pt;background:#2b2b2b;margin-top:10pt"></div>
        ${intro ? `<div style="font-size:10.5pt;font-weight:400;color:#555;margin-top:14pt;line-height:1.5;max-width:440pt">${intro}</div>` : ""}</div>
      ${cuerpo}
      ${nota ? `<div style="${pAt(56, 736, 500)}${PM}font-size:7.5pt;font-weight:400;color:#8a8a8a;line-height:1.45;border-left:2.5pt solid #ffab00;padding-left:9pt">${nota}</div>` : ""}
    </div>`;
  }
  // Tarjeta de dato: naranja o negra
  const tarjetaPre = (x, y, w, h, osc, lbl, val, sub, tam) => `<div style="${pAt(x, y, w)}height:${h}pt;border-radius:20pt;background:${osc ? "#2b2b2b" : "#ffab00"};${PM}display:flex;flex-direction:column;justify-content:center;padding:0 20pt;box-sizing:border-box">
      <div style="font-size:8.5pt;font-weight:600;color:${osc ? "rgba(255,255,255,.7)" : "rgba(43,43,43,.8)"}">${lbl}</div>
      <div style="font-size:${tam || 19}pt;font-weight:900;color:${osc ? "#ffab00" : "#2b2b2b"};line-height:1.2;margin-top:2pt;white-space:nowrap">${val}</div>
      ${sub ? `<div style="font-size:8pt;font-weight:400;color:${osc ? "rgba(255,255,255,.6)" : "rgba(43,43,43,.7)"}">${sub}</div>` : ""}</div>`;
  const filaPre = (y, lbl, val, fuerte) => `<div style="${pAt(56, y, 500)}${PM}display:flex;justify-content:space-between;align-items:baseline;padding:10pt 0;border-bottom:1pt solid #ececea">
      <span style="font-size:10pt;font-weight:400;color:#555">${lbl}</span><span style="font-size:${fuerte ? 14 : 11}pt;font-weight:${fuerte ? 900 : 700};color:${fuerte ? "#ffab00" : "#2b2b2b"}">${val}</span></div>`;

  // 1) Tu proyecto: qué es el sistema y sus números principales (sin lista de equipos ni precio)
  function htmlResumen(p, ctx) {
    const v = ctx.v, r = ctx.r || {};
    const datos = [];
    if (!r.sinGeneracion) datos.push([L("Potencia del sistema", "System size"), esc(v.kwpSp), `${r.panelQty} ${L("paneles solares", "solar panels")}`], [L("Producción estimada", "Estimated production"), esc(n2(r.kwhMes)) + " kWh", L("al mes", "per month")]);
    if (ctx.almKwh > 0) datos.push([L("Almacenamiento", "Storage"), esc(v.almKwhSp), L("en baterías de litio", "in lithium batteries")]);
    datos.push([L("Salida del inversor", "Inverter output"), esc(v.salidaKwSp), L("potencia disponible", "available power")]);
    if (r.sinGeneracion && ctx.almKwh > 0) datos.push([L("Energía disponible", "Usable energy"), esc(v.descMax), L(`se usa el ${esc(v.dod)}% de la batería`, `${esc(v.dod)}% of the battery is used`)]);
    const cuerpo = datos.slice(0, 4).map(([a, b, c], i) => tarjetaPre(56 + (i % 2) * 256, 312 + Math.floor(i / 2) * 112, 244, 96, i === 1 || i === 2, a, b, c)).join("")
      + `<div style="${pAt(56, 560, 500)}${PM}">
          <div style="font-size:11pt;font-weight:700;color:#2b2b2b;margin-bottom:8pt">${L("Pensado para ti", "Designed for you")}</div>
          <div style="font-size:10pt;font-weight:400;color:#555;line-height:1.6">${esc((v.descL1 + " " + (v.descL2 || "")).trim().replace(/\.?$/, "."))} ${r.sinGeneracion
            ? L("Pensado para que tu casa siga funcionando cuando se va la luz, con energía guardada en baterías de litio.", "Designed to keep your home running during power outages, with energy stored in lithium batteries.")
            : L(`Diseñado según tu ${v.consumoTipo === "prom" ? `promedio de consumo mensual${v.consumo ? " de " + esc(v.consumo) : ""} (últimos ${v.consumoMeses} ${v.consumoMeses === 1 ? "mes" : "meses"})` : v.consumoTipo === "prev" ? `consumo previsto${v.consumo ? " de " + esc(v.consumo) + " al mes" : ""}` : `consumo${v.consumo ? " máximo de " + esc(v.consumo) + " al mes" : ""}`} y la radiación solar de ${esc(v.ubicacion || "tu zona")}, para que pagues menos luz desde el primer mes.`,
                `Sized to your ${v.consumoTipo === "prom" ? `average monthly consumption${v.consumo ? " of " + esc(v.consumo) : ""} (last ${v.consumoMeses} ${v.consumoMeses === 1 ? "month" : "months"})` : v.consumoTipo === "prev" ? `expected consumption${v.consumo ? " of " + esc(v.consumo) + " per month" : ""}` : `consumption${v.consumo ? " of up to " + esc(v.consumo) + " per month" : ""}`} and the solar radiation in ${esc(v.ubicacion || "your area")}, so you pay less for electricity from the very first month.`)}</div></div>`;
    return hojaPre(p, ctx, L("Tu proyecto", "Your"), r.sinGeneracion ? L("de respaldo", "backup project") : L("solar", "solar project"),
      `${L("Preparado para", "Prepared for")} <b style="font-weight:700;color:#2b2b2b">${esc(v.cliente || L("el cliente", "the client"))}</b>${v.ubicacion ? " • " + esc(v.ubicacion) : ""}`, cuerpo,
      L("La producción solar es un estimado y puede variar según el clima y las condiciones del lugar de la instalación.", "Solar production is an estimate and may vary with the weather and the conditions at the installation site."));
  }

  // 2) Autonomía de las baterías
  function htmlAutonomia(p, ctx) {
    const batId = $("quickBatterySelect").value, bat = batId === "none" ? null : getBattery(batId);
    const batQty = bat ? (parseInt($("quickBatteryQty").value, 10) || 0) : 0;
    const bc = getBatteryCalc();
    const dod = Math.min(100, Math.max(0, parseFloat(bc.dod) || 0));
    const cap = ctx.almKwh, util = cap * dod / 100;
    const cons = (bc.consumos || []).map(c => parseFloat(c) || 0).filter(c => c > 0).slice(0, 4);
    const hTxt = (h) => { const hh = Math.floor(h), mm = Math.round((h - hh) * 60); return mm === 60 ? `${hh + 1} h` : mm ? `${hh} h ${mm} min` : `${hh} h`; };
    const maxH = Math.max(...cons.map(c => util / c), 0.0001);
    const ejemplo = (c) => c <= 2 ? L("Nevera, luces, TV, abanicos e internet", "Fridge, lights, TV, fans and internet")
      : c <= 4 ? L("Lo anterior + un aire acondicionado pequeño", "All of the above + a small air conditioner")
      : c <= 6 ? L("Casa completa con un aire acondicionado", "Whole house with one air conditioner")
      : L("Varios aires acondicionados o equipos grandes", "Several air conditioners or large appliances");
    const cuerpo = tarjetaPre(56, 300, 244, 86, false, L("Capacidad total", "Total capacity"), `${nt(cap)} kWh`, L(`${batQty} batería${batQty === 1 ? "" : "s"} de ${nt(bat ? bat.kwh : 0)} kWh`, `${batQty} batter${batQty === 1 ? "y" : "ies"} of ${nt(bat ? bat.kwh : 0)} kWh`))
      + tarjetaPre(312, 300, 244, 86, true, L("Energía disponible", "Usable energy"), `${nt(util)} kWh`, L(`se usa el ${nt(dod)}% de la batería`, `${nt(dod)}% of the battery is used`))
      + `<div style="${pAt(56, 420, 500)}${PM}font-size:11pt;font-weight:700;color:#2b2b2b">${L("¿Cuánto te dura sin luz y sin sol?", "How long does it last with no grid power and no sun?")}</div>`
      + cons.map((c, i) => {
        const h = util / c, w = Math.max(8, h / maxH * 100);
        return `<div style="${pAt(56, 452 + i * 66, 500)}${PM}">
          <div style="display:flex;justify-content:space-between;align-items:baseline">
            <span style="font-size:10pt;font-weight:700;color:#2b2b2b">${L("Consumiendo", "Using")} ${nt(c)} kW <span style="font-weight:400;color:#8a8a8a;font-size:8.5pt">• ${ejemplo(c)}</span></span>
            <span style="font-size:13pt;font-weight:900;color:${i === 0 ? "#ffab00" : "#2b2b2b"}">${hTxt(h)}</span></div>
          <div style="height:9pt;border-radius:5pt;background:#f1f1ef;margin-top:7pt;overflow:hidden"><div style="height:100%;width:${w}%;border-radius:5pt;background:${i === 0 ? "#ffab00" : "#2b2b2b"}"></div></div></div>`;
      }).join("");
    return hojaPre(p, ctx, L("Autonomía de tus", "Your battery"), L("baterías", "autonomy"),
      L("Cuando se va la luz, tu casa sigue funcionando con la energía guardada. De día, los paneles vuelven a cargar las baterías.", "When the power goes out, your home keeps running on stored energy. During the day, the panels recharge the batteries."), cuerpo,
      L("Tiempos aproximados con las baterías llenas y un consumo constante. Los equipos de ejemplo son orientativos; el consumo real depende de cada casa.", "Approximate times with fully charged batteries and a constant load. The example appliances are for reference only; actual consumption varies from home to home."));
  }

  // 3) Tus equipos
  function htmlEquiposPre(p, ctx) {
    const r = ctx.r || {};
    const filas = [];
    if ((r.panelQty || 0) > 0) filas.push([r.panelQty, L("Paneles solares", "Solar panels"), L(`${ctx.marcaPanel || ""} de ${r.panelW} W`, `${ctx.marcaPanel || ""}, ${r.panelW} W`), L("Generación", "Generation")]);
    getInverterCombo().forEach(c => filas.push([c.qty, c.qty === 1 ? L("Inversor", "Inverter") : L("Inversores", "Inverters"), `${marcaEquipo(c.inv.name).toUpperCase()} ${L("de ", "")}${nt(c.inv.kw)} kW${c.inv.type === "hibrido" ? L(" • híbrido", " • hybrid") : L(" • de inyección", " • grid-tie")}`, L("Conversión", "Conversion")]));
    const batId = $("quickBatterySelect").value, bat = batId === "none" ? null : getBattery(batId);
    const batQty = bat ? (parseInt($("quickBatteryQty").value, 10) || 0) : 0;
    if (bat && batQty > 0) filas.push([batQty, batQty === 1 ? L("Batería de litio", "Lithium battery") : L("Baterías de litio", "Lithium batteries"), `${String(bat.name).replace(/\s+de\s+(?=\d)/i, " ")} • ${nt(bat.kwh)} kWh ${L("cada una", "each")}`, L("Respaldo", "Backup")]);
    if ((r.panelQty || 0) > 0) filas.push([1, L("Estructura de montaje", "Mounting structure"), L("ANTAI certificada", "Certified ANTAI"), L("Soporte", "Support")]);
    filas.push([1, L("Cablería y protecciones eléctricas", "Wiring and electrical protection"), L("Certificadas", "Certified"), L("Seguridad", "Safety")]);
    filas.push([1, L("Instalación completa", "Full installation"), L("Transporte, montaje y puesta en funcionamiento", "Transport, installation and commissioning"), L("Servicio", "Service")]);
    const alto = 62;
    const cuerpo = filas.slice(0, 7).map(([q, a, b, c], i) => `<div style="${pAt(56, 280 + i * alto, 500)}${PM}display:flex;align-items:center;gap:16pt;height:${alto - 10}pt;border-bottom:1pt solid #ececea">
        <div style="width:40pt;height:40pt;border-radius:12pt;background:${i % 2 ? "#ffab00" : "#2b2b2b"};color:${i % 2 ? "#2b2b2b" : "#ffab00"};font-size:15pt;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0">${esc(String(q))}</div>
        <div style="flex:1;min-width:0"><div style="font-size:12pt;font-weight:700;color:#2b2b2b">${esc(a)}</div><div style="font-size:9.5pt;font-weight:400;color:#6b6b6b;margin-top:2pt">${esc(b)}</div></div>
        <div style="font-size:8pt;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#a5a5a0">${esc(c)}</div></div>`).join("");
    return hojaPre(p, ctx, L("Tus", "Your"), L("equipos", "equipment"), L("Equipos certificados de marcas reconocidas, con garantía oficial del fabricante.", "Certified equipment from well-known brands, with the manufacturer's official warranty."), cuerpo,
      L("Los equipos pueden cambiar por otros de igual o mejor calidad según la disponibilidad al momento de la instalación.", "Equipment may be replaced with items of equal or better quality, depending on availability at the time of installation."));
  }

  // 4) Tu inversión: precio, ahorro, retorno, Ley 57-07 y formas de pago, todo en una hoja
  function htmlInversionPre(p, ctx) {
    const v = ctx.v, r = ctx.r || {};
    const vend = ((document.getElementById("hojaVendedor") || {}).textContent || v.vendedor || "").trim();
    let cuerpo = `<div style="${pAt(56, 262, 500)}height:104pt;border-radius:24pt;background:#ffab00;${PM}display:flex;align-items:center;justify-content:space-between;padding:0 28pt;box-sizing:border-box">
          <div><div style="font-size:9.5pt;font-weight:600;color:#2b2b2b">${L("Inversión total llave en mano", "Total turnkey investment")}</div>
            <div style="font-size:32pt;font-weight:900;color:#2b2b2b;line-height:1.1;margin-top:2pt">${esc(v.inversion)}</div></div>
          ${ctx.datos.sinLey ? `<div style="text-align:right;font-size:9pt;font-weight:600;color:#2b2b2b">≈ ${esc(TASA_RD ? usdReal(r.totalEjecucion) : rd(r.totalDop))}</div>` : `<div style="text-align:right;border-left:1.5pt solid rgba(43,43,43,.25);padding-left:20pt"><div style="font-size:8.5pt;font-weight:600;color:#2b2b2b">${L("Después de la Ley 57-07", "After Law 57-07")}</div>
            <div style="font-size:16pt;font-weight:900;color:#2b2b2b;margin-top:2pt">${esc(v.inversionNeta)}</div>
            <div style="font-size:8pt;font-weight:400;color:#2b2b2b">${L("recuperas", "you recover")} ${esc(v.credito)} (40%)</div></div>`}</div>`;
    const sinCent = (x) => String(x).replace(/\.\d+$/, "");
    if (!r.sinGeneracion) cuerpo += (ctx.datos.sinLey ? tarjetaPre(56, 384, 160, 78, true, L("Retorno", "Payback"), (r.roiContado > 0 ? fx(r.roiContado, 1) : "—") + L(" años", " years"), L("de tu inversión", "on your investment"), 15) : tarjetaPre(56, 384, 160, 78, true, L("Retorno", "Payback"), esc(v.roiNum) + L(" años", " years"), L("con la Ley 57-07", "with Law 57-07"), 15))
      + tarjetaPre(226, 384, 160, 78, false, L("Ahorro mensual", "Monthly savings"), esc(sinCent(v.ahorroMes)), L("en tu factura", "on your bill"), 15)
      + tarjetaPre(396, 384, 160, 78, false, L("Ahorro anual", "Annual savings"), esc(sinCent(v.ahorroAnual)), L("aproximado", "approximate"), 15);
    const yP = r.sinGeneracion ? 384 : 486;
    const conFin = !ctx.datos.sinFin;
    cuerpo += `<div style="${pAt(56, yP, 500)}${PM}font-size:11pt;font-weight:700;color:#2b2b2b">${conFin ? L("Formas de pago", "Payment options") : L("Forma de pago", "Payment option")}</div>`
      + (conFin ? filaPre(yP + 18, L(`Financiado al 70% • inicial de ${esc(rd((r.totalDop || 0) * 0.3))} • ${esc(v.plazoAnios)} años`, `70% financed • ${esc(rd((r.totalDop || 0) * 0.3))} down • ${esc(v.plazoAnios)} years`), esc(v.cuota70) + L(" /mes", " /month"), true)
      + filaPre(yP + 56, L(`Financiado al 100% • sin inicial • ${esc(v.plazoAnios)} años`, `100% financed • no down payment • ${esc(v.plazoAnios)} years`), esc(rd(r.cuota100)) + L(" /mes", " /month"))
      + filaPre(yP + 94, L("Al contado", "Cash"), esc(v.inversion))
      + `<div style="${pAt(56, yP + 142, 500)}${PM}font-size:8.5pt;font-weight:400;color:#8a8a8a">${L(`Cuotas aproximadas con una tasa de ${esc(v.tasaInteres)} anual, sujetas a la aprobación de la entidad financiera.`, `Approximate payments at an annual rate of ${esc(v.tasaInteres)}, subject to approval by the financial institution.`)}</div>`
      : filaPre(yP + 18, L("Al contado", "Cash"), esc(v.inversion), true))
      + `<div style="${pAt(56, conFin ? yP + 170 : yP + 66, 500)}${PM}padding:12pt 18pt;border-radius:16pt;background:#fffaf0;border:1pt solid #ffd98a;box-sizing:border-box;font-size:9pt;font-weight:400;color:#555;line-height:1.5">
          <b style="font-weight:700;color:#2b2b2b">${L("Siguiente paso:", "Next step:")}</b> ${L("agendamos una visita técnica para confirmar el diseño y te entregamos la propuesta final.", "we schedule a technical site visit to confirm the design and then deliver your final proposal.")}${vend && vend !== "—" ? ` ${L("Tu asesor:", "Your advisor:")} <b style="font-weight:700;color:#2b2b2b">${esc(vend)}</b>.` : ""}</div>`;
    return hojaPre(p, ctx, L("Tu", "Your"), L("inversión", "investment"), L("Lo que inviertes, lo que ahorras y cómo lo puedes pagar.", "What you invest, what you save and how you can pay for it."), cuerpo,
      L(`Documento preliminar con fines informativos. Precios y ahorros estimados con la tarifa actual; pueden cambiar después de la visita técnica.${ctx.datos.sinLey ? "" : " Los incentivos de la Ley 57-07 están sujetos a la aprobación de las autoridades."} Válido por 15 días.`,
        `Preliminary document for information purposes only. Prices and savings are estimated with the current rate and may change after the technical site visit.${ctx.datos.sinLey ? "" : " Law 57-07 incentives are subject to approval by the authorities."} Valid for 15 days.`));
  }

  async function htmlPagina(p, ctx) {
    if (p.rol === "resumen") return htmlResumen(p, ctx);
    if (p.rol === "autonomia") return htmlAutonomia(p, ctx);
    if (p.rol === "equiposPre") return htmlEquiposPre(p, ctx);
    if (p.rol === "inversionPre") return htmlInversionPre(p, ctx);
    if (p.rol === "fichas") {
      const f = p.ficha;
      let src;
      if (esPropia(f)) { const a = await getArchivo("ficha_" + f.id); src = a && a.paginas && a.paginas[p.pagina - 1]; }
      else src = `${BASE}fichas/${f.id}-${p.pagina}.jpg`;
      if (!src) return `<div class="pp-page" data-id="${esc(p.id)}"><div class="pp-falta">No se encontró la imagen de esta ficha</div></div>`;
      if (f.completa) return `<div class="pp-page" data-id="${esc(p.id)}"><img class="pp-bg" src="${src}" alt=""${EN_ON ? ' data-en-ficha="1"' : ""}></div>`;
      return `<div class="pp-page" data-id="${esc(p.id)}" style="background:#fff">
        <img class="pp-bg" src="${BASE}ficha-header.jpg" alt="" style="height:80pt">
        <img src="${src}" alt="" style="position:absolute;${rect([56, 86, 556, 782], "object-fit:contain;object-position:center top")}">
        ${bloquesPagina("c15", p.id, ctx)}</div>`;
    }
    const tplKey = p.key;
    const pg = TPL.paginas[tplKey];
    const z = (TPL.zonas || {})[tplKey] || {};
    let extra = "", filtro = null;
    const objCambios = {};
    if (p.rol === "factura") {
      const a = await getArchivo(p.facturaId || ctx.datos.facturaId);
      extra += `<div style="position:absolute;${rect(z.tapar, `background:${z.color || "#fba81c"}`)}"></div>`;
      if (a && a.paginas && a.paginas[0]) {
        // Pila de facturas: la del cliente al frente y otra hoja detrás, como en la plantilla
        const src = a.paginas[0];
        const dim = await new Promise(res => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = () => res([850, 1100]); i.src = src; });
        const maxW = 440, maxH = 566, cx = 282, cy = 432;
        const sc = Math.min(maxW / dim[0], maxH / dim[1]);
        const w = dim[0] * sc, h = dim[1] * sc, l = cx - w / 2, t = cy - h / 2;
        const hoja = (tr, br) => `<div style="position:absolute;left:${l}pt;top:${t}pt;width:${w}pt;height:${h}pt;transform:${tr};background:#fff;box-shadow:0 1.5pt 6pt rgba(0,0,0,.35)"><img src="${src}" alt="" style="width:100%;height:100%;display:block;object-fit:fill;${br}"></div>`;
        extra += hoja("translate(34pt,-11pt) rotate(1.8deg)", "filter:brightness(.97)");
        extra += hoja("rotate(-0.5deg)", "");
      }
    }
    if (p.rol === "galeria" && p.fotos) {
      const srcs = await Promise.all(p.fotos.map(async id => {
        if (/^render_/.test(id)) { const a = await getArchivo(id); return a && a.paginas && a.paginas[0]; }
        const g = settings.galeria.find(x => x.id === id);
        if (g && esPropia(g)) { const a = await getArchivo("foto_" + id); return a && a.paginas && a.paginas[0]; }
        return `${BASE}galeria/${id}.jpg`;
      }));
      // Cada foto va dentro de su marco naranja con esquinas redondeadas, igual que las fotos de la plantilla
      const slots = z.fotos || [];
      const borde = z.borde || 2.4, radio = z.radio || 7.5;
      const marco = (r, src) => `<div style="position:absolute;${rect([r[0] - 3, r[1] - 3, r[2] + 3, r[3] + 3], "background:#fff")}"></div>
        <div style="position:absolute;${rect(r, `box-sizing:border-box;border:${borde}pt solid #ec8130;border-radius:${radio}pt;overflow:hidden;background:#f1f1ef`)}">
          <img src="${src}" alt="" class="pp-foto" style="display:block;width:100%;height:100%;object-fit:cover;object-position:center;border-radius:${Math.max(0, radio - borde)}pt"></div>`;
      if (srcs.length === 1 && slots.length === 2) {
        // Una sola foto: ocupa los dos espacios con un solo marco
        extra += marco([slots[0][0], slots[0][1], slots[1][2], slots[1][3]], srcs[0]);
      } else srcs.forEach((s, i) => { if (s && slots[i]) extra += marco(slots[i], s); });
    }
    if (p.rol === "alternativas" && ctx.otras.length === 1 && z.tarjeta2) {
      const y0 = z.tarjeta2[1];
      extra += `<div style="position:absolute;${rect(z.tarjeta2, "background:#fff")}"></div>`;
      filtro = (b) => b.y < y0;
    }
    if (tplKey === "d1") extra += filasDescripcion(ctx, p.id);
    // Preliminar: nota 5 nueva ("Las condiciones pueden variar...") y la de formas de pago pasa a ser la 6.
    // Las notas 1 a 4 suben un poco para que todo quepe sin mover los botones de pago del fondo.
    let cambiosNotas = null;
    if (p.rol === "notas" && estado && estado.preliminar && NOTAS_PRE[tplKey]) {
      const N = NOTAS_PRE[tplKey];
      cambiosNotas = {};
      Object.keys(N.y).forEach(id => { cambiosNotas[id] = { y: N.y[id] }; });
      cambiosNotas[N.pagos] = { text: L("6. Los acuerdos de pagos serán adaptados al tipo de proyecto:", "6. Payment terms will be adapted to the type of project:") };
      const tNota = L("5. Las condiciones pueden variar según la visita técnica.", "5. Terms may vary depending on the technical site visit.");
      extra += htmlBloque({ id: "notaPre", x: N.x, y: N.yNueva, w: 540, size: 16, family: "Montserrat", weight: 400, color: "#000000", align: "left", lh: 19.2, text: tNota }, tNota, false, false, p.id);
    }
    // Objetivo: sin contrato se quita "Consumo máximo mensual" y el almacenamiento sube a su lugar; sin baterías se quita el almacenamiento
    if (p.rol === "objetivo" && z.consumo) {
      const sinContrato = !String(ctx.v.contrato || "").trim();
      const sinBat = !(ctx.almKwh > 0);
      const ocultar = new Set(), mover = {}, moverX = {};
      const fondo = `background:#fff`;
      // Integración sin paneles (comercial): no hay producción ni consumo; el almacenamiento pasa al primer lugar
      if (z.prod && ctx.r.sinGeneracion) {
        [z.prod, z.consumo].forEach(r => { extra += `<div style="position:absolute;${rect([r[0] - 4, r[1] - 4, r[2] + 4, r[3] + 4], fondo)}"></div>`; });
        z.bProd.concat(z.bConsumo).forEach(id => ocultar.add(id));
        if (z.alm && !sinBat) {
          const a = z.alm, dx = z.prod[0] - a[0], dy = z.prod[1] - a[1];
          extra += `<div style="position:absolute;${rect([a[0] - 2, a[1] - 2, a[2] + 2, a[3] + 2], fondo)}"></div>`;
          extra += `<div style="position:absolute;${rect([a[0] + dx, a[1] + dy, a[2] + dx, a[3] + dy], `background-image:url(${BASE}bg/${pg.bg});background-size:612pt 792pt;background-position:-${a[0]}pt -${a[1]}pt`)}"></div>`;
          z.bAlm.forEach(id => { mover[id] = dy; moverX[id] = dx; });
        }
      }
      // Tarifa BTS (ej. BTS-2): no lleva cargo fijo por potencia
      if (z.bPotencia && /^\s*BTS/i.test(ctx.v.tarifa || "")) {
        z.bPotencia.forEach(id => ocultar.add(id));
        extra += `<div style="position:absolute;${rect(z.flechaPotencia, fondo)}"></div>`;
      }
      const yaMovido = Object.keys(moverX).length > 0 || (z.prod && ctx.r.sinGeneracion);
      if (sinContrato && !yaMovido) { extra += `<div style="position:absolute;${rect([z.consumo[0] - 2, z.consumo[1] - 2, z.consumo[2] + 2, z.consumo[3] + 2], fondo)}"></div>`; z.bConsumo.forEach(id => ocultar.add(id)); }
      if (z.alm && !yaMovido) {
        if (sinBat) { extra += `<div style="position:absolute;${rect([z.alm[0] - 2, z.alm[1] - 2, z.alm[2] + 2, z.alm[3] + 2], fondo)}"></div>`; z.bAlm.forEach(id => ocultar.add(id)); }
        else if (sinContrato) {
          const dy = z.consumo[1] - z.alm[1], a = z.alm;
          extra += `<div style="position:absolute;${rect([a[0] - 2, a[1] - 2, a[2] + 2, a[3] + 2], fondo)}"></div>`;
          extra += `<div style="position:absolute;${rect([a[0], a[1] + dy, a[2], a[3] + dy], `background-image:url(${BASE}bg/${pg.bg});background-size:612pt 792pt;background-position:-${a[0]}pt -${a[1]}pt`)}"></div>`;
          z.bAlm.forEach(id => { mover[id] = dy; });
        }
      }
      const f0 = filtro;
      filtro = (b) => !ocultar.has(b.id) && (!f0 || f0(b));
      const blocks = TPL.paginas[tplKey].blocks;
      Object.keys(mover).forEach(id => { const b = blocks.find(x => x.id === id); if (b) { objCambios[id] = { y: b.y + mover[id], x: b.x + (moverX[id] || 0) }; } });
      // Título del consumo elegido en el cotizador
      const [idTit, idVal] = z.bConsumo || [];
      if (idTit && !ocultar.has(idTit) && ctx.v.consumoTipo !== "max") {
        const bt = blocks.find(x => x.id === idTit);
        if (ctx.v.consumoTipo === "prev") objCambios[idTit] = { text: ctx.v.consumoTit };
        else if (bt) {
          // Promedio: dos líneas a 11 pt, centradas en el globito, y el número baja un poco
          const g = z.consumo, ancho = g[2] - g[0];
          objCambios[idTit] = { text: `${ctx.v.consumoTit}\n(${ctx.v.consumoMeses} ${ctx.v.consumoMeses === 1 ? L("Mes", "Month") : L("Meses", "Months")})`, size: 11, lh: 12.4, x: g[0] + 6, w: ancho - 12, align: "center", y: g[1] + 3 + 11 };
          const bv = blocks.find(x => x.id === idVal);
          if (bv) objCambios[idVal] = Object.assign({ y: bv.y }, objCambios[idVal] || {}, { y: (objCambios[idVal] && objCambios[idVal].y || bv.y) + 6 });
        }
      }
    }
    // Sin contrato: se quita la palabra "Contrato" y la línea gris que la separa
    if (p.rol === "portada" && !String(ctx.v.contrato || "").trim()) {
      filtro = (b) => !(b.f && b.f.includes("{contrato}"));
      extra += `<div style="position:absolute;${rect([384.5, 533, 394.5, 608], "background:#333333")}"></div>`;
    }
    // Sin la página de la Ley 57-07: se quita el ROI y lo que menciona la ley; "Para alcanzar tu libertad energética" sube
    let cambios = Object.keys(objCambios).length ? objCambios : cambiosNotas;
    if (p.rol === "recupera" && sinLey(ctx) && (tplKey === "c5" || tplKey === "i5")) {
      filtro = (b) => !["p5b3", "p5b4", "p5b5"].includes(b.id);
      cambios = { p5b6: { x: 278.1, y: 349.8, size: 14.13 }, p5b7: { x: 278.1, y: 372.7, size: 23.54 } };
    }
    return `<div class="pp-page" data-id="${esc(p.id)}"><img class="pp-bg" src="${BASE}bg/${pg.bg}" alt="">${htmlTapar(pg.bg)}${extra}${bloquesPagina(tplKey, p.id, ctx, filtro, cambios)}</div>`;
  }
  // Posiciones de la hoja de notas en la preliminar (y = línea base, pt). Separación pareja entre notas.
  const NOTAS_PRE = {
    c14: { pagos: "p14b8", x: 30.05, yNueva: 487.71,
      y: { p14b1: 179.46, p14b2: 201.21, p14b3: 283.71, p14b4: 322.71, p14b5: 344.46, p14b6: 426.96, p14b7: 448.71 } },
    i12: { pagos: "p12b7", x: 27.87, yNueva: 434.62,
      y: { p12b1: 191.62, p12b2: 230.62, p12b3: 269.62, p12b4: 291.37, p12b5: 373.87, p12b6: 395.62 } },
    r10: { pagos: "p10b7", x: 27.87, yNueva: 434.62,
      y: { p10b1: 191.62, p10b2: 230.62, p10b3: 269.62, p10b4: 291.37, p10b5: 373.87, p10b6: 395.62 } }
  };
  // En inglés: las fichas que traen "Fichas técnicas" dibujado en el encabezado naranja.
  // Se busca el recuadro blanco del encabezado y se escribe "Datasheets" encima.
  async function taparFichaEN(img) {
    try {
      if (!img.complete) await new Promise(r => { img.onload = r; img.onerror = r; });
      const W = img.naturalWidth, H = img.naturalHeight; if (!W || !H) return;
      const alto = Math.min(H, Math.round(W * 0.3));
      const cv = document.createElement("canvas"); cv.width = W; cv.height = alto;
      const g = cv.getContext("2d"); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, W, alto).data;
      const blanco = (x, y) => { const i = (y * W + x) * 4; return d[i] > 225 && d[i + 1] > 225 && d[i + 2] > 225; };
      const naranja = (x, y) => { const i = (y * W + x) * 4; return d[i] > 220 && d[i + 1] > 130 && d[i + 1] < 205 && d[i + 2] < 90; };
      const lim = Math.round(W * 0.75);
      // Filas con mucho blanco dentro del encabezado naranja = líneas de arriba y abajo del recuadro
      const filas = [];
      for (let y = 0; y < alto; y++) {
        let n = 0, o = 0; for (let x = 0; x < W; x += 2) { if (naranja(x, y)) o++; if (x < lim && blanco(x, y)) n++; }
        if (o < W / 2 * 0.25 && n < 5) break;
        if (n > W / 2 * 0.15) filas.push(y);
      }
      if (filas.length < 2) return;
      const y0 = filas[0], y1 = filas[filas.length - 1]; if (y1 - y0 < W * 0.03) return;
      const ya = Math.round(y0 + (y1 - y0) * 0.25), yb = Math.round(y0 + (y1 - y0) * 0.75);
      let x0 = -1, x1 = -1;
      for (let x = 0; x < lim; x++) if (blanco(x, ya) && blanco(x, yb)) { x0 = x; break; }
      for (let x = lim; x > 0; x--) if (blanco(x, ya) && blanco(x, yb)) { x1 = x; break; }
      if (x0 < 0 || x1 <= x0) return;
      const k = 612 / W, m = (y1 - y0) * 0.14;
      const caja = [(x0 + m) * k, (y0 + m) * k, (x1 - m) * k, (y1 - m) * k], alt = caja[3] - caja[1];
      img.closest(".pp-page").insertAdjacentHTML("beforeend", `<div style="position:absolute;${rect(caja, "background:#ffab00")}"></div>
        <div style="position:absolute;left:${caja[0] + alt * 0.2}pt;top:${caja[1]}pt;height:${alt}pt;display:flex;align-items:center;font-family:Montserrat,sans-serif;font-weight:600;font-size:${Math.min(34, alt * 0.62)}pt;color:#fff;white-space:nowrap">Datasheets</div>`);
    } catch (e) { }
  }
  // En inglés: los títulos que vienen dibujados en el fondo se tapan y se escriben en inglés (no se editan)
  function htmlTapar(bg) {
    if (!EN_ON || !EN_TAPAR[bg]) return "";
    return EN_TAPAR[bg].map((c, i) => `<div style="position:absolute;${rect(c.r, `background:${c.img ? `url(${c.img}) 0 0/100% 100% no-repeat` : c.fondo};${c.radio ? `border-radius:${c.radio}pt;` : ""}`)}"></div>`
      + c.t.map((t, j) => htmlBloque(Object.assign({ id: `en${i}_${j}`, family: "Montserrat", align: t.align || "left", lh: t.size * 1.2, wFijo: t.w }, t), t.text, false, false, "tapa")
        .replace(/ contenteditable="plaintext-only" spellcheck="false"/, "")).join("")).join("");
  }

  // Filas de la descripción: ícono + barra naranja + texto, una debajo de otra
  function bloquesFilas(ctx) {
    const F = TPL.filasDesc, T = F.texto;
    let y = F.base[0];
    const out = [];
    ctx.filasDesc.forEach(f => {
      out.push({ k: f.k, y, b: { id: "fila_" + f.k, x: T.x - 2.2, y, w: 380, size: T.size, family: "Montserrat", weight: T.weight, color: T.color, align: "left", lh: T.size * 1.2, text: "", f: "→" + f.t, fa: "l" } });
      if (f.sub) out.push({ b: { id: "sub_" + f.k, x: T.x, y: y + T.sub.dy, w: 70, size: T.sub.size, family: "Montserrat", weight: T.sub.weight, color: T.sub.color, align: "left", lh: T.sub.size * 1.2, text: f.sub } });
      y += F.gap[f.k] || 52;
    });
    return out;
  }
  function filasDescripcion(ctx, pagId) {
    const F = TPL.filasDesc;
    const ed = ctx.doc.edits[pagId] || {};
    return bloquesFilas(ctx).map(x => {
      let h = "";
      if (x.k) { const ic = F.iconos[x.k]; h += `<img src="${BASE}desc/${x.k}.jpg" alt="" style="position:absolute;left:${ic.x}pt;top:${x.y + ic.y}pt;width:${ic.w}pt;height:${ic.h}pt">`; }
      const auto = !!x.b.f, def = auto ? x.b.f : x.b.text;
      const editado = Object.prototype.hasOwnProperty.call(ed, x.b.id);
      return h + htmlBloque(x.b, editado ? ed[x.b.id] : def, auto, editado, pagId);
    }).join("");
  }

  // Pone cada texto en su línea base exacta (como en la plantilla)
  const baseCache = new Map();
  function alinearBases(root) {
    root.querySelectorAll(".pp-t").forEach(el => {
      const key = el.style.fontFamily + el.style.fontWeight + el.style.fontSize + el.style.lineHeight;
      let base = baseCache.get(key);
      if (base === undefined) {
        const m = document.createElement("span");
        m.style.cssText = "display:inline-block;width:0;height:0;vertical-align:baseline";
        el.insertBefore(m, el.firstChild);
        base = m.offsetTop / (96 / 72);
        m.remove();
        baseCache.set(key, base);
      }
      el.style.top = (parseFloat(el.dataset.y) - base) + "pt";
    });
  }

  // ---------------------------------------------------------------------
  // Pantalla del generador
  // ---------------------------------------------------------------------
  function crearPantalla() {
    if ($("ppOverlay")) return;
    const css = document.createElement("style");
    css.textContent = `
#ppOverlay{position:fixed;inset:0;z-index:60;background:#e9ecf1;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;--pp-ease:cubic-bezier(.23,1,.32,1)}
@keyframes pp-abre{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
@keyframes pp-sube{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#ppOverlay.pp-anim{animation:pp-abre 260ms var(--pp-ease) both}
#ppPages.pp-cascada .pp-wrap{animation:pp-sube 320ms var(--pp-ease) both}
#ppPages.pp-cascada .pp-wrap:nth-child(2){animation-delay:40ms}#ppPages.pp-cascada .pp-wrap:nth-child(3){animation-delay:80ms}#ppPages.pp-cascada .pp-wrap:nth-child(n+4){animation-delay:120ms}
#ppOverlay .pp-top{background:#2b2b2b;box-shadow:inset 0 -2px 0 #ffab00;padding:10px 16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}
#ppOverlay .pp-top .pp-btn.light{background:rgba(255,255,255,.1);color:rgba(255,255,255,.88)}
@media (hover:hover) and (pointer:fine){#ppOverlay .pp-top .pp-btn.light:hover{background:rgba(255,255,255,.16)}}
#ppOverlay .pp-body{flex:1;display:flex;min-height:0}
#ppSide{width:330px;flex-shrink:0;background:#fff;border-right:1px solid #e2e8f0;overflow-y:auto;padding:14px 16px 40px}
#ppPages{flex:1;overflow:auto;padding:24px 12px 80px}
.pp-wrap{margin:0 auto 22px;position:relative}
.pp-page{position:absolute;left:0;top:0;width:612pt;height:792pt;overflow:hidden;background:#fff;transform-origin:0 0;box-shadow:0 4px 24px rgba(15,23,42,.14)}
.pp-page .pp-bg{position:absolute;left:0;top:0;width:612pt;height:792pt;display:block}
.pp-marca{position:absolute;left:50%;top:50%;z-index:30;pointer-events:none;transform:translate(-50%,-50%) rotate(-38deg);font-family:Montserrat,Inter,sans-serif;font-weight:900;font-size:92pt;letter-spacing:.05em;white-space:nowrap;color:rgba(140,140,140,.17)}
.pp-pre .pp-t{cursor:default}
.pp-pre-info{font-size:12.5px;color:#475569;line-height:1.5}.pp-pre-info>b{display:block;font-size:14px;color:#0f172a;margin-bottom:6px}.pp-pre-info p{margin:0 0 10px}
.pp-pre-lista{display:flex;flex-direction:column;gap:6px;margin-top:6px}.pp-pre-lista span{display:flex;align-items:center;gap:8px;font-weight:600;color:#1f2937}
.pp-pre-lista i{font-style:normal;width:20px;height:20px;border-radius:6px;background:#ffab00;color:#2b2b2b;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center}
.pp-page .pp-bg[style*="height:80pt"]{height:80pt}
.pp-t[data-pag="tapa"]{pointer-events:none;cursor:default}
.pp-idioma{display:flex;align-items:center;gap:4px;margin:2px 0 14px;padding:3px;border-radius:10px;background:#f1f5f9;border:1px solid #e2e8f0;font-size:11.5px}
.pp-idioma span{padding:0 8px;color:#64748b;font-weight:600}
.pp-idioma button{flex:1;border:0;background:none;padding:6px 8px;border-radius:7px;font-weight:600;color:#64748b;cursor:pointer;transition:background-color 150ms var(--pp-ease),color 150ms var(--pp-ease)}
.pp-idioma button.on{background:#fff;color:#0f172a;box-shadow:0 1px 2px rgba(15,23,42,.12)}
.pp-t{position:absolute;outline:none;border-radius:2px;cursor:text;min-width:4pt;-webkit-font-smoothing:antialiased;font-kerning:normal;transition:box-shadow 140ms var(--pp-ease)}
@media (hover:hover) and (pointer:fine){.pp-t:hover{box-shadow:0 0 0 1px rgba(249,115,22,.55)}}
.pp-t:focus{box-shadow:0 0 0 1.5px #f97316;background:rgba(255,255,255,.08)}
.pp-t.pp-ed{box-shadow:0 0 0 1px rgba(249,115,22,.0);background-image:linear-gradient(90deg,rgba(249,115,22,.9) 50%,transparent 50%);background-size:6px 1.5px;background-repeat:repeat-x;background-position:0 100%}
.pp-falta{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:14pt}
.pp-sec{border-top:1px solid #f1f5f9;padding-top:12px;margin-top:12px}
.pp-sec h4{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#334155;margin-bottom:8px}
.pp-in{width:100%;padding:6px 9px;font-size:13px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;outline:none}
.pp-in{transition:border-color 150ms var(--pp-ease),box-shadow 150ms var(--pp-ease),background-color 150ms var(--pp-ease)}
.pp-in:focus{border-color:#fb923c;background:#fff;box-shadow:0 0 0 3px rgba(249,115,22,.14)}
.pp-lab{display:block;font-size:11px;font-weight:500;color:#475569;margin-bottom:8px}
.pp-row{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:8px;font-size:12px;color:#334155;cursor:pointer}
.pp-row{transition:background-color 140ms var(--pp-ease)}
@media (hover:hover) and (pointer:fine){.pp-row:hover{background:#f8fafc}}
.pp-row input{accent-color:#ffab00;width:15px;height:15px;flex-shrink:0}
.pp-row.off{color:#94a3b8}
.pp-row>span:not(.pp-nota):not(.pp-mover){flex:1;min-width:0}
.pp-asa{color:#cbd5e1;font-size:11px;letter-spacing:-2px;cursor:grab;flex-shrink:0;width:10px;user-select:none}
.pp-arrastra.arrastrando{opacity:.45}
.pp-arrastra.destino{box-shadow:inset 0 2px 0 #ffab00;background:#fffaf0}
@media (hover:hover) and (pointer:fine){.pp-arrastra:hover .pp-asa{color:#94a3b8}}
.pp-row .pp-sub{display:block;font-size:10.5px;color:#94a3b8;font-weight:400;margin-top:1px}
.pp-row-ficha span small{display:block;font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#d98a00}
.pp-row-ficha span em{font-style:normal;color:#94a3b8;font-size:11px}
.pp-mover{display:inline-flex;gap:2px;margin-left:auto;flex-shrink:0;opacity:.55;transition:opacity 140ms var(--pp-ease)}
.pp-row:hover .pp-mover,.pp-row:focus-within .pp-mover{opacity:1}
.pp-mover button{width:22px;height:22px;border:1px solid #e2e8f0;background:#fff;border-radius:6px;font-size:12px;line-height:1;color:#475569;cursor:pointer;transition:transform 120ms var(--pp-ease),background-color 140ms var(--pp-ease)}
.pp-mover button:active{transform:scale(.94)}
.pp-mover button:disabled{opacity:.3;cursor:default}
@media (hover:hover) and (pointer:fine){.pp-mover button:not(:disabled):hover{background:#fff7e6;border-color:#ffcf4d}}
@media (hover:none){.pp-mover{opacity:1}}
.pp-nota{font-size:10px;color:#94a3b8;margin-left:auto;text-align:right}
#ppOverlay.pp-solo #ppSide,#ppOverlay.pp-solo #ppGuardarProp,#ppOverlay.pp-solo #ppTool{display:none!important}
#ppOverlay.pp-solo .pp-t{cursor:default}
.pp-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:9px;font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer;border:0;transition:background-color 150ms var(--pp-ease),transform 160ms var(--pp-ease),box-shadow 150ms var(--pp-ease);-webkit-tap-highlight-color:transparent}
.pp-btn:active{transform:scale(.97)}
.pp-btn.dark{background:#0f172a;color:#fff}
.pp-btn.orange{background:#ffab00;color:#2b2b2b;font-weight:700;box-shadow:0 1px 2px rgba(199,125,0,.25),inset 0 1px 0 rgba(255,255,255,.25)}
.pp-btn.light{background:#f1f5f9;color:#334155}
@media (hover:hover) and (pointer:fine){.pp-btn.dark:hover{background:#1e293b}.pp-btn.orange:hover{background:#ffbd1f}.pp-btn.light:hover{background:#e2e8f0}}
.pp-link{font-size:11px;font-weight:600;color:#ea580c;cursor:pointer;background:none;border:0;padding:0}
.pp-thumbs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pp-thumb{position:relative;border-radius:8px;overflow:hidden;border:2px solid #e2e8f0;cursor:pointer;aspect-ratio:16/10;background:#f1f5f9;transition:border-color 150ms var(--pp-ease),transform 160ms var(--pp-ease)}
.pp-thumb:active{transform:scale(.97)}
.pp-thumb .ck{transition:background-color 150ms var(--pp-ease),border-color 150ms var(--pp-ease)}
.pp-thumb.sel{border-color:#ffab00}
.pp-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.pp-thumb .ck{position:absolute;top:4px;left:4px;width:18px;height:18px;border-radius:5px;background:#fff;border:1.5px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff}
.pp-thumb.sel .ck{background:#ffab00;border-color:#ffab00}
.pp-thumb .del{position:absolute;top:3px;right:5px;color:#fff;font-weight:700;text-shadow:0 0 3px #000;font-size:14px}
@keyframes pp-tool{from{opacity:0;transform:translateY(4px) scale(.96)}to{opacity:1;transform:none}}
#ppTool{animation:pp-tool 160ms var(--pp-ease) both;transform-origin:bottom left}
#ppTool{position:fixed;z-index:70;display:none;gap:6px;background:#0f172a;color:#fff;border-radius:8px;padding:5px 8px;font-size:11px;box-shadow:0 6px 18px rgba(0,0,0,.2)}
#ppTool button{color:#fff;font-weight:600;background:none;border:0;cursor:pointer;font-size:11px}
#ppTool span{color:#94a3b8}
#ppTool{align-items:center}
#ppTool .pp-tot{display:none;align-items:center;gap:2px}#ppTool.total .pp-tot{display:inline-flex}#ppTool.total .pp-simple{display:none}
#ppTool.total{gap:2px;padding:4px;border-radius:10px}
#ppTool.total button{border-radius:7px;padding:5px 8px;transition:background-color 120ms var(--pp-ease),transform 120ms var(--pp-ease)}
#ppTool button:active{transform:scale(.95)}
@media (hover:hover) and (pointer:fine){#ppTool.total button:hover{background:rgba(255,255,255,.12)}}
#ppTool button.on{background:#ffab00;color:#0f172a}
#ppTool .fs{min-width:44px;text-align:center;color:#cbd5e1;font-variant-numeric:tabular-nums}
#ppTool .sep{width:1px;height:18px;background:rgba(255,255,255,.18);margin:0 4px}
#ppTool .col{padding:5px}#ppTool .col span{display:block;width:14px;height:14px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}
#ppTool .col.on{background:rgba(255,255,255,.18)}#ppTool .col.on span{box-shadow:0 0 0 2px #ffab00}
#ppPages.pp-moviendo .pp-t{cursor:grab;user-select:none;touch-action:none;box-shadow:0 0 0 1px rgba(249,115,22,.35)}
#ppPages.pp-moviendo .pp-t.pp-sel{box-shadow:0 0 0 1.5px #f97316}
#ppPages.pp-moviendo .pp-t.pp-arrastrando{cursor:grabbing;box-shadow:0 0 0 1.5px #f97316,0 8px 20px -8px rgba(0,0,0,.35)}
#ppOverlay.pp-total .pp-t{cursor:text}
@media (hover:hover) and (pointer:fine){#ppOverlay.pp-total #ppPages:not(.pp-moviendo) .pp-t:hover{box-shadow:0 0 0 1px rgba(255,171,0,.55)}}
#ppOverlay .pp-top #ppEditTotal.on{background:#ffab00;color:#1f1f1f;border-color:#ffab00}
@media (prefers-reduced-motion:reduce){#ppTool{animation:none}#ppTool button:active{transform:none}}
html[data-tema="oscuro"] .pp-mover button{background:#262626;border-color:#383838;color:#cfcfcb}
@media (hover:hover) and (pointer:fine){html[data-tema="oscuro"] .pp-row:hover{background:#232323}}
.pp-row-ficha span{overflow:hidden}.pp-row>span:not(.pp-nota):not(.pp-mover){overflow-wrap:anywhere}
#ppCargando{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:13px}
@media (max-width:900px){
  #ppOverlay .pp-body{flex-direction:column;overflow-y:auto}
  #ppSide{width:auto;border-right:0;border-bottom:1px solid #e2e8f0;overflow:visible;padding-bottom:16px}
  #ppSide.cerrado .pp-cuerpo{display:none}
  #ppPages{overflow:visible;padding:14px 8px 60px}
}
@media (min-width:901px){ #ppSideToggle{display:none} .pp-sm{display:none} }
@media (prefers-reduced-motion:reduce){#ppOverlay *,#ppOverlay{animation-duration:1ms!important;animation-delay:0ms!important;transition-duration:1ms!important}.pp-btn:active,.pp-thumb:active{transform:none}}
@media (max-width:900px){ .pp-lg,#ppSub{display:none} }
@media print{
  @page propuesta{size:letter;margin:0}
  body.pp-abierto{background:#fff!important;height:auto!important;overflow:visible!important;min-height:0!important;display:block!important}
  body.pp-abierto>*:not(#ppOverlay){display:none!important}
  body.pp-abierto #ppOverlay{position:static!important;display:block!important;background:#fff!important}
  body.pp-abierto #ppOverlay .pp-top,body.pp-abierto #ppSide,body.pp-abierto #ppTool{display:none!important}
  body.pp-abierto #ppOverlay .pp-body{display:block!important}
  body.pp-abierto #ppPages{padding:0!important;overflow:visible!important}
  body.pp-abierto .pp-wrap{page:propuesta;width:612pt!important;height:792pt!important;margin:0!important;overflow:hidden;break-after:page;page-break-after:always}
  body.pp-abierto .pp-wrap:last-child{break-after:auto;page-break-after:auto}
  body.pp-abierto .pp-page{position:relative!important;transform:none!important;box-shadow:none!important}
  body.pp-abierto .pp-t{box-shadow:none!important;background:none!important}
  body.pp-abierto .pp-page,body.pp-abierto .pp-page *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;
    document.head.appendChild(css);
    const div = document.createElement("div");
    div.id = "ppOverlay";
    div.style.display = "none";
    div.innerHTML = `
      <div class="pp-top">
        <button type="button" class="pp-btn light" onclick="FEGPropuesta.cerrar()">← Volver</button>
        <div class="feg-logo pp-lg" style="width:112px;height:32px;flex-shrink:0" aria-hidden="true"></div>
        <div style="min-width:0;flex:1">
          <div id="ppTitulo" style="font-size:14px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Propuesta</div>
          <div id="ppSub" style="font-size:11px;color:rgba(255,255,255,.55)">Toca cualquier texto de la propuesta para cambiarlo</div>
        </div>
        <button type="button" id="ppEditTotal" class="pp-btn light" aria-pressed="false" onclick="FEGPropuesta.edicionTotal()" title="Edición total: tamaño, negrita, color y mover textos (Ctrl+E)">✎ <span class="pp-lg">Editar todo</span><span class="pp-sm">Editar</span></button>
        <button type="button" id="ppGuardarProp" class="pp-btn light" style="display:none" onclick="FEGPropuesta.guardarPropuesta()" title="Guarda la propuesta y le sale al vendedor en Propuestas guardadas">✓ <span class="pp-lg">Guardar propuesta</span><span class="pp-sm">Guardar</span></button>
        <button type="button" class="pp-btn orange" onclick="FEGPropuesta.imprimir()">⬇ <span class="pp-lg">Descargar PDF</span><span class="pp-sm">PDF</span></button>
      </div>
      <div class="pp-body">
        <aside id="ppSide" class="cerrado">
          <button type="button" id="ppSideToggle" class="pp-btn light" style="width:100%" onclick="this.parentElement.classList.toggle('cerrado')">⚙ Datos, páginas, fichas y fotos</button>
          <div class="pp-cuerpo" id="ppSideBody"></div>
        </aside>
        <div id="ppPages"></div>
      </div>
      <div id="ppTool">
        <span class="pp-simple">Texto cambiado a mano</span>
        <span class="pp-tot"><button type="button" data-a="menos" title="Letra más pequeña">A−</button><span id="ppToolFs" class="fs">—</span><button type="button" data-a="mas" title="Letra más grande">A+</button>
        <i class="sep"></i><button type="button" data-a="neg" id="ppToolNeg" title="Negrita"><b>B</b></button>
        <i class="sep"></i>${[["#ffab00", "Naranja"], ["#2b2b2b", "Negro"], ["#6b6b6b", "Gris"], ["#ffffff", "Blanco"]].map(([c, t]) => `<button type="button" class="col" data-a="color" data-c="${c}" title="${t}"><span style="background:${c}"></span></button>`).join("")}
        <i class="sep"></i><button type="button" data-a="mover" id="ppToolMov" title="Mover textos (arrastrar; flechas del teclado para afinar)">✥ Mover</button><i class="sep"></i></span>
        <button type="button" id="ppToolBtn" data-a="orig" title="Volver este texto a como estaba">↺ <span class="pp-simple">Volver al automático</span><span class="pp-tot">Original</span></button></div>`;
    document.body.appendChild(div);

    // Guardar lo que se escribe en la propuesta
    const pages = $("ppPages");
    pages.addEventListener("focusin", (e) => { const el = e.target.closest(".pp-t"); if (el) { bloqueActivo = el; mostrarTool(el); } });
    pages.addEventListener("input", (e) => { const el = e.target.closest(".pp-t"); if (el) { el.classList.add("pp-ed"); mostrarTool(el); } });
    pages.addEventListener("focusout", (e) => { const el = e.target.closest(".pp-t"); if (el) { guardarBloque(el); setTimeout(() => { if (document.activeElement !== el && !$("ppTool").matches(":hover") && !moverTextos) $("ppTool").style.display = "none"; }, 150); } });
    pages.addEventListener("keydown", (e) => { if (e.key === "Escape" && e.target.closest(".pp-t")) e.target.blur(); });
    pages.addEventListener("paste", (e) => {
      const el = e.target.closest(".pp-t"); if (!el) return;
      e.preventDefault();
      const t = (e.clipboardData || window.clipboardData).getData("text/plain");
      document.execCommand("insertText", false, t);
    });
    pages.addEventListener("scroll", () => { if (bloqueActivo && document.activeElement === bloqueActivo) mostrarTool(bloqueActivo); });
    $("ppTool").addEventListener("mousedown", (e) => e.preventDefault());   // no le quita el foco al texto
    $("ppTool").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-a]"); if (!b) return;
      if (b.dataset.a === "orig" && !modoTotal) { if (bloqueActivo) restaurarBloque(bloqueActivo); return; }
      accionTool(b.dataset.a, b);
    });
    // Mover textos: arrastrar con el ratón o el dedo (solo transform, para que sea fluido)
    let arr = null;
    pages.addEventListener("pointerdown", (e) => {
      if (!moverTextos) return;
      const el = e.target.closest(".pp-t"); if (!el || !el.dataset.pag) return;
      e.preventDefault();
      const pg = el.closest(".pp-page"), esc0 = pg.getBoundingClientRect().width / (612 * 96 / 72);
      arr = { el, sx: e.clientX, sy: e.clientY, dx: parseFloat(el.dataset.dx) || 0, dy: parseFloat(el.dataset.dy) || 0, k: esc0 * 96 / 72 };
      el.setPointerCapture(e.pointerId); el.classList.add("pp-arrastrando");
      pages.querySelectorAll(".pp-t.pp-sel").forEach(x => x.classList.remove("pp-sel")); el.classList.add("pp-sel");
      bloqueActivo = el; mostrarTool(el);
    });
    pages.addEventListener("pointermove", (e) => {
      if (!arr || e.pointerId === undefined) return;
      const dx = arr.dx + (e.clientX - arr.sx) / arr.k, dy = arr.dy + (e.clientY - arr.sy) / arr.k;
      arr.el.style.transform = `translate(${dx.toFixed(1)}pt,${dy.toFixed(1)}pt)`; arr.ndx = dx; arr.ndy = dy;
    });
    const soltar = () => {
      if (!arr) return; const a = arr; arr = null; a.el.classList.remove("pp-arrastrando");
      if (a.ndx === undefined) return;
      guardarPos(a.el, Math.round(a.ndx * 2) / 2, Math.round(a.ndy * 2) / 2);
      mostrarTool(a.el);
    };
    pages.addEventListener("pointerup", soltar); pages.addEventListener("pointercancel", soltar);
    document.addEventListener("keydown", (e) => {
      if ($("ppOverlay").style.display === "none") return;
      // Ctrl+E (Cmd+E en Mac): activa o quita la edición total
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && (e.key === "e" || e.key === "E")) { e.preventDefault(); edicionTotal(); return; }
      if (!moverTextos) return;
      const el = pages.querySelector(".pp-t.pp-sel"); if (!el) return;
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
      e.preventDefault(); const k = e.shiftKey ? 5 : 1;
      guardarPos(el, (parseFloat(el.dataset.dx) || 0) + d[0] * k, (parseFloat(el.dataset.dy) || 0) + d[1] * k);
    });
    // En modo mover, al tocar fuera de un texto se esconde la barra
    document.addEventListener("pointerdown", (e) => { if (moverTextos && !e.target.closest(".pp-t") && !e.target.closest("#ppTool")) { $("ppTool").style.display = "none"; document.querySelectorAll("#ppPages .pp-t.pp-sel").forEach(x => x.classList.remove("pp-sel")); } });
    window.addEventListener("resize", () => { if ($("ppOverlay").style.display !== "none") escalar(); });
    window.addEventListener("beforeprint", () => { if ($("ppOverlay").style.display !== "none") document.querySelectorAll(".pp-t:focus").forEach(el => el.blur()); });
  }

  function mostrarTool(el) {
    const t = $("ppTool");
    t.classList.toggle("total", modoTotal);
    if (!el || (estado && estado.soloVer) || (!modoTotal && !el.classList.contains("pp-ed"))) { t.style.display = "none"; return; }
    const r = el.getBoundingClientRect();
    t.style.display = "flex";
    const w = t.offsetWidth || (modoTotal ? 420 : 260);
    t.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + "px";
    t.style.top = (r.top > 52 ? r.top - (modoTotal ? 42 : 34) : r.bottom + 8) + "px";
    if (!modoTotal) return;
    $("ppToolFs").textContent = Math.round(parseFloat(el.style.fontSize) * 10) / 10 + " pt";
    $("ppToolNeg").classList.toggle("on", Number(el.style.fontWeight) >= 700);
    $("ppToolMov").classList.toggle("on", moverTextos);
    t.querySelectorAll(".col").forEach(b => b.classList.toggle("on", el.style.color.replace(/\s/g, "") === hexRgb(b.dataset.c)));
  }
  const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return `rgb(${n >> 16},${(n >> 8) & 255},${n & 255})`; };
  function edicionTotal(on) {
    if (!estado || estado.soloVer) return;
    if (typeof window.esAdminCRM === "function" && !window.esAdminCRM()) { if (typeof showToast === "function") showToast("La edición total es solo para administradores", "info"); return; }
    modoTotal = on === undefined ? !modoTotal : !!on;
    if (!modoTotal && moverTextos) { moverTextos = false; activarMover(false); }
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    $("ppTool").style.display = "none";
    const b = $("ppEditTotal"); if (b) { b.classList.toggle("on", modoTotal); b.setAttribute("aria-pressed", modoTotal); }
    if (typeof showToast === "function") showToast(modoTotal ? "Edición total activada (Ctrl+E para salir)" : "Edición total desactivada", "info");
    dibujar();
  }
  // Cambia tamaño, negrita o color del texto marcado y lo guarda en la opción
  function estiloBloque(el, cambio) {
    const pag = el.dataset.pag, b = el.dataset.b, fs0 = parseFloat(el.dataset.fs0);
    let cur = null;
    cambiarDoc(doc => {
      doc.est = doc.est || {}; doc.est[pag] = doc.est[pag] || {};
      const e = Object.assign({}, doc.est[pag][b] || {});
      cambio(e, fs0);
      if (e.fs && Math.abs(e.fs - fs0) < 0.05) delete e.fs;
      if (e.fw && String(e.fw) === el.dataset.fw0) delete e.fw;
      if (e.c && e.c.toLowerCase() === (el.dataset.c0 || "").toLowerCase()) delete e.c;
      if (Object.keys(e).length) doc.est[pag][b] = e; else delete doc.est[pag][b];
      cur = e;
    });
    if (!cur) return;
    estDoc[pag] = estDoc[pag] || {}; if (Object.keys(cur).length) estDoc[pag][b] = cur; else delete estDoc[pag][b];
    const fs = cur.fs || fs0;   // se aplica en pantalla sin redibujar todo
    el.style.fontSize = fs + "pt"; el.style.lineHeight = (fs * parseFloat(el.dataset.lhr || 1.2)).toFixed(2) + "pt";
    el.style.fontWeight = cur.fw || el.dataset.fw0; el.style.color = cur.c || el.dataset.c0;
    alinearBases(el.closest(".pp-page") || $("ppPages"));
    mostrarTool(el);
  }
  function accionTool(a, btn) {
    if (a === "mover") { mover(); return; }
    const el = bloqueActivo; if (!el || !el.isConnected) return;
    if (a === "mas" || a === "menos") estiloBloque(el, (e, fs0) => { const cur = e.fs || parseFloat(el.style.fontSize) || fs0; e.fs = Math.max(5, Math.min(120, Math.round((cur * (a === "mas" ? 1.08 : 1 / 1.08)) * 10) / 10)); });
    else if (a === "neg") estiloBloque(el, (e) => { e.fw = Number(el.style.fontWeight) >= 700 ? 400 : 800; });
    else if (a === "color") estiloBloque(el, (e) => { e.c = btn.dataset.c; });
    else if (a === "orig") restaurarTodoBloque(el);
  }
  function restaurarTodoBloque(el) {
    const pag = el.dataset.pag, b = el.dataset.b;
    cambiarDoc(doc => { if (doc.est && doc.est[pag]) delete doc.est[pag][b]; if (doc.mov && doc.mov[pag]) delete doc.mov[pag][b]; });
    if (estDoc[pag]) delete estDoc[pag][b];
    if (movDoc[pag]) delete movDoc[pag][b];
    if (el.classList.contains("pp-ed")) restaurarBloque(el);
    $("ppTool").style.display = "none";
    dibujar();
  }

  function textoDeBloque(el) { return (el.innerText || "").replace(/ /g, " ").replace(/\n$/, ""); }
  function defaultDeBloque(pagId, bId) {
    const ctx = ultimoCtx; if (!ctx) return null;
    let tplKey;
    if (pagId.startsWith("ficha:")) tplKey = "c15";
    else { const p = (ctx.paginas || []).find(x => x.id === pagId); tplKey = p && p.key; }
    let b = tplKey && TPL.paginas[tplKey].blocks.find(x => x.id === bId);
    if (b) b = bloqueIdioma(tplKey, b);
    if (!b && tplKey === "d1") { const x = bloquesFilas(ctx).find(z => z.b.id === bId); b = x && x.b; }
    if (!b) return null;
    return b.f ? textoAuto(b, ctx.v) : b.text;
  }

  // Cambios en la propuesta guardada (opción actual)
  function cambiarDoc(fn) {
    const list = readQuotes();
    const prop = list.find(p => p.id === estado.propId);
    const opt = prop && prop.options.find(o => o.id === estado.optId);
    if (!opt) return;
    opt.doc = Object.assign({ pag: {}, edits: {}, fichas: {}, galeria: null }, opt.doc || {});
    fn(opt.doc, prop);
    opt.updatedAt = new Date().toISOString();
    writeQuotes(list);
  }
  function cambiarDatos(fn) {
    const list = readQuotes();
    const prop = list.find(p => p.id === estado.propId);
    if (!prop) return;
    prop.datos = Object.assign({}, prop.datos || {});
    fn(prop.datos);
    writeQuotes(list);
  }

  function guardarBloque(el) {
    const pagId = el.dataset.pag, bId = el.dataset.b;
    const def = defaultDeBloque(pagId, bId);
    const txt = textoDeBloque(el);
    const igual = def !== null && txt === def;
    el.classList.toggle("pp-ed", !igual);
    const clave = ultimoCtx && ultimoCtx.en ? "editsEn" : "edits";   // cada idioma guarda sus propios cambios
    cambiarDoc((doc) => {
      const E = doc[clave] = doc[clave] || {};
      E[pagId] = E[pagId] || {};
      if (igual) { delete E[pagId][bId]; if (!Object.keys(E[pagId]).length) delete E[pagId]; }
      else E[pagId][bId] = txt;
    });
    if (ultimoCtx) { ultimoCtx.doc.edits[pagId] = ultimoCtx.doc.edits[pagId] || {}; if (igual) delete ultimoCtx.doc.edits[pagId][bId]; else ultimoCtx.doc.edits[pagId][bId] = txt; }
    contarEditados();
  }
  function restaurarBloque(el) {
    const def = defaultDeBloque(el.dataset.pag, el.dataset.b);
    if (def === null) return;
    el.textContent = def;
    el.classList.remove("pp-ed");
    $("ppTool").style.display = "none";
    guardarBloque(el);
    el.blur();
  }
  function contarEditados() {
    const n = document.querySelectorAll("#ppPages .pp-t.pp-ed").length;
    const box = $("ppEditCount");
    if (box) box.innerHTML = n ? `${n} texto${n === 1 ? "" : "s"} cambiado${n === 1 ? "" : "s"} a mano (subrayado naranja). <button type="button" class="pp-link" onclick="FEGPropuesta.restaurarTodo()">Volver todos al automático</button>` : "Ningún texto cambiado a mano.";
  }

  function escalar() {
    const cont = $("ppPages");
    const W = 612 * 96 / 72, H = 792 * 96 / 72;
    const disp = cont.clientWidth - 24;
    const s = Math.min(1, disp / W);
    cont.querySelectorAll(".pp-wrap").forEach(w => {
      w.style.width = W * s + "px"; w.style.height = H * s + "px";
      const p = w.firstElementChild; if (p) p.style.transform = s < 1 ? `scale(${s})` : "";
    });
  }

  // ---------------------------------------------------------------------
  // Panel lateral
  // ---------------------------------------------------------------------
  function htmlLateralPre(ctx) {
    return `${htmlIdioma(ctx)}<div class="pp-pre-info"><b>Propuesta preliminar</b>
      <p>Versión corta de la propuesta para presentarle al cliente, con el mismo estilo de la propuesta completa. Incluye la hoja de notas y las fichas técnicas de los equipos. Cada página lleva la marca <b>PRELIMINAR</b>.</p>
      <p>Los números salen de la cotización. Si cambias algo en la cotización, vuelve a abrirla.</p>
      <div class="pp-pre-lista">${ctx.paginas.filter(p => p.on).map((p, i) => `<span><i>${i + 1}</i>${esc(p.nombre)}</span>`).join("")}</div></div>`;
  }
  function htmlLateral(ctx) {
    const d = ctx.datos;
    const pags = ctx.paginas;
    const bl = bloques(pags), nB = bl.length;
    const flechas = (b, i) => `<span class="pp-mover"><button type="button" title="Subir" ${i === 0 ? "disabled" : ""} onclick="event.preventDefault();event.stopPropagation();FEGPropuesta.moverPagina('${esc(b.id)}', -1)">↑</button><button type="button" title="Bajar" ${i === nB - 1 ? "disabled" : ""} onclick="event.preventDefault();event.stopPropagation();FEGPropuesta.moverPagina('${esc(b.id)}', 1)">↓</button></span>`;
    const filasPag = bl.map((b, i) => {
      const p = b.pags[0];
      if (p.rol === "fichas") return `<label class="pp-row pp-row-ficha"><input type="checkbox" checked onchange="FEGPropuesta.toggleFicha('${esc(p.ficha.id)}', this.checked)">
        <span><small>Ficha técnica</small>${esc(p.ficha.nombre)}${b.pags.length > 1 ? ` <em>(${b.pags.length} hojas)</em>` : ""}</span>${flechas(b, i)}</label>`;
      return `<label class="pp-row ${p.vacia ? "off" : ""}"><input type="checkbox" ${p.on ? "checked" : ""} ${p.vacia ? "disabled" : ""} onchange="FEGPropuesta.togglePagina('${esc(p.id)}', this.checked)">
        <span>${esc(p.nombre)}${p.nota ? `<small class="pp-sub">${esc(p.nota)}</small>` : ""}</span>${flechas(b, i)}</label>`;
    }).join("");
    const opcFichas = bl.filter(b => b.pags[0].rol !== "fichas").map(b => `<option value="${esc(b.id)}">${esc(b.pags[0].nombre)}</option>`).join("");
    const hayFichas = bl.some(b => b.pags[0].rol === "fichas");
    const fichas = fichasOrdenadas();
    const filasFicha = fichas.map((f, i) => {
      const on = fichaElegida(f, ctx), auto = fichaAuto(f, ctx);
      return `<label class="pp-row pp-arrastra" draggable="true" data-ficha="${esc(f.id)}" ondragstart="FEGPropuesta.arrastre(event, 'ini')" ondragover="FEGPropuesta.arrastre(event, 'sobre')" ondragleave="FEGPropuesta.arrastre(event, 'sale')" ondrop="FEGPropuesta.arrastre(event, 'suelta')" ondragend="FEGPropuesta.arrastre(event, 'fin')">
        <span class="pp-asa" title="Arrastra para mover">⋮⋮</span><input type="checkbox" ${on ? "checked" : ""} onchange="FEGPropuesta.toggleFicha('${esc(f.id)}', this.checked)">
        <span>${esc(f.nombre)}${auto ? `<small class="pp-sub">según equipos</small>` : ""}</span>
        <span class="pp-mover"><button type="button" title="Subir" ${i === 0 ? "disabled" : ""} onclick="event.preventDefault();event.stopPropagation();FEGPropuesta.moverFicha('${esc(f.id)}', -1)">↑</button><button type="button" title="Bajar" ${i === fichas.length - 1 ? "disabled" : ""} onclick="event.preventDefault();event.stopPropagation();FEGPropuesta.moverFicha('${esc(f.id)}', 1)">↓</button></span></label>`;
    }).join("");
    const fotosSel = galeriaElegida(ctx);
    const thumbs = settings.galeria.map(g => {
      const sel = fotosSel.includes(g.id);
      const src = esPropia(g) ? "" : `${BASE}galeria/${g.id}.jpg`;
      return `<div class="pp-thumb ${sel ? "sel" : ""}" onclick="FEGPropuesta.toggleFoto('${esc(g.id)}')" title="${esc(g.nombre)}">
        <img data-foto="${esc(g.id)}" ${src ? `src="${src}"` : ""} alt=""><span class="ck">${sel ? "✓" : ""}</span>
        ${esPropia(g) ? `<span class="del" onclick="event.stopPropagation();FEGPropuesta.borrarFoto('${esc(g.id)}')" title="Borrar foto">×</span>` : ""}</div>`;
    }).join("");
    return `${htmlIdioma(ctx)}
      <div class="pp-sec" style="border:0;margin:0;padding-top:4px">
        <h4>Datos del cliente</h4>
        <label class="pp-lab">Tipo de propuesta<select class="pp-in" onchange="FEGPropuesta.setDato('tipo', this.value)">
          <option value="" ${d.tipo !== "comercial" ? "selected" : ""}>Residencial</option>
          <option value="comercial" ${d.tipo === "comercial" ? "selected" : ""}>Comercial / industrial</option></select></label>
        ${d.tipo === "comercial" ? `<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:10px 10px 2px;margin-bottom:10px">
          <label class="pp-lab">Vendedor<input class="pp-in" value="${esc(d.vendedor || "")}" placeholder="Nombre del vendedor" onchange="FEGPropuesta.setDato('vendedor', this.value)"></label>
          <label class="pp-lab">Tarifa<input class="pp-in" value="${esc(d.tarifa || "")}" placeholder="BTD" onchange="FEGPropuesta.setDato('tarifa', this.value)"></label>
          <div style="display:flex;gap:8px">
            <label class="pp-lab" style="flex:1">Energía (RD$ por kWh)<input class="pp-in" value="${esc(d.tarEnergia || "")}" placeholder="9.83" onchange="FEGPropuesta.setDato('tarEnergia', this.value)"></label>
            <label class="pp-lab" style="flex:1">Potencia (RD$ por kW)<input class="pp-in" value="${esc(d.tarPotencia || "")}" placeholder="10.560" onchange="FEGPropuesta.setDato('tarPotencia', this.value)"></label>
          </div></div>` : ""}
        <label class="pp-lab">${esc(ctx.v.consumoTit)} (kWh)<input class="pp-in" inputmode="decimal" value="${esc(ctx.opt.consumo !== undefined ? ctx.opt.consumo : (d.consumo || ""))}" placeholder="Ej. 1773" onchange="FEGPropuesta.setDato('consumo', this.value)"></label>
        <div style="display:flex;gap:8px">
          <label class="pp-lab" style="flex:1">Título del consumo<select class="pp-in" onchange="FEGPropuesta.setDato('consumoTit', this.value)">${[["max", "Consumo máximo mensual"], ["prom", "Promedio de consumo mensual"], ["prev", "Consumo previsto"]].map(([k, t]) => `<option value="${k}"${ctx.v.consumoTipo === k ? " selected" : ""}>${t}</option>`).join("")}</select></label>
          ${ctx.v.consumoTipo === "prom" ? `<label class="pp-lab" style="width:70px">Meses<input class="pp-in" type="number" min="1" max="36" value="${ctx.v.consumoMeses}" onchange="FEGPropuesta.setDato('consumoMeses', this.value)"></label>` : ""}
        </div>
        <label class="pp-lab">Ubicación<input class="pp-in" value="${esc(d.ubicacion || "")}" placeholder="${esc(ctx.r.province || "")}" onchange="FEGPropuesta.setDato('ubicacion', this.value)"></label>
        <label class="pp-lab">Fecha<input class="pp-in" value="${esc(d.fecha || "")}" placeholder="${hoyTexto()}" onchange="FEGPropuesta.setDato('fecha', this.value)"></label>
        ${[{ contrato: d.contrato, facturaId: d.facturaId }].concat(d.facturasExtra || []).map((x, i) => `<div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 10px 4px;margin-bottom:8px">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:700;color:#334155;margin-bottom:6px">Factura ${i + 1}${i ? `<button type="button" class="pp-link" onclick="FEGPropuesta.quitarOtraFactura(${i - 1})">Quitar</button>` : ""}</div>
          <label class="pp-lab">Contrato (NIC)<input class="pp-in" value="${esc(x.contrato || "")}" onchange="${i ? `FEGPropuesta.setFacturaExtra(${i - 1}, this.value)` : `FEGPropuesta.setDato('contrato', this.value)`}"></label>
          <div style="display:flex;gap:8px;align-items:center;margin:-2px 0 6px">
            <label class="pp-btn light" style="flex:1">${x.facturaId ? "Cambiar factura" : "Subir factura (foto o PDF)"}<input type="file" accept="image/*,application/pdf" style="display:none" onchange="FEGPropuesta.subirFactura(this${i ? ", " + (i - 1) : ""})"></label>
            ${x.facturaId ? `<button type="button" class="pp-link" onclick="FEGPropuesta.quitarFactura(${i ? i - 1 : ""})">Quitar archivo</button>` : ""}
          </div></div>`).join("")}
        <button type="button" class="pp-btn light" style="width:100%;margin-bottom:10px" onclick="FEGPropuesta.agregarOtraFactura()">+ Agregar otra factura</button>
        <p style="font-size:10.5px;color:#94a3b8;line-height:1.4">Estos datos son del cliente y sirven para todas sus opciones. Los precios, potencias y ahorros salen solos del cotizador.</p>
      </div>
      <div class="pp-sec"><h4 style="display:flex;justify-content:space-between;align-items:center">Páginas${Array.isArray(ctx.doc.orden) && ctx.doc.orden.length ? `<button type="button" class="pp-link" onclick="FEGPropuesta.ordenOriginal()">Orden original</button>` : ""}</h4>
        <p style="font-size:10.5px;color:#94a3b8;margin:-2px 0 6px">Con las flechas ↑ ↓ mueves cualquier página o ficha técnica al lugar que quieras.</p>
        ${filasPag}
        ${hayFichas ? `<label class="pp-lab" style="margin-top:10px">Mover todas las fichas técnicas después de<select class="pp-in" onchange="if(this.value){FEGPropuesta.fichasDespues(this.value);this.value=''}"><option value="">Elegir página…</option>${opcFichas}</select></label>` : ""}</div>
      <div class="pp-sec"><h4>Fichas técnicas</h4>${filasFicha}
        <label class="pp-btn light" style="width:100%;margin-top:8px">+ Agregar otra ficha (PDF o imagen)<input type="file" accept="image/*,application/pdf" style="display:none" onchange="FEGPropuesta.subirFicha(this)"></label>
        <p style="font-size:10.5px;color:#94a3b8;margin-top:6px">En <strong>Precios y Reglas</strong> eliges con qué equipos sale cada ficha sola.</p></div>
      <div class="pp-sec"><h4>Imagen 3D del proyecto</h4>
        <div class="pp-thumbs">${(d.renders || []).map(x => `<div class="pp-thumb sel" title="${esc(x.nombre || "")}"><img data-render="${esc(x.id)}" alt="">
          <span class="del" onclick="event.stopPropagation();FEGPropuesta.quitarRender('${esc(x.id)}')" title="Quitar imagen">×</span></div>`).join("")}</div>
        <label class="pp-btn light" style="width:100%;margin-top:8px">${(d.renders || []).length ? "+ Agregar otra imagen 3D" : "+ Subir la imagen 3D del proyecto"}<input type="file" accept="image/*" multiple style="display:none" onchange="FEGPropuesta.subirRender(this)"></label>
        <p style="font-size:10.5px;color:#94a3b8;margin-top:6px">Se guarda solo en este proyecto. Van de 2 en 2 por página; si es una sola, ocupa la página completa.</p></div>
      <div class="pp-sec"><h4>Textos</h4>
        <p id="ppEditCount" style="font-size:11.5px;color:#475569;line-height:1.5"></p>
        <p style="font-size:10.5px;color:#94a3b8;margin-top:6px;line-height:1.4">Toca cualquier texto de las páginas y escríbelo como quieras. Si después cambias algo en el cotizador, los textos que no tocaste se actualizan solos.</p></div>`;
  }

  async function pintarRenders() {
    for (const img of document.querySelectorAll("#ppSide img[data-render]:not([src])")) {
      const a = await getArchivo(img.dataset.render);
      if (a && a.paginas && a.paginas[0]) img.src = a.paginas[0];
    }
  }
  function subirRender(input) {
    const files = [...(input.files || [])]; input.value = "";
    if (!files.length) return;
    conEspera(files.length > 1 ? `Subiendo ${files.length} imágenes…` : "Subiendo la imagen 3D…", async () => {
      const nuevos = [];
      for (const file of files) {
        const imgs = await archivoAImagenes(file, 1800, 1);
        const id = "render_" + estado.propId + "_" + Date.now() + Math.floor(Math.random() * 1000);
        await putArchivo(id, { tipo: "render", nombre: file.name, paginas: imgs });
        nuevos.push({ id, nombre: file.name });
      }
      cambiarDatos(d => { d.renders = (d.renders || []).concat(nuevos); });
      cambiarDoc(doc => { Object.keys(doc.pag).filter(k => /^galeria/.test(k)).forEach(k => delete doc.pag[k]); });
      showToast(nuevos.length > 1 ? "Imágenes agregadas" : "Imagen 3D agregada", "success");
      await dibujar();
    });
  }
  function quitarRender(id) {
    if (!confirm("¿Quitar esta imagen 3D del proyecto?")) return;
    cambiarDatos(d => { d.renders = (d.renders || []).filter(x => x.id !== id); });
    delArchivo(id);
    dibujar();
  }
  async function pintarFotosPropias() {
    pintarRenders();
    for (const img of document.querySelectorAll("#ppSide img[data-foto]:not([src])")) {
      const a = await getArchivo("foto_" + img.dataset.foto);
      if (a && a.paginas && a.paginas[0]) img.src = a.paginas[0];
    }
  }

  // ---------------------------------------------------------------------
  // Dibujar todo
  // ---------------------------------------------------------------------
  let dibujando = 0, primeraVez = false;
  async function dibujar() {
    const turno = ++dibujando;
    const ctx = construirContexto();
    if (!ctx) { cerrar(); return; }
    ctx.fichaPanel = fichaPanelId(ctx);
    ctx.paginas = listaPaginas(ctx);
    ultimoCtx = ctx;
    movDoc = ctx.doc.mov || {};
    estDoc = ctx.doc.est || {};
    const scroll = $("ppSide").scrollTop;
    $("ppSideBody").innerHTML = (estado && estado.preliminar) ? htmlLateralPre(ctx) : htmlLateral(ctx);
    $("ppSide").scrollTop = scroll;
    pintarFotosPropias();
    const pre = !!(estado && estado.preliminar), solo = !!(estado && estado.soloVer);
    $("ppOverlay").classList.toggle("pp-pre", pre);
    $("ppTitulo").textContent = `${pre ? "Propuesta preliminar" : "Propuesta"} • ${ctx.prop.clientName || "Cliente"} • ${ctx.opt.name || ""}`;
    const activas = ctx.paginas.filter(p => p.on);
    $("ppOverlay").classList.toggle("pp-total", modoTotal && !solo);
    $("ppSub").textContent = modoTotal && !solo ? `Edición total activa · toca un texto para cambiar tamaño, negrita, color o moverlo · Ctrl+E para salir` : solo ? `${activas.length} páginas • Lista para descargar` : pre ? `${activas.length} páginas • Para presentar al cliente` : `${activas.length} páginas • Toca cualquier texto para cambiarlo`;
    let html = await Promise.all(activas.map(p => htmlPagina(p, ctx)));
    // En la preliminar no se cambian textos y cada página lleva la marca de agua
    if (pre) html = html.map(h => (modoTotal ? h : h.replace(/ contenteditable="plaintext-only"/g, "")).replace(/<\/div>\s*$/, `<div class="pp-marca">${L("PRELIMINAR", "PRELIMINARY")}</div></div>`));
    if (moverTextos) html = html.map(h => h.replace(/ contenteditable="plaintext-only"/g, ""));
    if (solo) html = html.map(h => h.replace(/ contenteditable="plaintext-only"/g, ""));
    if (turno !== dibujando) return;
    const cont = $("ppPages");
    const y = cont.scrollTop;
    cont.innerHTML = html.map(h => `<div class="pp-wrap">${h}</div>`).join("");
    // Solo al abrir: las páginas aparecen en cascada (al editar no se anima, para no distraer)
    cont.classList.toggle("pp-cascada", primeraVez);
    if (primeraVez) { primeraVez = false; setTimeout(() => cont.classList.remove("pp-cascada"), 700); }
    escalar();
    try {
      await Promise.all(["300", "400", "600", "700", "900"].map(w => document.fonts.load(`${w} 12pt Montserrat`))
        .concat(["400", "700"].map(w => document.fonts.load(`${w} 12pt "Open Sans"`))));
      await document.fonts.ready;
    } catch (e) { }
    if (turno !== dibujando) return;
    alinearBases(cont);
    pegarSignos(cont);
    if (ctx.en) cont.querySelectorAll("img[data-en-ficha]").forEach(taparFichaEN);
    cont.scrollTop = y;
    contarEditados();
  }

  // ---------------------------------------------------------------------
  // Acciones
  // ---------------------------------------------------------------------
  async function abrir(opc) {
    if (window.fegBloqueoVend && window.fegBloqueoVend()) return;   // vendedor con sistema muy grande: precio de ingeniería
    // Vendedor: la propuesta final solo cuando ingeniería la aprobó y la guardó (si no, se le ofrece la preliminar o pedirla)
    if (!(opc && (opc.preliminar || opc.soloVer)) && window.fegFiltroPropFinal) { const r = window.fegFiltroPropFinal(); if (r === false) return; if (r === "ver") opc = Object.assign({}, opc, { soloVer: true }); }
    if (typeof flushSave === "function") flushSave();
    if (!currentQuoteId || !currentOptionId) { showToast("Escribe el nombre del cliente para guardar la cotización primero", "error"); return; }
    try { await cargarPlantillas(); } catch (e) { showToast("Falta la carpeta \"propuesta\" en la página (plantillas)", "error"); return; }
    biblio();
    crearPantalla();
    estado = { propId: currentQuoteId, optId: currentOptionId, preliminar: !!(opc && opc.preliminar), soloVer: !!(opc && opc.soloVer) };
    // Solo ver (vendedor en Propuestas guardadas): únicamente el PDF, sin datos ni edición
    $("ppOverlay").classList.toggle("pp-solo", estado.soloVer);
    if (estado.preliminar && typeof pintarHojaCotizacion === "function") pintarHojaCotizacion();
    $("ppGuardarProp").style.display = window.fegPuedeGuardarProp && window.fegPuedeGuardarProp() ? "" : "none";
    modoTotal = false; moverTextos = false; $("ppPages").classList.remove("pp-moviendo");
    const be = $("ppEditTotal"); if (be) { be.style.display = !estado.soloVer && (typeof window.esAdminCRM !== "function" || window.esAdminCRM()) ? "" : "none"; be.classList.remove("on"); be.setAttribute("aria-pressed", "false"); }
    $("ppOverlay").style.display = "flex";
    $("ppOverlay").classList.remove("pp-anim"); void $("ppOverlay").offsetWidth; $("ppOverlay").classList.add("pp-anim");
    primeraVez = true;
    document.body.style.overflow = "hidden";
    document.body.classList.add("pp-abierto");
    $("ppPages").innerHTML = `<div id="ppCargando">Armando la propuesta…</div>`;
    await dibujar();
  }
  function cerrar() {
    const solo = !!(estado && estado.soloVer);
    if (solo && typeof showHome === "function") showHome();
    const o = $("ppOverlay"); if (o) { o.style.display = "none"; o.classList.remove("pp-solo"); }
    $("ppTool") && ($("ppTool").style.display = "none");
    document.body.style.overflow = "";
    document.body.classList.remove("pp-abierto");
    modoTotal = false; moverTextos = false;
    estado = null;
  }
  // Celular o tableta: pantalla angosta o pantalla táctil sin ratón
  const esMovil = () => window.matchMedia("(max-width: 900px), (hover: none) and (pointer: coarse)").matches;
  // Nombre del PDF, todo en mayúsculas: "PROPUESTA HÍBRIDA DE CLIENTE" / "HYBRID PROPOSAL FOR CLIENT"
  function nombrePDF(ctx) {
    const pre = !!(estado && estado.preliminar), en = !!(ctx && ctx.en);
    const cliente = ctx ? ((ctx.prop.clientName || "").trim() || (en ? "client" : "cliente")) : "";
    const opcion = ctx && (ctx.prop.options || []).length > 1 ? " - " + (ctx.opt.name || "") : "";
    const tipoP = en ? ({ hibrido: "hybrid", ongrid: "grid-tie", integracion: "storage integration" }[ctx && ctx.modalidad] || "hybrid")
                     : ({ hibrido: "híbrida", ongrid: "de inyección", integracion: "de integración" }[ctx && ctx.modalidad] || "híbrida");
    const n = en ? (pre ? "Preliminary " : "") + tipoP + " proposal for " + cliente + opcion
                 : "Propuesta " + (pre ? "preliminar " : "") + tipoP + " de " + cliente + opcion;
    return n.replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().toLocaleUpperCase(en ? "en" : "es");
  }
  // Respaldo: el cuadro de imprimir de siempre (si no hay conexión para armar el PDF directo)
  function imprimirClasico(nombre) {
    const t = document.title;
    document.title = nombre;
    const st = document.createElement("style"); st.id = "ppPrintPage";
    st.textContent = "@media print{@page{size:8.5in 11in;margin:0}html,body{width:8.5in!important;margin:0!important;padding:0!important}}";
    document.head.appendChild(st);
    let listo = false;
    const fin = () => { if (listo) return; listo = true; document.title = t; st.remove(); window.removeEventListener("afterprint", fin); };
    window.addEventListener("afterprint", fin);
    setTimeout(() => { window.print(); if (!esMovil()) setTimeout(fin, 500); else setTimeout(fin, 120000); }, 60);
  }
  // Descargar PDF: se arma directo (sin el cuadro de imprimir), cada página en tamaño carta en cualquier equipo
  async function imprimir() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    $("ppTool") && ($("ppTool").style.display = "none");
    const nombre = nombrePDF(ultimoCtx);
    const paginas = [...document.querySelectorAll("#ppPages .pp-page")];
    if (!window.fegPDF) { imprimirClasico(nombre); return; }
    await window.fegPDF({
      elementos: paginas, nombre, ancho: 612, alto: 792,
      preparar: (c) => { c.querySelectorAll(".pp-sel").forEach(x => x.classList.remove("pp-sel")); c.querySelectorAll("[contenteditable]").forEach(x => x.removeAttribute("contenteditable")); },
      alFallar: () => imprimirClasico(nombre)
    });
  }
  // Mover textos
  function guardarPos(el, dx, dy) {
    el.dataset.dx = dx; el.dataset.dy = dy; el.style.transform = `translate(${dx}pt,${dy}pt)`;
    const pag = el.dataset.pag, b = el.dataset.b;
    cambiarDoc(doc => { doc.mov = doc.mov || {}; doc.mov[pag] = doc.mov[pag] || {}; if (!dx && !dy) delete doc.mov[pag][b]; else doc.mov[pag][b] = [dx, dy]; });
    movDoc[pag] = movDoc[pag] || {}; if (!dx && !dy) delete movDoc[pag][b]; else movDoc[pag][b] = [dx, dy];
  }
  function activarMover(on) {
    document.querySelectorAll("#ppPages .pp-t").forEach(el => { if (on) el.removeAttribute("contenteditable"); else if (!(estado && estado.soloVer) && (modoTotal || !(estado && estado.preliminar))) el.setAttribute("contenteditable", "plaintext-only"); });
    $("ppPages").classList.toggle("pp-moviendo", !!on);
    if (!on) document.querySelectorAll("#ppPages .pp-t.pp-sel").forEach(x => x.classList.remove("pp-sel"));
  }
  function mover() {
    if (!modoTotal) { edicionTotal(true); }
    moverTextos = !moverTextos;
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    activarMover(moverTextos); dibujar();
  }
  function posicionesOriginales() {
    if (!confirm("¿Volver todos los textos a su tamaño, color y lugar original? (Las palabras que escribiste se quedan.)")) return;
    cambiarDoc(doc => { delete doc.mov; delete doc.est; }); dibujar();
  }
  // Orden de la lista de fichas técnicas: el que el usuario arme con las flechas (si no, por tipo de equipo)
  function fichasOrdenadas() {
    const L = biblio().fichas.slice(), pos = (f) => typeof f.orden === "number" ? f.orden : (f.cat || 6) * 1000 + L.indexOf(f);
    return L.sort((a, b) => pos(a) - pos(b));
  }
  function moverFicha(id, dir, destino) {
    const L = fichasOrdenadas(), i = L.findIndex(f => f.id === id);
    let j = destino !== undefined ? L.findIndex(f => f.id === destino) : i + dir;
    if (i < 0 || j < 0 || j >= L.length || i === j) return;
    const [f0] = L.splice(i, 1); L.splice(j, 0, f0);
    L.forEach((f, k) => { f.orden = k; });
    // En esta propuesta, las fichas también siguen el nuevo orden
    cambiarDoc(doc => { if (Array.isArray(doc.orden)) { const fx = L.map(f => "ficha:" + f.id).filter(x => doc.orden.includes(x)); let k = 0; doc.orden = doc.orden.map(x => x.startsWith("ficha:") ? fx[k++] : x); } });
    saveSettings(); dibujar();
  }
  // Arrastrar y soltar en la lista de fichas
  let arrastrando = null;
  function arrastre(ev, paso) {
    const fila = ev.currentTarget, id = fila.dataset.ficha;
    if (paso === "ini") { arrastrando = id; ev.dataTransfer.effectAllowed = "move"; try { ev.dataTransfer.setData("text/plain", id); } catch (e) { } fila.classList.add("arrastrando"); return; }
    if (paso === "sobre") { if (!arrastrando || arrastrando === id) return; ev.preventDefault(); fila.classList.add("destino"); return; }
    if (paso === "sale") { fila.classList.remove("destino"); return; }
    if (paso === "suelta") { ev.preventDefault(); fila.classList.remove("destino"); if (arrastrando && arrastrando !== id) moverFicha(arrastrando, 0, id); arrastrando = null; return; }
    if (paso === "fin") { fila.classList.remove("arrastrando"); arrastrando = null; }
  }
  // Mover páginas y fichas técnicas
  function ordenActual() { return bloques(ultimoCtx.paginas).map(b => b.id); }
  function moverPagina(id, dir) {
    const o = ordenActual(), i = o.indexOf(id), j = i + dir;
    if (i < 0 || j < 0 || j >= o.length) return;
    [o[i], o[j]] = [o[j], o[i]];
    cambiarDoc(doc => { doc.orden = o; }); dibujar();
  }
  function fichasDespues(id) {
    const o = ordenActual(), fichas = o.filter(x => x.startsWith("ficha:")), resto = o.filter(x => !x.startsWith("ficha:"));
    const i = resto.indexOf(id); if (i < 0) return;
    resto.splice(i + 1, 0, ...fichas);
    cambiarDoc(doc => { doc.orden = resto; }); dibujar();
    showToast("Fichas técnicas movidas", "success");
  }
  function ordenOriginal() { cambiarDoc(doc => { delete doc.orden; }); dibujar(); }
  function togglePagina(id, on) {
    if (id === "ley") {   // la Ley 57-07 va con la casilla del cotizador
      cambiarDatos(d => { d.sinLey = !on; });
      const c = document.getElementById("conLey57"); if (c) { c.checked = !!on; if (window.aplicarLey57) window.aplicarLey57(); }
      dibujar(); return;
    }
    if (id === "amortizacion") {   // el financiamiento va con el interruptor del cotizador
      cambiarDatos(d => { d.sinFin = !on; });
      const c = document.getElementById("conFinanciamiento"); if (c) { c.checked = !!on; if (window.aplicarFinanciamiento) window.aplicarFinanciamiento(); }
      dibujar(); return;
    }
    cambiarDoc(doc => { doc.pag[id] = !!on; }); dibujar();
  }
  function toggleFicha(id, on) { cambiarDoc(doc => { doc.fichas[id] = !!on; }); dibujar(); }
  function toggleFoto(id) {
    const ctx = ultimoCtx; if (!ctx) return;
    const sel = galeriaElegida(ctx).slice();
    const i = sel.indexOf(id);
    if (i >= 0) sel.splice(i, 1); else sel.push(id);
    cambiarDoc(doc => { doc.galeria = sel; });
    dibujar();
  }
  function setDato(k, v) {
    // El consumo y su título son de cada opción
    if (["consumo", "consumoTit", "consumoMeses"].includes(k)) {
      const list = readQuotes(), prop = list.find(p => p.id === estado.propId), opt = prop && prop.options.find(o => o.id === estado.optId);
      if (opt) { opt[k] = String(v || "").trim(); opt.updatedAt = new Date().toISOString(); writeQuotes(list); }
      const campo = { consumo: "consumoMax", consumoTit: "consumoTit", consumoMeses: "consumoMeses" }[k];
      if (estado.optId === currentOptionId && $(campo)) { $(campo).value = String(v || "").trim(); if (window.pintarConsumoTit) window.pintarConsumoTit(); }
      dibujar(); return;
    }
    cambiarDatos(d => { d[k] = String(v || "").trim(); });
    const campo = { contrato: "contratoNic", consumo: "consumoMax", tipo: "tipoPropuesta" }[k];
    if (campo && $(campo)) $(campo).value = String(v || "").trim();
    if (["tarifa", "tarEnergia", "tarPotencia", "tipo"].includes(k) && window.syncTarifaCom) window.syncTarifaCom((readQuotes().find(p => p.id === estado.propId) || {}).datos);
    dibujar();
  }
  // Idioma de la propuesta (también se cambia en Parámetros del Proyecto)
  function setIdioma(v) {
    v = v === "en" ? "en" : "";
    cambiarDatos(d => { d.idioma = v; });
    const r = document.querySelector(`input[name="idiomaProp"][value="${v}"]`); if (r) r.checked = true;
    dibujar();
  }
  function setMoneda(v) {
    v = v === "dop" ? "dop" : "";
    cambiarDatos(d => { d.moneda = v; });
    if (window.fegSetMoneda) window.fegSetMoneda(v, true);
    dibujar();
  }
  const htmlIdioma = (ctx) => `<div class="pp-idioma"><span>Idioma</span>
      <button type="button" class="${ctx.en ? "" : "on"}" onclick="FEGPropuesta.setIdioma('')">Español</button>
      <button type="button" class="${ctx.en ? "on" : ""}" onclick="FEGPropuesta.setIdioma('en')">English</button></div>`;
  function restaurarTodo() {
    if (!confirm("¿Volver todos los textos a como los pone el cotizador? Se pierden los cambios hechos a mano en esta opción.")) return;
    const clave = ultimoCtx && ultimoCtx.en ? "editsEn" : "edits";
    cambiarDoc(doc => { doc[clave] = {}; });
    dibujar();
  }
  // Mientras se procesa un archivo sale una tarjeta clara con su avance (la pantalla nunca queda en blanco ni oscura)
  function espera(msg) {
    let el = document.getElementById("fegEspera");
    if (!el) {
      el = document.createElement("div"); el.id = "fegEspera"; el.className = "feg-espera no-print"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
      el.innerHTML = `<div class="caja"><span class="giro" aria-hidden="true"></span><b></b><small>Esto toma unos segundos. No cierres la página.</small></div>`;
      document.body.appendChild(el);
    }
    el.querySelector("b").textContent = msg; el.hidden = false; el.classList.remove("sale");
    return { texto: (t) => { el.querySelector("b").textContent = t; }, fin: () => { el.classList.add("sale"); setTimeout(() => { if (el.classList.contains("sale")) el.hidden = true; }, 160); } };
  }
  async function conEspera(msg, fn) {
    const w = espera(msg);
    try { await fn(w); } catch (e) { showToast(String(e.message || e), "error"); }
    finally { w.fin(); }
  }
  const datosProp = () => (readQuotes().find(p => p.id === estado.propId) || {}).datos || {};
  // Avisa al formulario del cotizador para que muestre los mismos contratos
  const avisarCotizador = () => { if (typeof window.pintarNicsExtra === "function") window.pintarNicsExtra(datosProp()); };
  function agregarOtraFactura() { cambiarDatos(d => { d.facturasExtra = (d.facturasExtra || []).concat([{ contrato: "", facturaId: "" }]); }); avisarCotizador(); dibujar(); }
  function setFacturaExtra(i, v) { cambiarDatos(d => { if (d.facturasExtra && d.facturasExtra[i]) d.facturasExtra[i].contrato = String(v || "").trim(); }); avisarCotizador(); dibujar(); }
  function quitarOtraFactura(i) {
    const x = (datosProp().facturasExtra || [])[i]; if (!x) return;
    if ((x.contrato || x.facturaId) && !confirm(`¿Quitar la factura ${i + 2}?`)) return;
    cambiarDatos(d => { d.facturasExtra.splice(i, 1); });
    if (x.facturaId) delArchivo(x.facturaId);
    avisarCotizador(); dibujar();
  }
  function subirFactura(input, extra) {
    const file = input.files && input.files[0]; input.value = "";
    if (!file) return;
    const esExtra = typeof extra === "number";
    conEspera("Subiendo la factura…", async () => {
      const imgs = await archivoAImagenes(file, 1400, 1);
      const id = "factura_" + estado.propId + "_" + Date.now();
      const dp = datosProp(), viejo = esExtra ? ((dp.facturasExtra || [])[extra] || {}).facturaId : dp.facturaId;
      await putArchivo(id, { tipo: "factura", nombre: file.name, paginas: imgs });
      cambiarDatos(d => { if (esExtra) { if (d.facturasExtra && d.facturasExtra[extra]) d.facturasExtra[extra].facturaId = id; } else d.facturaId = id; });
      cambiarDoc(doc => { delete doc.pag[esExtra ? "factura#" + (extra + 2) : "factura"]; });
      if (viejo) delArchivo(viejo);
      showToast("Factura agregada", "success");
      await dibujar();
    });
  }
  function quitarFactura(extra) {
    if (typeof extra === "number") {
      const v = ((datosProp().facturasExtra || [])[extra] || {}).facturaId;
      cambiarDatos(d => { if (d.facturasExtra && d.facturasExtra[extra]) d.facturasExtra[extra].facturaId = ""; });
      if (v) delArchivo(v); dibujar(); return;
    }
    const viejo = datosProp().facturaId;
    cambiarDatos(d => { delete d.facturaId; });
    if (viejo) delArchivo(viejo);
    dibujar();
  }
  // Nombre limpio del archivo: sin extensión, sin código al inicio ("0a296e36-") y sin guiones bajos
  const nombreLimpio = (n) => String(n || "Ficha").replace(/\.[^.]+$/, "").replace(/^[0-9a-f]{6,}[-_]/i, "").replace(/_+/g, " ").replace(/\s+/g, " ").trim() || "Ficha";
  async function agregarFicha(file, cat) {
    if (!/^image\//.test(file.type) && !(file.type === "application/pdf" || /\.pdf$/i.test(file.name))) throw new Error(`"${file.name}" no es un PDF ni una imagen`);
    const imgs = await archivoAImagenes(file, 1275, 6);
    if (!imgs || !imgs.length || imgs.some(x => !x)) throw new Error(`No se pudo leer "${file.name}"`);
    if (imgs.negras) showToast(`"${file.name}": ${imgs.negras === 1 ? "una página salió" : imgs.negras + " páginas salieron"} muy oscura${imgs.negras === 1 ? "" : "s"}. Si se ve mal, súbela como imagen (captura o JPG).`, "info");
    const id = "f" + Date.now() + Math.floor(Math.random() * 1000);
    await putArchivo("ficha_" + id, { tipo: "ficha", nombre: file.name, paginas: imgs });
    biblio().fichas.push({ id, nombre: nombreLimpio(file.name), cat: Number(cat) || 6, paginas: imgs.length, completa: false, siempre: "", equipos: [] });
    saveSettings();
    return id;
  }
  function subirFicha(input) {
    const file = input.files && input.files[0]; input.value = "";
    if (!file) return;
    conEspera("Procesando la ficha…", async () => {
      const id = await agregarFicha(file);
      cambiarDoc(doc => { doc.fichas[id] = true; });
      showToast("Ficha agregada", "success");
      await dibujar();
    });
  }
  async function agregarFotos(files) {
    const ids = [];
    for (const file of files) {
      const imgs = await archivoAImagenes(file, 1400, 1);
      const id = "g" + Date.now() + Math.floor(Math.random() * 1000);
      await putArchivo("foto_" + id, { tipo: "foto", nombre: file.name, paginas: imgs });
      biblio().galeria.push({ id, nombre: file.name.replace(/\.[^.]+$/, "") });
      ids.push(id);
    }
    saveSettings();
    return ids;
  }
  function subirFotos(input) {
    const files = [...(input.files || [])]; input.value = "";
    if (!files.length) return;
    conEspera(files.length > 1 ? `Subiendo ${files.length} fotos…` : "Subiendo la foto…", async () => {
      const ids = await agregarFotos(files);
      const sel = galeriaElegida(ultimoCtx).concat(ids);
      cambiarDoc(doc => { doc.galeria = sel; });
      showToast("Fotos agregadas", "success");
      await dibujar();
    });
  }
  function borrarFoto(id) {
    if (!confirm("¿Borrar esta foto de la biblioteca? Se quita de todas las propuestas.")) return;
    settings.galeria = settings.galeria.filter(g => g.id !== id);
    saveSettings();
    delArchivo("foto_" + id);
    if (estado) dibujar(); else if (typeof renderSettings === "function") renderSettings();
  }

  // Cuando cambia algo en el cotizador con la propuesta abierta
  const refrescar = () => { if (estado && $("ppOverlay").style.display !== "none" && !document.querySelector("#ppPages .pp-t:focus")) dibujar(); };

  // ---------------------------------------------------------------------
  // Tarjeta para "Precios y Reglas": biblioteca de fichas y fotos
  // ---------------------------------------------------------------------
  function htmlAjustes() {
    biblio();
    const equiposOpts = [
      ...settings.inverters.map(i => ({ id: i.id, nombre: i.name, grupo: "Inversores" })),
      ...settings.batteries.map(b => ({ id: b.id, nombre: b.name, grupo: "Baterías" }))
    ];
    const chip = "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] bg-orange-50 text-orange-800 border border-orange-200";
    const filas = fichasOrdenadas().map(f => {
      const idx = settings.fichas.indexOf(f);
      const eq = (f.equipos || []).map(id => { const e = equiposOpts.find(x => x.id === id); return e ? `<span class="${chip}">${esc(e.nombre)}<button type="button" onclick="FEGPropuesta.quitarEquipo(${idx}, '${esc(id)}')" class="font-bold text-orange-400 hover:text-rose-600">&times;</button></span>` : ""; }).join(" ");
      const regla = f.siempre === "todos" ? "Siempre" : f.siempre === "paneles" ? "Siempre que haya paneles" : f.siempre === "panel" ? "panel" : "";
      const inp = "w-16 px-1.5 py-1 text-[11px] text-center bg-white border border-slate-200 rounded-md";
      const panelCfg = f.siempre === "panel" ? `<span class="text-[11px] text-slate-500">marca</span>
          <select onchange="FEGPropuesta.setFichaCampo(${idx}, 'marca', this.value)" class="px-2 py-1 text-[11px] bg-white border border-slate-200 rounded-md">${MARCAS_PANEL.concat((f.marca && !MARCAS_PANEL.includes(f.marca)) ? [f.marca] : []).map(m => `<option ${m === f.marca ? "selected" : ""}>${esc(m)}</option>`).join("")}</select>
          <span class="text-[11px] text-slate-500">de</span><input type="number" value="${f.wMin || 0}" onchange="FEGPropuesta.setFichaCampo(${idx}, 'wMin', this.value)" class="${inp}">
          <span class="text-[11px] text-slate-500">a</span><input type="number" value="${f.wMax || 0}" onchange="FEGPropuesta.setFichaCampo(${idx}, 'wMax', this.value)" class="${inp}"><span class="text-[11px] text-slate-500">W</span>` : "";
      return `<div class="py-2.5 border-b border-slate-100">
        <div class="flex items-center gap-2">
          <input type="text" value="${esc(f.nombre)}" onchange="FEGPropuesta.renombrarFicha(${idx}, this.value)" class="flex-1 min-w-0 px-2 py-1 text-xs font-semibold text-slate-800 bg-transparent border border-transparent hover:border-slate-200 focus:border-slate-300 rounded-md focus:outline-none" />
          <span class="text-[10px] text-slate-400 whitespace-nowrap">${CATS[f.cat || 6]} • ${f.paginas || 1} pág.</span>
          ${esPropia(f) ? `<button type="button" onclick="FEGPropuesta.borrarFicha(${idx})" title="Borrar ficha" class="text-slate-300 hover:text-rose-600 font-bold px-1">&times;</button>` : ""}
        </div>
        <div class="flex flex-wrap items-center gap-1.5 mt-1.5 pl-2">
          <select onchange="FEGPropuesta.setSiempre(${idx}, this.value)" class="px-2 py-1 text-[11px] bg-slate-50 border border-slate-200 rounded-md">
            <option value="" ${!f.siempre ? "selected" : ""}>Sale con estos equipos:</option>
            <option value="paneles" ${f.siempre === "paneles" ? "selected" : ""}>Sale siempre que haya paneles</option>
            <option value="todos" ${f.siempre === "todos" ? "selected" : ""}>Sale siempre</option>
            <option value="panel" ${f.siempre === "panel" ? "selected" : ""}>Es ficha de panel:</option>
          </select>
          ${panelCfg}
          ${regla ? "" : eq}
          ${regla ? "" : `<select onchange="FEGPropuesta.agregarEquipo(${idx}, this.value); this.value=''" class="px-2 py-1 text-[11px] bg-white border border-dashed border-slate-300 rounded-md text-slate-500">
            <option value="">+ equipo</option>
            ${["Inversores", "Baterías"].map(g => `<optgroup label="${g}">${equiposOpts.filter(e => e.grupo === g && !(f.equipos || []).includes(e.id)).map(e => `<option value="${esc(e.id)}">${esc(e.nombre)}</option>`).join("")}</optgroup>`).join("")}
          </select>`}
        </div></div>`;
    }).join("");
    const fotos = settings.galeria.map(g => `<div class="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100" style="aspect-ratio:16/10">
        <img data-foto-aj="${esc(g.id)}" ${esPropia(g) ? "" : `src="${BASE}galeria/${g.id}.jpg"`} alt="" class="w-full h-full object-cover">
        ${esPropia(g) ? `<button type="button" onclick="FEGPropuesta.borrarFoto('${esc(g.id)}')" class="absolute top-1 right-1.5 text-white font-bold" style="text-shadow:0 0 3px #000" title="Borrar">&times;</button>` : ""}
      </div>`).join("");
    return `<div class="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5">
      <div class="flex items-center justify-between mb-2 gap-2">
        <div><h3 class="text-xs font-semibold text-slate-900 uppercase tracking-wider">Fichas técnicas de la propuesta</h3>
        <p class="text-[11px] text-slate-500 mt-0.5">Cada ficha sale sola en la propuesta cuando la cotización lleva esos equipos. En cada propuesta igual puedes quitarla o agregar otra.</p></div>
        <label class="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 whitespace-nowrap cursor-pointer">+ Ficha (PDF o imagen)<input type="file" accept="image/*,application/pdf" class="hidden" onchange="FEGPropuesta.subirFichaAjustes(this)"></label>
      </div>
      <div class="max-w-2xl">${filas}</div>
    </div>`;
  }
  async function pintarFotosAjustes() {
    for (const img of document.querySelectorAll("img[data-foto-aj]:not([src])")) {
      const a = await getArchivo("foto_" + img.dataset.fotoAj);
      if (a && a.paginas && a.paginas[0]) img.src = a.paginas[0];
    }
  }
  function renderAjustes() {
    const box = $("propuestaAjustes");
    if (!box) return;
    box.innerHTML = htmlAjustes();
    pintarFotosAjustes();
  }
  const trasCambioFicha = () => { saveSettings(); renderAjustes(); };

  function guardarPropuesta() {
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (estado && window.fegGuardarPropuesta) window.fegGuardarPropuesta(estado.optId, estado.preliminar);
    // copia en PDF a OneDrive (si está conectado)
    if (window.odEstadoListo && window.fegPDF) setTimeout(async () => {
      const e = await window.odEstadoListo(); if (!e || !e.conectado) return;
      const paginas = [...document.querySelectorAll("#ppPages .pp-page")]; if (!paginas.length) return;
      await window.fegPDF({ elementos: paginas, nombre: nombrePDF(ultimoCtx), ancho: 612, alto: 792, soloSubir: true,
        preparar: (c) => { c.querySelectorAll(".pp-sel").forEach(x => x.classList.remove("pp-sel")); c.querySelectorAll("[contenteditable]").forEach(x => x.removeAttribute("contenteditable")); } });
    }, 80);
  }
  window.FEGPropuesta = {
    guardarPropuesta,
    // Base de datos del CPQ (portada): datasheets que tenemos
    bdFichas() { biblio(); return settings.fichas.map(f => ({ id: f.id, nombre: f.nombre, cat: f.cat || 6, catTxt: CATS[f.cat || 6] || "Otro", paginas: f.paginas || 1, propia: esPropia(f) })); },
    async bdPaginasFicha(id) {
      biblio(); const f = settings.fichas.find(x => x.id === id); if (!f) return [];
      if (esPropia(f)) { const a = await getArchivo("ficha_" + f.id); return (a && a.paginas) || []; }
      return Array.from({ length: f.paginas || 1 }, (_, i) => `${BASE}fichas/${f.id}-${i + 1}.jpg`);
    },
    abrir, cerrar, imprimir, refrescar, renderAjustes, setIdioma, setMoneda, edicionTotal, mover, posicionesOriginales,
    togglePagina, toggleFicha, toggleFoto, setDato, restaurarTodo,
    subirFactura, quitarFactura, subirFicha, subirFotos, borrarFoto, subirRender, quitarRender,
    agregarOtraFactura, setFacturaExtra, quitarOtraFactura, moverPagina, fichasDespues, ordenOriginal, moverFicha, arrastre,
    renombrarFicha(i, v) { settings.fichas[i].nombre = String(v).trim() || settings.fichas[i].nombre; trasCambioFicha(); },
    setFichaCampo(i, k, v) { const f = settings.fichas[i]; f[k] = k === "marca" ? v : (parseFloat(v) || 0); if (k === "marca" && !f.cat) f.cat = 1; trasCambioFicha(); },
    setSiempre(i, v) { const f = settings.fichas[i]; f.siempre = v; if (v === "panel" && !f.marca) { f.marca = MARCAS_PANEL[0]; f.wMin = 0; f.wMax = 9999; f.cat = 1; } trasCambioFicha(); },
    agregarEquipo(i, id) { if (!id) return; const f = settings.fichas[i]; f.equipos = (f.equipos || []).concat(id); trasCambioFicha(); },
    quitarEquipo(i, id) { const f = settings.fichas[i]; f.equipos = (f.equipos || []).filter(x => x !== id); trasCambioFicha(); },
    borrarFicha(i) {
      const f = settings.fichas[i];
      if (!f || !esPropia(f) || !confirm(`¿Borrar la ficha "${f.nombre}"?`)) return;
      settings.fichas.splice(i, 1); delArchivo("ficha_" + f.id); trasCambioFicha();
    },
    async bdSubirFichas(files, cat) {
      files = [...(files || [])]; if (!files.length) return 0;
      let ok = 0;
      await conEspera(files.length > 1 ? `Subiendo datasheet 1 de ${files.length}…` : "Subiendo el datasheet…", async (w) => {
        for (let i = 0; i < files.length; i++) {
          w.texto(files.length > 1 ? `Subiendo datasheet ${i + 1} de ${files.length}…` : "Subiendo el datasheet…");
          try { await agregarFicha(files[i], cat); ok++; } catch (e) { showToast(String(e.message || e), "error"); }
        }
      });
      if (ok) renderAjustes();
      return ok;
    },
    subirFichaAjustes(input) {
      const file = input.files && input.files[0]; input.value = "";
      if (!file) return;
      conEspera("Procesando la ficha…", async () => { await agregarFicha(file); renderAjustes(); showToast("Ficha agregada. Elige con qué equipos sale.", "success"); });
    },
    subirFotosAjustes(input) {
      const files = [...(input.files || [])]; input.value = "";
      if (!files.length) return;
      conEspera("Subiendo fotos…", async () => { await agregarFotos(files); renderAjustes(); showToast("Fotos agregadas", "success"); });
    },
    _ctx: () => ultimoCtx,
    // Herramientas compartidas con el módulo de sometimientos
    _arch: { get: getArchivo, put: putArchivo, del: delArchivo, aImagenes: archivoAImagenes, subiendo: () => subiendo },
    base: BASE,
    // Páginas de fichas técnicas (paneles, inversores y baterías) según los equipos elegidos
    async fichasPaginas(o) {
      biblio();
      const ctx = { panelQty: o.panelQty || 0, panelW: o.panelW || 0, marcaPanel: o.marcaPanel || MARCAS_PANEL[0], modeloPanel: o.modeloPanel || "", equipos: new Set([...(o.inversores || []), ...(o.baterias || [])]), doc: { fichas: {} } };
      ctx.fichaPanel = fichaPanelId(ctx);
      const out = [];
      for (const f of settings.fichas.filter(x => (x.cat || 6) <= 3 || (x.cat === 6 && (x.equipos || []).length)).filter(x => fichaAuto(x, ctx)).sort((a, b) => (a.cat || 6) - (b.cat || 6))) {
        for (let p = 1; p <= (f.paginas || 1); p++) {
          let src;
          if (esPropia(f)) { const a = await getArchivo("ficha_" + f.id); src = a && a.paginas && a.paginas[p - 1]; }
          else src = `${BASE}fichas/${f.id}-${p}.jpg`;
          if (src) out.push({ src, completa: !!f.completa, nombre: f.nombre });
        }
      }
      return out;
    }
  };
})();
