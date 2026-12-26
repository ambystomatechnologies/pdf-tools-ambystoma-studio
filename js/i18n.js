/**
 * PDF Tools Ambystoma Studio - Internationalization (i18n)
 * Language Support: Spanish (Default) & English
 */

const I18N_DICTIONARY = {
  en: {
    // Page metadata
    pageTitle: "PDF Tools Ambystoma Studio · Merge, Cut, Create & Edit PDF Online Free",
    pageDesc: "Merge, cut, create from images, edit text, annotate, fill & sign, protect, redact, compress and convert PDFs 100% free and privately in your browser by Ambystoma Technologies.",
    
    // Header
    brandTitle: "PDF Tools <span>Ambystoma Studio</span>",
    brandDesc: "Merge, Cut, Create & Edit PDF Studio",
    btnAbout: "About",
    btnAboutTitle: "About and Terms of Use",
    securityBadgeText: "100% Private",
    securityBadgeTitle: "Your documents never leave your computer",

    // Tabs
    tabMerge: "Merge PDFs",
    tabCut: "Cut / Split PDF",
    tabImg2Pdf: "Create PDF with Images",
    tabStudio: "PDF Editor & Tools",

    // Tab 4: PDF Studio
    studioBadge: "PDF Studio · 100% Local",
    studioOpenPdf: "Open PDF",
    studioAllTools: "All Tools",
    studioHideTools: "Hide Quick Tools",
    studioShowTools: "Show Quick Tools",
    studioExpand: "Expand",
    studioCollapse: "Exit Fullscreen",
    studioLoadingTitle: "Starting PDF Studio Engine...",
    studioLoadingDesc: "Loading 100% local WebAssembly workspace. Your files never leave your device.",
    studioLoadError: "Could not initialize WebGL / WebAssembly in this browser.",
    studioToolEdit: "Edit PDF",
    studioToolEditTip: "Edit text & images, add text, watermarks, headers, footers, backgrounds, links and Bates numbering",
    studioToolComment: "Annotate & Comment",
    studioToolCommentTip: "Highlight, sticky notes, underline, strikethrough, freehand drawing and shapes",
    studioToolFillSign: "Fill & Sign",
    studioToolFillSignTip: "Fill text, checkmarks, dates, draw or scan signatures and initials",
    studioToolForm: "Forms",
    studioToolFormTip: "Detect, fill, design interactive PDF forms, flatten or import/export data",
    studioToolStamp: "Stamps",
    studioToolStampTip: "Place approved, confidential, draft, sign-here or custom stamps",
    studioToolOrganize: "Organize & Crop",
    studioToolOrganizeTip: "Visual page grid: reorder, rotate, insert, replace, crop, page boxes and labels",
    studioToolProtect: "Protect & Password",
    studioToolProtectTip: "Encrypt with AES-256 password, manage permissions or remove hidden metadata",
    studioToolRedact: "Redact & Sanitize",
    studioToolRedactTip: "Permanently redact sensitive text, areas or pages and sanitize document",
    studioToolCompress: "Compress PDF",
    studioToolCompressTip: "Reduce PDF file size and run advanced compression",
    studioToolExport: "Export PDF",
    studioToolExportTip: "Export PDF to Word (.docx), PowerPoint (.pptx), PNG images, HTML, RTF or plain text",
    studioToolCompare: "Compare PDFs",
    studioToolCompareTip: "Compare two PDF documents side by side to detect text and visual changes",
    studioToolMeasure: "Measure",
    studioToolMeasureTip: "Measure distance, perimeter and area with custom drawing scale",
    studioToolCert: "Certificates",
    studioToolCertTip: "Digitally sign, certify and validate PDF certificates",
    studioToolA11y: "Accessibility",
    studioToolA11yTip: "Accessibility checker, auto-tagging, alt text and tags panel",
    studioToolStandards: "PDF/A Standards",
    studioToolStandardsTip: "Save document as archival PDF/A standard",
    studioToolCreate: "Create PDF",
    studioToolCreateTip: "Create blank PDF or generate PDF from files, images or clipboard",
    studioToolActions: "Guided Actions",
    studioToolActionsTip: "Run guided batch workflows like Prepare for Distribution or Optimize Scans",

    // Tab 1: Merge
    mergeDropTitle: "Drag your PDF files here",
    mergeDropBrowse: "or <button type=\"button\" class=\"btn-link\" id=\"btn-browse-merge\">browse on your device</button>",
    mergeDropTip: "You can add multiple files and arrange them in any order",
    mergeSelectedTitle: "Selected files (<span id=\"merge-file-count\">0</span>)",
    mergeSelectedSubtitle: "They will be merged in the order shown below",
    btnAddMoreMerge: "Add more",
    btnClearMerge: "Clear list",
    mergeOutputLabel: "PDF file name:",
    mergeOutputPlaceholder: "file_name",
    btnDoMerge: "Download Merged PDF",

    // Tab 2: Cut / Split
    cutDropTitle: "Select a PDF file to cut",
    cutDropBrowse: "or <button type=\"button\" class=\"btn-link\" id=\"btn-browse-cut\">browse on your device</button>",
    cutDropTip: "You will be able to select pages visually, by quick range, or by typing specific page numbers",
    btnChangeCutPdf: "Change file",
    cutOptionsTitle: "Page Selection Options",
    rangeQuickLabel: "Quick Range:",
    rangeFromLabel: "From:",
    rangeToLabel: "To:",
    btnApplySpinRange: "Select Range",
    customRangeLabel: "Custom page expression:",
    customRangePlaceholder: "Example: 1-4, 7, 10-12",
    btnApplyCustomRange: "Apply Text",
    counterSelectedLabel: "Selected pages:",
    counterOf: "of",
    btnSelectAll: "Select all",
    btnDeselectAll: "Deselect all",
    btnInvert: "Invert",
    pagesGridLegend: "Click on any page to select or deselect it",
    cutOutputLabel: "PDF file name:",
    cutOutputPlaceholder: "file_name",
    btnDoCut: "Download Cut PDF",

    // Tab 3: Images to PDF
    img2pdfDropTitle: "Drag your photos or images here",
    img2pdfDropDesc: "Supported formats: JPG, PNG, WebP, BMP (You can select multiple images at once)",
    btnBrowseImg2Pdf: "Select Images",
    magicContrastTitle: "🪄 Magic Contrast",
    magicContrastDesc: "Paper contrast (whitens background)",
    magicContrastTooltip: "Enable or disable scanned document enhancement (whitens paper and darkens text)",
    pageSizeLabel: "Size:",
    orientationLabel: "Orientation:",
    marginsLabel: "Margins:",
    optSizeA4: "A4 (210 × 297 mm)",
    optSizeLetter: "Letter",
    optSizeAuto: "Fit to Image",
    optOriAuto: "Automatic",
    optOriPortrait: "Portrait",
    optOriLandscape: "Landscape",
    optMarginNone: "No margin (0)",
    optMarginSmall: "Small (10 mm)",
    optMarginNormal: "Normal (20 mm)",
    btnAddMoreImg2Pdf: "Add Photos",
    btnClearImg2Pdf: "Clear All",
    imagesCountSuffix: "prepared for PDF",
    summaryTipImg2Pdf: "💡 You can crop or rotate each image individually before generating the PDF.",
    img2pdfOutputLabel: "PDF file name:",
    img2pdfOutputPlaceholder: "document_name",
    btnDoImg2Pdf: "Download PDF with Images",

    // Sidebar
    adLabel: "ADVERTISEMENT",
    featureCardTitle: "Security & Speed",
    feature1: "100% in-browser processing",
    feature2: "Your documents are never uploaded to any server",
    feature3: "No daily limits or mandatory registration",

    // Footer
    footerCopy: "© 2026 PDF Tools Ambystoma Studio • Open-source tool hosted on GitHub Pages",
    footerLink1: "Total Privacy",
    footerLink2: "Serverless",
    footerLink3: "Fast & Secure",

    // Progress Modal
    progressDefaultTitle: "Processing file...",
    progressDefaultDesc: "Please wait a moment while we prepare your document.",

    // About Modal
    aboutTitle: "About PDF Tools Ambystoma Studio",
    aboutDevBadge: "Development & Contact",
    aboutDevDesc: "Secure, accessible, and high-performance digital tools.",
    aboutFreeTitle: "✨ 100% Free Tool and Service",
    aboutFreeDesc: "<strong>PDF Tools Ambystoma Studio</strong> is a <strong>100% free and open-access</strong> utility. It requires no registration, contains no paid subscriptions, and has no hidden fees. You can <strong>merge unlimited PDF documents</strong>, <strong>cut and split pages</strong>, or <strong>create PDF files from images</strong> as often as you need with zero usage limits and complete confidentiality.",
    aboutPrivacyTitle: "100% On-Device Processing",
    aboutPrivacyDesc: "This application processes your PDF files <strong>exclusively inside your web browser's memory</strong>. No external server, backend, or cloud storage is used. Your confidential documents never leave your computer and are inaccessible to third parties.",
    aboutLegalTitle: "Terms of Use and Disclaimer",
    aboutLegalDesc: "PDF Tools Studio is distributed solely as a <strong>neutral software utility</strong> for digital file organization and manipulation.",
    aboutLegalItem1: "<strong>Intellectual Property:</strong> The user is solely and exclusively responsible for the origin, content, licensing, and copyright of any document cut, merged, extracted, or downloaded through this tool.",
    aboutLegalItem2: "<strong>Full Disclaimer of Liability:</strong> <em>Ambystoma Technologies</em> is completely and expressly indemnified and released from any liability, damage, litigation, direct or indirect harm, or sanction arising from improper use by users or third parties, particularly regarding copyright infringement, plagiarism, or unauthorized disclosure of confidential material.",
    aboutLegalItem3: "<strong>\"As-Is\" Service:</strong> The service is provided without warranties of any kind, express or implied, regarding fitness for particular purposes or uninterrupted availability.",
    btnAcceptAbout: "Understood & Accept",

    // Crop Modal
    cropModalHeading: "Crop Page Image",
    cropInstructions: "Drag the box or its corners over the document to define the desired crop area.",
    btnPresetFree: "Free",
    btnPresetA4: "A4 Ratio",
    btnCropReset: "Full Image",
    btnCropCancel: "Cancel",
    btnCropApply: "Apply Crop",

    // Dynamic Toasts & Alerts
    toast_select_only_pdf: "Please select only .PDF files",
    toast_read_error: 'Could not read "{name}": {msg}',
    toast_files_added: "{count} file(s) added successfully",
    toast_list_cleared: "List cleared",
    toast_add_at_least_one_pdf: "Add at least one PDF file to merge.",
    toast_merge_success: "Merged PDF downloaded successfully!",
    toast_merge_error: "Error merging files: {msg}",
    toast_pdf_no_pages: "The selected PDF contains no pages.",
    toast_file_loaded: 'File "{name}" loaded ({count} pages)',
    toast_file_read_error: "Could not read the PDF file: {msg}",
    toast_range_applied: "Range applied: pages {start} to {end}",
    toast_range_format_error: "Enter a range like '1-3, 5, 8-10'",
    toast_range_invalid: "No valid pages recognized in range (1 to {total})",
    toast_range_selected: "{count} pages selected from text",
    toast_no_file_loaded: "No file loaded.",
    toast_select_at_least_one_page: "You must select at least one page to save.",
    toast_cut_success: "PDF saved with {count} pages successfully!",
    toast_cut_error: "Could not generate the new PDF: {msg}",
    toast_magic_enabled: "🪄 Magic Contrast enabled: Whitens paper backgrounds and sharpens text.",
    toast_magic_disabled: "Magic Contrast disabled: Showing photos in original natural color.",
    toast_images_cleared: "All images have been cleared.",
    toast_invalid_images: "Please select valid image files (JPG, PNG, WebP, BMP, HEIC).",
    toast_images_loaded: "{count} image(s) loaded successfully.",
    toast_images_optimized: "{count} image(s) optimized and ready.",
    toast_images_process_error: "An error occurred while processing some images.",
    toast_page_rotated: "Page {num} rotated 90°.",
    toast_image_removed: "Image removed from list.",
    toast_crop_saved: "Crop saved successfully.",
    toast_add_at_least_one_image: "You must add at least one image to generate the PDF.",
    toast_img2pdf_success: '✓ "{name}" generated and downloaded successfully.',
    toast_img2pdf_error: "Error compiling PDF from images.",
    confirm_clear_images: "Are you sure you want to clear all images?",
    progress_merging_title: "Merging PDF files...",
    progress_merging_desc: "Combining {count} documents into a single PDF...",
    progress_cutting_title: "Cutting and extracting pages...",
    progress_cutting_desc: "Extracting {count} pages from the document...",
    progress_optimizing_title: "Optimizing images for high performance...",
    progress_optimizing_desc: "Compressing and preparing image {current} of {total}...",
    progress_pdf_page: "Embedding page {current} of {total} into PDF...",
    progress_img2pdf_title: "Generating PDF document...",
    progress_img2pdf_desc_magic: "Applying magic contrast enhancement and embedding high-definition images...",
    progress_img2pdf_desc_normal: "Compiling your images into a high-quality PDF document...",
    badge_pages_count: "{count} pages",
    card_page_label: "Page {num}",
    btn_rotate_title: "Rotate 90°",
    btn_crop_title: "Crop Image",
    btn_delete_title: "Remove from list",
    // Donate Modal
    btnDonate: "Donate",
    donateModalBadge: "COMMUNITY & OPEN SOURCE",
    donateModalTitle: "Support Ambystoma Technologies",
    donateModalSubtitle: "Empowering open science, free tools, and tailored deep-tech solutions",
    donateModalIntro: "At <strong>Ambystoma Technologies</strong>, alongside developing custom hardware and software solutions, we believe in democratizing access to science and computing. That is why we actively build and maintain <strong>100% free and Open Source tools</strong> for researchers, students, and lab professionals worldwide.<br><br>Donations directly fund infrastructure, ensure continuous maintenance, and empower us to keep creating public tools for everyone. Every contribution drives open science forward!",
    donateGlobalRegion: "Anywhere in the world",
    donateGlobalTitle: "PayPal International",
    donateGlobalLabel: "PayPal Account / Email:",
    donateCopyEmail: "Copy Email",
    donateCopied: "Copied! ✓",
    donateOpenPaypal: "Open PayPal ↗",
    donateArgRegion: "From Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Automatic monthly contribution:",
    donateArgSubDesc: "Automatically support the development of free & Open Source scientific tools by Ambystoma Technologies every month. Pause or cancel anytime.",
    donateMpBtn: "💙 Support Monthly via Mercado Pago ↗",
    donateArgOnceLabel: "Or one-time donation (Alias):",
    donateCopyAlias: "Copy Alias",
    donateFooterNote: "💡 Thank you for empowering Latin American deep tech and open scientific research.",
    donateCryptoRegion: "Decentralized / Web3",
    donateCryptoTitle: "Cryptocurrency",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "BTC Address (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "ETH Address (Ethereum Network · ERC-20):",
    donateCopyBtc: "Copy BTC Address",
    donateCopyEth: "Copy ETH Address",
    donateCryptoBtcWarn: "<strong>SECURITY WARNING:</strong> Send only Bitcoin (BTC) to this address (Native SegWit BIP-84 format). If you do not send using the exact configuration, the funds will never reach their destination and will be lost.",
    donateCryptoEthWarn: "<strong>SECURITY WARNING:</strong> Send only Ethereum (ETH) to this address (Ethereum ERC-20 network). If you do not send using the exact configuration, the funds will never reach their destination and will be lost."
  },

  es: {
    // Page metadata
    pageTitle: "PDF Tools Ambystoma Studio · Combinar, Cortar, Crear y Editar PDF Gratis",
    pageDesc: "Combina, corta, crea desde imágenes, edita texto, anota, firma, protege, censura, comprime y convierte PDFs 100% gratis y de forma privada en tu navegador por Ambystoma Technologies.",

    // Header
    brandTitle: "PDF Tools <span>Ambystoma Studio</span>",
    brandDesc: "Combinar, Cortar, Crear y Editar PDF",
    btnAbout: "About",
    btnAboutTitle: "Acerca de y Términos de Uso",
    securityBadgeText: "100% Privado",
    securityBadgeTitle: "Tus documentos no salen de tu equipo",

    // Tabs
    tabMerge: "Combinar PDFs",
    tabCut: "Cortar / Dividir PDF",
    tabImg2Pdf: "Generar PDF con Imágenes",
    tabStudio: "Editor PDF y Herramientas",

    // Tab 4: PDF Studio
    studioBadge: "Estudio PDF · 100% Local",
    studioOpenPdf: "Abrir PDF",
    studioAllTools: "Todas las Herramientas",
    studioHideTools: "Ocultar Accesos Rápidos",
    studioShowTools: "Mostrar Accesos Rápidos",
    studioExpand: "Expandir",
    studioCollapse: "Salir de Pantalla Completa",
    studioLoadingTitle: "Iniciando Motor de Estudio PDF...",
    studioLoadingDesc: "Cargando entorno WebAssembly 100% local. Tus archivos nunca salen de tu equipo.",
    studioLoadError: "No se pudo inicializar WebGL / WebAssembly en este navegador.",
    studioToolEdit: "Editar PDF",
    studioToolEditTip: "Editar texto e imágenes, añadir texto, marcas de agua, encabezados, pies, fondos, enlaces y numeración Bates",
    studioToolComment: "Anotar y Comentar",
    studioToolCommentTip: "Resaltar, notas adhesivas, subrayado, tachado, dibujo a mano alzada y formas",
    studioToolFillSign: "Rellenar y Firmar",
    studioToolFillSignTip: "Escribir texto, marcas, fecha, dibujar o escanear firma e iniciales",
    studioToolForm: "Formularios",
    studioToolFormTip: "Detectar, rellenar y diseñar campos de formulario interactivos, aplanar o importar/exportar datos",
    studioToolStamp: "Sellos",
    studioToolStampTip: "Añadir sellos dinámicos, de firma, comerciales o personalizados",
    studioToolOrganize: "Organizar y Recortar",
    studioToolOrganizeTip: "Cuadrícula visual: reordenar, rotar, insertar, reemplazar, recortar, cajas y etiquetas de página",
    studioToolProtect: "Proteger con Contraseña",
    studioToolProtectTip: "Cifrar con contraseña AES-256, permisos de documento o eliminar información oculta",
    studioToolRedact: "Censurar y Sanear",
    studioToolRedactTip: "Ocultar permanentemente texto, áreas o páginas sensibles y limpiar metadatos",
    studioToolCompress: "Comprimir PDF",
    studioToolCompressTip: "Reducir el tamaño del archivo PDF y optimización avanzada",
    studioToolExport: "Exportar PDF",
    studioToolExportTip: "Exportar PDF a Word (.docx), PowerPoint (.pptx), imágenes PNG, HTML, RTF o texto plano",
    studioToolCompare: "Comparar PDFs",
    studioToolCompareTip: "Comparar dos documentos PDF lado a lado para detectar diferencias visuales y de texto",
    studioToolMeasure: "Medir",
    studioToolMeasureTip: "Medir distancias, perímetros y áreas con escala de dibujo",
    studioToolCert: "Certificados",
    studioToolCertTip: "Firmar digitalmente, certificar y validar firmas digitales",
    studioToolA11y: "Accesibilidad",
    studioToolA11yTip: "Comprobador de accesibilidad, etiquetado automático, texto alternativo y panel de etiquetas",
    studioToolStandards: "Estándares PDF/A",
    studioToolStandardsTip: "Guardar documento en formato de archivo estándar PDF/A",
    studioToolCreate: "Crear PDF",
    studioToolCreateTip: "Crear PDF en blanco o generar PDF desde archivos, imágenes o portapapeles",
    studioToolActions: "Acciones Guiadas",
    studioToolActionsTip: "Ejecutar asistentes como Preparar para distribución u Optimizar documentos escaneados",

    // Tab 1: Merge
    mergeDropTitle: "Arrastra tus archivos PDF aquí",
    mergeDropBrowse: "o <button type=\"button\" class=\"btn-link\" id=\"btn-browse-merge\">selecciónalos desde tu dispositivo</button>",
    mergeDropTip: "Puedes añadir varios archivos y organizarlos en el orden que prefieras",
    mergeSelectedTitle: "Archivos seleccionados (<span id=\"merge-file-count\">0</span>)",
    mergeSelectedSubtitle: "Se unirán en el orden mostrado a continuación",
    btnAddMoreMerge: "Añadir más",
    btnClearMerge: "Limpiar lista",
    mergeOutputLabel: "Nombre del archivo PDF:",
    mergeOutputPlaceholder: "Nombre de archivo",
    btnDoMerge: "Descargar PDF Combinado",

    // Tab 2: Cut / Split
    cutDropTitle: "Selecciona un archivo PDF para cortar",
    cutDropBrowse: "o <button type=\"button\" class=\"btn-link\" id=\"btn-browse-cut\">explorar en tu dispositivo</button>",
    cutDropTip: "Podrás seleccionar las páginas visualmente, por rango rápido o escribiendo páginas específicas",
    btnChangeCutPdf: "Cambiar archivo",
    cutOptionsTitle: "Opciones de Selección de Páginas",
    rangeQuickLabel: "Rango Rápido:",
    rangeFromLabel: "Desde:",
    rangeToLabel: "Hasta:",
    btnApplySpinRange: "Seleccionar Rango",
    customRangeLabel: "Texto de páginas personalizadas:",
    customRangePlaceholder: "Ejemplo: 1-4, 7, 10-12",
    btnApplyCustomRange: "Aplicar Texto",
    counterSelectedLabel: "Páginas seleccionadas:",
    counterOf: "de",
    btnSelectAll: "Seleccionar todas",
    btnDeselectAll: "Deseleccionar todas",
    btnInvert: "Invertir",
    pagesGridLegend: "Haz clic en cualquier página para marcarla o desmarcarla",
    cutOutputLabel: "Nombre del archivo PDF:",
    cutOutputPlaceholder: "Nombre de archivo",
    btnDoCut: "Descargar PDF Cortado",

    // Tab 3: Images to PDF
    img2pdfDropTitle: "Arrastra tus fotos o imágenes aquí",
    img2pdfDropDesc: "Formatos soportados: JPG, PNG, WebP, BMP (Puedes seleccionar múltiples imágenes a la vez)",
    btnBrowseImg2Pdf: "Seleccionar Imágenes",
    magicContrastTitle: "🪄 Contraste Mágico",
    magicContrastDesc: "Contraste de papel (blanquea fondo)",
    magicContrastTooltip: "Activa o desactiva el realce de documento escaneado (blanquea fondos y oscurece texto)",
    pageSizeLabel: "Tamaño:",
    orientationLabel: "Orientación:",
    marginsLabel: "Márgenes:",
    optSizeA4: "A4 (210 × 297 mm)",
    optSizeLetter: "Carta / Letter",
    optSizeAuto: "Ajustar a Imagen",
    optOriAuto: "Automática",
    optOriPortrait: "Vertical",
    optOriLandscape: "Horizontal",
    optMarginNone: "Sin margen (0)",
    optMarginSmall: "Pequeño (10 mm)",
    optMarginNormal: "Normal (20 mm)",
    btnAddMoreImg2Pdf: "Añadir Fotos",
    btnClearImg2Pdf: "Vaciar Todo",
    imagesCountSuffix: "preparadas para el PDF",
    summaryTipImg2Pdf: "💡 Puedes cortar o rotar cada imagen individualmente antes de generar el PDF.",
    img2pdfOutputLabel: "Nombre del archivo PDF:",
    img2pdfOutputPlaceholder: "nombre_del_documento",
    btnDoImg2Pdf: "Descargar PDF con Imágenes",

    // Sidebar
    adLabel: "PUBLICIDAD",
    featureCardTitle: "Seguridad & Velocidad",
    feature1: "Procesamiento 100% en tu navegador",
    feature2: "Tus documentos no se suben a ningún servidor",
    feature3: "Sin límites diarios ni registro obligatorio",

    // Footer
    footerCopy: "© 2026 PDF Tools Ambystoma Studio • Herramienta de código abierto alojada en GitHub Pages",
    footerLink1: "Privacidad Total",
    footerLink2: "Sin Servidor",
    footerLink3: "Rápido & Seguro",

    // Progress Modal
    progressDefaultTitle: "Procesando archivo...",
    progressDefaultDesc: "Por favor espera un momento mientras preparamos tu documento.",

    // About Modal
    aboutTitle: "Acerca de PDF Tools Ambystoma Studio",
    aboutDevBadge: "Desarrollo & Contacto",
    aboutDevDesc: "Herramientas digitales seguras, accesibles y de alto rendimiento.",
    aboutFreeTitle: "✨ Herramienta y Servicio 100% Totalmente Gratuito",
    aboutFreeDesc: "<strong>PDF Tools Ambystoma Studio</strong> es una herramienta <strong>100% gratuita y de libre acceso</strong>. No requiere ningún tipo de registro, no contiene suscripciones de pago ni tarifas ocultas. Puedes <strong>combinar documentos PDF ilimitados</strong>, <strong>cortar y dividir páginas</strong> o <strong>crear archivos PDF a partir de imágenes</strong> todas las veces que lo necesites sin límites de uso y con total confidencialidad.",
    aboutPrivacyTitle: "Procesamiento 100% en tu Dispositivo",
    aboutPrivacyDesc: "Esta aplicación procesa tus archivos PDF <strong>exclusivamente dentro de la memoria de tu propio navegador web</strong>. No se utiliza ningún servidor externo, backend ni almacenamiento en la nube. Tus documentos confidenciales nunca salen de tu ordenador ni son accesibles por terceros.",
    aboutLegalTitle: "Términos de Uso y Exención de Responsabilidad",
    aboutLegalDesc: "PDF Tools Studio se distribuye únicamente como una <strong>herramienta técnica de software neutral</strong> para la organización y manipulación de archivos digitales.",
    aboutLegalItem1: "<strong>Propiedad Intelectual:</strong> El usuario es el único y exclusivo responsable del origen, contenido, licencias y derechos de autor de cualquier documento que corte, combine, extraiga o descargue a través de esta herramienta.",
    aboutLegalItem2: "<strong>Liberación Total de Responsabilidad:</strong> <em>Ambystoma Technologies</em> queda total y expresamente eximida de cualquier culpa, daño, litigio, perjuicio directo o indirecto o sanción derivada del uso indebido que usuarios o terceros realicen de esta herramienta, en particular en casos de infracción a leyes de propiedad intelectual, derechos de autor, plagio o divulgación de material confidencial no autorizado.",
    aboutLegalItem3: "<strong>Uso \"Tal Cual\" (As-Is):</strong> El servicio se provee sin garantías de ninguna índole, expresas o implícitas, respecto de su adecuación para fines particulares o continuidad ininterrumpida.",
    btnAcceptAbout: "Comprendido y Aceptar",

    // Crop Modal
    cropModalHeading: "Recortar Imagen de Página",
    cropInstructions: "Arrastra el recuadro o sus esquinas sobre el documento para definir el área de corte deseada.",
    btnPresetFree: "Libre",
    btnPresetA4: "Proporción A4",
    btnCropReset: "Imagen Completa",
    btnCropCancel: "Cancelar",
    btnCropApply: "Aplicar Recorte",

    // Dynamic Toasts & Alerts
    toast_select_only_pdf: "Por favor selecciona únicamente archivos con formato .PDF",
    toast_read_error: 'No se pudo leer "{name}": {msg}',
    toast_files_added: "Se han añadido {count} archivo(s) correctamente",
    toast_list_cleared: "Lista limpiada",
    toast_add_at_least_one_pdf: "Añade al menos un archivo PDF para combinar.",
    toast_merge_success: "¡Archivo combinado descargado con éxito!",
    toast_merge_error: "Error al combinar archivos: {msg}",
    toast_pdf_no_pages: "El archivo PDF seleccionado no contiene páginas.",
    toast_file_loaded: 'Archivo "{name}" cargado ({count} páginas)',
    toast_file_read_error: "No se pudo leer el archivo PDF: {msg}",
    toast_range_applied: "Rango aplicado: páginas {start} a {end}",
    toast_range_format_error: "Escribe un rango como '1-3, 5, 8-10'",
    toast_range_invalid: "No se reconocieron páginas válidas en el rango (1 a {total})",
    toast_range_selected: "Se seleccionaron {count} páginas del texto",
    toast_no_file_loaded: "No hay ningún archivo cargado.",
    toast_select_at_least_one_page: "Debes seleccionar al menos una página para guardar.",
    toast_cut_success: "¡PDF guardado con {count} páginas exitosamente!",
    toast_cut_error: "No se pudo generar el nuevo PDF: {msg}",
    toast_magic_enabled: "🪄 Contraste Mágico activado: Blanquea fondos de papel y resalta texto.",
    toast_magic_disabled: "Contraste Mágico desactivado: Mostrando fotos en color natural.",
    toast_images_cleared: "Se han vaciado todas las imágenes.",
    toast_invalid_images: "Por favor selecciona archivos de imagen válidos (JPG, PNG, WebP, BMP, HEIC).",
    toast_images_loaded: "{count} imagen(es) cargada(s) con éxito.",
    toast_images_optimized: "{count} imagen(es) optimizada(s) y lista(s).",
    toast_images_process_error: "Ocurrió un error al procesar algunas imágenes.",
    toast_page_rotated: "Página {num} rotada 90°.",
    toast_image_removed: "Imagen eliminada de la lista.",
    toast_crop_saved: "Recorte guardado con éxito.",
    toast_add_at_least_one_image: "Debes añadir al menos una imagen para generar el PDF.",
    toast_img2pdf_success: '✓ "{name}" generado y descargado exitosamente.',
    toast_img2pdf_error: "Error al compilar el PDF de imágenes.",
    confirm_clear_images: "¿Estás seguro de vaciar todas las imágenes?",
    progress_merging_title: "Combinando archivos PDF...",
    progress_merging_desc: "Uniendo {count} documentos en un solo PDF...",
    progress_cutting_title: "Cortando y extrayendo páginas...",
    progress_cutting_desc: "Extrayendo {count} páginas del documento...",
    progress_optimizing_title: "Optimizando imágenes para alto rendimiento...",
    progress_optimizing_desc: "Comprimiendo y preparando imagen {current} de {total}...",
    progress_pdf_page: "Incrustando página {current} de {total} en el PDF...",
    progress_img2pdf_title: "Generando documento PDF...",
    progress_img2pdf_desc_magic: "Aplicando realce de contraste mágico e incrustando imágenes en alta definición...",
    progress_img2pdf_desc_normal: "Compilando tus imágenes en un documento PDF de alta calidad...",
    badge_pages_count: "{count} páginas",
    card_page_label: "Página {num}",
    btn_rotate_title: "Rotar 90°",
    btn_crop_title: "Recortar imagen",
    btn_delete_title: "Eliminar de la lista",
    // Modal Donaciones
    btnDonate: "Donar",
    donateModalBadge: "COMUNIDAD Y OPEN SOURCE",
    donateModalTitle: "Apoyar a Ambystoma Technologies",
    donateModalSubtitle: "Impulsando la ciencia abierta, herramientas gratuitas y tecnología de vanguardia",
    donateModalIntro: "En <strong>Ambystoma Technologies</strong>, además de desarrollar soluciones tecnológicas y científicas a medida, creemos firmemente en democratizar el acceso al conocimiento y la computación. Por ello, dedicamos gran parte de nuestro esfuerzo a crear y mantener <strong>herramientas 100% gratuitas y de código abierto (Open Source)</strong> para estudiantes, investigadores y laboratorios de todo el mundo.<br><br>Las donaciones nos permiten costear servidores, acelerar nuevas utilidades públicas y mantener vivas y actualizadas las herramientas disponibles. ¡Tu aporte voluntario hace una gran diferencia en la comunidad!",
    donateGlobalRegion: "De cualquier parte del mundo",
    donateGlobalTitle: "PayPal Internacional",
    donateGlobalLabel: "Cuenta / Correo de PayPal:",
    donateCopyEmail: "Copiar Correo",
    donateCopied: "¡Copiado! ✓",
    donateOpenPaypal: "Ir a PayPal ↗",
    donateArgRegion: "Desde Argentina",
    donateArgTitle: "Mercado Pago",
    donateArgSubLabel: "Aporte mensual automático:",
    donateArgSubDesc: "Apoya mes a mes de forma automática el desarrollo de herramientas científicas gratuitas y Open Source de Ambystoma Technologies. Puedes pausar o cancelar cuando quieras.",
    donateMpBtn: "💙 Aportar mensualmente con Mercado Pago ↗",
    donateArgOnceLabel: "O donación por única vez (Alias):",
    donateCopyAlias: "Copiar Alias",
    donateFooterNote: "💡 Muchas gracias por apoyar la investigación científica independiente y el desarrollo tecnológico latinoamericano.",
    donateCryptoRegion: "Descentralizado / Web3",
    donateCryptoTitle: "Criptomonedas",
    donateCryptoTabBtc: "Bitcoin (BTC)",
    donateCryptoTabEth: "Ethereum (ETH)",
    donateCryptoBtcLabel: "Dirección BTC (Native SegWit · BIP-84):",
    donateCryptoEthLabel: "Dirección ETH (Red Ethereum · ERC-20):",
    donateCopyBtc: "Copiar Dirección BTC",
    donateCopyEth: "Copiar Dirección ETH",
    donateCryptoBtcWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Bitcoin (BTC) a esta dirección (formato Native SegWit BIP-84). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán.",
    donateCryptoEthWarn: "<strong>AVISO DE SEGURIDAD:</strong> Envía únicamente Ethereum (ETH) a esta dirección (red Ethereum ERC-20). Si no envías con la configuración exacta, los fondos jamás llegarán a destino y se perderán."
  }
};

window.I18N_DICTIONARY = I18N_DICTIONARY;
window.currentLang = 'es';

window.t = function(key, params = {}) {
  const lang = window.currentLang || 'es';
  const dict = I18N_DICTIONARY[lang] || I18N_DICTIONARY['es'];
  let text = dict[key] || (I18N_DICTIONARY['es'] && I18N_DICTIONARY['es'][key]) || key;
  for (const [pKey, pVal] of Object.entries(params)) {
    text = text.replace(new RegExp(`\\{${pKey}\\}`, 'g'), pVal);
  }
  return text;
};

window.setLanguage = function(lang, savePreference = true) {
  if (!I18N_DICTIONARY[lang]) lang = 'es';
  window.currentLang = lang;
  document.documentElement.lang = lang;
  if (savePreference) {
    localStorage.setItem('pdftools_lang_v2', lang);
  }

  const dict = I18N_DICTIONARY[lang];

  // Actualizar metadatos
  if (dict.pageTitle) document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict.pageDesc) metaDesc.setAttribute('content', dict.pageDesc);

  // Actualizar todos los elementos con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // Actualizar placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  // Actualizar tooltips / titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) {
      el.title = dict[key];
    }
  });

  // Actualizar botones SPA / ENG
  const btnEn = document.getElementById('btn-lang-en');
  const btnEs = document.getElementById('btn-lang-es');
  if (btnEn && btnEs) {
    btnEn.classList.toggle('active', lang === 'en');
    btnEs.classList.toggle('active', lang === 'es');
  }

  // Notificar al resto de la aplicación
  window.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
};

window.openDonateModal = function() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
};

window.closeDonateModal = function() {
  const modal = document.getElementById('donate-modal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
};

window.closeDonateModalOnBackdrop = function(event) {
  if (event.target.id === 'donate-modal') {
    window.closeDonateModal();
  }
};

window.switchCryptoTab = function(crypto) {
  const modal = document.getElementById('donate-modal');
  if (!modal) return;
  modal.querySelectorAll('.donate-crypto-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-crypto') === crypto);
  });
  modal.querySelectorAll('.donate-crypto-panel').forEach(panel => {
    panel.classList.toggle('active', panel.getAttribute('data-crypto-panel') === crypto);
  });
};

window.copyToClipboard = function(text, btnElement, successMsg, originalMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(showSuccess).catch(fallback);
  } else {
    fallback();
  }
  function fallback() {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try { document.execCommand('copy'); showSuccess(); } catch (err) { alert('Error: ' + text); }
    document.body.removeChild(textarea);
  }
  function showSuccess() {
    if (!btnElement) return;
    btnElement.classList.add('copied');
    const textSpan = btnElement.querySelector('span');
    const okText = window.t('donateCopied') || (window.currentLang === 'en' ? 'Copied! ✓' : '¡Copiado! ✓');
    if (textSpan) textSpan.textContent = okText;
    setTimeout(() => {
      btnElement.classList.remove('copied');
      if (textSpan) {
        const key = textSpan.getAttribute('data-i18n');
        if (key && I18N_DICTIONARY[window.currentLang] && I18N_DICTIONARY[window.currentLang][key]) {
          textSpan.innerHTML = I18N_DICTIONARY[window.currentLang][key];
        } else {
          textSpan.textContent = originalMsg;
        }
      }
    }, 2200);
  }
};

// Inicialización automática (Español por defecto)
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('pdftools_lang_v2');
  if (saved === 'en') {
    window.setLanguage('en', false);
  } else {
    window.setLanguage('es', false);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.closeDonateModal();
  }
});
