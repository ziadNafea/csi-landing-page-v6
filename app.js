(() => { const gallery = document.querySelector(".lesson-images"), photos = gallery.querySelector("template"); function load() { gallery.replaceChildren(photos.content); } if (!window.IntersectionObserver)
    return load(); new IntersectionObserver(([e], observer) => { if (e.isIntersecting) {
    observer.disconnect();
    load();
} }, { rootMargin: "500px" }).observe(gallery); })();
(() => {
    const words = { "تخطّي": "Skip", "عن البرنامج": "About", "الأيام الستة": "Schedule", "المسارات": "Tracks", "الأسئلة": "FAQs", "سجّل اهتمامك": "Register interest", "طوّر مهاراتك في التدخلات العلاجية للعمود الفقري": "Build your skills in spine interventions", "برنامج تدريبي يجمع بين الأساس العلمي، التدريب العملي، ومشاهدة الحالات الحية، على مدار 6 أيام.": "Six days of lectures, hands-on training and live case observation for physicians.", "30 يناير – 4 فبراير 2027": "30 January – 4 February 2027", "القاهرة": "Cairo", "سجّل اهتمامك واحجز مقعدك": "Request a place", "استكشف المسارات التدريبية": "Explore training tracks", "تجربة تدريبية تربط بين التقييم الإكلينيكي والتطبيق العملي": "From clinical assessment to hands-on practice", "برنامج Comprehensive Spine Intervention (CSI) مخصص للأطباء الراغبين في تطوير معرفتهم ومهاراتهم في التدخلات العلاجية للعمود الفقري.": "Comprehensive Spine Intervention (CSI) is for physicians who want to develop their knowledge and skills in spine interventions.", "خلال البرنامج ستتعرف على أسس تقييم الحالة، وربط الأعراض بنتائج الأشعة، ومبادئ اختيار التدخل المناسب. كما يشمل تدريبًا عمليًا على التدخلات الموجهة بالسونار، وورشًا على Cadavers، إلى جانب مشاهدة حالات علاجية حية، وفقًا للمسار التدريبي المختار.": "Learn how to assess patients, relate imaging findings to symptoms and choose an intervention. Depending on your track, you can also practise ultrasound-guided techniques, attend a cadaver workshop and observe live cases.", "يتضمن البرنامج": "What the programme includes", "محاضرات علمية متخصصة": "Specialist lectures", "قراءة الأشعة وربطها بالتقييم الإكلينيكي": "Imaging interpretation in the context of clinical findings", "تدريب عملي على تقنيات Ultrasound-Guided": "Hands-on practice with ultrasound guidance", "ورشة تدريب على Cadavers واستخدام C-Arm، حسب الباقة": "Cadaver workshop with a C-arm on selected tracks", "مشاهدة حالات علاجية حية، ضمن البرنامج الكامل": "Live case observation on the full programme", "تفاعل ومناقشة مباشرة مع المحاضرين": "Discussion and Q&A with faculty", "ماذا ستتعلم؟": "What you’ll learn", "من فهم الحالة إلى التعرف على خيارات التدخل": "From understanding a case to exploring treatment options", "صُمم البرنامج ليغطي جوانب متعددة من تقييم حالات آلام العمود الفقري والتعرف على التدخلات العلاجية المرتبطة بها.": "The programme covers several aspects of assessing spinal pain and selecting an intervention.", "التقييم الإكلينيكي وقراءة الأشعة": "Clinical assessment and imaging", "التعرّف على العلاقة بين الفحص الإكلينيكي ونتائج X-ray وCT وMRI.": "Relate clinical findings to X-rays, CT, MRI and ultrasound.", "التدخلات الموجهة بالسونار": "Ultrasound-guided interventions", "التعرف على تقنيات حقن الأعصاب والعضلات والمفاصل، مع تدريب عملي ضمن المسارات التي تشمل هذا الجزء.": "Explore techniques for injecting nerves, muscles and joints. Selected tracks include hands-on practice.", "التدخلات المتقدمة": "Advanced interventions", "التعرّف على تقنيات مثل Radiofrequency Ablation وIntradiscal Procedures وEpiduroscopy، بحسب محتوى الباقة.": "Explore radiofrequency ablation, intradiscal procedures and epiduroscopy, depending on your track.", "التدريب على Cadavers": "Cadaver training", "تطبيق عملي على تقنيات مختارة باستخدام C-Arm، تحت إشراف متخصصين.": "Practise selected techniques with a C-arm under specialist supervision.", "مشاهدة الحالات الحية": "Live case observation", "متابعة إجراءات علاجية داخل غرفة العمليات ومناقشة الجوانب الإكلينيكية، ضمن البرنامج الكامل.": "Observe procedures in the operating theatre and discuss clinical decisions on the full programme.", "الفئة المناسبة": "Who it’s for", "برنامج تدريبي للأطباء المهتمين بتدخلات العمود الفقري": "Physicians interested in spine interventions", "هل تحتاج لخبرة سابقة؟": "Do I need prior experience?", "تختلف متطلبات الخبرة حسب المسار. يُشترط أن يكون المشارك طبيبًا، ويوصى بمعرفة أساسية بالسونار لمسار التدخلات الموجهة بالسونار، وبخبرة سابقة في التدخلات أو الـ Fluoroscopy لمسار التدخلات المتقدمة.": "You must be a physician. We recommend basic ultrasound knowledge for the ultrasound track and prior experience with interventions or fluoroscopy for the advanced track.", "التخدير وعلاج الألم": "Anaesthesia and pain medicine", "علاج الألم التداخلي": "Interventional pain medicine", "جراحة المخ والأعصاب": "Neurosurgery", "جراحة العظام": "Orthopaedic surgery", "الطب الطبيعي والتأهيل": "Physical medicine and rehabilitation", "تخصصات طبية أخرى ذات صلة": "Other related specialties", "المحاضرون": "Faculty", "تعلّم بإشراف خبرات متخصصة": "Learn with specialist instructors", "ع": "A", "أ.د. عبد الرحيم العوامي": "Prof. Abdelrahim El Awamy", "أستاذ التخدير وإدارة الألم بكلية الطب، جامعة أسيوط، وزميل الممارسة الدولية لإدارة الألم FIPP. لديه خبرة تتجاوز 15 عامًا في مجالات التخدير وجراحة المخ والأعصاب وإدارة الألم التداخلي.": "Professor of Anaesthesia and Pain Management at Assiut University’s Faculty of Medicine and Fellow of Interventional Pain Practice (FIPP). He has over 15 years of experience in anaesthesia, neurosurgery and interventional pain management.", "م": "M", "د. محمود سويلم": "Dr Mahmoud Swailem", "مدرس التخدير وإدارة الألم التداخلي بكلية الطب، جامعة القاهرة، ومتخصص في التدخلات الموجهة بالموجات فوق الصوتية والأشعة لعلاج آلام العمود الفقري والمفاصل.": "Lecturer in Anaesthesia and Interventional Pain Management at Cairo University’s Faculty of Medicine, specialising in ultrasound and fluoroscopy-guided pain interventions for the spine and joints.", "رحلة البرنامج التدريبية": "Programme schedule", "6 أيام تجمع بين العلم والتطبيق": "Six days of learning and practice", "انزل مع الأيام ليتغير المشهد معها. الحروف A وB وC تبيّن المسارات التي تشمل كل يوم.": "Scroll through the days to see each illustration. A, B and C show which tracks include each day.", "اليوم 1 · السبت 30 يناير": "Day 1 · Saturday 30 January", "التقييم الإكلينيكي وأساسيات آلام أسفل الظهر": "Clinical assessment and the foundations of low back pain", "اليوم 2 · الأحد 31 يناير": "Day 2 · Sunday 31 January", "التصوير الطبي وقراءة الأشعة": "Medical imaging and interpretation", "اليوم 3 · الاثنين 1 فبراير": "Day 3 · Monday 1 February", "التدريب على التدخلات الموجهة بالسونار": "Hands-on ultrasound-guided interventions", "اليوم 4 · الثلاثاء 2 فبراير": "Day 4 · Tuesday 2 February", "التدخلات العلاجية المتقدمة": "Advanced therapeutic interventions", "اليوم 5 · الأربعاء 3 فبراير": "Day 5 · Wednesday 3 February", "ورشة التدريب على Cadavers": "Cadaver workshop", "اليوم 6 · الخميس 4 فبراير": "Day 6 · Thursday 4 February", "اليوم 1": "Day 1", "اطلب البرنامج العلمي الكامل": "Request the full syllabus", "اختر المسار المناسب": "Choose your track", "3 مسارات تدريبية حسب هدفك": "Three tracks for different goals", "كل مسار يبدأ باليوم الأول التأسيسي (30 يناير).": "All tracks start with the foundation day on 30 January.", "دولار أمريكي": "USD", "الأكثر شمولًا": "Most comprehensive", "المسار A": "Track A", "البرنامج التدريبي المتكامل": "Full training programme", "6 أيام · 30 يناير – 4 فبراير": "6 days · 30 January – 4 February", "المحاضرات العلمية والتصوير الطبي والتدريب على Ultrasound والتدخلات المتقدمة وCadavers ومشاهدة الحالات الحية، مع التقييم النهائي وسجل التدريب (Logbook).": "Lectures, imaging, ultrasound training, advanced interventions, cadaver practice and live case observation, with a final assessment and logbook.", "لا يوجد جزء غير مشمول.": "Includes all sessions.", "سجّل اهتمامك بالبرنامج الكامل": "Request the full programme", "المسار B": "Track B", "3 أيام · 30 يناير – 1 فبراير": "3 days · 30 January – 1 February", "الأسس العلمية والتصوير الطبي وأساسيات التدخلات الموجهة بالسونار والتدريب العملي عليها.": "Foundations, imaging and an introduction to ultrasound-guided interventions with hands-on practice.", "غير مشمول: التدخلات المتقدمة، Cadavers، الحالات الحية، التقييم النهائي.": "Excludes advanced interventions, cadaver practice, live cases and the final assessment.", "يوصى بمعرفة أساسية بالسونار.": "Basic ultrasound knowledge recommended.", "سجّل اهتمامك بمسار السونار": "Request the ultrasound track", "المسار C": "Track C", "التدخلات المتقدمة والتدريب على Cadavers": "Advanced interventions and cadaver training", "3 أيام · 30 يناير و2 و3 فبراير": "3 days · 30 January, 2 and 3 February", "التدخلات المتقدمة والعروض الإكلينيكية، وورشة Cadavers بالـ C-Arm والترددي الحراري، ومسار الإبرة.": "Advanced interventions, clinical demonstrations and a cadaver workshop covering the C-arm, radiofrequency and needle trajectory.", "غير مشمول: التدريب العملي بالسونار، الحالات الحية، التقييم النهائي.": "Excludes hands-on ultrasound training, live cases and the final assessment.", "يوصى بخبرة سابقة في التدخلات أو الـ Fluoroscopy.": "Prior experience with interventions or fluoroscopy recommended.", "سجّل اهتمامك بالمسار المتقدم": "Request the advanced track", "قارن المحتوى بين المسارات": "Compare tracks", "المحتوى": "Content", "اليوم الأول التأسيسي (30 يناير)": "Foundation day (30 January)", "قراءة الأشعة (Spine Imaging Correlation)": "Spine imaging correlation", "تدريب عملي بالسونار": "Hands-on ultrasound training", "التدخلات المتقدمة (محاضرات وعروض)": "Advanced interventions (lectures and demonstrations)", "ورشة Cadavers": "Cadaver lab", "مشاهدة الحالات الحية (مستشفى الجولف)": "Live case observation at Golf Hospital", "التقييم النهائي وسجل التدريب": "Final assessment and logbook", "أماكن التدريب": "Training venues", "التدريب في مقرين طبيين متخصصين": "Two specialist medical venues", "أكاديمية الأميرة فاطمة للتعليم الطبي المهني": "Princess Fatma Academy for Professional Medical Education", "المحاضرات العلمية والتدريب العملي في الأجزاء التي تُقام داخل الأكاديمية.": "Lectures and hands-on sessions held at the academy.", "الأيام 1 إلى 5": "Days 1–5", "(30 يناير – 3 فبراير).": "(30 January – 3 February).", "مستشفى الجولف": "Golf Hospital", "مشاهدة الحالات الحية والتدخلات التي تُقام داخل غرف العمليات، وفقًا للبرنامج الكامل.": "Operating theatre observation on the full programme.", "اليوم 6": "Day 6", "(الخميس 4 فبراير).": "(Thursday 4 February).", "الأسئلة الشائعة": "FAQs", "قبل أن تسجّل": "Before you register", "ما موعد البرنامج ومدته؟": "When is the programme and how long is it?", "يُقام البرنامج من 30 يناير إلى 4 فبراير 2027، ومدته 6 أيام للبرنامج الكامل. المسار B من 30 يناير إلى 1 فبراير، والمسار C أيام 30 يناير و2 و3 فبراير.": "The full programme runs for six days from 30 January to 4 February 2027. Track B runs from 30 January to 1 February. Track C meets on 30 January and 2 and 3 February.", "هل البرنامج نظري أم عملي؟": "Is the programme practical or lecture-based?", "يجمع البرنامج بين المحاضرات العلمية والتدريب العملي ومشاهدة الحالات الحية، حسب الباقة المختارة.": "The programme combines lectures, hands-on practice and live case observation according to your track.", "هل يمكن التسجيل في جزء من البرنامج؟": "Can I attend part of the programme?", "نعم، تتوفر ثلاثة مسارات تدريبية. راجع تفاصيل كل مسار لمعرفة الأيام والمحتوى المشمول.": "Yes. Three tracks are available. Review each track for the dates and sessions included.", "هل توجد متطلبات خبرة سابقة؟": "Are there prerequisites?", "تختلف المتطلبات حسب المسار. يُرجى مراجعة شروط كل باقة أو التواصل مع فريق التنسيق قبل التسجيل.": "Requirements vary by track. Review the track details or contact the coordination team before registering.", "هل يحصل المشاركون على شهادة؟": "Will I receive a certificate?", "يحصل المشارك على الشهادة الخاصة بالمسار الذي أتمه، ويتضمن البرنامج الكامل توقيع سجل التدريب العملي (Logbook).": "Participants receive a certificate for the track they complete. The full programme includes a signed practical training logbook.", "كيف أسجل؟": "How do I register?", "املأ نموذج التسجيل واختر المسار المناسب. بعد إرسال الطلب، يتواصل معك فريق التنسيق لمراجعة التفاصيل وخطوات تأكيد الحجز.": "Complete the form and choose a track. The coordination team will contact you to review the details and explain how to confirm your place.", "هل يتوفر دعم للأطباء القادمين من خارج مصر؟": "Is there support for physicians travelling from abroad?", "يمكن لفريق التنسيق تقديم ترشيحات للإقامة وخطاب دعوة عند الحاجة.": "The coordination team can suggest accommodation and provide an invitation letter if needed.", "التسجيل": "Registration", "ابدأ بخطوة التسجيل": "Register your interest", "اختر المسار المناسب، وفريق التنسيق سيتواصل معك لتأكيد التفاصيل والخطوات التالية.": "Choose a track. The coordination team will contact you to confirm the details and explain the next steps.", "الاسم بالكامل": "Full name", "رقم WhatsApp (مع كود الدولة)": "WhatsApp number with country code", "البريد الإلكتروني": "Email address", "التخصص": "Specialty", "اختر تخصصك": "Choose your specialty", "تخصص آخر": "Other specialty", "المسار التدريبي المطلوب": "Preferred training track", "A · البرنامج المتكامل (6 أيام)": "A · Full programme (6 days)", "B · التدخلات الموجهة بالسونار (3 أيام)": "B · Ultrasound-guided interventions (3 days)", "C · المتقدمة وCadavers (3 أيام)": "C · Advanced interventions and cadaver training (3 days)", "هل ترغب في استشارة لاختيار المسار؟": "Would you like help choosing a track?", "معاينة فقط · الإرسال متوقف": "Preview only · Submission disabled", "سنستخدم بياناتك للتواصل معك بخصوص التسجيل في البرنامج فقط.": "We’ll use your details only to contact you about programme registration.", "وصلنا طلبك": "Request received", "سيتواصل معك فريق التنسيق لمراجعة التفاصيل وخطوات تأكيد الحجز.": "The coordination team will contact you with the details and steps to confirm your place.", "اختر مسارك التدريبي في تدخلات العمود الفقري": "Choose your spine intervention track", "انضم إلى برنامج Comprehensive Spine Intervention (CSI)، وشارك في تجربة تجمع بين المحاضرات العلمية والتدريب العملي ومناقشة الحالات، وفقًا للمسار الذي تختاره.": "Join Comprehensive Spine Intervention (CSI) for lectures, practical training and case discussions tailored to your track.", "30 يناير – 4 فبراير 2027 · القاهرة": "30 January – 4 February 2027 · Cairo", "سجّل اهتمامك الآن": "Register your interest now", "استفسر عبر WhatsApp": "Enquire via WhatsApp", "Comprehensive Spine Intervention (CSI) · أكاديمية الأميرة فاطمة للتعليم الطبي المهني ومستشفى الجولف": "Comprehensive Spine Intervention (CSI) · Princess Fatma Academy for Professional Medical Education and Golf Hospital", "اكتب بياناتك وسنرسل لك البرنامج.": "Enter your details to receive the syllabus.", "الاسم": "Name", "رقم WhatsApp": "WhatsApp number", "سنرسل لك البرنامج العلمي الكامل قريبًا.": "We’ll send the full syllabus shortly.", "محاضرات وعروض: التشريح، التقييم الإكلينيكي، وخطة العلاج.": "Lectures and demonstrations on anatomy, clinical assessment and treatment planning.", "المكان: أكاديمية الأميرة فاطمة": "Venue · undefined", "L1–L5": "L1–L5", "اليوم 2": "Day 2", "التصوير الطبي وربطه بالتقييم الإكلينيكي لتحديد مصدر الألم.": "Relate imaging findings to the clinical assessment of low back pain.", "مقطع تصويري": "Imaging slice", "اليوم 3": "Day 3", "تدريب عملي على التدخلات الموجهة بالموجات فوق الصوتية.": "Practise ultrasound-guided interventions.", "مجال السونار": "Ultrasound field", "اليوم 4": "Day 4", "محاضرات وعروض تطبيقية على التقنيات المتقدمة المذكورة في البرنامج.": "Lectures and demonstrations of selected advanced techniques.", "مسار الإبرة": "Needle path", "اليوم 5": "Day 5", "تدريب عملي على الإجراءات المشمولة في المسار، بإشراف متخصصين.": "Practise the procedures included in your track under specialist supervision.", "C-Arm": "C-Arm", "متابعة إجراءات علاجية داخل غرفة العمليات ومناقشة الجوانب الإكلينيكية، بحسب البرنامج الكامل.": "Observe procedures in the operating theatre and discuss clinical decisions on the full programme.", "المكان: مستشفى الجولف": "Venue · Golf Hospital", "حالة حية": "Live case", "افهم": "Foundations", "تعلّم التقنية": "Techniques", "طبّق وشاهد": "Practice and observation", "التنقل": "Navigation", "العملة": "Currency", "إغلاق": "Close", "التخصصات المناسبة": "Relevant specialties", "عمود فقري مرسوم بأسلوب النقش يتغير مشهده مع كل يوم من أيام البرنامج": "Spine illustration that changes with each training day", "اختر يومًا لعرض موضوعاته ومكان التدريب والمسارات التي تشمله.": "Choose a day to see the topics, venue and available tracks.", "الأيام المشمولة · 1، 2، 3، 4، 5، 6": "Days included · 1, 2, 3, 4, 5, 6", "كل الأيام، بما فيها مشاهدة الحالات الحية والتقييم النهائي وسجل التدريب.": "All six days, including live observation, the final assessment and logbook.", "سجّل اهتمامك بالمسار A": "Register interest in track A", "الأيام المشمولة · 1، 2، 3": "Days included · 1, 2, 3", "التصوير الطبي والتدريب العملي على التدخلات الموجهة بالسونار.": "Medical imaging and hands-on ultrasound-guided interventions.", "سجّل اهتمامك بالمسار B": "Register interest in track B", "الأيام المشمولة · 1، 4، 5": "Days included · 1, 4, 5", "التدخلات المتقدمة وورشة التدريب على Cadavers باستخدام C-Arm.": "Advanced interventions and a cadaver workshop using the C-arm.", "سجّل اهتمامك بالمسار C": "Register interest in track C", "احجز مقعدك الآن": "Book your seat now", "برنامج تدريبي يجمع بين الأساس العلمي، التدريب العملي، ومشاهدة الحالات الحية، على مدار 6 أيام": "A six-day training program combining scientific foundations, hands-on practice and live case observation.", "تخطَّ للمحتوى": "Skip to content", "قارن المسارات": "Compare tracks", "التشريح والتشخيص": "Anatomy and assessment", "التصوير الطبي": "Medical imaging", "التدريب بالسونار": "Ultrasound guidance", "ورشة التدريب العملي": "Cadaver workshop", "تشريح العمود الفقري والتقييم الإكلينيكي لأسباب آلام أسفل الظهر.": "Spinal anatomy and clinical assessment of low back pain.", "ربط نتائج الفحص الإكلينيكي بالأشعة السينية والأشعة المقطعية والرنين المغناطيسي.": "Relate clinical findings to X-rays, CT and MRI.", "البرنامج مخصص للأطباء، وتختلف الخبرة الموصى بها حسب المسار:": "This programme is for physicians. Recommended experience varies by track:", "مسار السونار:": "Ultrasound track:", "معرفة أساسية بالسونار.": "Basic knowledge of ultrasound.", "مسار التدخلات المتقدمة:": "Advanced interventions track:", "خبرة سابقة في التدخلات أو الـ Fluoroscopy.": "Prior experience with interventions or fluoroscopy.", "ما هدفك التدريبي الأساسي؟": "What is your main training goal?", "تطوير مهاراتي في التدخلات الموجهة بالسونار": "Develop my ultrasound-guided intervention skills", "التعمق في التدخلات المتقدمة والتدريب على Cadavers": "Explore advanced interventions and cadaver training", "التجربة الكاملة مع مشاهدة الحالات الحية والتقييم": "The full programme with live observation and assessment", "ما مستوى خبرتك الأقرب؟": "Which best describes your experience?", "لدي معرفة أساسية بالسونار": "I know the basics of ultrasound", "لدي خبرة سابقة في التدخلات أو التصوير بالفلوروسكوبي": "I have experience in interventions or fluoroscopy", "أنا في البداية أو أحتاج إلى مراجعة المتطلبات": "I am new to this or need to check the requirements", "ما تخصصك؟": "What is your specialty?", "التخدير أو علاج الألم": "Anaesthesia or pain management", "جراحة المخ والأعصاب أو جراحة العظام": "Neurosurgery or orthopaedics", "تخصص طبي آخر": "Another medical specialty", "التالي": "Next", "السابق": "Back", "ساعدني أختار المسار": "Help me choose a track", "مش متأكد تختار أي مسار؟": "Not sure which track to choose?", "جاوب على ٣ أسئلة عن هدفك وخبرتك وتخصصك.": "Answer three questions about your goal, experience and specialty.", "الترشيح إرشادي. تخصصك لا يستبعدك من أي مسار، وفريق التنسيق يراجع المتطلبات معك.": "This is a guide. Your specialty does not exclude you from a track. Confirm requirements with the coordinator.", "يمكنك مراجعة بياناتك هنا. لم يُفعّل إرسال الطلبات بعد.": "You can review your details here. Submissions are not enabled yet.", "مراجعة البيانات": "Review details", "اختر المسار التدريبي": "Choose a training track", "اختر إجابتك": "Choose an answer", "نعم": "Yes", "لا": "No", "إرسال طلب التسجيل": "Submit registration request", "برنامج Comprehensive Spine Intervention (CSI) مخصّص للأطباء الراغبين في تطوير معارفهم ومهاراتهم في التدخلات العلاجية للعمود الفقري. تختلف الأنشطة العملية حسب المسار التدريبي المختار.": "Comprehensive Spine Intervention (CSI) is for physicians who want to develop their knowledge and skills in spine interventions. Practical activities vary by training track.", "أسس تقييم الحالة ومبادئ اختيار التدخل المناسب.": "Patient assessment and principles for choosing an intervention.", "قراءة الأشعة": "Imaging interpretation", "ربط نتائج الأشعة بالأعراض والتقييم الإكلينيكي.": "Relate imaging findings to symptoms and clinical assessment.", "تدريب عملي على التدخلات الموجّهة بالسونار (Ultrasound‑Guided).": "Hands-on practice with ultrasound‑guided interventions.", "ورشة تدريب عملي": "Cadaver workshop", "تدريب على Cadavers واستخدام جهاز C‑Arm، حسب الباقة.": "Practise on cadavers and use the C‑arm on selected tracks.", "مشاهدة حالات حية": "Live case observation", "مشاهدة إجراءات علاجية حية ضمن البرنامج الكامل.": "Observe live treatment procedures on the full programme.", "نقاش مع المحاضرين": "Faculty discussions", "اطرح أسئلتك وناقشها مباشرةً مع المحاضرين.": "Ask questions and discuss them directly with faculty." }, media = ["assets/hero-d53bf9c2c4b9af2b.mp4", "assets/hero-d84b89c065e02fc8.mp4"], otherPoster = document.body.dataset.alternatePoster;
    const $ = s => document.querySelector(s), all = s => Array.from(document.querySelectorAll(s));
    const root = document.documentElement, motion = matchMedia('(prefers-reduced-motion: reduce)'), desktop = matchMedia('(min-width:901px)');
    const en = () => root.lang === 'en', tr = (a, b) => en() ? b : a;
    const easeOut = 'cubic-bezier(.2,.82,.2,1)';
    function enter(el, x = 0, y = 14, ms = 390, delay = 0) {
        if (motion.matches || !el.animate)
            return;
        el.getAnimations().filter(a => a.id === 'entry').forEach(a => a.cancel());
        el.animate([{ opacity: .15, transform: 'translate(' + x + 'px,' + y + 'px)' }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: easeOut, fill: 'backwards', id: 'entry' });
    }
    const movie = $('#film'), play = $('#play'), initial = en(), posters = initial ? [otherPoster, movie.poster] : [movie.poster, otherPoster];
    let wanted = !motion.matches && !navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || ""), onscreen = false, source = -1;
    function label() {
        play.classList.toggle('paused', movie.paused);
        play.ariaLabel = movie.paused ? tr('تشغيل الحركة', 'Play animation') : tr('إيقاف الحركة مؤقتًا', 'Pause animation');
    }
    function film() {
        if (!wanted || !onscreen || document.hidden) {
            movie.pause();
            return;
        }
        if (source !== +en()) {
            source = +en();
            movie.src = media[source];
        }
        movie.play().catch(label);
    }
    play.hidden = false;
    movie.onplay = movie.onpause = label;
    movie.onclick = play.onclick = () => { wanted = movie.paused; film(); };
    new IntersectionObserver(([e]) => { onscreen = e.isIntersecting; film(); }).observe(movie);
    document.addEventListener('visibilitychange', film);
    label();
    const dialog = $('#dg');
    $('#getprog').hidden = false;
    $('#getprog').onclick = () => dialog.showModal();
    $('#dx').onclick = () => dialog.close();
    all('form').forEach(f => f.onsubmit = e => e.preventDefault());
    all('.pick').forEach(b => b.onclick = () => { $('#bu').value = b.dataset.b; });
    $('.options a').onclick = () => { $('#compare').open = true; };
    all('#compare').forEach(f => f.ontoggle = () => { if (f.open)
        enter(f.querySelector('p,.tb'), 0, -6, 250); });
    const faqItems = all('#faq details');
    for (const item of faqItems) {
        item.querySelector('summary').addEventListener('click', event => {
            event.preventDefault();
            const open = !item.open;
            const before = faqItems.map(q => q.offsetHeight);
            faqItems.forEach(q => {
                q.getAnimations().forEach(a => a.cancel());
                q.open = q === item && open;
            });
            if (motion.matches) return;
            const after = faqItems.map(q => q.offsetHeight);
            faqItems.forEach((q,i) => {
                if (before[i] !== after[i]) q.animate(
                    [{height:before[i]+'px'}, {height:after[i]+'px'}],
                    {duration:300,easing:easeOut}
                );
            });
            if (open) enter(item.querySelector('p'),0,6,240);
        });
    }


    const agenda = $('.agenda'), panel = $('.panel'), run = $('.run'), stg = $('#stg'), cv = $('#c3'), days = all('.day'), sheets = all('.day .sheet');
    let act = 0, redraw = () => { }, wide = false, travel = 0, pin = 0, linked = false, frame = 0, ignoreScroll = false;
    panel.id = 'day-info';
    panel.setAttribute('role', 'region');
    days.forEach((day, i) => day.querySelector('summary').id = 'label-' + i);
    function showDay(i, animate = true) {
        const delta = i - act;
        act = i;
        agenda.style.setProperty('--progress', String((i + 1) / days.length));
        days.forEach((day, k) => { day.open = k === i; });
        if (wide) {
            panel.setAttribute('aria-labelledby', 'label-' + i);
            if (stg.parentElement !== panel)
                panel.append(stg);
            panel.querySelector('.sheet')?.remove();
            panel.append(sheets[i]);
            if (animate)
                enter($('.panel .info'), (en() ? 1 : -1) * Math.sign(delta) * 22, 0, 340);
        }
        else {
            sheets[i].querySelector('.slot').append(stg);
            if (animate)
                enter(sheets[i], 0, -9, 290);
        }
        redraw();
    }
    function layout() {
        wide = desktop.matches;
        days.forEach(d => {
            const title = d.querySelector('summary');
            if (wide)
                title.setAttribute('aria-controls', 'day-info');
            else
                title.removeAttribute('aria-controls');
        });
        agenda.classList.toggle('wide', wide);
        panel.replaceChildren();
        sheets.forEach((s, k) => days[k].append(s));
        if (wide) {
            panel.style.minHeight = '';
            panel.append(stg);
            let tallest = 0;
            for (let s of sheets) {
                panel.append(s);
                tallest = Math.max(tallest, s.scrollHeight);
                s.remove();
            }
            panel.style.minHeight = (tallest + stg.offsetHeight + 4) + 'px';
        }
        showDay(act, false);
        pin = Math.max(82, Math.round((innerHeight - agenda.offsetHeight + 68) / 2));
        linked = wide && !motion.matches && agenda.offsetHeight + 95 < innerHeight;
        travel = linked ? Math.round(innerHeight * 1.45) : 0;
        run.classList.toggle('linked', linked);
        run.style.setProperty('--travel', travel + 'px');
        run.style.setProperty('--pin', pin + 'px');
    }
    days.forEach((day, i) => {
        day.querySelector('summary').onclick = e => {
            e.preventDefault();
            if (!wide && i === act && day.open) {
                day.open = false;
                return;
            }
            showDay(i);
            if (linked) {
                const offset = run.getBoundingClientRect().top - pin + travel * i / 5;
                ignoreScroll = true;
                window.scrollBy({ top: offset, behavior: 'instant' });
                requestAnimationFrame(() => ignoreScroll = false);
            }
            else if (wide) {
                const rect = agenda.getBoundingClientRect();
                if (rect.top < 68 || rect.bottom > innerHeight)
                    agenda.scrollIntoView({ behavior: 'auto', block: 'start' });
            }
            else {
                const rect = day.getBoundingClientRect();
                if (rect.top < 78 || rect.bottom > innerHeight)
                    day.scrollIntoView({ behavior: rect.top < 78 ? 'instant' : 'auto' });
            }
        };
    });
    const sticky = $('#stk'), header = $('header'), nav = all('nav a').map(a => [a, $(a.hash)]);
    function scrollState() {
        frame = 0;
        const midway = innerHeight * .42;
        let current;
        for (let [a, s] of nav)
            if (s && s.getBoundingClientRect().top <= midway && s.getBoundingClientRect().bottom > midway)
                current = a;
        for (let [a] of nav)
            if (a === current) {
                if (!a.hasAttribute('aria-current'))
                    a.setAttribute('aria-current', 'location');
            }
            else if (a.hasAttribute('aria-current'))
                a.removeAttribute('aria-current');
        header.classList.toggle('shadow', scrollY > 14);
        const visible = s => { const box = $(s).getBoundingClientRect(); return box.top < innerHeight && box.bottom > 60; };
        const on = !wide && !visible('.hero') && !visible('#venues') && !visible('#bundles') && !visible('#register') && !visible('.fin') && !visible('#journey') && !visible('footer');
        sticky.inert = !on;
        sticky.classList.toggle('on', on);
        if (linked && !ignoreScroll) {
            const pos = (pin - run.getBoundingClientRect().top) / travel;
            const next = Math.max(0, Math.min(5, Math.floor(pos * 5 + .36)));
            if (next !== act)
                showDay(next);
        }
    }
    function queue() { if (!frame)
        frame = requestAnimationFrame(scrollState); }
    addEventListener('scroll', queue, { passive: true });
    let resize;
    addEventListener('resize', () => { clearTimeout(resize); resize = setTimeout(() => { layout(); queue(); }, 110); });
    motion.onchange = () => { if (motion.matches) {
        wanted = false;
        film();
        document.getAnimations().forEach(a => a.cancel());
    } layout(); queue(); };
    Object.assign(words, {
    "6 أيام تدريبية متكاملة يجمع فيها البرنامج بين الأساس العلمي والتدريب العملي ومشاهدة الحالات الحية.": "Six days of integrated training combining scientific foundations, hands-on practice and live case observation.",
    "اطلب المسار العلمي كامل": "Request the full syllabus",
    "سيشارك معك فريق التنسيق تفاصيل المسار العلمي عبر واتساب.": "The coordination team will send the full syllabus via WhatsApp.",
    "يمكنكم التواصل معنا عن طريق": "Contact us via",
    "شهادة معتمدة": "Accredited certificate",
    "تدريب عملي مكثف": "Intensive hands-on training",
    "دعم ومتابعة بعد الكورس": "Post-course support and follow-up",
    "احجز الآن": "Book now",
    "احجز مقعدك الآن": "Book your seat now",
    "تواصل عبر واتساب": "Contact us on WhatsApp"
});
    words["اختر مسارك التدريبي وابدأ رحلتك الآن"] = "Choose your training track and start your journey now";
    const reverse = Object.fromEntries(Object.entries(words).map(([k, v]) => [v, k]));
    const translations = [], walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const n = walker.currentNode, key = n.data.trim();
        if (n.parentElement.closest('script,style,noscript,.language') || !Object.hasOwn(initial ? reverse : words, key))
            continue;
        const other = n.data.replace(key, initial ? reverse[key] : words[key]), original = n.data;
        translations.push(() => n.data = en() === initial ? original : other);
    }
    for (let el of all('[aria-label]:not(.language *)')) {
        const key = el.ariaLabel, other = (initial ? reverse : words)[key];
        if (other)
            translations.push(() => el.ariaLabel = en() === initial ? key : other);
    }
    function choose(lang) {
        const changed = root.lang !== lang;
        const ref = all('main section').find(s => s.getBoundingClientRect().bottom > 90);
        const before = ref?.getBoundingClientRect().top;
        root.lang = lang;
        root.dir = en() ? 'ltr' : 'rtl';
        if (changed)
            for (let apply of translations)
                apply();
        all('[data-locale]').forEach(b => b.ariaPressed = String(b.dataset.locale === lang));
        if (changed) {
            document.title = tr('CSI | برنامج تدريبي في التدخلات العلاجية للعمود الفقري', 'CSI | Comprehensive Spine Intervention');
            const at = movie.currentTime;
            movie.poster = posters[+en()];
            if (source >= 0) {
                source = +en();
                movie.onloadedmetadata = () => { movie.onloadedmetadata = null; movie.currentTime = at; film(); };
                movie.src = media[source];
            }
            label();
        }
        layout();
        if (changed && ref && scrollY > 80)
            scrollBy({ top: ref.getBoundingClientRect().top - before, behavior: 'instant' });
        queue();
        try {
            sessionStorage.setItem('csi5', lang);
        }
        catch { }
    }
    $('.language').hidden = false;
    all('[data-locale]').forEach(b => b.onclick = () => choose(b.dataset.locale));
    let lang = root.lang;
    try {
        if (!initial && sessionStorage.getItem('csi5') === 'en')
            lang = 'en';
    }
    catch { }
    choose(lang);
    document.fonts.ready.then(() => { layout(); queue(); });
    const reveal = new IntersectionObserver(entries => {
        let n = 0;
        for (let e of entries)
            if (e.isIntersecting) {
                reveal.unobserve(e.target);
                if (e.boundingClientRect.top > 65)
                    enter(e.target, 0, 17, 440, Math.min(n++, 4) * 52);
            }
    }, { rootMargin: '0px 0px -4% 0px' });
    all('.s h2,.ck li,.g5>div,.ppl>div,.bd>.card,.vn>.card,.mt span,.fin .w').forEach(e => reveal.observe(e));
    function scene() {
        var R;
        try {
            if (!window.THREE)
                throw 0;
            R = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
        }
        catch (e) {
            stg.hidden = true;
            return;
        }
        R.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.2 : 1.5));
        var S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60), G = new THREE.Group(), Pt = [], N = 8, TI = 4;
        S.add(G);
        var VS = 'varying vec3 vN;void main(){vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', FS = 'precision highp float;uniform vec3 uBase,uInk,uHotC;uniform float uHot,uDpr;varying vec3 vN;void main(){vec3 n=normalize(vN);float d=clamp(dot(n,normalize(vec3(.4,.6,.7)))*.5+.5,0.,1.);float s=(gl_FragCoord.x+gl_FragCoord.y)/(5.*uDpr);float t=abs(fract(s)-.5)*2.;float l=step(t,d*d*.95);float e=step(.62,pow(1.-abs(n.z),2.2));vec3 ink=mix(uInk,uHotC,uHot);gl_FragColor=vec4(mix(uBase,ink,clamp(.16+.76*d+.06*l+.09*e,0.,1.)),1.);}';
        function mat(ink) { return new THREE.ShaderMaterial({ uniforms: { uBase: { value: new THREE.Color(0x044F52) }, uInk: { value: new THREE.Color(ink) }, uHotC: { value: new THREE.Color(0xffffff) }, uHot: { value: 0 }, uDpr: { value: R.getPixelRatio() } }, vertexShader: VS, fragmentShader: FS }); }
        var bone = mat(0xffffff), disc = mat(0xA1F2EB), hot = mat(0xA1F2EB), sph = new THREE.SphereGeometry(1, 28, 18), cyl = new THREE.CylinderGeometry(1, 1, 1, 32);
        function mesh(g, m, x, y, z, sx, sy, sz, p) { var o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); (p || G).add(o); return o; }
        var y = 2.75;
        for (var i = 0; i < N; i++) {
            var s = .78 + i / (N - 1) * .5, h = .5 * s, gp = .2 * s;
            if (i)
                y -= Pt[i - 1].h / 2 + Pt[i - 1].gp + h / 2;
            Pt.push({ y: y, z: Math.sin(i * .62 - .4) * .45, s: s, h: h, gp: gp });
        }
        Pt.forEach(function (p, i) {
            var g = new THREE.Group();
            g.position.set(0, p.y, p.z);
            G.add(g);
            var s = p.s;
            mesh(cyl, bone, 0, 0, 0, .5 * s, p.h, .42 * s, g);
            mesh(sph, bone, .62 * s, 0, -.1, .24 * s, .1 * s, .13 * s, g);
            mesh(sph, bone, -.62 * s, 0, -.1, .24 * s, .1 * s, .13 * s, g);
            mesh(sph, bone, 0, .04, -.62 * s, .1 * s, .1 * s, .34 * s, g);
            if (i < N - 1) {
                var q = Pt[i + 1];
                mesh(cyl, i === TI ? hot : disc, 0, p.y - p.h / 2 - p.gp / 2, (p.z + q.z) / 2, .46 * s, p.gp + .04, .39 * s);
            }
        });
        var dp = Pt[TI], q4 = Pt[TI + 1], TY = dp.y - dp.h / 2 - dp.gp / 2, TZ = (dp.z + q4.z) / 2, T = new THREE.Vector3(.44 * dp.s, TY, TZ);
        var WM = new THREE.MeshBasicMaterial({ color: 0xffffff }), LM = new THREE.LineBasicMaterial({ color: 0xffffff }), FM = function (o) { return new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false }); };
        function edges(g, x, y, z) { var l = new THREE.LineSegments(new THREE.EdgesGeometry(g), LM); l.position.set(x, y, z); return l; }
        /* day 2: scanning slice */
        var sl = new THREE.Group(), pg = new THREE.PlaneGeometry(3.4, 2.6);
        var pm = new THREE.Mesh(pg, FM(.1));
        pm.rotation.x = -Math.PI / 2;
        var pe = edges(pg);
        pe.rotation.x = -Math.PI / 2;
        sl.add(pm, pe);
        G.add(sl);
        /* day 3: probe + ultrasound fan on the back */
        var pr = new THREE.Group(), fg = new THREE.BufferGeometry();
        fg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.45, TY, -1.1, .45, TY, -1.1, .9, TY, .4, -.9, TY, .4]), 3));
        fg.setIndex([0, 1, 2, 0, 2, 3]);
        var fm = new THREE.Mesh(fg, FM(.2));
        pr.add(fm, edges(new THREE.BoxGeometry(.9, .5, .3), 0, TY, -1.25), new THREE.LineLoop(fg.clone().setIndex(null), LM));
        G.add(pr);
        /* day 4 and 6: needle */
        var nd = new THREE.Group(), dir = new THREE.Vector3(.55, .25, -1).normalize();
        nd.add(new THREE.Mesh(new THREE.CylinderGeometry(.02, .02, 3.4, 8), WM));
        var hub = new THREE.Mesh(new THREE.CylinderGeometry(.09, .07, .35, 12), WM);
        hub.position.y = 1.85;
        nd.add(hub);
        nd.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        G.add(nd);
        var ring = new THREE.Mesh(new THREE.RingGeometry(.2, .235, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, side: THREE.DoubleSide }));
        ring.position.copy(T);
        G.add(ring);
        /* day 5 and 6: C-Arm */
        var ca = new THREE.Group();
        var arc = new THREE.Mesh(new THREE.TorusGeometry(2.4, .06, 8, 60, Math.PI), new THREE.MeshBasicMaterial({ color: 0xA1F2EB }));
        arc.rotation.x = Math.PI / 2;
        ca.add(arc, edges(new THREE.BoxGeometry(.4, .55, .4), 2.4, 0, 0), edges(new THREE.BoxGeometry(.4, .55, .4), -2.4, 0, 0));
        ca.position.y = TY;
        G.add(ca);
        var C = [{ ry: .55, z: 14, py: 0, hot: 0, v: [0, 0, 0, 0] }, { ry: .95, z: 13.5, py: 0, hot: 0, v: [1, 0, 0, 0] }, { ry: 3.0, z: 12, py: -TY * .5, hot: .5, v: [0, 1, 0, 0] }, { ry: 2.3, z: 11.5, py: -TY * .55, hot: 1, v: [0, 0, 1, 0] }, { ry: .7, z: 15, py: -TY * .3, hot: .4, v: [0, 0, 0, 1] }, { ry: .5, z: 15, py: -TY * .3, hot: .4, v: [0, 0, 1, 1] }];
        var cu = { ry: .55, z: 14, py: 0, hot: 0 }, lv = document.querySelector('#dcap');
        function size() { var w = stg.clientWidth, hh = stg.clientHeight; R.setSize(w, hh, false); cam.aspect = w / hh; cam.updateProjectionMatrix(); }
        function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
        function draw(t, snap) {
            var c = C[act], k = snap ? 1 : blend;
            cu.ry += (c.ry - cu.ry) * k;
            cu.z += (c.z - cu.z) * k;
            cu.py += (c.py - cu.py) * k;
            cu.hot += (c.hot - cu.hot) * k;
            cam.position.set(0, 0, cu.z / (cam.aspect < .9 ? .85 : 1));
            G.position.y = cu.py;
            G.rotation.y = cu.ry + Math.sin(t * .3) * .08;
            hot.uniforms.uHot.value = cu.hot * (.6 + .4 * Math.sin(t * 3));
            sl.visible = !!c.v[0];
            sl.position.y = Math.sin(t * .9) * 2.5;
            pr.visible = !!c.v[1];
            fm.material.opacity = .14 + .08 * Math.sin(t * 4);
            nd.visible = ring.visible = !!c.v[2];
            ca.visible = !!c.v[3];
            ca.rotation.y = Math.sin(t * .5) * .3;
            if (c.v[2]) {
                var q = (t % 6) / 6, gap = q < .45 ? 3 * (1 - ease(q / .45)) : q < .8 ? 0 : 3 * ease((q - .8) / .2);
                nd.position.copy(T).addScaledVector(dir, 1.7 + gap);
                var hd = q >= .45 && q < .8, f = hd ? ((q - .45) / .35 * 3) % 1 : 0;
                ring.visible = hd;
                ring.scale.setScalar(1 + f * 1.7);
                ring.material.opacity = 1 - f;
                ring.lookAt(cam.position);
            }
            R.render(S, cam);
        }
        let blend = .1, raf = 0, visible = false, last = 0, clock = 0, activeTime = 0;
        stg.hidden = false;
        layout();
        function tick(now) {
            raf = 0;
            if (!visible || document.hidden || !stg.clientWidth)
                return;
            const dt = Math.min(50, now - last || 16);
            last = now;
            activeTime += dt;
            blend = 1 - Math.exp(-dt / 115);
            clock += dt * Math.max(0, Math.min(1, (4400 - activeTime) / 1000));
            draw(motion.matches ? 3 : clock / 1000, motion.matches || activeTime > 1700);
            if (!motion.matches && activeTime < 4400)
                raf = requestAnimationFrame(tick);
        }
        function request() { if (visible && !document.hidden && !raf) {
            last = performance.now();
            raf = requestAnimationFrame(tick);
        } }
        redraw = () => { activeTime = 0; request(); };
        new ResizeObserver(() => { if (stg.clientWidth) {
            size();
            request();
        } }).observe(stg);
        new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) {
            size();
            request();
        } }).observe(stg);
        document.addEventListener('visibilitychange', request);
        cv.addEventListener('webglcontextlost', () => { stg.hidden = true; visible = false; layout(); });
    }
    new IntersectionObserver(([entry], obs) => { if (entry.isIntersecting) {
        obs.disconnect();
        const lib = document.createElement("script");
        lib.src = "assets/three-b8e0d09e1809aa95.js";
        lib.onload = scene;
        document.head.append(lib);
    } }, { rootMargin: '650px' }).observe(run);
    const picker = $('.picker'), questions = all('.picker fieldset'), answer = $('.answer'), prev = $('.picker .prev'), next = $('.picker .next');
    let step = 0, match = '';
    const choice = i => questions[i].querySelector(':checked')?.value;
    function result() {
        const goal = choice(0), experience = choice(1);
        match = goal === '2' ? 'A' : goal === '0' ? 'B' : experience === '1' ? 'C' : '';
        const title = document.createElement('h3'), why = document.createElement('p');
        const card = match ? $('.pick[data-b="' + match + '"]').closest('.card') : null;
        title.textContent = card ? tr('المسار ', 'Track ') + match + ' · ' + card.querySelector('h3').textContent : tr('راجع متطلبات المسار المتقدم أولًا', 'Check the advanced track requirements first');
        why.textContent = card ? card.querySelector('.d').textContent : tr('هدفك قريب من المسار C. يُنصح بخبرة سابقة في التدخلات أو الفلوروسكوبي. قارن المسارات وراجع المتطلبات مع فريق التنسيق.', 'Your goal aligns with track C. Previous experience in interventions or fluoroscopy is recommended. Compare tracks and check the requirements with the coordinator.');
        answer.replaceChildren(title, why);
        if (card) {
            const details = document.createElement('p');
            details.textContent = card.querySelector('.dur').textContent + ' · ' + card.querySelector('.pr').innerText;
            answer.append(details);
            if (match !== 'A')
                answer.append(card.querySelector('.req').cloneNode(true));
        }
        const restart = document.createElement('button');
        restart.type = 'button';
        restart.className = 'again';
        restart.textContent = tr('ابدأ من جديد', 'Start again');
        restart.onclick = resetQuiz;
        answer.append(restart);
    }
    function renderStep() {
        questions.forEach((q, i) => q.hidden = i !== step);
        answer.hidden = step !== 3;
        const current = step === 3 ? answer : questions[step];
        $('.q-progress').textContent = step === 3 ? tr('النتيجة المقترحة', 'Your suggested next step') : tr('السؤال ' + (step + 1) + ' من 3', 'Question ' + (step + 1) + ' of 3');
        $('.picker progress').value = Math.min(step + 1, 3);
        prev.hidden = step === 0;
        next.disabled = step < 3 && choice(step) === undefined;
        if (step === 3)
            result();
        next.querySelector('span').textContent = step === 3 ? (match ? tr('اختيار المسار ', 'Choose track ') + match : tr('قارن المسارات', 'Compare tracks')) : step === 2 ? tr('اعرض النتيجة', 'Show result') : tr('التالي', 'Next');
        current.tabIndex = -1;
        current.focus({ preventScroll: true });
        picker.scrollTop = 0;
        enter(current, 0, 9, 220);
    }
    function resetQuiz() {
        all('.picker input').forEach(i => i.checked = false);
        step = 0;
        match = '';
        renderStep();
    }
    $('.finder').hidden = false;
    $('#startQuiz').onclick = () => { picker.showModal(); resetQuiz(); };
    $('.picker .close').onclick = () => picker.close();
    picker.onchange = () => next.disabled = false;
    prev.onclick = () => { if (step > 0) {
        step--;
        renderStep();
    } };
    next.onclick = () => {
        if (step < 3) {
            if (choice(step) === undefined)
                return;
            step++;
            renderStep();
            return;
        }
        picker.close();
        if (match) {
            $('#bu').value = match;
            const target = $('#register h2');
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
            $('#register').scrollIntoView({ block: 'start' });
        }
        else {
            $('#compare').open = true;
            $('#compare summary').focus({ preventScroll: true });
            $('#compare').scrollIntoView({ block: 'start' });
        }
    };
    picker.onclose = () => { all('.picker input').forEach(i => i.checked = false); answer.replaceChildren(); match = ''; };
    const learning = $('#learning'), story = $('.learn'), lessons = all('.topics-list details');
    let distance = 0, offset = 0, lessonFrame = 0, activeLesson = 0;
    function selectLesson(index) {
        if (index === activeLesson && lessons[index].open)
            return;
        activeLesson = index;
        lessons.forEach((item, i) => item.open = i === index);
        enter(lessons[index].querySelector('.lesson-body'), 0, 16, 340);
    }
    function lessonTick() {
        lessonFrame = 0;
        if (!distance)
            return;
        const pos = (offset - learning.getBoundingClientRect().top) / distance;
        selectLesson(Math.min(4, Math.max(0, Math.floor(pos * 5))));
    }
    function scheduleLesson() { if (distance && !lessonFrame)
        lessonFrame = requestAnimationFrame(lessonTick); }
    function measureLesson() {
        const h = story.offsetHeight;
        offset = Math.max(68, Math.floor((innerHeight + 68 - h) / 2));
        distance = desktop.matches && !motion.matches && h <= innerHeight - 66 ? Math.round(innerHeight * 1.95) : 0;
        learning.style.setProperty('--offset', offset + 'px');
        learning.style.setProperty('--distance', distance + 'px');
        learning.classList.toggle('pinned', distance > 0);
        scheduleLesson();
    }
    lessons.forEach((item, i) => item.querySelector('summary').addEventListener('click', event => {
        event.preventDefault();
        selectLesson(i);
        if (distance) {
            const by = learning.getBoundingClientRect().top - offset + distance * (i + .5) / 5;
            scrollBy({ top: by, behavior: 'instant' });
        }
        else if (!desktop.matches) {
            const position = story.getBoundingClientRect().top;
            if (position < 0)
                story.scrollIntoView({ behavior: motion.matches ? 'instant' : 'smooth', block: 'start' });
        }
    }));
    addEventListener('scroll', scheduleLesson, { passive: true });
    addEventListener('resize', measureLesson);
    new ResizeObserver(measureLesson).observe(story);
    measureLesson();
    const specialties = $('.mq'), track = specialties.querySelector('.mt');
    function labels() {
        specialties.querySelectorAll('[aria-hidden]').forEach(node => node.remove());
        specialties.classList.toggle('running', !motion.matches);
        if (motion.matches) {
            specialties.removeAttribute('tabindex');
            specialties.removeAttribute('aria-pressed');
            specialties.setAttribute('role', 'group');
            return;
        }
        specialties.tabIndex = 0;
        specialties.setAttribute('role', 'button');
        specialties.ariaPressed = String(specialties.classList.contains('paused'));
        specialties.style.setProperty('--shift', en() ? '-100%' : '100%');
        specialties.style.setProperty('--period', Math.max(27, track.offsetWidth / 34) + 's');
        const extra = track.cloneNode(true);
        extra.setAttribute('aria-hidden', 'true');
        specialties.append(extra);
    }
    specialties.onclick = () => { if (!motion.matches)
        specialties.ariaPressed = String(specialties.classList.toggle('paused')); };
    specialties.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        specialties.click();
    } };
    all('[data-locale]').forEach(b => b.addEventListener('click', () => { labels(); measureLesson(); }));
    motion.addEventListener('change', () => { labels(); measureLesson(); });
    document.fonts.ready.then(labels);
    new IntersectionObserver(([e]) => {
        for (const row of specialties.children)
            row.style.animationPlayState = e.isIntersecting ? '' : 'paused';
    }).observe(specialties);
    const ring = document.createElement('div');
    ring.className = 'pointer-ring';
    ring.setAttribute('aria-hidden', 'true');
    document.body.append(ring);
    document.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse' || motion.matches || e.target.closest('input,textarea,select,dialog')) {
            ring.style.opacity = '0';
            return;
        }
        ring.style.translate = (e.clientX - 11) + 'px ' + (e.clientY - 11) + 'px';
        ring.classList.toggle('active', !!e.target.closest('button,a,summary,[role=button]'));
        ring.style.opacity = '1';
    }, { passive: true });
    document.addEventListener('pointerleave', () => ring.style.opacity = '0');
    addEventListener('blur', () => ring.style.opacity = '0');
    const menu = $('nav');
    function highlight() {
        const a = menu.querySelector('a:focus-visible') || menu.querySelector('a:hover') || menu.querySelector('[aria-current]');
        menu.style.setProperty('--nav-alpha', a ? '1' : '0');
        if (!a)
            return;
        const pad = innerWidth < 1100 ? 5 : 10;
        menu.style.setProperty('--nav-left', a.offsetLeft - pad + 'px');
        menu.style.setProperty('--nav-width', a.offsetWidth + pad * 2 + 'px');
    }
    for (const event of ['pointerover', 'pointerleave', 'focusin', 'focusout'])
        menu.addEventListener(event, () => requestAnimationFrame(highlight));
    new MutationObserver(highlight).observe(menu, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
    new ResizeObserver(highlight).observe(menu);
    for (const form of [$('#f'), $('#pf')]) {
        const fields = [...form.querySelectorAll('.fl input,.fl select')];
        const status = form.querySelector('.form-result');
        const phone = value => value.replace(/[٠-٩۰-۹]/g, n => String(n.charCodeAt(0) & 15)).replace(/[\s()-]/g, '').replace(/^00/, '+');
        function validate(field) {
            const error = form.querySelector('[data-for="' + field.id + '"]');
            if (!error)
                return field.validity.valid && !!field.value.trim();
            let msg = '';
            if (!field.value.trim())
                msg = tr('الحقل مطلوب.', 'This field is required.');
            else if (field.type === 'text' && (field.value.trim().length > 160 || /^[=+@-]/.test(field.value.trim())))
                msg = tr('راجع الاسم بالكامل.', 'Check your full name.');
            else if (field.type === 'email' && (field.value.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value) || /^[=+@-]/.test(field.value)))
                msg = tr('راجع عنوان البريد الإلكتروني.', 'Check the email address.');
            else if (field.type === 'tel' && !/^\+?[1-9]\d{7,14}$/.test(phone(field.value)))
                msg = tr('اكتب الرقم مع كود الدولة.', 'Enter the number with a country code.');
            else if (!field.validity.valid)
                msg = tr('راجع عنوان البريد الإلكتروني.', 'Check the email address.');
            error.textContent = msg;
            field.setAttribute('aria-invalid', String(!!msg));
            return !msg;
        }
        for (const field of fields) {
            const error = form.querySelector('[data-for="' + field.id + '"]');
            if (error) {
                error.id = field.id + '-error';
                field.setAttribute('aria-describedby', error.id);
            }
            field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true')
                validate(field); });
        }
        const syllabus = form.id === 'pf';
        const send = form.querySelector('[type=submit]');
        const label = send.querySelector('span');
        const state = document.createElement('span');
        send.append(state);
        send.disabled = false;
        function show(mode, message = '') {
            send.dataset.state = mode;
            send.setAttribute('aria-busy', String(mode === 'loading'));
            status.dataset.state = mode;
            label.hidden = mode === 'loading' || mode === 'success';
            state.hidden = !label.hidden;
            state.textContent = mode === 'loading' ? tr('يتم إرسال الطلب','Sending request') :
                mode === 'success' ? tr('✓ تم إرسال الطلب','✓ Request sent') : '';
            status.textContent = message;
        }
        function clear() {
            if (send.dataset.state !== 'loading') show('idle');
        }
        clear();
        form.addEventListener('input', clear);
        if (syllabus) dialog.addEventListener('close', clear);
        function celebrate() {
            if (motion.matches || !send.animate) return;
            for (let i = 0; i < 20; i++) {
                const bit = document.createElement('i');
                bit.className = 'celebration';
                bit.setAttribute('aria-hidden','true');
                bit.style.background = ['#0D8D90','#86e2d3','#07585a','#cff8f2'][i%4];
                send.append(bit);
                const dx = (Math.random()-.5)*send.clientWidth*.95;
                const anim = bit.animate([
                    {transform:'translate(0,8px)',opacity:1},
                    {transform:'translate('+dx+'px,-24px) rotate(180deg)',opacity:1,offset:.5},
                    {transform:'translate('+dx+'px,32px) rotate(360deg)',opacity:0}
                ], {duration:650+Math.random()*320,easing:'ease-out'});
                anim.onfinish = anim.oncancel = () => bit.remove();
            }
        }
        form.onsubmit = async event => {
            event.preventDefault();
            if (send.disabled) return;
            const invalid = fields.filter(field => !validate(field));
            if (invalid.length) {
                const first = invalid[0];
                show('error',first.labels[0].textContent+' — '+form.querySelector('[data-for="'+first.id+'"]').textContent);
                first.focus();
                return;
            }
            const payload = {
                kind: syllabus ? 'syllabus' : 'booking',
                name: $(syllabus ? '#pn' : '#nm').value.trim(),
                phone: '+' + phone($(syllabus ? '#syllabus-phone' : '#wa').value).replace(/^\+/, ''),
                specialty: $(syllabus ? '#ps' : '#sp').selectedIndex - 1
            };
            if (!syllabus) Object.assign(payload, {
                email: $('#em').value.trim(), bundle: $('#bu').value, consult: $('#consult').checked
            });
            const controls = [...fields,send];
            controls.forEach(el => el.disabled = true);
            show('loading');
            try {
                const result = await fetch(form.dataset.endpoint, {
                    method:'POST',body:JSON.stringify(payload),credentials:'omit',
                    referrerPolicy:'no-referrer',signal:AbortSignal.timeout(20000)
                });
                if (!result.ok || (await result.json()).ok !== true) throw Error('Unconfirmed');
                form.reset();
                show('success',syllabus ? tr('وصل طلب المسار العلمي الكامل.','Full syllabus request received.') :
                    tr('وصل طلب التسجيل. الحجز بانتظار تأكيد فريق التنسيق.','Registration request received. Your seat is pending confirmation.'));
                celebrate();
            } catch {
                show('error',tr('تعذّر تأكيد وصول الطلب. راجع بياناتك واتصالك بالإنترنت.','Receipt could not be confirmed. Check your details and connection.'));
            } finally {
                controls.forEach(el => el.disabled = false);
                if (form.getClientRects().length) status.focus({preventScroll:true});
            }
        };

        form.addEventListener('change', clear);
        all('[data-locale],.pick,.picker .next').forEach(el => el.addEventListener('click', clear));
        if (form.id === 'f')
            all('.pick,.picker .next').forEach(el => el.addEventListener('click', () => { if ($('#bu').value)
                validate($('#bu')); }));
    }
})();
