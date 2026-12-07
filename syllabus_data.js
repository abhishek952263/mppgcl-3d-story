// MPPGCL JE (Mechanical + Non-Tech) Complete 3D Story-Driven Syllabus Database
// Zero topics skipped — All 9 Subjects (34 Official Topics) organized into Sequential Mystery Story Arcs!

window.MPPGCL_SUBJECT_ARCS = [
  {
    cat: "Power Plant",
    unitTitle: "भाग-A | इकाई 4: पावर प्लांट इंजीनियरिंग (Core MPPGCL — 5 अध्याय)",
    storyTitle: "👻 रहस्यमय कहानी: 'खूनी सोमवार और सारनी का शापित बॉयलर'",
    storyHook: "अमावस की रात सारनी थर्मल पावर प्लांट में बंद पड़ा यूनिट-4 अचानक चालू हो जाता है। प्रशिक्षु इंजीनियर रामू, रहस्यमयी चौकीदार भैरव बाबा और सीनियर इंजीनियर मीरा को 5 शापित पहेलियां सुलझानी हैं!",
    env: "haunted_plant",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.84, rate: 0.92, color: "#fde047", body: "#334155", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "👨‍🔧 रामू (Trainee JE)", role: "hero", pitch: 1.02, rate: 0.98, color: "#38bdf8", body: "#0284c7", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "👻 भैरव बाबा (Ghost Guard)", role: "ghost", pitch: 0.76, rate: 0.88, color: "#fb7185", body: "#4c1d95", hair: "#cbd5e1", skin: "#94a3b8", gender: "M" },
      C3: { name: "👩‍🔧 मीरा (Senior JE)", role: "mentor", pitch: 1.14, rate: 0.96, color: "#34d399", body: "#be185d", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" }
    },
    chapters: [
      { id: "pp_rankine", step: 1, title: "अध्याय 1: रैंकिन चक्र, रीहीटिंग एवं रीजेनरेशन", clue: "🔑 सुराग #1: भाप की नमी रोकने का मंत्र (Dryness Fraction)" },
      { id: "pp_boiler", step: 2, title: "अध्याय 2: स्टीम बॉयलर, माउंटिंग्स, एक्सेसरीज एवं ड्राफ्ट", clue: "🔑 सुराग #2: बिना ड्रम वाला 221 bar बेन्सन बॉयलर" },
      { id: "pp_turbine", step: 3, title: "अध्याय 3: स्टीम नोजल, इंपल्स एवं रिएक्शन टरबाइन", clue: "🔑 सुराग #3: पार्सन्स टरबाइन का 50% रिएक्शन रहस्य" },
      { id: "pp_cond", step: 4, title: "अध्याय 4: कंडेंसर, कूलिंग टावर, कोयला-राख एवं ESP", clue: "🔑 सुराग #4: चिमनी की 99% राख सोखने वाला ESP" },
      { id: "pp_nuc", step: 5, title: "अध्याय 5: न्यूक्लियर, हाइड्रो एवं पावर प्लांट अर्थशास्त्र", clue: "🏆 खजाना अनलॉक: Diversity Factor > 1 का महामंत्र!" }
    ]
  },
  {
    cat: "Thermodynamics",
    unitTitle: "भाग-A | इकाई 3: ऊष्मागतिकी (Thermodynamics — 3 अध्याय)",
    storyTitle: "🔮 रहस्यमय कहानी: 'राजा विक्रम और 0 केल्विन का तिलिस्मी महल'",
    storyHook: "एक ऐसे जादुई महल की कहानी जहां हर दरवाजा ऊष्मा और एन्ट्रॉपी के नियम से खुलता है। राजकुमार विक्रम, एन्ट्रॉपी की देवी माया और आचार्य अग्निहोत्री के साथ पार करें 3 तिलिस्मी द्वार!",
    env: "ice_temple",
    cast: {
      N:  { name: "🎙️ कथावाचक (Storyteller)", role: "narrator", pitch: 0.85, rate: 0.92, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "🤴 विक्रम (Seeker)", role: "hero", pitch: 1.00, rate: 0.98, color: "#60a5fa", body: "#b45309", hair: "#111827", skin: "#f7cfa9", gender: "M" },
      C2: { name: "🧚‍♀️ देवी माया (Entropy Queen)", role: "ghost", pitch: 1.18, rate: 0.94, color: "#e879f9", body: "#6b21a8", hair: "#0f172a", skin: "#ffe4e6", gender: "F" },
      C3: { name: "🧓 आचार्य अग्निहोत्री", role: "mentor", pitch: 0.82, rate: 0.93, color: "#00f5d4", body: "#0f766e", hair: "#e2e8f0", skin: "#eab38a", gender: "M" }
    },
    chapters: [
      { id: "th_first", step: 1, title: "अध्याय 1: ऊष्मागतिकी तंत्र, शून्यवां एवं प्रथम नियम (SFEE)", clue: "🔑 सुराग #1: ऊर्जा न बनती है न मिटती है (δQ = dU + δW)" },
      { id: "th_second", step: 2, title: "अध्याय 2: द्वितीय नियम, कार्नोट चक्र, एन्ट्रॉपी एवं उपलब्धता", clue: "🔑 सुराग #2: ब्रह्मांड की एन्ट्रॉपी सदैव बढ़ती है" },
      { id: "th_cycles", step: 3, title: "अध्याय 3: शुद्ध पदार्थ, त्रिक बिंदु एवं वायु मानक चक्र", clue: "🏆 खजाना अनलॉक: Same r पर Otto > Dual > Diesel!" }
    ]
  },
  {
    cat: "IC, RAC & HT",
    unitTitle: "भाग-A | इकाई 5: आईसी इंजन, RAC एवं ऊष्मा स्थानांतरण (3 अध्याय)",
    storyTitle: "💔 रहस्यमय कहानी: 'प्यार, धोखा और बर्फीली हवेली का इंजन'",
    storyHook: "पहाड़ों की बर्फीली हवेली में फंसे कबीर और सिमरन को बाहर निकलने के लिए विंटेज कार का इंजन, हवेली का चिलर प्लांट और भट्ठी का हीट एक्सचेंजर ठीक करना है!",
    env: "love_mansion",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.86, rate: 0.93, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "🏍️ कबीर (Rider Engg)", role: "hero", pitch: 0.98, rate: 0.98, color: "#38bdf8", body: "#dc2626", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "💃 सिमरन (RAC Expert)", role: "mentor", pitch: 1.16, rate: 0.96, color: "#f472b6", body: "#db2777", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" },
      C3: { name: "👨‍⚕️ डॉ. वर्मा (Chief)", role: "ghost", pitch: 0.88, rate: 0.94, color: "#34d399", body: "#047857", hair: "#cbd5e1", skin: "#eab38a", gender: "M" }
    },
    chapters: [
      { id: "ic_all", step: 1, title: "अध्याय 1: IC इंजन, नॉकिंग, ऑक्टेन-सीटेन एवं मोर्स टेस्ट", clue: "🔑 सुराग #1: पेट्रोल में Octane, डीजल में Cetane!" },
      { id: "rac_all", step: 2, title: "अध्याय 2: प्रशीतन, VCRS-VARS, COP एवं साइक्रोमेट्री", clue: "🔑 सुराग #2: COP_HeatPump = COP_Ref + 1" },
      { id: "ht_all", step: 3, title: "अध्याय 3: ऊष्मा स्थानांतरण, क्रांतिक त्रिज्या एवं हीट एक्सचेंजर", clue: "🏆 खजाना अनलॉक: Critical Radius rc = k/h!" }
    ]
  },
  {
    cat: "Fluid & Hydro",
    unitTitle: "भाग-A | इकाई 6: द्रव यांत्रिकी एवं द्रवचालित मशीनें (4 अध्याय)",
    storyTitle: "🌊 रहस्यमय कहानी: 'नर्मदा की गहराई और डूबे हुए बांध का खजाना'",
    storyHook: "नर्मदा के गहरे पानी के नीचे बने एक गुप्त हाइड्रो पावर स्टेशन का दरवाजा खुल गया है। गोताखोर अर्जुन, जल-विशेषज्ञ तारा और कप्तान राठौड़ के साथ सुलझाएं द्रव के 4 रहस्य!",
    env: "sunken_dam",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.85, rate: 0.92, color: "#fde047", body: "#0f172a", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "🤿 अर्जुन (Hydro Diver)", role: "hero", pitch: 0.99, rate: 0.98, color: "#00f5d4", body: "#0369a1", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "🧜‍♀️ तारा (River Guardian)", role: "mentor", pitch: 1.17, rate: 0.95, color: "#38bdf8", body: "#0d9488", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" },
      C3: { name: "⚓ कप्तान राठौड़", role: "ghost", pitch: 0.83, rate: 0.92, color: "#fbbf24", body: "#1d4ed8", hair: "#cbd5e1", skin: "#eab38a", gender: "M" }
    },
    chapters: [
      { id: "fm_prop", step: 1, title: "अध्याय 1: द्रव गुणधर्म, श्यानता, मैनोमीटर एवं उत्प्लावन", clue: "🔑 सुराग #1: ताप बढ़ने पर Liquid की श्यानता घटती है" },
      { id: "fm_bern", step: 2, title: "अध्याय 2: बर्नौली प्रमेय, वेंचुरीमीटर एवं पिटोट ट्यूब", clue: "🔑 सुराग #2: संकरे गले में वेग तेज, दाब कम!" },
      { id: "fm_pipe", step: 3, title: "अध्याय 3: पाइप प्रवाह, रेनॉल्ड्स संख्या एवं विमीय विश्लेषण", clue: "🔑 सुराग #3: Laminar Pipe में f = 64 / Re" },
      { id: "hm_all", step: 4, title: "अध्याय 4: हाइड्रोलिक टरबाइन (Pelton/Francis/Kaplan) एवं पंप", clue: "🏆 खजाना अनलॉक: Draft Tube केवल Reaction में!" }
    ]
  },
  {
    cat: "EM & SOM",
    unitTitle: "भाग-A | इकाई 1: इंजीनियरिंग मैकेनिक्स एवं SOM (6 अध्याय)",
    storyTitle: "🌉 रहस्यमय कहानी: 'खूनी पुल — जो हर अमावस की रात झुक जाता है!'",
    storyHook: "घाटी के ऊपर बना एक पुराना लोहे का पुल हर अमावस को खतरनाक आवाज़ें निकालता है। ब्रिज इंस्पेक्टर रोहन, डरपोक चंटू और इंजीनियर नेहा 6 पड़ावों में बचाएंगे पुल को टूटने से!",
    env: "khooni_bridge",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.84, rate: 0.92, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "👷 रोहन (Inspector)", role: "hero", pitch: 0.98, rate: 0.98, color: "#38bdf8", body: "#ea580c", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "😱 चंटू (Funny Helper)", role: "ghost", pitch: 1.12, rate: 1.03, color: "#a78bfa", body: "#7c3aed", hair: "#1e1b4b", skin: "#f7cfa9", gender: "M" },
      C3: { name: "👩‍🔬 इंजीनियर नेहा", role: "mentor", pitch: 1.15, rate: 0.95, color: "#f472b6", body: "#be185d", hair: "#111827", skin: "#ffe0c8", gender: "F" }
    },
    chapters: [
      { id: "em_force", step: 1, title: "अध्याय 1: बल प्रणाली, लामी प्रमेय, घर्षण एवं उत्थापक मशीनें", clue: "🔑 सुराग #1: Self-Locking के लिए η < 50%" },
      { id: "em_moi", step: 2, title: "अध्याय 2: गुरुत्व केंद्र, जड़त्व आघूर्ण एवं गति विज्ञान", clue: "🔑 सुराग #2: त्रिभुज का CG आधार से h/3 पर" },
      { id: "som_stress", step: 3, title: "अध्याय 3: प्रतिबल-विकृति, हुक नियम एवं प्रत्यास्थता गुणांक", clue: "🔑 सुराग #3: E = 2G(1+μ) = 3K(1-2μ)" },
      { id: "som_sfd", step: 4, title: "अध्याय 4: SFD-BMD, Point of Contraflexure एवं शुद्ध बंकन", clue: "🔑 सुराग #4: जहां SF = 0, वहां BM अधिकतम!" },
      { id: "som_torsion", step: 5, title: "अध्याय 5: बीम विक्षेपण, शाफ्ट का मरोड़ एवं स्प्रिंग्स", clue: "🔑 सुराग #5: समान वजन में Hollow Shaft अधिक मजबूत" },
      { id: "som_column", step: 6, title: "अध्याय 6: पतले सिलेंडर, मोहर वृत्त एवं कॉलम बकलिंग", clue: "🏆 खजाना अनलॉक: Hoop Stress = 2 × Longitudinal!" }
    ]
  },
  {
    cat: "TOM & DOM",
    unitTitle: "भाग-A | इकाई 2: मशीनों के सिद्धांत एवं मशीन डिजाइन (4 अध्याय)",
    storyTitle: "⚙️ रहस्यमय कहानी: 'जादुई घड़ीसाज़ का रहस्यमय तहखाना'",
    storyHook: "एक पुराने घंटाघर के नीचे छिपा है सैकड़ों घूमते गियर्स और गवर्नरों का तहखाना। युवा आविष्कारक आर्यन, उस्ताद जुबैर और काव्या के साथ खोलें 4 मशीनी ताले!",
    env: "clock_tower",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.85, rate: 0.92, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "🧑‍🔧 आर्यन (Inventor)", role: "hero", pitch: 1.00, rate: 0.98, color: "#38bdf8", body: "#0d9488", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "👳‍♂️ उस्ताद जुबैर", role: "ghost", pitch: 0.80, rate: 0.90, color: "#fbbf24", body: "#92400e", hair: "#e2e8f0", skin: "#eab38a", gender: "M" },
      C3: { name: "👩‍💼 काव्या (DOM Lead)", role: "mentor", pitch: 1.15, rate: 0.96, color: "#f472b6", body: "#9d174d", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" }
    },
    chapters: [
      { id: "tom_kin", step: 1, title: "अध्याय 1: शुद्धगतिकी, डिग्री ऑफ फ्रीडम एवं इनवर्जन", clue: "🔑 सुराग #1: Oldham's Coupling डबल स्लाइडर इनवर्जन" },
      { id: "tom_gear", step: 2, title: "अध्याय 2: कैम, फॉलोअर, इन्वॉल्यूट गियर एवं गियर ट्रेन", clue: "🔑 सुराग #2: Interference से बचने हेतु 18 दांत" },
      { id: "tom_gov", step: 3, title: "अध्याय 3: फ्लाईव्हील, गवर्नर, संतुलन एवं यांत्रिक कंपन", clue: "🔑 सुराग #3: Governor फ्यूल, Flywheel चक्र ऊर्जा" },
      { id: "dom_all", step: 4, title: "अध्याय 4: मशीन डिजाइन: फेलियर थ्योरी, क्लच, बेयरिंग एवं स्क्रू", clue: "🏆 खजाना अनलॉक: घिसी क्लच हेतु Uniform Wear!" }
    ]
  },
  {
    cat: "Production",
    unitTitle: "भाग-A | इकाई 7: उत्पादन अभियांत्रिकी एवं पदार्थ विज्ञान (4 अध्याय)",
    storyTitle: "🔥 रहस्यमय कहानी: 'अग्नि-भट्ठी का शाप और अभेद्य तलवार'",
    storyHook: "धधकती भट्ठी के बीच धातुकार वीर, लोहार काका और डॉ. राधिका को 0.8% कार्बन वाले स्टील से एक ऐसी तलवार ढालनी है जो कभी न टूटे!",
    env: "fire_forge",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.84, rate: 0.92, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "⚔️ वीर (Metallurgist)", role: "hero", pitch: 0.98, rate: 0.98, color: "#fb923c", body: "#b91c1c", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "🔨 लोहार काका", role: "ghost", pitch: 0.81, rate: 0.91, color: "#fbbf24", body: "#78350f", hair: "#cbd5e1", skin: "#d99f73", gender: "M" },
      C3: { name: "👩‍🔬 डॉ. राधिका", role: "mentor", pitch: 1.15, rate: 0.96, color: "#34d399", body: "#065f46", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" }
    },
    chapters: [
      { id: "pr_mat", step: 1, title: "अध्याय 1: क्रिस्टल संरचना, Fe-C आरेख एवं हीट ट्रीटमेंट", clue: "🔑 सुराग #1: 0.8% C पर Eutectoid Pearlite!" },
      { id: "pr_cast", step: 2, title: "अध्याय 2: ढलाई, पैटर्न भत्ते, राइजर एवं कास्टिंग दोष", clue: "🔑 सुराग #2: Chvorinov Rule ts = k(V/A)²" },
      { id: "pr_weld", step: 3, title: "अध्याय 3: वेल्डिंग (TIG/MIG/Gas), ब्रेजिंग एवं धातु रूपण", clue: "🔑 सुराग #3: पीतल की वेल्डिंग हेतु Oxidizing Flame" },
      { id: "pr_cut", step: 4, title: "अध्याय 4: धातु कर्तन, टूल लाइफ एवं EDM/ECM मशीनिंग", clue: "🏆 खजाना अनलॉक: ECM में शून्य टूल घिसाव!" }
    ]
  },
  {
    cat: "Metrology & IE",
    unitTitle: "भाग-A | इकाई 8: मेट्रोलॉजी एवं औद्योगिक अभियांत्रिकी (2 अध्याय)",
    storyTitle: "🕵️ रहस्यमय कहानी: '0.01 mm की चूक और गायब हीरे का केस'",
    storyHook: "शाही तिजोरी का ताला 0.01 mm की सटीक फिटिंग से बना है। जासूस देव, मज़ेदार हवलदार गप्पू और प्रो. मेनन सुलझाएंगे इस हाई-टेक चोरी का रहस्य!",
    env: "detective_lab",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.85, rate: 0.93, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "🕵️ जासूस देव", role: "hero", pitch: 0.97, rate: 0.98, color: "#00f5d4", body: "#1e3a8a", hair: "#111827", skin: "#f5cba7", gender: "M" },
      C2: { name: "👮‍♂️ हवलदार गप्पू", role: "ghost", pitch: 1.11, rate: 1.03, color: "#c084fc", body: "#6d28d9", hair: "#1e1b4b", skin: "#f7cfa9", gender: "M" },
      C3: { name: "👩‍🏫 प्रो. मेनन", role: "mentor", pitch: 1.14, rate: 0.95, color: "#38bdf8", body: "#0f766e", hair: "#111827", skin: "#ffe0c8", gender: "F" }
    },
    chapters: [
      { id: "mt_all", step: 1, title: "अध्याय 1: मेट्रोलॉजी — लिमिट्स, फिट्स, वर्नियर, माइक्रोमीटर व साइन बार", clue: "🔑 सुराग #1: Micrometer LC = 0.01 mm, Sine Bar ≤ 45°" },
      { id: "ie_all", step: 2, title: "अध्याय 2: औद्योगिक अभियांत्रिकी — EOQ, ABC, PERT-CPM एवं SQC", clue: "🏆 खजाना अनलॉक: PERT te = (to + 4tm + tp)/6!" }
    ]
  },
  {
    cat: "MP GK & Non-Tech",
    unitTitle: "भाग-B | MP GK, पावर स्टेशन, विज्ञान एवं रीजनिंग (3 अध्याय — 25 अंक)",
    storyTitle: "🗺️ रहस्यमय कहानी: 'शक्ति भवन का गुप्त नक्शा और 25 अंकों का खजाना'",
    storyHook: "जबलपुर के शक्ति भवन से शुरू होती है मध्य प्रदेश के सभी पावर स्टेशनों, नदियों और विज्ञान के रहस्यों की यात्रा—प्रिया, गोलू और गुरुजी के साथ जीतें पूरे 25 अंक!",
    env: "mp_hologram",
    cast: {
      N:  { name: "🎙️ सूत्रधार (Narrator)", role: "narrator", pitch: 0.86, rate: 0.93, color: "#fde047", body: "#1e293b", hair: "#0f172a", skin: "#e2b494", gender: "M" },
      C1: { name: "👩‍💻 प्रिया (MP Explorer)", role: "hero", pitch: 1.15, rate: 0.97, color: "#34d399", body: "#059669", hair: "#1e1b4b", skin: "#ffe0c8", gender: "F" },
      C2: { name: "🤪 गोलू (Funny Companion)", role: "ghost", pitch: 1.12, rate: 1.03, color: "#fb7185", body: "#e11d48", hair: "#111827", skin: "#f7cfa9", gender: "M" },
      C3: { name: "🧓 गुरुजी (GK Master)", role: "mentor", pitch: 0.84, rate: 0.92, color: "#38bdf8", body: "#b45309", hair: "#e2e8f0", skin: "#eab38a", gender: "M" }
    },
    chapters: [
      { id: "nt_power", step: 1, title: "अध्याय 1: MPPGCL पावर प्लांट्स एवं म.प्र. ऊर्जा परियोजनाएं", clue: "🔑 सुराग #1: सिंगाजी (खंडवा), सारनी (बैतूल), रीवा सोलर (750 MW)" },
      { id: "nt_mpgk", step: 2, title: "अध्याय 2: मध्य प्रदेश सामान्य ज्ञान — नदियां, बांध, राष्ट्रीय उद्यान", clue: "🔑 सुराग #2: नर्मदा एश्चुअरी बनाती है, धूपगढ़ 1350 m" },
      { id: "nt_sci", step: 3, title: "अध्याय 3: सामान्य विज्ञान, गणित, रीजनिंग एवं व्याकरण", clue: "🏆 महा-विजेता अनलॉक: पूरा MPPGCL सिलेबस मुट्ठी में!" }
    ]
  }
];

// Embedded Crisp Vector Engineering Diagrams (100% Offline, Sharp at any Zoom)
window.MPPGCL_DIAGRAMS = {
  rankine: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">RANKINE CYCLE LAYOUT &amp; T-s DIAGRAM (MPPGCL CORE)</text>
    <rect x="24" y="34" width="66" height="32" rx="6" fill="#7c2d12" stroke="#f97316" stroke-width="2"/>
    <text x="57" y="54" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">BOILER (Qin)</text>
    <polygon points="122,30 166,22 166,78 122,70" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>
    <text x="144" y="53" fill="#fff" font-size="9.5" font-weight="bold" text-anchor="middle">TURBINE</text>
    <rect x="108" y="102" width="76" height="30" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="2"/>
    <text x="146" y="121" fill="#fff" font-size="9.5" font-weight="bold" text-anchor="middle">CONDENSER</text>
    <circle cx="57" cy="117" r="15" fill="#4c1d95" stroke="#a78bfa" stroke-width="2"/>
    <text x="57" y="120" fill="#fff" font-size="9" font-weight="bold" text-anchor="middle">PUMP</text>
    <path d="M90,50 L122,50 M144,74 L144,102 M108,117 L72,117 M57,102 L57,66" stroke="#00f5d4" stroke-width="2" fill="none"/>
    <line x1="215" y1="132" x2="215" y2="28" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="215" y1="132" x2="342" y2="132" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="206" y="36" fill="#94a3b8" font-size="10">T</text>
    <text x="336" y="145" fill="#94a3b8" font-size="10">s</text>
    <path d="M225,122 Q255,42 275,42 Q295,42 332,122" stroke="#475569" stroke-width="1.5" fill="none" stroke-dasharray="3,3"/>
    <path d="M236,105 L236,92 L262,52 L292,52 L292,105 Z" stroke="#fde047" stroke-width="2.2" fill="rgba(253,224,71,0.12)"/>
    <text x="280" y="75" fill="#00f5d4" font-size="9" font-weight="bold">Reheat ↑ x</text>
  </svg>`,

  boiler: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#fbbf24" font-size="11" font-weight="bold" text-anchor="middle">HIGH PRESSURE WATER-TUBE BOILER &amp; ACCESSORIES</text>
    <rect x="22" y="32" width="145" height="98" rx="8" fill="#111827" stroke="#f59e0b" stroke-width="2"/>
    <circle cx="94" cy="48" r="13" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
    <text x="94" y="51" fill="#fff" font-size="8" font-weight="bold" text-anchor="middle">DRUM</text>
    <line x1="42" y1="74" x2="146" y2="66" stroke="#38bdf8" stroke-width="4"/>
    <line x1="42" y1="88" x2="146" y2="80" stroke="#38bdf8" stroke-width="4"/>
    <path d="M52,122 Q60,104 68,122 Q78,100 88,122 Q98,104 108,122 Q118,100 128,122" fill="#f97316"/>
    <text x="94" y="143" fill="#fde047" font-size="9.5" text-anchor="middle">Benson = Drumless (221.2 bar)</text>
    <rect x="188" y="34" width="150" height="28" rx="6" fill="#1e293b" stroke="#00f5d4" stroke-width="1.5"/>
    <text x="263" y="52" fill="#00f5d4" font-size="9.5" font-weight="bold" text-anchor="middle">1. Superheater (Heats Steam)</text>
    <rect x="188" y="70" width="150" height="28" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="263" y="88" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="middle">2. Economiser (Heats Water)</text>
    <rect x="188" y="106" width="150" height="28" rx="6" fill="#1e293b" stroke="#f472b6" stroke-width="1.5"/>
    <text x="263" y="124" fill="#f472b6" font-size="9.5" font-weight="bold" text-anchor="middle">3. Air Preheater (Heats Air)</text>
  </svg>`,

  turbine: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#00f5d4" font-size="11" font-weight="bold" text-anchor="middle">CONVERGENT-DIVERGENT NOZZLE &amp; PARSONS TURBINE</text>
    <path d="M22,42 L72,56 L145,38 M22,94 L72,80 L145,98" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
    <line x1="72" y1="56" x2="72" y2="80" stroke="#fb7185" stroke-width="2" stroke-dasharray="3,2"/>
    <text x="72" y="112" fill="#fb7185" font-size="9.5" font-weight="bold" text-anchor="middle">Throat: Mach = 1</text>
    <text x="82" y="128" fill="#cbd5e1" font-size="9" text-anchor="middle">P2/P1 = 0.546 (Superheated)</text>
    <rect x="172" y="34" width="168" height="98" rx="8" fill="#111827" stroke="#a78bfa" stroke-width="1.8"/>
    <text x="256" y="53" fill="#fde047" font-size="10" font-weight="bold" text-anchor="middle">Parsons 50% Reaction</text>
    <text x="256" y="72" fill="#f8fafc" font-size="9.5" text-anchor="middle">• Degree of Reaction R = 0.5</text>
    <text x="256" y="90" fill="#f8fafc" font-size="9.5" text-anchor="middle">• Fixed &amp; Moving Blades Identical</text>
    <text x="256" y="108" fill="#00f5d4" font-size="9.5" font-weight="bold" text-anchor="middle">• Optimum ρ = cosα / 2</text>
  </svg>`,

  piston: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#f472b6" font-size="11" font-weight="bold" text-anchor="middle">OTTO vs DIESEL P-V DIAGRAM &amp; CARNOT EFFICIENCY</text>
    <line x1="34" y1="130" x2="34" y2="30" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="34" y1="130" x2="170" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="24" y="38" fill="#94a3b8" font-size="10">P</text>
    <text x="164" y="144" fill="#94a3b8" font-size="10">V</text>
    <path d="M145,118 Q95,105 64,70 L64,38 Q105,65 145,92 Z" stroke="#00f5d4" stroke-width="2.2" fill="rgba(0,245,212,0.12)"/>
    <line x1="64" y1="50" x2="102" y2="50" stroke="#fbbf24" stroke-width="2.2"/>
    <text x="112" y="46" fill="#fbbf24" font-size="9" font-weight="bold">Diesel (P=C)</text>
    <text x="95" y="114" fill="#00f5d4" font-size="9" font-weight="bold">Otto (V=C)</text>
    <rect x="188" y="36" width="154" height="94" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="265" y="56" fill="#fde047" font-size="10" font-weight="bold" text-anchor="middle">EXAM GOLDEN RULES</text>
    <text x="265" y="75" fill="#fff" font-size="9" text-anchor="middle">Same r: η_Otto &gt; η_Dual &gt; η_Diesel</text>
    <text x="265" y="94" fill="#00f5d4" font-size="9" text-anchor="middle">Same Pmax: η_Diesel &gt; η_Dual &gt; η_Otto</text>
    <text x="265" y="114" fill="#fb7185" font-size="9" text-anchor="middle">Triple Point = 0.01°C, 0.611 kPa</text>
  </svg>`,

  rac: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">VCRS REFRIGERATION CYCLE (p-h DIAGRAM &amp; COP)</text>
    <line x1="34" y1="130" x2="34" y2="30" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="34" y1="130" x2="175" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <text x="22" y="38" fill="#94a3b8" font-size="10">P</text>
    <text x="168" y="144" fill="#94a3b8" font-size="10">h</text>
    <path d="M48,125 Q88,36 108,36 Q128,36 162,125" stroke="#475569" stroke-width="1.5" fill="none" stroke-dasharray="3,3"/>
    <polygon points="72,56 142,56 130,104 72,104" stroke="#00f5d4" stroke-width="2.2" fill="rgba(0,245,212,0.12)"/>
    <text x="58" y="82" fill="#fb7185" font-size="8.5" font-weight="bold">h1=h2</text>
    <rect x="188" y="36" width="154" height="94" rx="8" fill="#111827" stroke="#f472b6" stroke-width="1.5"/>
    <text x="265" y="56" fill="#fde047" font-size="10" font-weight="bold" text-anchor="middle">RAC &amp; HEAT TRANSFER</text>
    <text x="265" y="75" fill="#fff" font-size="9.5" text-anchor="middle">1 TR = 3.517 kW = 210 kJ/min</text>
    <text x="265" y="94" fill="#00f5d4" font-size="9.5" font-weight="bold" text-anchor="middle">COP_HP = COP_Ref + 1</text>
    <text x="265" y="114" fill="#fb7185" font-size="9" text-anchor="middle">rc (Cyl) = k/h | rc (Sphere) = 2k/h</text>
  </svg>`,

  fluid: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#00f5d4" font-size="11" font-weight="bold" text-anchor="middle">BERNOULLI VENTURIMETER &amp; HYDRAULIC TURBINES</text>
    <path d="M20,44 L75,64 L105,64 L175,44 M20,106 L75,86 L105,86 L175,106" stroke="#38bdf8" stroke-width="2.4" fill="none"/>
    <circle cx="90" cy="75" r="6" fill="#fb7185"/>
    <text x="90" y="124" fill="#fde047" font-size="9.5" font-weight="bold" text-anchor="middle">Throat: V Max, P Min</text>
    <text x="90" y="139" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Cd = 0.95–0.98 (Orifice 0.64)</text>
    <rect x="190" y="34" width="152" height="102" rx="8" fill="#111827" stroke="#34d399" stroke-width="1.5"/>
    <text x="266" y="52" fill="#34d399" font-size="9.5" font-weight="bold" text-anchor="middle">TURBINE SPECIFIC SPEED</text>
    <text x="266" y="70" fill="#fff" font-size="9" text-anchor="middle">Pelton (High H): Ns = 10–35</text>
    <text x="266" y="88" fill="#fff" font-size="9" text-anchor="middle">Francis (Med H): Ns = 60–300</text>
    <text x="266" y="106" fill="#fff" font-size="9" text-anchor="middle">Kaplan (Low H): Ns = 300–1000</text>
    <text x="266" y="124" fill="#fb7185" font-size="8.5" font-weight="bold" text-anchor="middle">Laminar Pipe: f = 64 / Re</text>
  </svg>`,

  som: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#fb923c" font-size="11" font-weight="bold" text-anchor="middle">SIMPLY SUPPORTED BEAM SFD-BMD &amp; EULER BUCKLING</text>
    <line x1="26" y1="54" x2="164" y2="54" stroke="#38bdf8" stroke-width="3.5"/>
    <polygon points="26,54 20,66 32,66" fill="#94a3b8"/>
    <polygon points="164,54 158,66 170,66" fill="#94a3b8"/>
    <line x1="95" y1="28" x2="95" y2="50" stroke="#fb7185" stroke-width="2.5"/>
    <polygon points="95,53 90,45 100,45" fill="#fb7185"/>
    <text x="95" y="25" fill="#fb7185" font-size="9.5" font-weight="bold" text-anchor="middle">Point Load W</text>
    <polygon points="26,124 95,84 164,124" stroke="#fde047" stroke-width="2" fill="rgba(253,224,71,0.15)"/>
    <text x="95" y="140" fill="#fde047" font-size="9.5" font-weight="bold" text-anchor="middle">Max BMD = WL / 4 (UDL: wL²/8)</text>
    <rect x="184" y="34" width="158" height="102" rx="8" fill="#111827" stroke="#a78bfa" stroke-width="1.5"/>
    <text x="263" y="52" fill="#a78bfa" font-size="9.5" font-weight="bold" text-anchor="middle">SOM &amp; COLUMN FORMULAS</text>
    <text x="263" y="70" fill="#fff" font-size="9" text-anchor="middle">E = 2G(1+μ) = 3K(1-2μ)</text>
    <text x="263" y="88" fill="#00f5d4" font-size="9" text-anchor="middle">Hoop σh = pd/2t | Long = pd/4t</text>
    <text x="263" y="106" fill="#fff" font-size="9" text-anchor="middle">Euler Pe = π²EI / Le²</text>
    <text x="263" y="124" fill="#fb7185" font-size="8.5" text-anchor="middle">Fixed-Free: Le = 2L (1/4 Strength)</text>
  </svg>`,

  tom: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#a78bfa" font-size="11" font-weight="bold" text-anchor="middle">INVOLUTE GEARS, GOVERNOR &amp; MACHINE DESIGN</text>
    <circle cx="68" cy="82" r="32" fill="none" stroke="#00f5d4" stroke-width="2.5" stroke-dasharray="6,4"/>
    <circle cx="122" cy="82" r="22" fill="none" stroke="#f472b6" stroke-width="2.5" stroke-dasharray="5,3"/>
    <text x="95" y="134" fill="#00f5d4" font-size="9.5" font-weight="bold" text-anchor="middle">Same Module: m = D / T</text>
    <rect x="168" y="34" width="174" height="102" rx="8" fill="#111827" stroke="#fbbf24" stroke-width="1.5"/>
    <text x="255" y="52" fill="#fbbf24" font-size="9.5" font-weight="bold" text-anchor="middle">TOM &amp; DOM KEY FACTS</text>
    <text x="255" y="70" fill="#fff" font-size="9" text-anchor="middle">• Min Pinion Teeth (20°) = 18</text>
    <text x="255" y="88" fill="#fff" font-size="9" text-anchor="middle">• Watt Governor h = 895 / N²</text>
    <text x="255" y="106" fill="#00f5d4" font-size="9" text-anchor="middle">• Worn Clutch: Uniform Wear</text>
    <text x="255" y="124" fill="#fb7185" font-size="8.5" text-anchor="middle">• Ball Bearing Life: L ∝ 1/P³</text>
  </svg>`,

  production: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#fb7185" font-size="11" font-weight="bold" text-anchor="middle">IRON-CARBON DIAGRAM (Fe-C) &amp; METROLOGY</text>
    <line x1="32" y1="130" x2="32" y2="30" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="32" y1="130" x2="176" y2="130" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="32" y1="88" x2="120" y2="88" stroke="#00f5d4" stroke-width="2"/>
    <circle cx="72" cy="88" r="4.5" fill="#fde047"/>
    <text x="72" y="78" fill="#fde047" font-size="8.5" font-weight="bold" text-anchor="middle">0.8% C (727°C)</text>
    <text x="72" y="102" fill="#00f5d4" font-size="8.5" text-anchor="middle">Eutectoid Pearlite</text>
    <circle cx="144" cy="54" r="4.5" fill="#fb7185"/>
    <text x="140" y="44" fill="#fb7185" font-size="8.5" font-weight="bold" text-anchor="middle">4.3% C (1147°C)</text>
    <rect x="190" y="34" width="152" height="102" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="266" y="52" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="middle">PRODUCTION &amp; METROLOGY</text>
    <text x="266" y="70" fill="#fff" font-size="9" text-anchor="middle">• Taylor Life: V · T^n = C</text>
    <text x="266" y="88" fill="#00f5d4" font-size="9" text-anchor="middle">• Micrometer LC = 0.01 mm</text>
    <text x="266" y="106" fill="#fff" font-size="9" text-anchor="middle">• Vernier LC = 0.02 mm</text>
    <text x="266" y="124" fill="#fde047" font-size="8.5" text-anchor="middle">• PERT te = (to + 4tm + tp) / 6</text>
  </svg>`,

  mpgk: `<svg viewBox="0 0 360 155" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="155" rx="10" fill="#070d1c"/>
    <text x="180" y="18" fill="#34d399" font-size="11" font-weight="bold" text-anchor="middle">MPPGCL POWER STATIONS &amp; MP ENERGY MAP (PART-B)</text>
    <rect x="20" y="32" width="156" height="104" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.8"/>
    <text x="98" y="50" fill="#fde047" font-size="9.5" font-weight="bold" text-anchor="middle">MPPGCL THERMAL PLANTS</text>
    <text x="98" y="68" fill="#fff" font-size="8.8" text-anchor="middle">• Singaji: Khandwa (2520 MW)</text>
    <text x="98" y="85" fill="#fff" font-size="8.8" text-anchor="middle">• Satpura: Sarni, Betul</text>
    <text x="98" y="102" fill="#fff" font-size="8.8" text-anchor="middle">• Amarkantak: Chachai</text>
    <text x="98" y="119" fill="#fff" font-size="8.8" text-anchor="middle">• Sanjay Gandhi: Umaria</text>
    <rect x="188" y="32" width="152" height="104" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="1.8"/>
    <text x="264" y="50" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="middle">HYDRO, SOLAR &amp; SCIENCE</text>
    <text x="264" y="68" fill="#00f5d4" font-size="8.8" text-anchor="middle">• Rewa Solar: 750 MW (Gurh)</text>
    <text x="264" y="85" fill="#fff" font-size="8.8" text-anchor="middle">• Indira Sagar: 1000 MW</text>
    <text x="264" y="102" fill="#fb7185" font-size="8.8" text-anchor="middle">• Vindhyachal = NTPC (Trap!)</text>
    <text x="264" y="119" fill="#fde047" font-size="8.8" text-anchor="middle">• HQ: Shakti Bhawan, Jabalpur</text>
  </svg>`
};

window.MPPGCL_SYLLABUS = [
  // ==================== 1. POWER PLANT ENGINEERING (5 TOPICS) ====================
  {
    id: "pp_rankine",
    cat: "Power Plant",
    step: 1,
    diag: "rankine",
    pyq_tag: "MPPGCL JE 2018 & 2023 Core PYQ",
    title: "रैंकिन चक्र, रीहीटिंग एवं रीजेनरेशन (Rankine Cycle, Reheating & Regeneration)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "रात के ठीक बारह बजकर तेरह मिनट हुए थे। सारनी पावर प्लांट के बंद पड़े कंट्रोल रूम में अचानक सायरन गूंज उठा।" },
      { sp: "C1", emo: "shocked", text: "अरे बाप रे! बिना कोयले के बॉयलर का प्रेशर कैसे बढ़ रहा है? और सामने यह धुएं में कौन खड़ा है?!" },
      { sp: "C2", emo: "ghost", text: "हा-हा-हा! मैं हूं इस प्लांट का पुराना चौकीदार भैरव! अगर रैंकिन चक्र के चारों चरण सही नहीं बताए, तो टरबाइन के ब्लेड्स तुम्हें काट डालेंगे!" },
      { sp: "C1", emo: "confident", text: "सुनो भूत बाबा! पहला पंप में समएन्ट्रॉपिक संपीड़न, दूसरा बॉयलर में समदाब ऊष्मा, तीसरा टरबाइन में प्रसार, और चौथा कंडेंसर में संघनन!" },
      { sp: "C3", emo: "smart", text: "शाबाश रामू! रीहीटिंग से टरबाइन के आखिरी ब्लेड्स पर नमी घटती है और रीजेनरेशन से फीडवाटर पहले ही गर्म होकर दक्षता बढ़ाता है!" }
    ],
    story_hi: "अमावस की रात सारनी थर्मल प्लांट में प्रशिक्षु रामू अकेला ड्यूटी पर था। तभी पुरानी यूनिट-4 का सायरन बज उठा और धुएं से चौकीदार भैरव का भूत प्रकट हुआ। भूत ने चेतावनी दी कि टरबाइन के अंतिम ब्लेड्स पानी की बूंदों (Moisture Erosion) से टूटने वाले हैं। रामू ने तुरंत Reheating वाल्व खोला जिससे भाप दोबारा गर्म होकर सूखी (High Dryness Fraction) हो गई, और मीरा ने Regeneration वाल्व से थोड़ी भाप निकालकर फीडवाटर को पहले ही गर्म कर दिया—और शापित टरबाइन शांत हो गई!",
    def_hi: "मुख्य परिभाषा (Official Definition): रैंकिन चक्र (Rankine Cycle) वाष्प शक्ति संयंत्रों का आदर्श ऊष्मागतिकी चक्र है जिसमें दो समएन्ट्रॉपिक (Isentropic) तथा दो समदाब (Isobaric) प्रक्रियाएं होती हैं। रीहीटिंग (Reheating) का अर्थ उच्च दाब टरबाइन से निकली भाप को पुनः बॉयलर में गर्म करके निम्न दाब टरबाइन में भेजना है, जिससे निकास भाप का शुष्कतम अंश (Dryness Fraction x > 0.88) बना रहता है।",
    def_en: "Rankine Cycle is the idealized thermodynamic cycle of steam power plants consisting of two isentropic and two isobaric processes. Reheating increases exhaust steam dryness fraction to prevent blade erosion, while regeneration preheats feedwater using bled steam to raise thermal efficiency.",
    formula: "η_Rankine = (Wt - Wp) / Qin | Work Ratio = Wnet / Wt (~0.99 for Steam Power Plant)",
    dark: "कड़वा सच (Dark Humour): Condenser में भाप ठंडी होकर वापस पानी बन जाती है—बिल्कुल वैसे ही जैसे एग्जाम सेंटर से बाहर निकलते ही हमारा '90+ आएंगे' वाला जोश ठंडा पड़ जाता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): क्या रीहीटिंग (Reheating) करने से रैंकिन चक्र की तापीय दक्षता (Thermal Efficiency) सदैव बढ़ती है?",
    a: "सही उत्तर: नहीं! तापीय दक्षता तभी बढ़ती है जब रीहीट दबाव इष्टतम (बॉयलर दबाव का लगभग 20–25%) हो। अत्यधिक कम दबाव पर रीहीटिंग करने से दक्षता घट भी सकती है।"
  },
  {
    id: "pp_boiler",
    cat: "Power Plant",
    step: 2,
    diag: "boiler",
    pyq_tag: "MPPGCL JE Every Year Asked PYQ",
    title: "स्टीम बॉयलर, माउंटिंग्स, एक्सेसरीज एवं ड्राफ्ट (Boilers, Mountings & Draught)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "आगे बढ़ने पर रामू और मीरा को एक विशाल धधकता हुआ बॉयलर मिला, जिस पर लिखा था—'बिना ड्रम का दानव'!" },
      { sp: "C2", emo: "ghost", text: "बताओ बच्चों! इस बॉयलर के अंदर स्टीम ड्रम क्यों गायब है, और किस प्रेशर पर पानी बिना उबले सीधा भाप बनता है?" },
      { sp: "C1", emo: "laugh", text: "अरे भैरव बाबा, यह तो बेन्सन बॉयलर (Benson Boiler) है! यह 221.2 bar सुपरक्रिटिकल प्रेशर पर काम करता है इसलिए इसमें स्टीम ड्रम की जरूरत ही नहीं!" },
      { sp: "C3", emo: "smart", text: "और याद रखना: Fusible Plug और Safety Valve बॉयलर की सुरक्षा माउंटिंग्स हैं, जबकि Economiser और Air Preheater दक्षता बढ़ाने वाली एक्सेसरीज!" },
      { sp: "C1", emo: "confident", text: "Economiser फ्लू गैसों की बेकार गर्मी से फीडवाटर गर्म करके 15 से 20 प्रतिशत कोयला बचाता है!" }
    ],
    story_hi: "बॉयलर कक्ष का तापमान तेजी से बढ़ रहा था और पानी का स्तर नीचे गिर रहा था। भैरव बाबा ने दरवाजा लॉक कर दिया। रामू ने देखा कि बॉयलर का Fusible Plug कम गलनांक वाली धातु से बना है जो पानी कम होते ही पिघलकर भट्ठी की आग बुझा देता है। मीरा ने समझाया कि Fire-tube बॉयलर (Cochran, Lancashire) में आग नलियों के अंदर और Water-tube बॉयलर (Babcock-Wilcox, LaMont, Benson) में पानी नलियों के अंदर बहता है। सही उत्तर मिलते ही दूसरा तिलिस्मी दरवाजा खुल गया!",
    def_hi: "मुख्य परिभाषा: स्टीम बॉयलर एक बंद दाब पात्र है जिसमें ईंधन दहन की ऊष्मा से पानी को उच्च दाब की भाप में बदला जाता है। बॉयलर माउंटिंग्स (Boiler Mountings) वे अनिवार्य सुरक्षा उपकरण हैं जिनके बिना बॉयलर नहीं चलाया जा सकता (जैसे Safety Valve, Water Level Indicator, Fusible Plug), जबकि बॉयलर एक्सेसरीज (Accessories) संयंत्र की तापीय दक्षता बढ़ाती हैं (जैसे Economiser, Superheater, Air Preheater)।",
    def_en: "Boiler Mountings are mandatory fittings required for safe operation (safety valve, fusible plug, pressure gauge), whereas Boiler Accessories are auxiliary devices that improve thermal efficiency (economiser, air preheater, superheater). Benson boiler is a drumless supercritical once-through boiler.",
    formula: "Critical Point of Water: Pc = 221.2 bar, Tc = 374.15°C | Chimney Draught H = hw(ρw/ρg)",
    dark: "कड़वा सच: Benson Boiler बिना ड्रम के भी 221 bar का सुपरक्रिटिकल प्रेशर झेल लेता है, और हम बिना रिवीजन किए ही घर वालों के एक ताने से ब्लास्ट हो जाते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): बॉयलर भट्ठी में जाने वाली दहन वायु (Combustion Air) को गर्म करने के लिए किस एक्सेसरी का उपयोग होता है?",
    a: "सही उत्तर: एयर प्रीहीटर (Air Preheater — यह चिमनी से पहले लगाया जाता है)।"
  },
  {
    id: "pp_turbine",
    cat: "Power Plant",
    step: 3,
    diag: "turbine",
    pyq_tag: "MPPGCL JE Technical Core PYQ",
    title: "स्टीम नोजल, इंपल्स एवं रिएक्शन टरबाइन (Steam Nozzles & Steam Turbines)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तीसरे कक्ष में 3000 RPM पर घूमती हुई दो विशाल टरबाइनें रास्ता रोके खड़ी थीं—एक De-Laval और दूसरी Parsons!" },
      { sp: "C1", emo: "shocked", text: "इन ब्लेड्स की रफ्तार तो गोली से भी तेज है! मीरा मैम, नोजल के संकरे गले (Throat) पर भाप की स्पीड कितनी होती है?" },
      { sp: "C3", emo: "smart", text: "थ्रोट पर ध्वनि की गति के बराबर यानी Mach = 1 (Choked Flow) होती है रामू, और अतितापित भाप के लिए क्रांतिक दाब अनुपात P2/P1 = 0.546 होता है!" },
      { sp: "C2", emo: "ghost", text: "और मेरी इस पार्सन्स रिएक्शन टरबाइन में डिग्री ऑफ रिएक्शन कितना है? गलत बोला तो रोटर की हवा तुम्हें उड़ा देगी!" },
      { sp: "C1", emo: "confident", text: "50 प्रतिशत यानी R = 0.5! इसीलिए आपके फिक्स्ड और मूविंग ब्लेड्स का आकार बिल्कुल जुड़वां भाइयों जैसा एक समान है!" }
    ],
    story_hi: "टरबाइन हॉल में पहुंचकर रामू ने देखा कि पहली टरबाइन (Impulse) में सारा दबाव केवल नोजल में गिर रहा है, जबकि दूसरी टरबाइन (Parsons Reaction) में फिक्स्ड और मूविंग दोनों ब्लेड्स में आधा-आधा (50-50%) एन्थैल्पी ड्रॉप हो रहा है। रामू ने Velocity Compounding (Curtis) का लीवर घुमाकर रोटर की अत्यधिक गति को नियंत्रित किया और तीसरा सुराग हासिल कर लिया।",
    def_hi: "मुख्य परिभाषा: स्टीम नोजल एक परिवर्ती अनुप्रस्थ काट वाली नली है जो भाप की दाब ऊर्जा (एन्थैल्पी) को गतिज ऊर्जा में परिवर्तित करती है। इंपल्स टरबाइन (Impulse Turbine) में संपूर्ण दाब पतन केवल स्थिर नोजल में होता है, जबकि रिएक्शन टरबाइन (Reaction Turbine) में स्थिर एवं गतिशील दोनों ब्लेड्स में दाब पतन होता है। डिग्री ऑफ रिएक्शन (R) गतिशील ब्लेड में एन्थैल्पी पतन तथा कुल चरण एन्थैल्पी पतन का अनुपात है।",
    def_en: "A steam nozzle converts enthalpy into kinetic energy; at choked throat, velocity equals local sonic speed (Mach = 1). In an impulse turbine, pressure drops solely in nozzles, whereas in Parsons 50% reaction turbine (R = 0.5), enthalpy drop is equally shared between fixed and moving blades.",
    formula: "Critical Pressure Ratio (Superheated Steam) = 0.546 | Parsons Optimum Blade Speed Ratio ρ = cosα / 2",
    dark: "कड़वा सच: Impulse Turbine एक ही झटके में सारा प्रेशर खत्म कर देती है—बिल्कुल रिश्तेदारों के 'बेटा सरकारी नौकरी कब लगेगी?' वाले एक सवाल की तरह।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): पार्सन्स रिएक्शन टरबाइन (Parsons Turbine) में डिग्री ऑफ रिएक्शन (Degree of Reaction) का मान कितना होता है?",
    a: "सही उत्तर: 0.5 (अर्थात 50% — जिससे स्थिर और चल ब्लेड्स की ज्यामिति समान हो जाती है)।"
  },
  {
    id: "pp_cond",
    cat: "Power Plant",
    step: 4,
    diag: "rankine",
    pyq_tag: "MPPGCL Plant Operation PYQ",
    title: "कंडेंसर, कूलिंग टावर, कोयला-राख प्रबंधन एवं ESP (Condensers & ESP)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "चौथे कक्ष में चिमनी के पास काला जहरीला धुआं और राख का तूफान उठ रहा था।" },
      { sp: "C1", emo: "shocked", text: "अरे खांसी आ रही है! चिमनी से उड़ती इस राख (Fly Ash) को रोकने वाला यंत्र बंद पड़ा है!" },
      { sp: "C3", emo: "smart", text: "तुरंत Electrostatic Precipitator (ESP) का हाई-वोल्टेज स्विच ऑन करो रामू! यह विद्युत आवेश से 99% फ्लाई ऐश को पकड़ लेता है!" },
      { sp: "C2", emo: "ghost", text: "और नीचे Surface Condenser में वैक्यूम बनाने से प्लांट को क्या फायदा होता है, यह भी बताओ!" },
      { sp: "C1", emo: "confident", text: "वैक्यूम बनने से टरबाइन का निकास दबाव गिरता है जिससे वर्क आउटपुट बढ़ता है, और शुद्ध पानी दोबारा बॉयलर में लौट जाता है!" }
    ],
    story_hi: "राख के तूफान में फंसे रामू ने जैसे ही ESP का हाई-वोल्टेज स्विच ऑन किया, हवा में उड़ती 99% राख तुरंत इलेक्ट्रोड प्लेटों पर चिपक गई। फिर उसने Surface Condenser का Air Extraction Pump चालू किया जिससे वैक्यूम दक्षता बढ़ गई और कूलिंग टावर में वाष्पीकरण (Evaporation) द्वारा ठंडा पानी चक्र पूरा करने लगा।",
    def_hi: "मुख्य परिभाषा: स्टीम कंडेंसर एक ऊष्मा विनिमय यंत्र है जो टरबाइन से निकलने वाली भाप को वायुमंडलीय दबाव से कम दबाव (Vacuum) पर संघनित कर पानी में बदलता है। Surface Condenser में कूलिंग जल एवं भाप आपस में मिश्रित नहीं होते। Electrostatic Precipitator (ESP) उच्च वोल्टेज स्थैतिक विद्युत क्षेत्र द्वारा फ्लू गैसों से 99% तक सूक्ष्म राख (Fly Ash) अलग करता है।",
    def_en: "A condenser condenses turbine exhaust steam at sub-atmospheric pressure to increase net work and recover pure feedwater. Surface condensers keep cooling water and condensate separate. Electrostatic Precipitators (ESP) remove up to 99% of fly ash from flue gases.",
    formula: "Vacuum Efficiency = Actual Vacuum / (Barometric Pressure - Abs. Saturation Pressure)",
    dark: "कड़वा सच: ESP फ्लू गैस से 99% राख साफ कर देता है, काश हमारे दिमाग से भी रात 2 बजे की फालतू सोच साफ करने के लिए कोई ESP लगा होता।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): कूलिंग टावर (Cooling Tower) में गर्म पानी मुख्यतः किस प्रक्रिया द्वारा ठंडा होता है?",
    a: "सही उत्तर: वाष्पीकरण (Evaporation — लगभग 75–80% शीतलन गुप्त ऊष्मा वाष्पीकरण से होता है)।"
  },
  {
    id: "pp_nuc",
    cat: "Power Plant",
    step: 5,
    diag: "boiler",
    pyq_tag: "MPPGCL JE & NTPC Repeated PYQ",
    title: "न्यूक्लियर, हाइड्रो, गैस टरबाइन एवं पावर प्लांट अर्थशास्त्र (Nuclear & Economics)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "आखिरी कक्ष में एक चमकता हुआ परमाणु रिएक्टर और बिजली ग्रिड का मास्टर कंट्रोल पैनल था!" },
      { sp: "C2", emo: "ghost", text: "यह अंतिम परीक्षा है! रिएक्टर में न्यूट्रॉन की स्पीड धीमी कौन करता है, और चेन रिएक्शन रोकता कौन है?" },
      { sp: "C1", emo: "confident", text: "Moderator (भारी जल D2O या ग्रेफाइट) तेज न्यूट्रॉन को धीमा करता है, और Control Rods (कैडमियम या बोरॉन) अतिरिक्त न्यूट्रॉन सोखकर रिएक्शन रोकती हैं!" },
      { sp: "C3", emo: "smart", text: "और पावर प्लांट अर्थशास्त्र याद रखना: Load Factor हमेशा 1 से कम होता है, जबकि Diversity Factor हमेशा 1 से अधिक होता है!" },
      { sp: "N", emo: "happy", text: "इसी के साथ शापित बॉयलर का रहस्य सुलझ गया और रामू ने पावर प्लांट इंजीनियरिंग का खजाना जीत लिया!" }
    ],
    story_hi: "अंतिम द्वार पर भैरव बाबा ने परमाणु रिएक्टर और लोड कर्व की पहेली पूछी। रामू ने बताया कि Fast Breeder Reactor (FBR) में कोई मॉडरेटर नहीं होता और कूलेंट के रूप में द्रव सोडियम (Liquid Sodium) लगता है, जबकि Diversity Factor > 1 होने से प्रति यूनिट बिजली लागत कम आती है। भैरव बाबा मुस्कुराए और रामू को 'पावर प्लांट मास्टर' का खिताब देकर विदा हुए।",
    def_hi: "मुख्य परिभाषा: परमाणु रिएक्टर में मंदक (Moderator — D2O, ग्रेफाइट) तीव्र न्यूट्रॉन को तापीय न्यूट्रॉन में बदलता है, जबकि नियंत्रक छड़ें (Control Rods — कैडमियम, बोरॉन) अतिरिक्त न्यूट्रॉन अवशोषित कर विखंडन दर नियंत्रित करती हैं। Load Factor औसत भार तथा अधिकतम मांग का अनुपात (< 1) है, जबकि Diversity Factor व्यक्तिगत अधिकतम मांगों के योग तथा स्टेशन की समकालिक अधिकतम मांग का अनुपात (> 1) है।",
    def_en: "In nuclear reactors, moderators slow fast neutrons while control rods absorb excess neutrons. Load factor is always less than unity (< 1), whereas Diversity factor is always greater than unity (> 1).",
    formula: "Load Factor = Average Load / Max Demand (< 1) | Diversity Factor > 1",
    dark: "कड़वा सच: Nuclear Reactor में Control Rods चेन रिएक्शन रोक लेती हैं, काश हमारे दिमाग में भी रात 2 बजे Reels स्क्रॉल करने से रोकने वाली कोई Control Rod होती।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): निम्नलिखित में से किस कारक (Factor) का मान सदैव इकाई (1) से अधिक होता है?",
    a: "सही उत्तर: डाइवर्सिटी फैक्टर (Diversity Factor > 1)।"
  },

  // ==================== 2. THERMODYNAMICS (3 TOPICS) ====================
  {
    id: "th_first",
    cat: "Thermodynamics",
    step: 1,
    diag: "piston",
    pyq_tag: "MPPGCL JE Foundation PYQ",
    title: "ऊष्मागतिकी तंत्र, शून्यवां एवं प्रथम नियम (Systems, Zeroth & First Law, SFEE)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "0 केल्विन के तिलिस्मी महल के पहले द्वार पर राजकुमार विक्रम का सामना आग उगलते पिस्टन-सिलेंडर से हुआ!" },
      { sp: "C1", emo: "shocked", text: "यह पिस्टन बिना रुके घूम रहा है! क्या यह बिना ऊष्मा लिए अनंत कार्य करने वाली मशीन (PMM-1) है?" },
      { sp: "C3", emo: "smart", text: "असंभव विक्रम! ऊष्मागतिकी का प्रथम नियम (δQ = dU + δW) ऊर्जा संरक्षण पर आधारित है—PMM-1 बनाना नामुमकिन है!" },
      { sp: "C2", emo: "ghost", text: "बताओ राजकुमार, तापमान, दाब और घनत्व कैसी प्रॉपर्टी हैं—Intensive या Extensive?" },
      { sp: "C1", emo: "confident", text: "ये तीनों द्रव्यमान से स्वतंत्र हैं इसलिए Intensive Properties हैं, जबकि आयतन और ऊर्जा Extensive Properties हैं!" }
    ],
    story_hi: "तिलिस्मी महल के पहले कक्ष में विक्रम ने देखा कि एक बंद तंत्र (Closed System) में केवल ऊर्जा का आदान-प्रदान हो रहा है, जबकि खुले तंत्र (Open System — जैसे नोजल व टरबाइन) में द्रव्यमान और ऊर्जा दोनों प्रवाहित हो रहे हैं जिस पर Steady Flow Energy Equation (SFEE) लागू होती है।",
    def_hi: "मुख्य परिभाषा: ऊष्मागतिकी का शून्यवां नियम (Zeroth Law) तापीय साम्य एवं तापमान मापन का आधार देता है। प्रथम नियम (First Law: δQ = dU + δW) ऊर्जा संरक्षण सिद्धांत है जिसके अनुसार चक्रीय प्रक्रिया में कुल ऊष्मा अंतरण कुल कार्य अंतरण के बराबर होता है (∮δQ = ∮δW)। आंतरिक ऊर्जा (U) एक बिंदु फलन (Point Function) है जबकि ऊष्मा और कार्य पथ फलन (Path Functions) हैं।",
    def_en: "Zeroth Law establishes thermal equilibrium and temperature measurement. First Law (δQ = dU + δW) states energy conservation; internal energy is a point function while heat and work are path functions.",
    formula: "δQ = dU + δW | W_isothermal = P1V1 ln(V2/V1) | W_adiabatic = (P1V1 - P2V2) / (γ - 1)",
    dark: "कड़वा सच: Free Expansion में बिना किसी कार्य और बिना किसी ऊष्मा के गैस फैल जाती है—बिल्कुल बिना पढ़े परीक्षा फॉर्म भरने वाले उम्मीदवारों की भीड़ की तरह।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक बंद चक्रीय प्रक्रिया (Cyclic Process) में प्रणाली की आंतरिक ऊर्जा में कुल परिवर्तन कितना होता है?",
    a: "सही उत्तर: शून्य (Zero), क्योंकि आंतरिक ऊर्जा एक गुणधर्म (Point Function) है जो प्रारंभिक और अंतिम अवस्था पर निर्भर करती है।"
  },
  {
    id: "th_second",
    cat: "Thermodynamics",
    step: 2,
    diag: "piston",
    pyq_tag: "MPPGCL JE & SSC JE Guaranteed PYQ",
    title: "द्वितीय नियम, कार्नोट चक्र, एन्ट्रॉपी एवं उपलब्धता (Second Law, Carnot & Entropy)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "दूसरे द्वार पर एन्ट्रॉपी की देवी माया प्रकट हुईं—उनके एक हाथ में जलती मशाल थी और दूसरे में बर्फ का गोला!" },
      { sp: "C2", emo: "ghost", text: "हे राजकुमार! क्या तुम एक ऐसा इंजन बना सकते हो जो सारी ऊष्मा को 100% कार्य में बदल दे और सिंक में कुछ न छोड़े?" },
      { sp: "C1", emo: "confident", text: "नहीं देवी! केल्विन-प्लैंक कथन के अनुसार यह असंभव है (PMM-2 असंभव), और ब्रह्मांड की एन्ट्रॉपी सदैव बढ़ती है (dS_univ ≥ 0)!" },
      { sp: "C3", emo: "smart", text: "याद रखो विक्रम: उत्क्रमणीय रुद्धोष्म (Isentropic) प्रक्रिया में एन्ट्रॉपी स्थिर (dS = 0) रहती है, और कार्नोट दक्षता η = 1 - TL/TH होती है!" },
      { sp: "C2", emo: "happy", text: "सत्य वचन! T-s आरेख पर समआयतन रेखा की ढाल समदाब रेखा से अधिक तीव्र होती है—आगे बढ़ो!" }
    ],
    story_hi: "देवी माया ने विक्रम के सामने क्लॉसियस असमानता ∮(δQ/T) ≤ 0 की पहेली रखी। विक्रम ने बताया कि जब यह समाकलन शून्य होता है तो प्रक्रिया उत्क्रमणीय (Reversible), शून्य से कम होने पर अनुत्क्रमणीय (Irreversible), और शून्य से अधिक होने पर असंभव (Impossible) होती है।",
    def_hi: "मुख्य परिभाषा: द्वितीय नियम के केल्विन-प्लैंक कथन के अनुसार कोई भी चक्रीय इंजन एकल ऊष्मा भंडार से ऊष्मा लेकर उसे पूर्णतः कार्य में नहीं बदल सकता। एन्ट्रॉपी (Entropy, dS ≥ δQ/T) प्रणाली की आणविक अव्यवस्था तथा अनुपलब्ध ऊर्जा का माप है। कार्नोट प्रमेय के अनुसार समान तापमान सीमाओं के बीच कार्यरत सभी उत्क्रमणीय इंजनों की दक्षता समान एवं अधिकतम होती है।",
    def_en: "Kelvin-Planck statement forbids 100% conversion of heat into work in a cycle. Entropy (dS ≥ δQ/T) measures molecular disorder; universe entropy always increases for irreversible processes.",
    formula: "η_Carnot = 1 - (TL / TH) | dS ≥ δQ / T | T-s Slope: (dT/ds)_V = T/Cv > (dT/ds)_P = T/Cp",
    dark: "कड़वा सच: ब्रह्मांड की एन्ट्रॉपी और हमारे कमरे में फैली किताबों का कचरा—दोनों प्राकृतिक रूप से सिर्फ बढ़ते हैं, कभी खुद से व्यवस्थित नहीं होते।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक कार्नोट इंजन 600 K और 300 K तापमान सीमाओं के बीच कार्य करता है, तो इसकी तापीय दक्षता कितनी होगी?",
    a: "सही उत्तर: η = 1 - (300 / 600) = 0.5 अर्थात 50%।"
  },
  {
    id: "th_cycles",
    cat: "Thermodynamics",
    step: 3,
    diag: "piston",
    pyq_tag: "MPPGCL JE Top Scoring PYQ",
    title: "शुद्ध पदार्थ, स्टीम टेबल एवं वायु मानक चक्र (Pure Substances & Air Standard Cycles)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तिलिस्मी महल के अंतिम कक्ष में तीन रथ खड़े थे—ऑटो, डीजल और ब्रेटन! तीनों अपनी-अपनी दक्षता पर बहस कर रहे थे।" },
      { sp: "C1", emo: "laugh", text: "अरे लड़ो मत! अगर संपीड़न अनुपात (r) समान है तो ऑटो चक्र (η_Otto > η_Dual > η_Diesel) सबसे तेज है!" },
      { sp: "C3", emo: "smart", text: "लेकिन यदि अधिकतम दबाव (Peak Pressure) और ऊष्मा निवेश समान हो तो डीजल चक्र (η_Diesel > η_Dual > η_Otto) जीत जाता है!" },
      { sp: "C2", emo: "ghost", text: "और पानी के त्रिक बिंदु (Triple Point) का तापमान और दबाव बताओ, तभी महल का खजाना खुलेगा!" },
      { sp: "C1", emo: "confident", text: "0.01°C (273.16 K) तापमान और 0.611 kPa दबाव—जहां बर्फ, पानी और भाप तीनों एक साथ रहते हैं!" }
    ],
    story_hi: "विक्रम ने मोलियर आरेख (h-s Chart) और त्रिक बिंदु का सही उत्तर देकर महल के मध्य रखा 0 केल्विन का क्रिस्टल अनलॉक कर लिया, जिससे पूरी ऊष्मागतिकी इकाई का रहस्य खुल गया।",
    def_hi: "मुख्य परिभाषा: त्रिक बिंदु (Triple Point: 0.01°C, 0.611 kPa) वह अवस्था है जहां किसी शुद्ध पदार्थ की ठोस, द्रव एवं वाष्प तीनों प्रावस्थाएं तापीय साम्य में सह-अस्तित्व रखती हैं। ऑटो चक्र (पेट्रोल इंजन) में ऊष्मा संयोजन स्थिर आयतन पर, डीजल चक्र में स्थिर दाब पर, तथा ब्रेटन चक्र (गैस टरबाइन) में ऊष्मा संयोजन व निष्कासन दोनों स्थिर दाब पर होते हैं।",
    def_en: "At the triple point (0.01°C, 0.611 kPa), solid, liquid, and vapor phases coexist in equilibrium. For identical compression ratio, Otto cycle is more efficient than Diesel cycle; for identical peak pressure, Diesel is more efficient.",
    formula: "η_Otto = 1 - 1/r^(γ-1) | η_Brayton = 1 - 1/(rp)^((γ-1)/γ) | Triple Point = 0.01°C, 0.611 kPa",
    dark: "कड़वा सच: एग्जाम में 'Same Compression Ratio' लिखा है या 'Same Peak Pressure'—यह दो शब्द न पढ़ने की जल्दबाजी हर साल हजारों aspirants को बाहर करती है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): मोलियर आरेख (Mollier Chart) किन दो गुणधर्मों के बीच खींचा जाता है?",
    a: "सही उत्तर: एन्थैल्पी (h) और एन्ट्रॉपी (s) के बीच (h-s Diagram)।"
  },

  // ==================== 3. IC ENGINES, RAC & HEAT TRANSFER (3 TOPICS) ====================
  {
    id: "ic_all",
    cat: "IC, RAC & HT",
    step: 1,
    diag: "piston",
    pyq_tag: "MPPGCL JE & SSC JE Core PYQ",
    title: "IC इंजन: 2/4-स्ट्रोक, दहन, नॉकिंग एवं परीक्षण (SI/CI Engines & Morse Test)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "बर्फीली तूफानी रात में कबीर की विंटेज बाइक हवेली के बाहर खट-खट की भयानक आवाज (Knocking) करके रुक गई!" },
      { sp: "C2", emo: "shocked", text: "कबीर, इंजन से इतनी तेज खट-खट की आवाज क्यों आ रही है? क्या हम इस बर्फीली रात में यहीं फंस जाएंगे?!" },
      { sp: "C1", emo: "confident", text: "घबराओ मत सिमरन! यह पेट्रोल इंजन में End-gas के समय से पहले स्वतः प्रज्वलन (Detonation) से होने वाली नॉकिंग है—इसमें हाई Octane नंबर वाला पेट्रोल चाहिए!" },
      { sp: "C3", emo: "smart", text: "और बहु-सिलेंडर इंजन की Indicated Power मापने के लिए एक-एक सिलेंडर बंद करके Morse Test किया जाता है!" },
      { sp: "C1", emo: "happy", text: "डीजल इंजन में नॉकिंग इग्निशन डिले अधिक होने से होती है, जिसे उच्च Cetane नंबर वाले ईंधन से रोकते हैं!" }
    ],
    story_hi: "बर्फीली रात में कबीर और सिमरन को हवेली तक पहुंचने के लिए 4-सिलेंडर जीप का इंजन ठीक करना था। कबीर ने Morse Test से पता लगाया कि तीसरा सिलेंडर काम नहीं कर रहा है। स्पार्क प्लग साफ करते ही इंजन दहाड़ उठा और दोनों हवेली के मुख्य द्वार तक पहुंच गए!",
    def_hi: "मुख्य परिभाषा: आंतरिक दहन इंजन (IC Engine) में ईंधन का दहन सिलेंडर के अंदर होता है। Indicated Power (IP) = Brake Power (BP) + Friction Power (FP)। पेट्रोल इंजन में अपस्फोटन (Knocking) रोकने की क्षमता Octane Number से तथा डीजल इंजन की शीघ्र प्रज्वलन गुणवत्ता Cetane Number से मापी जाती है।",
    def_en: "In IC engines, IP = BP + FP and mechanical efficiency η_m = BP/IP. Octane number measures anti-knock quality of petrol, while Cetane number measures ignition quality of diesel. Morse test determines indicated power of multi-cylinder engines.",
    formula: "IP = BP + FP | η_mech = BP / IP | 2-Stroke Power Strokes/min = N (4-Stroke = N/2)",
    dark: "कड़वा सच: Morse Test में एक-एक सिलेंडर बंद करके इंजन की ताकत नापते हैं, और घर वाले एक-एक ताना मारकर हमारे सब्र की ताकत नापते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): बहु-सिलेंडर इंजन (Multi-cylinder Engine) की Indicated Power ज्ञात करने के लिए कौन-सा परीक्षण किया जाता है?",
    a: "सही उत्तर: मोर्स परीक्षण (Morse Test)।"
  },
  {
    id: "rac_all",
    cat: "IC, RAC & HT",
    step: 2,
    diag: "rac",
    pyq_tag: "MPPGCL JE Direct Formula PYQ",
    title: "प्रशीतन एवं वातानुकूलन (VCRS, VARS, COP, Refrigerants & Psychrometry)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "हवेली के अंदर कदम रखते ही बर्फीली हवा चली—वहां एक विशाल VCRS चिलर प्लांट अपने आप चल रहा था!" },
      { sp: "C2", emo: "smart", text: "कबीर, यदि इस रेफ्रिजरेटर का COP 4 है, तो इसी मशीन को हीट पंप (Heat Pump) की तरह चलाने पर COP कितना मिलेगा?" },
      { sp: "C1", emo: "confident", text: "पांच सिमरन! क्योंकि COP_HeatPump = COP_Refrigerator + 1 होता है, और 1 Ton of Refrigeration का मान 3.517 kW है!" },
      { sp: "C3", emo: "serious", text: "VCRS के Expansion Valve में थ्रॉटलिंग होती है जो एक अनुत्क्रमणीय समएन्थैल्पी (Isenthalpic, h1 = h2) प्रक्रिया है।" },
      { sp: "C2", emo: "happy", text: "और 100% सापेक्ष आर्द्रता (Saturated Air) पर DBT, WBT और Dew Point Temperature तीनों बराबर हो जाते हैं!" }
    ],
    story_hi: "सिमरन ने हवेली के ठंडे तहखाने में देखा कि अमोनिया-वाटर VARS सिस्टम बिना कंप्रेसर के केवल हीटर की गर्मी से चल रहा है। दोनों ने थ्रॉटलिंग वाल्व को संतुलित करके कमरे का तापमान सामान्य किया और अगला सुराग पाया।",
    def_hi: "मुख्य परिभाषा: वाष्प संपीड़न प्रशीतन प्रणाली (VCRS) में कंप्रेसर, कंडेंसर, एक्सपेंशन वाल्व (समएन्थैल्पी थ्रॉटलिंग) एवं इवेपोरेटर चार मुख्य घटक हैं। 1 Ton of Refrigeration (TR) = 3.517 kW (210 kJ/min)। वाष्प अवशोषण प्रणाली (VARS) में कंप्रेसर के स्थान पर अवशोषक, पंप और जनरेटर होते हैं (अमोनिया रेफ्रिजरेंट व जल अवशोषक)।",
    def_en: "VCRS comprises compressor, condenser, expansion valve (isenthalpic throttling), and evaporator. 1 TR equals 3.517 kW, and COP_HeatPump = COP_Refrigerator + 1.",
    formula: "1 TR = 3.517 kW = 210 kJ/min | COP_HP = COP_Ref + 1 | COP_Carnot = TL / (TH - TL)",
    dark: "कड़वा सच: AC कमरे की गर्मी बाहर फेंक कर अंदर ठंडक रखता है, और हमारी जिंदगी की टेंशन बाहर फेंकने के लिए कोई Expansion Valve बना ही नहीं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): VCRS प्रशीतन चक्र में विस्तार वाल्व (Expansion Valve) के दौरान कौन-सी प्रॉपर्टी स्थिर रहती है?",
    a: "सही उत्तर: एन्थैल्पी (Enthalpy h = Constant), जबकि एन्ट्रॉपी बढ़ती है।"
  },
  {
    id: "ht_all",
    cat: "IC, RAC & HT",
    step: 3,
    diag: "rac",
    pyq_tag: "MPPGCL JE & GATE-Level Concept PYQ",
    title: "ऊष्मा स्थानांतरण एवं हीट एक्सचेंजर (Conduction, Critical Radius, Radiation & LMTD)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "हवेली से बाहर निकलने का गुप्त रास्ता भट्ठी के हीट एक्सचेंजर के पीछे छिपा था, जहां गर्म पाइपों पर इंसुलेशन लपेटा जा रहा था!" },
      { sp: "C1", emo: "shocked", text: "अरे डॉ. वर्मा, पतले तार पर जितना मोटा इंसुलेशन चढ़ा रहे हैं, गर्मी का नुकसान घटने के बजाय बढ़ क्यों रहा है?!" },
      { sp: "C3", emo: "serious", text: "क्योंकि बेलन के लिए Critical Radius rc = k/h और गोले के लिए rc = 2k/h तक इंसुलेशन बढ़ाने से बाहरी क्षेत्रफल बढ़ने के कारण संवहन ऊष्मा हानि बढ़ती है!" },
      { sp: "C2", emo: "smart", text: "और विकिरण (Radiation) में स्टीफन-बोल्ट्ज़मैन नियम E = σAT⁴ तथा Counter-flow Heat Exchanger का LMTD हमेशा अधिक होता है!" },
      { sp: "N", emo: "happy", text: "तीनों पहेलियां सुलझते ही हवेली का द्वार खुल गया और कबीर-सिमरन सुरक्षित बाहर निकल आए!" }
    ],
    story_hi: "डॉ. वर्मा ने कबीर और सिमरन को चालन (Fourier's Law), संवहन (Newton's Law of Cooling) और विकिरण (Stefan-Boltzmann Law) का रहस्य समझाया जिससे भट्ठी का हीट एक्सचेंजर पूरी क्षमता से काम करने लगा।",
    def_hi: "मुख्य परिभाषा: चालन (Conduction) में ऊष्मा स्थानांतरण दर Q = -kA(dT/dx) (Fourier's Law) होती है। बेलन की क्रांतिक इंसुलेशन त्रिज्या rc = k/h तथा गोले की rc = 2k/h होती है। विकिरण (Radiation) बिना किसी माध्यम के विद्युत-चुंबकीय तरंगों द्वारा होता है जहां कृष्णिका की उत्सर्जन शक्ति E = σAT⁴ (Stefan-Boltzmann Law) होती है।",
    def_en: "Fourier's law governs conduction: Q = -kA(dT/dx). Critical radius of insulation is k/h for a cylinder and 2k/h for a sphere. Counter-flow heat exchangers provide higher LMTD than parallel-flow.",
    formula: "Q = -kA(dT/dx) | rc (Cyl) = k/h | rc (Sphere) = 2k/h | E = σAT⁴ (σ = 5.67×10⁻⁸ W/m²K⁴)",
    dark: "कड़वा सच: पतले तार पर ज्यादा मोटा इंसुलेशन चढ़ाने पर भी हीट लॉस बढ़ जाता है—बिल्कुल वैसे ही जैसे एग्जाम से एक रात पहले 10 नई किताबें खोलने पर दिमाग हैंग हो जाता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक गोले (Sphere) के लिए इंसुलेशन की क्रांतिक त्रिज्या (Critical Radius of Insulation) का सूत्र क्या है?",
    a: "सही उत्तर: rc = 2k / h (जबकि बेलन/पाइप के लिए rc = k / h होता है)।"
  },

  // ==================== 4. FLUID MECHANICS & HYDRAULIC MACHINES (4 TOPICS) ====================
  {
    id: "fm_prop",
    cat: "Fluid & Hydro",
    step: 1,
    diag: "fluid",
    pyq_tag: "MPPGCL JE Every Shift PYQ",
    title: "द्रव गुणधर्म, पास्कल नियम, मैनोमीटर एवं उत्प्लावन (Fluid Properties & Buoyancy)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "नर्मदा की गहराई में डूबे हुए बांध के पहले कक्ष में गोताखोर अर्जुन का सामना पानी और पारे के स्तंभों से हुआ!" },
      { sp: "C2", emo: "smart", text: "स्वागत है अर्जुन! बताओ तापमान बढ़ने पर पानी (Liquid) और हवा (Gas) की श्यानता (Viscosity) पर क्या असर पड़ता है?" },
      { sp: "C1", emo: "confident", text: "तारा, तापमान बढ़ने पर पानी की श्यानता घटती है क्योंकि Cohesive Force कम होता है, जबकि गैस की श्यानता आणविक टक्कर बढ़ने से बढ़ जाती है!" },
      { sp: "C3", emo: "serious", text: "और हमारा जहाज पानी में तभी सीधा तैरेगा जब मेटासेंटर (M), गुरुत्व केंद्र (G) के ऊपर रहे (GM > 0)!" },
      { sp: "C1", emo: "laugh", text: "पानी की बूंद गोल भी Surface Tension के कारण होती है—पहला ताला खुल गया!" }
    ],
    story_hi: "डूबे हुए बांध के पहले कक्ष में अर्जुन और तारा ने देखा कि कांच की नली में पारे का स्तर नीचे झुक रहा है (Capillary Depression) क्योंकि पारे का ससंजन बल (Cohesion) आसंजन बल (Adhesion) से अधिक है। सही उत्तर देते ही पानी के नीचे का दरवाजा खुल गया।",
    def_hi: "मुख्य परिभाषा: न्यूटन के श्यानता नियम के अनुसार अपरूपण प्रतिबल वेग प्रवणता के समानुपाती होता है: τ = μ(du/dy)। तापमान वृद्धि पर द्रव की श्यानता घटती है और गैस की बढ़ती है। किसी तैरते हुए पिंड के स्थायी संतुलन के लिए आप्लव केंद्र (Metacentre M) सदैव गुरुत्व केंद्र (G) के ऊपर होना चाहिए (Metacentric Height GM > 0)।",
    def_en: "Newton's law of viscosity: τ = μ(du/dy). Liquid viscosity decreases with temperature while gas viscosity increases. A floating body is in stable equilibrium when metacentric height GM > 0.",
    formula: "τ = μ(du/dy) | 1 Poise = 0.1 Pa·s | 1 Stoke = 10⁻⁴ m²/s | Capillarity h = 4σ·cosθ / (ρgd)",
    dark: "कड़वा सच: तापमान बढ़ने पर Liquid की viscosity कम हो जाती है और Gas की बढ़ जाती है—यह एक लाइन याद न रखने वाले हर साल 1 नंबर फ्री में दान करके आते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): किसी ऊर्ध्वाधर डूबी हुई समतल सतह पर दाब केंद्र (Centre of Pressure) कहां स्थित होता है?",
    a: "सही उत्तर: सतह के गुरुत्व केंद्र (Centroid) के सदैव नीचे।"
  },
  {
    id: "fm_bern",
    cat: "Fluid & Hydro",
    step: 2,
    diag: "fluid",
    pyq_tag: "MPPGCL JE & SSC JE Core PYQ",
    title: "द्रव गतिकी, बर्नौली प्रमेय एवं प्रवाह मापक (Bernoulli, Venturimeter & Pitot Tube)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "दूसरे कक्ष में एक विशाल पारदर्शी Venturimeter पाइप से पानी तूफानी रफ्तार से गुजर रहा था!" },
      { sp: "C1", emo: "shocked", text: "संकरे गले (Throat) में पानी की रफ्तार इतनी तेज है, तो वहां दबाव (Pressure) कैसा होगा तारा?" },
      { sp: "C2", emo: "smart", text: "बर्नौली प्रमेय के अनुसार जहां वेग अधिकतम होता है वहां दबाव न्यूनतम हो जाता है अर्जुन! और Venturimeter का Cd = 0.95 से 0.98 होता है!" },
      { sp: "C3", emo: "serious", text: "Venturimeter का Divergent Cone लंबा बनाया जाता है ताकि Flow Separation और भंवर हानि (Eddy Losses) न हो, जबकि Pitot Tube स्थानीय वेग मापती है!" },
      { sp: "C1", emo: "confident", text: "और V-Notch से बहने वाला निस्सरण Q ∝ H^(5/2) होता है—दूसरा सुराग भी मिल गया!" }
    ],
    story_hi: "अर्जुन ने Venturimeter के थ्रोट पर कम दबाव का उपयोग करके सक्शन वाल्व खोला जिससे बांध की सुरंग का पानी बाहर निकल गया और रास्ता साफ हो गया।",
    def_hi: "मुख्य परिभाषा: बर्नौली प्रमेय (Bernoulli's Theorem) के अनुसार आदर्श, असंपीड्य एवं स्थिर प्रवाह में किसी धारा रेखा पर दाब शीर्ष, गतिज शीर्ष तथा स्थितिज शीर्ष का योग सदैव स्थिर रहता है (P/ρg + V²/2g + Z = Constant)। Venturimeter का निस्सरण गुणांक Cd = 0.95–0.98 तथा Orificemeter का Cd = 0.62–0.65 होता है।",
    def_en: "Bernoulli's equation states P/ρg + V²/2g + Z = Constant for steady, incompressible, inviscid, irrotational flow. Venturimeter has Cd ≈ 0.98 whereas Orificemeter has Cd ≈ 0.64.",
    formula: "P/ρg + V²/2g + Z = Constant | V-Notch Q ∝ H^(5/2) | Rect Notch Q ∝ H^(3/2)",
    dark: "कड़वा सच: पाइप का क्षेत्रफल कम होते ही वेग बढ़ जाता है, और परीक्षा के आखिरी 7 दिनों में हमारे सिलेबस रिवीजन की रफ्तार भी वेंचुरीमीटर के गले जैसी हो जाती है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): पिटोट ट्यूब (Pitot Tube) का उपयोग किस भौतिक राशि को मापने के लिए किया जाता है?",
    a: "सही उत्तर: प्रवाह में किसी बिंदु पर द्रव का स्थानीय वेग (Local Velocity of Flow) मापने के लिए।"
  },
  {
    id: "fm_pipe",
    cat: "Fluid & Hydro",
    step: 3,
    diag: "fluid",
    pyq_tag: "MPPGCL JE Technical PYQ",
    title: "पाइप प्रवाह, लेमिनार-टर्बुलेंट एवं विमीय विश्लेषण (Pipe Flow & Dimensionless Numbers)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तीसरे कक्ष में पेनस्टॉक पाइप का वाल्व अचानक बंद होने से भयानक धमाका (Water Hammer) हुआ!" },
      { sp: "C3", emo: "shocked", text: "सावधान! पाइप में अचानक प्रवाह रुकने से Water Hammer की दबाव तरंग पैदा हुई है—तुरंत Surge Tank खोलो!" },
      { sp: "C2", emo: "smart", text: "और पाइप प्रवाह में Reynolds Number Re < 2000 हो तो Laminar Flow (f = 64/Re), और Re > 4000 हो तो Turbulent Flow होता है!" },
      { sp: "C1", emo: "confident", text: "Laminar पाइप में केंद्र पर अधिकतम वेग औसत वेग का दोगुना (V_max = 2 V_avg) होता है, और खुले चैनल में Froude Number काम आता है!" },
      { sp: "C3", emo: "happy", text: "शाबाश! Buckingham π-Theorem से विमीय विश्लेषण भी पूरा हुआ!" }
    ],
    story_hi: "कप्तान राठौड़ के निर्देश पर अर्जुन ने Surge Tank का वाल्व खोला जिससे Water Hammer का अतिरिक्त दबाव शांत हो गया और पेनस्टॉक पाइप फटने से बच गया।",
    def_hi: "मुख्य परिभाषा: रेनॉल्ड्स संख्या (Re = ρVD/μ) जड़त्व बल एवं श्यान बल का अनुपात है; गोल पाइप में Re < 2000 पर स्तरित प्रवाह (Laminar Flow, f = 64/Re) तथा Re > 4000 पर विक्षुब्ध प्रवाह (Turbulent Flow) होता है। Water Hammer पाइप में वाल्व अचानक बंद करने से उत्पन्न उच्च दाब तरंग है।",
    def_en: "Reynolds number (Re = ρVD/μ) is the ratio of inertia force to viscous force. Circular pipe flow is laminar for Re < 2000 (Darcy friction factor f = 64/Re) with V_max = 2·V_avg.",
    formula: "Re = ρVD/μ | Head Loss hf = 4fLV² / (2gd) | Laminar f_Darcy = 64 / Re | V_max = 2 · V_avg",
    dark: "कड़वा सच: Laminar flow में हर परत चुपचाप अपनी लाइन में चलती है, पर परीक्षा हॉल में पेपर देखते ही दिमाग Turbulent flow बन जाता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): गोल पाइप में स्तरित प्रवाह (Laminar Flow) के लिए डार्सी घर्षण गुणांक (Darcy Friction Factor) कितना होता है?",
    a: "सही उत्तर: f = 64 / Re।"
  },
  {
    id: "hm_all",
    cat: "Fluid & Hydro",
    step: 4,
    diag: "fluid",
    pyq_tag: "MPPGCL Hydro & Plant Core PYQ",
    title: "हाइड्रोलिक टरबाइन एवं पंप (Pelton, Francis, Kaplan Turbines & Centrifugal Pump)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "बांध के सबसे निचले खजाना कक्ष में तीन जल-टरबाइनें—Pelton, Francis और Kaplan—और एक Centrifugal Pump लगे थे!" },
      { sp: "C1", emo: "confident", text: "उच्च शीर्ष (>250m) के लिए Pelton Wheel, मध्यम शीर्ष के लिए Francis, और निम्न शीर्ष (<30m) व अधिक प्रवाह के लिए Kaplan टरबाइन!" },
      { sp: "C2", emo: "smart", text: "और Draft Tube केवल Reaction Turbines (Francis व Kaplan) में लगती है ताकि गतिज ऊर्जा को दबाव ऊर्जा में बदला जा सके!" },
      { sp: "C3", emo: "serious", text: "अपकेंद्री पंप (Centrifugal Pump) चलाने से पहले Priming अनिवार्य है, और Cavitation रोकने हेतु NPSH_available > NPSH_required होना चाहिए!" },
      { sp: "N", emo: "happy", text: "तीनों टरबाइन चालू होते ही पूरे शहर की बिजली रोशन हो गई और डूबे बांध का खजाना अनलॉक हो गया!" }
    ],
    story_hi: "अर्जुन ने पंप की Priming करके Delivery Valve धीरे-धीरे खोला, जिससे Cavitation के बिना पानी ऊपर चढ़ा और हाइड्रो पावर स्टेशन का खजाना खुल गया।",
    def_hi: "मुख्य परिभाषा: पेल्टन टरबाइन (Pelton Wheel) एक स्पर्शरेखीय प्रवाह इंपल्स टरबाइन (उच्च शीर्ष) है, जबकि फ्रांसिस (मिश्रित प्रवाह) और कपलान (अक्षीय प्रवाह, समायोज्य ब्लेड्स) रिएक्शन टरबाइन हैं जिनमें निकास पर Draft Tube लगती है। कैविटेशन (Cavitation) तब होता है जब द्रव का स्थानीय दबाव उसके वाष्प दाब से नीचे गिर जाता है।",
    def_en: "Pelton wheel is a high-head tangential impulse turbine; Francis (mixed flow) and Kaplan (axial flow with adjustable blades) are reaction turbines using a draft tube. Centrifugal pumps require priming and NPSH_avail > NPSH_req to avoid cavitation.",
    formula: "Turbine Ns = N√P / H^(5/4) | Pump Ns = N√Q / H^(3/4) | Cavitation: NPSH_avail > NPSH_req",
    dark: "कड़वा सच: बिना Priming किए Centrifugal Pump चलाना बिल्कुल वैसा ही है जैसे बिना रिवीजन किए एग्जाम हॉल में बैठना—आवाज खूब होगी पर आउटपुट जीरो निकलेगा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): किस हाइड्रोलिक टरबाइन के रनर ब्लेड्स को लोड के अनुसार घुमाया (Adjustable Blades) जा सकता है?",
    a: "सही उत्तर: कपलान टरबाइन (Kaplan Turbine)।"
  },

  // ==================== 5. EM & SOM (6 TOPICS) ====================
  {
    id: "em_force",
    cat: "EM & SOM",
    step: 1,
    diag: "som",
    pyq_tag: "MPPGCL JE 2023 & SSC JE Repeated PYQ",
    title: "बल प्रणाली, संतुलन, घर्षण एवं उत्थापक मशीनें (Force Systems, Friction & Lifting Machines)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "अमावस की रात खूनी पुल की केबल तीन दिशाओं में खिंच रही थी और चंटू डर के मारे कांप रहा था!" },
      { sp: "C2", emo: "shocked", text: "बचाओ रोहन भाई! यह भारी पत्थर नीचे फिसल रहा है—इस स्क्रू जैक की दक्षता तो सिर्फ 42% है!" },
      { sp: "C1", emo: "laugh", text: "अरे डरपोक चंटू, खुश हो जा! जिसकी दक्षता 50% से कम होती है वह Self-Locking मशीन होती है—पत्थर कभी नीचे नहीं गिरेगा!" },
      { sp: "C3", emo: "smart", text: "और तीन समवर्ती बलों के संतुलन पर Lami's Theorem (P/sinα = Q/sinβ = R/sinγ) लगता है, तथा घर्षण बल क्षेत्रफल पर निर्भर नहीं करता!" },
      { sp: "C1", emo: "confident", text: "पहला पड़ाव पार हुआ चंटू—अब पुल के मध्य की ओर बढ़ो!" }
    ],
    story_hi: "खूनी पुल के पहले खंभे पर तीन रस्सियां खिंची हुई थीं। इंजीनियर नेहा ने लामी प्रमेय से रस्सियों का तनाव संतुलित किया और चंटू को समझाया कि 50% से कम दक्षता वाला स्क्रू जैक सेल्फ-लॉकिंग होता है।",
    def_hi: "मुख्य परिभाषा: लामी का प्रमेय (Lami's Theorem) कहता है कि यदि एक बिंदु पर कार्यरत तीन समतलीय बल संतुलन में हैं, तो प्रत्येक बल शेष दो बलों के बीच के कोण की साइन (Sine) के समानुपाती होता है। उत्थापक मशीन में दक्षता η = MA / VR होती है; यदि η < 50% हो तो मशीन Self-Locking होती है।",
    def_en: "Lami's theorem states that three coplanar concurrent forces in equilibrium are proportional to the sine of the angle between the other two forces. A lifting machine is self-locking when efficiency η < 50%.",
    formula: "MA = W / P | VR = Distance of Effort / Distance of Load | η = MA / VR (< 50% Self-Locking)",
    dark: "कड़वा सच: घर्षण बल संपर्क क्षेत्रफल पर निर्भर नहीं करता, और हमारी सरकारी नौकरी की सफलता इस बात पर निर्भर नहीं करती कि हमने कितनी मोटी किताबें खरीदी हैं—सिर्फ रिवीजन पर निर्भर करती है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): किसी उत्थापक मशीन के अनुत्क्रमणीय (Self-Locking) होने की आवश्यक शर्त क्या है?",
    a: "सही उत्तर: मशीन की दक्षता 50% से कम (η < 50%) होनी चाहिए।"
  },
  {
    id: "em_moi",
    cat: "EM & SOM",
    step: 2,
    diag: "som",
    pyq_tag: "MPPGCL JE & VYAPAM Sub-Engineer PYQ",
    title: "गुरुत्व केंद्र, जड़त्व आघूर्ण एवं गति विज्ञान (Centroid, Moment of Inertia & Dynamics)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "दूसरे खंभे पर एक विशाल त्रिभुजाकार और एक शंक्वाकार (Cone) पत्थर हवा में झूल रहे थे!" },
      { sp: "C2", emo: "shocked", text: "इनका संतुलन बिंदु (Centroid) कहां है? अगर गलत जगह रस्सी बांधी तो दोनों खाई में गिर जाएंगे!" },
      { sp: "C3", emo: "smart", text: "त्रिभुज का गुरुत्व केंद्र आधार से h/3 ऊंचाई पर, और ठोस शंकु (Solid Cone) का आधार से h/4 ऊंचाई पर होता है!" },
      { sp: "C1", emo: "confident", text: "और Parallel Axis Theorem I = Ig + Ah² के अनुसार न्यूनतम जड़त्व आघूर्ण सदैव गुरुत्व केंद्र से गुजरने वाली अक्ष पर होता है!" },
      { sp: "C2", emo: "happy", text: "दोनों पत्थर बिल्कुल सीधे संतुलित हो गए—शाबाश रोहन भाई!" }
    ],
    story_hi: "रोहन और नेहा ने सही गुरुत्व केंद्र पर रस्सियां बांधकर झूलते पत्थरों को स्थिर किया और प्रक्षेप्य गति में 45° कोण से रस्सी फेंककर अगला सिरा पकड़ा।",
    def_hi: "मुख्य परिभाषा: गुरुत्व केंद्र (Centroid) किसी समतल आकृति का वह बिंदु है जहां उसका संपूर्ण क्षेत्रफल केंद्रित माना जा सकता है। समानांतर अक्ष प्रमेय (Parallel Axis Theorem): I = Ig + Ah²। आयताकार काट का I_xx = bd³/12 तथा वृत्ताकार काट का I = πd⁴/64 होता है।",
    def_en: "Centroid of a triangle is at h/3 from base, and solid cone at h/4. Parallel axis theorem: I = Ig + Ah², proving minimum moment of inertia occurs about the centroidal axis.",
    formula: "I_xx (Rect) = bd³/12 | I (Circle) = πd⁴/64 | Parallel Axis: I = Ig + Ah² | Max Range = 45°",
    dark: "कड़वा सच: हर पिंड का न्यूनतम जड़त्व आघूर्ण उसके गुरुत्व केंद्र पर होता है, और हमारा न्यूनतम आत्मविश्वास परीक्षा से एक रात पहले होता है।",
    q: "पुराने पेपर का सवाल (PYQ): ठोस अर्धगोले (Solid Hemisphere) का गुरुत्व केंद्र उसके आधार से कितनी दूरी पर स्थित होता है?",
    a: "सही उत्तर: 3R / 8 दूरी पर।"
  },
  {
    id: "som_stress",
    cat: "EM & SOM",
    step: 3,
    diag: "som",
    pyq_tag: "Most Repeated MPPGCL JE PYQ",
    title: "सरल प्रतिबल-विकृति, हुक नियम एवं प्रत्यास्थता गुणांक (Stress-Strain & Elastic Constants)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तीसरे पड़ाव पर पुल की मुख्य स्टील रॉड गर्म होकर फैलने लगी और उस पर तनाव बढ़ने लगा!" },
      { sp: "C1", emo: "confident", text: "हुक के नियम (Stress ∝ Strain) के अनुसार Proportionality Limit तक विकृति प्रतिबल के समानुपाती रहती है, और Mild Steel टूटने पर Cup-and-Cone आकार बनाता है!" },
      { sp: "C3", emo: "smart", text: "चारों प्रत्यास्थता गुणांकों E, G, K और μ में से केवल 2 स्वतंत्र हैं: E = 2G(1 + μ) = 3K(1 - 2μ)!" },
      { sp: "C2", emo: "laugh", text: "और यदि रॉड दोनों सिरों से स्वतंत्र (Free to expand) हो तो गर्म करने पर तापीय प्रतिबल शून्य (Zero) होता है!" },
      { sp: "C3", emo: "happy", text: "बिल्कुल सही चंटू! रबर का प्वाइसन अनुपात 0.5 और कॉर्क का 0 होता है!" }
    ],
    story_hi: "नेहा ने स्टील रॉड के विस्तार जोड़ों (Expansion Joints) को मुक्त कर दिया जिससे तापीय प्रतिबल शून्य हो गया और पुल की दरार रुक गई।",
    def_hi: "मुख्य परिभाषा: हुक का नियम (Hooke's Law) आनुपातिकता सीमा तक प्रतिबल एवं विकृति की समानुपातिकता दर्शाता है। प्वाइसन अनुपात (μ) पार्श्व विकृति एवं अनुदैर्ध्य विकृति का अनुपात है। तापीय प्रतिबल σ_th = E·α·ΔT केवल तभी उत्पन्न होता है जब तापमान परिवर्तन के कारण होने वाले विस्तार को रोका जाए।",
    def_en: "Hooke's law states stress is proportional to strain up to the proportional limit. Out of four elastic constants (E, G, K, μ), only two are independent. Thermal stress occurs only when expansion is restricted.",
    formula: "E = 2G(1 + μ) = 3K(1 - 2μ) | E = 9KG / (3K + G) | Thermal Stress σ = E · α · ΔT",
    dark: "कड़वा सच: माइल्ड स्टील भी एक सीमा के बाद पराभव (Yield) करके टूट जाता है, और घर वाले सोचते हैं कि बेरोजगार इंजीनियर पर प्रेशर बढ़ाने से वह हीरा बन जाएगा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक स्वतंत्र रूप से रखी तांबे की छड़ को 100°C तक गर्म करने पर उसमें कितना तापीय प्रतिबल उत्पन्न होगा?",
    a: "सही उत्तर: शून्य (Zero — क्योंकि छड़ फैलने के लिए स्वतंत्र है)।"
  },
  {
    id: "som_sfd",
    cat: "EM & SOM",
    step: 4,
    diag: "som",
    pyq_tag: "MPPGCL JE 2018 & 2023 PYQ",
    title: "SFD-BMD, शुद्ध बंकन एवं अपरूपण प्रतिबल (SFD, BMD, Pure Bending & Shear Stress)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "पुल के बीचों-बीच पहुंचते ही बीम नीचे झुकने लगी और चंटू चीख पड़ा!" },
      { sp: "C2", emo: "shocked", text: "अरे बाप रे! बीम के किस बिंदु पर टूटने का सबसे ज्यादा खतरा है?!" },
      { sp: "C3", emo: "smart", text: "जहां अपरूपण बल (Shear Force) चिह्न बदलकर शून्य होता है, वहां बंकन आघूर्ण (Bending Moment) अधिकतम होता है—dM/dx = V!" },
      { sp: "C1", emo: "confident", text: "और ओवरहैंगिंग बीम में जहां Bending Moment अपना चिह्न बदलकर शून्य होता है, उसे Point of Contraflexure कहते हैं!" },
      { sp: "C3", emo: "happy", text: "आयताकार बीम में अधिकतम अपरूपण प्रतिबल औसत का 1.5 गुना होता है—जल्दी से मध्य में जैक लगाओ!" }
    ],
    story_hi: "रोहन ने अधिकतम बंकन आघूर्ण (WL/4) वाले मध्य बिंदु पर सपोर्ट जैक लगाकर पुल के मुख्य गर्डर को टूटने से बचा लिया।",
    def_hi: "मुख्य परिभाषा: शुद्ध बंकन समीकरण M/I = σ/y = E/R के अनुसार बंकन प्रतिबल तटस्थ अक्ष (Neutral Axis) से दूरी y के समानुपाती होता है। Point of Contraflexure वह बिंदु है जहां बंकन आघूर्ण अपना चिह्न बदलकर शून्य होता है।",
    def_en: "Pure bending equation: M/I = σ/y = E/R. Bending moment is maximum where shear force changes sign. Point of contraflexure is where bending moment changes sign.",
    formula: "dM/dx = V | M/I = σ/y = E/R | τ_max (Rect) = 1.5 τ_avg | SSB Max BM = WL/4 (Point), wL²/8 (UDL)",
    dark: "कड़वा सच: जिंदगी में Point of Contraflexure ठीक उस दिन आता है जिस दिन कॉलेज खत्म होते ही पापा कहते हैं—'अब पॉकेट मनी बंद, खुद कमाओ'।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक आयताकार अनुप्रस्थ काट वाली बीम में अधिकतम अपरूपण प्रतिबल और औसत अपरूपण प्रतिबल का अनुपात कितना होता है?",
    a: "सही उत्तर: 1.5 (अर्थात 3 : 2)।"
  },
  {
    id: "som_torsion",
    cat: "EM & SOM",
    step: 5,
    diag: "tom",
    pyq_tag: "MPPGCL JE Direct Formula PYQ",
    title: "बीम विक्षेपण, शाफ्ट का मरोड़ एवं स्प्रिंग्स (Deflection, Torsion & Springs)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "पांचवें खंभे पर पुल उठाने वाली विंच का शाफ्ट भयानक मरोड़ (Torsion) से चरमराने लगा!" },
      { sp: "C1", emo: "confident", text: "मरोड़ समीकरण T/J = τ/R = Gθ/L के अनुसार समान वजन का खोखला शाफ्ट (Hollow Shaft) ठोस शाफ्ट से अधिक टॉर्क सह सकता है!" },
      { sp: "C3", emo: "smart", text: "और क्लोज्ड-कॉइल्ड हेलिकल स्प्रिंग पर अक्षीय भार लगाने पर तार में मुख्यतः मरोड़ अपरूपण प्रतिबल (Torsional Shear) पैदा होता है!" },
      { sp: "C2", emo: "laugh", text: "कैंटिलीवर के मुक्त सिरे पर बिंदु भार W होने पर अधिकतम विक्षेपण PL³/3EI होता है—मैंने रट लिया!" },
      { sp: "C1", emo: "happy", text: "शाफ्ट बदलते ही विंच मक्खन की तरह चलने लगी!" }
    ],
    story_hi: "रोहन और नेहा ने कमजोर ठोस शाफ्ट की जगह समान वजन का मजबूत खोखला शाफ्ट लगाकर पुल की केबल को कस दिया।",
    def_hi: "मुख्य परिभाषा: वृत्ताकार शाफ्ट का मरोड़ समीकरण T/J = τ/R = Gθ/L है, जहां G·J मरोड़ दृढ़ता (Torsional Rigidity) है। समान लंबाई, पदार्थ एवं भार के लिए खोखले शाफ्ट का ध्रुवीय जड़त्व आघूर्ण अधिक होने से उसकी टॉर्क क्षमता ठोस शाफ्ट से अधिक होती है।",
    def_en: "Torsion equation: T/J = τ/R = Gθ/L. A hollow shaft transmits more torque than a solid shaft of equal weight and length. Helical springs primarily undergo torsional shear stress.",
    formula: "T/J = τ/R = Gθ/L | Cantilever Point Load δ = PL³/3EI | SSB UDL δ = 5wL⁴/384EI",
    dark: "कड़वा सच: खोखला शाफ्ट अंदर से खाली होकर भी ठोस शाफ्ट से ज्यादा टॉर्क झेल लेता है, और हम अंदर से खाली होकर भी दुनिया के सामने 'सब बढ़िया चल रहा है' दिखाते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): यदि किसी ठोस शाफ्ट का व्यास दोगुना कर दिया जाए, तो उसकी टॉर्क संचरण क्षमता कितने गुना बढ़ जाएगी?",
    a: "सही उत्तर: 8 गुना (क्योंकि T ∝ d³ होता है)।"
  },
  {
    id: "som_column",
    cat: "EM & SOM",
    step: 6,
    diag: "som",
    pyq_tag: "MPPGCL JE & SSC JE Guaranteed PYQ",
    title: "पतले सिलेंडर, मोहर वृत्त एवं कॉलम बकलिंग (Thin Cylinders, Mohr's Circle & Columns)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "आखिरी खंभे पर एक लंबा स्टील कॉलम टेढ़ा होकर झुकने (Buckling) वाला था और हाइड्रोलिक सिलेंडर का प्रेशर बढ़ रहा था!" },
      { sp: "C3", emo: "smart", text: "पतले सिलेंडर में Hoop Stress (pd/2t) हमेशा Longitudinal Stress (pd/4t) का दोगुना होता है!" },
      { sp: "C1", emo: "confident", text: "और यूलर बकलिंग सूत्र Pe = π²EI / Le² में एक सिरा Fixed व दूसरा Free हो तो Le = 2L होने से ताकत 1/4 रह जाती है!" },
      { sp: "C2", emo: "laugh", text: "इसलिए कॉलम के दोनों सिरों को Fixed (Le = L/2) कर दो ताकि ताकत 4 गुना बढ़ जाए!" },
      { sp: "N", emo: "happy", text: "कॉलम सीधा होते ही खूनी पुल का श्राप टूट गया और तीनों सुरक्षित पार निकल गए!" }
    ],
    story_hi: "अंतिम चरण में कॉलम के दोनों सिरों को क्लैंप करके Fixed बना दिया गया जिससे यूलर क्रांतिक भार 4 गुना बढ़ गया और पुल पूरी तरह सुरक्षित हो गया।",
    def_hi: "मुख्य परिभाषा: मोहर वृत्त (Mohr's Circle) द्वि-आयामी प्रतिबल अवस्था को दर्शाने की आलेखीय विधि है जिसकी त्रिज्या अधिकतम अपरूपण प्रतिबल (σ1 - σ2)/2 के बराबर होती है। लंबे कॉलम अक्षीय संपीडन में क्रशिंग के बजाय बकलिंग (Buckling) से विफल होते हैं जिस पर यूलर सूत्र Pe = π²EI / Le² लागू होता है।",
    def_en: "In thin cylinders, hoop stress (pd/2t) is twice longitudinal stress (pd/4t). Radius of Mohr's circle equals maximum shear stress. Euler buckling load Pe = π²EI/Le², with Le = 2L for a fixed-free column.",
    formula: "Hoop σh = pd/2t | Long. σl = pd/4t | Mohr Radius = (σ1 - σ2)/2 | Euler Pe = π²EI / Le²",
    dark: "कड़वा सच: एक सिरा Fixed और दूसरा हवा में लटका (Free) हो तो कॉलम की ताकत 1/4th रह जाती है—बिल्कुल बिना बैकअप प्लान के सिर्फ एक एग्जाम के भरोसे बैठने जैसा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): पतले बेलनाकार खोल (Thin Cylinder) में परिधीय प्रतिबल (Hoop Stress) और अनुदैर्ध्य प्रतिबल का अनुपात कितना होता है?",
    a: "सही उत्तर: 2 : 1 (Hoop Stress दोगुना होता है)।"
  },

  // ==================== 6. TOM & DOM (4 TOPICS) ====================
  {
    id: "tom_kin",
    cat: "TOM & DOM",
    step: 1,
    diag: "tom",
    pyq_tag: "MPPGCL JE & Diploma RGPV Core PYQ",
    title: "शुद्धगतिकी, डिग्री ऑफ फ्रीडम एवं इनवर्जन (Kinematics, DOF & Mechanism Inversions)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "घड़ीसाज़ के तहखाने के पहले द्वार पर एक रहस्यमय Quick Return यंत्र और Oldham's Coupling आपस में उलझे हुए थे!" },
      { sp: "C1", emo: "confident", text: "उस्ताद जुबैर, शेपर मशीन का Crank & Slotted Lever तंत्र सिंगल स्लाइडर क्रैंक चेन का इनवर्जन है!" },
      { sp: "C2", emo: "ghost", text: "और दो समानांतर शाफ्टों के बीच थोड़ी दूरी (Offset) होने पर उन्हें कौन जोड़ता है आर्यन?" },
      { sp: "C3", emo: "smart", text: "Oldham's Coupling! जो Double Slider Crank Chain का इनवर्जन है, और DOF निकालने के लिए कुट्जबाक सूत्र F = 3(n-1) - 2j - h लगता है!" },
      { sp: "C1", emo: "happy", text: "ग्रैशॉफ नियम s + l ≤ p + q लगते ही पहला यांत्रिक ताला खुल गया!" }
    ],
    story_hi: "आर्यन और काव्या ने स्लाइडर-क्रैंक चेन के सही लिंक को फिक्स करके Quick Return Mechanism चालू किया और तहखाने का पहला दरवाजा खोला।",
    def_hi: "मुख्य परिभाषा: किसी शुद्धगतिकी श्रृंखला (Kinematic Chain) की विभिन्न कड़ियों को बारी-बारी से स्थिर करके प्राप्त विभिन्न तंत्रों को व्युत्क्रम (Inversions) कहते हैं। कुट्जबाक समीकरण: F = 3(n - 1) - 2j - h। ग्रैशॉफ नियम के अनुसार चार-कड़ी तंत्र में पूर्ण घूर्णन के लिए सबसे छोटी व सबसे बड़ी कड़ी की लंबाई का योग शेष दो कड़ियों के योग से कम या बराबर (s + l ≤ p + q) होना चाहिए।",
    def_en: "Mechanism inversions are obtained by fixing different links of a kinematic chain. Kutzbach DOF equation: F = 3(n-1) - 2j - h. Oldham's coupling connects parallel shafts with small offset.",
    formula: "DOF F = 3(n - 1) - 2j - h | Grashof Law: s + l ≤ p + q",
    dark: "कड़वा सच: एक लिंक फिक्स करने पर तंत्र (Mechanism) बनता है, और खुद को एक कमरे में बंद करने पर सरकारी नौकरी का रास्ता बनता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): Oldham's Coupling किस शुद्धगतिकी श्रृंखला का व्युत्क्रम (Inversion) है?",
    a: "सही उत्तर: डबल स्लाइडर क्रैंक चेन (Double Slider Crank Chain) का।"
  },
  {
    id: "tom_gear",
    cat: "TOM & DOM",
    step: 2,
    diag: "tom",
    pyq_tag: "MPPGCL JE Repeated Technical PYQ",
    title: "कैम, फॉलोअर, गियर एवं गियर ट्रेन (Cams, Followers, Gears & Gear Trains)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "दूसरे द्वार पर विशाल पीतल के गियर्स आपस में टकराकर (Interference) रुक गए थे!" },
      { sp: "C2", emo: "ghost", text: "इन पिनियन दांतों की टक्कर क्यों हो रही है? यदि इसे नहीं रोका तो पूरी घड़ी टूट जाएगी!" },
      { sp: "C3", emo: "smart", text: "उस्ताद जी, पिनियन के दांत बहुत कम हैं! 20° फुल-डेप्थ इन्वॉल्यूट गियर में Interference रोकने के लिए कम से कम 18 दांत होने चाहिए!" },
      { sp: "C1", emo: "confident", text: "और इन्वॉल्यूट गियर में केंद्र दूरी थोड़ी बदलने पर भी वेग अनुपात नहीं बदलता, बस दोनों गियर्स का Module (m = D/T) समान होना चाहिए!" },
      { sp: "C2", emo: "happy", text: "18 दांतों वाला पिनियन लगाते ही गियर्स सुरीली आवाज के साथ घूमने लगे!" }
    ],
    story_hi: "आर्यन ने समान मॉड्यूल और 18 दांतों वाला इन्वॉल्यूट पिनियन लगाकर गियर ट्रेन को जाम होने से बचा लिया।",
    def_hi: "मुख्य परिभाषा: इन्वॉल्यूट गियर (Involute Gear) में दाब कोण (Pressure Angle, मानक 20°) संपूर्ण संपर्क पथ पर स्थिर रहता है और केंद्र दूरी में थोड़े परिवर्तन से वेग अनुपात प्रभावित नहीं होता। जब पिनियन के दांत बहुत कम होते हैं तो गियर दांत की नोक पिनियन के आधार से टकराती है जिसे Interference कहते हैं।",
    def_en: "Involute gears maintain a constant pressure angle and tolerate slight center-distance variations. Minimum 18 teeth on a 20° full-depth pinion prevents interference. Meshing gears must have identical module (m = D/T).",
    formula: "Module m = D / T | Pc × Pd = π | Min Pinion Teeth (20°) = 18",
    dark: "कड़वा सच: दो गियर्स तभी साथ चलते हैं जब उनका मॉड्यूल मैच करे—बिल्कुल दो दोस्तों की तरह जिनका सिलेबस और टेंशन लेवल एक जैसा हो।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): दो बाहरी गियर्स (External Gears) के मेश करने पर पिनियन और गियर किस दिशा में घूमते हैं?",
    a: "सही उत्तर: विपरीत दिशाओं (Opposite Directions) में।"
  },
  {
    id: "tom_gov",
    cat: "TOM & DOM",
    step: 3,
    diag: "tom",
    pyq_tag: "MPPGCL JE & Diploma Unit-3 Core PYQ",
    title: "फ्लाईव्हील, गवर्नर, संतुलन एवं कंपन (Flywheel, Governors, Balancing & Vibrations)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तीसरे कक्ष में मुख्य इंजन की गति कभी बहुत तेज तो कभी बहुत धीमी हो रही थी, और शाफ्ट में कंपन (Vibration) हो रहा था!" },
      { sp: "C1", emo: "confident", text: "एक ही साइकिल के अंदर स्पीड कंट्रोल करने के लिए Flywheel, और लोड बदलने पर फ्यूल सप्लाई कंट्रोल करने के लिए Governor लगाते हैं!" },
      { sp: "C3", emo: "smart", text: "वाट गवर्नर की ऊंचाई h = 895 / N² मीटर होती है, और आइसोक्रोनस गवर्नर की सुग्राहिता (Sensitiveness) अनंत (∞) होती है!" },
      { sp: "C2", emo: "ghost", text: "और यदि शाफ्ट की घूर्णन गति उसकी नेचुरल फ्रीक्वेंसी ω_n = √(k/m) से मैच कर जाए तो क्या होगा?" },
      { sp: "C1", emo: "shocked", text: "Resonance (Whirling of Shaft) होगा और शाफ्ट टूट जाएगी—तुरंत डैम्पर लगाओ!" }
    ],
    story_hi: "आर्यन ने इंजन शाफ्ट पर सही जड़त्व आघूर्ण वाला फ्लाईव्हील और हार्टनेल स्प्रिंग गवर्नर लगाकर गति को पूरी तरह स्थिर कर दिया।",
    def_hi: "मुख्य परिभाषा: फ्लाईव्हील (Flywheel) एक ही कार्य चक्र के भीतर ऊर्जा के उतार-चढ़ाव को नियंत्रित करता है, जबकि गवर्नर (Governor) बाहरी भार परिवर्तन के अनुसार ईंधन आपूर्ति नियंत्रित कर औसत गति स्थिर रखता है। अनुनाद (Resonance) तब होता है जब बाह्य उत्तेजन आवृत्ति प्रणाली की प्राकृतिक आवृत्ति के बराबर हो जाती है।",
    def_en: "Flywheel regulates cyclic energy fluctuations within a cycle; Governor regulates mean speed over time by controlling fuel supply. Watt governor height h = 895/N² meters.",
    formula: "ΔE = I · ω² · Cs | Watt Height h = 895 / N² | Natural Freq fn = 0.4985 / √δ Hz",
    dark: "कड़वा सच: फ्लाईव्हील एक दिन के मूड स्विंग्स संभाल लेता है, लेकिन जब जिंदगी का लोड अचानक बढ़ता है तब सिर्फ गवर्नर (सही रणनीति) ही बचा सकता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): स्थिर भार (Constant Load) की स्थिति में इंजन पर कौन कार्य करता रहता है?",
    a: "सही उत्तर: फ्लाईव्हील (Flywheel — यह प्रत्येक चक्र में कार्य करता रहता है, जबकि स्थिर भार पर गवर्नर निष्क्रिय रहता है)।"
  },
  {
    id: "dom_all",
    cat: "TOM & DOM",
    step: 4,
    diag: "tom",
    pyq_tag: "MPPGCL JE & SSC JE Design PYQ",
    title: "मशीन डिजाइन: फेलियर थ्योरी, क्लच, बेयरिंग एवं पावर स्क्रू (Machine Design - DOM)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तहखाने के अंतिम खजाना दरवाजे पर घर्षण क्लच, बॉल बेयरिंग और एक भारी पावर स्क्रू लगा था!" },
      { sp: "C3", emo: "smart", text: "काव्या बताती है: तन्य पदार्थों (Ductile) के लिए Von-Mises (Distortion Energy) थ्योरी सबसे सटीक है, और घर्षण क्लच हेतु Uniform Wear Theory!" },
      { sp: "C1", emo: "confident", text: "बॉल बेयरिंग में Point Contact (L ∝ 1/P³) और रोलर बेयरिंग में Line Contact (L ∝ 1/P^(10/3)) होता है!" },
      { sp: "C2", emo: "ghost", text: "और पावर स्क्रू के Self-Locking होने की शर्त बताओ, तभी तिजोरी का आखिरी ताला खुलेगा!" },
      { sp: "C1", emo: "happy", text: "घर्षण कोण φ हेलिक्स कोण α से बड़ा या बराबर होना चाहिए (φ ≥ α)!" }
    ],
    story_hi: "सही फेलियर थ्योरी और पावर स्क्रू की गणना होते ही घड़ीसाज़ का रहस्यमय तहखाना खुल गया और आर्यन व काव्या ने TOM-DOM का खजाना जीत लिया।",
    def_hi: "मुख्य परिभाषा: तन्य पदार्थों की स्थैतिक विफलता हेतु Maximum Distortion Energy Theory (Von-Mises) सर्वाधिक सटीक है। घर्षण क्लच के अभिकल्पन में Uniform Wear Theory अधिक सुरक्षित मानी जाती है। पावर स्क्रू में Self-locking के लिए घर्षण कोण φ ≥ हेलिक्स कोण α होना आवश्यक है।",
    def_en: "Von-Mises theory is most accurate for ductile materials. Uniform wear theory is used for designing friction clutches. Power screw is self-locking when friction angle φ ≥ helix angle α.",
    formula: "Bearing Life L10 = (C/P)^p × 10⁶ | Belt Max Power: Tc = T_max / 3 | Self-Locking: φ ≥ α",
    dark: "कड़वा सच: बेयरिंग पर लोड दोगुना करने पर बॉल बेयरिंग की उम्र 1/8 रह जाती है, और सिलेबस का बैकलॉग दोगुना करने पर सिलेक्शन के चांस भी 1/8 रह जाते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): घर्षण क्लच (Friction Clutch) के अभिकल्पन में कौन-सी थ्योरी अधिक सुरक्षित (Conservative) मानी जाती है?",
    a: "सही उत्तर: यूनिफॉर्म वियर थ्योरी (Uniform Wear Theory)।"
  },

  // ==================== 7. PRODUCTION & MATERIAL SCIENCE (4 TOPICS) ====================
  {
    id: "pr_mat",
    cat: "Production",
    step: 1,
    diag: "production",
    pyq_tag: "MPPGCL JE & SSC JE Guaranteed PYQ",
    title: "पदार्थ विज्ञान: क्रिस्टल संरचना, Fe-C आरेख एवं हीट ट्रीटमेंट (Material Science)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "अग्नि-भट्ठी के पहले चरण में वीर और लोहार काका को 0.8% कार्बन वाले स्टील का सही तापमान पहचानना था!" },
      { sp: "C3", emo: "smart", text: "वीर, Iron-Carbon आरेख में 0.8% कार्बन और 727°C पर Eutectoid Steel (Pearlite) बनता है, जबकि 4.3% C पर Eutectic Cast Iron!" },
      { sp: "C2", emo: "ghost", text: "अगर हम गर्म लाल स्टील को सीधे ठंडे पानी में डाल (Quench) दें तो क्या बनेगा?" },
      { sp: "C1", emo: "confident", text: "अत्यंत कठोर लेकिन भंगुर Martensite बनेगा काका! फिर उसकी भंगुरता कम करने के लिए Tempering करनी होगी!" },
      { sp: "C3", emo: "happy", text: "और FCC क्रिस्टल संरचना (एल्यूमीनियम, तांबा, ऑस्टेनाइट) की पैकिंग दक्षता 74% होती है!" }
    ],
    story_hi: "वीर ने 727°C पर ऑस्टेनाइट को नियंत्रित ठंडा करके पियरलाइट और टेम्पर्ड मार्टेंसाइट तैयार किया जिससे तलवार को अद्भुत मजबूती मिली।",
    def_hi: "मुख्य परिभाषा: आयरन-कार्बन संतुलन आरेख (Fe-Fe3C Diagram) में 0.8% कार्बन एवं 727°C पर ऑस्टेनाइट (γ) ठंडा होकर पियरलाइट (Ferrite + Cementite) में परिवर्तित होता है जिसे Eutectoid Reaction कहते हैं। एनीलिंग (Annealing) में स्टील को भट्ठी के अंदर अत्यंत धीमी गति से ठंडा कर नरम व तन्य बनाया जाता है।",
    def_en: "In the Fe-C diagram, eutectoid reaction occurs at 0.8% C and 727°C forming pearlite. Rapid quenching produces hard, brittle martensite, which is toughened via tempering.",
    formula: "Eutectoid = 0.8% C (727°C) | Eutectic = 4.3% C (1147°C) | APF: FCC = 74%, BCC = 68%",
    dark: "कड़वा सच: स्टील को तेज गर्म करके ठंडे पानी में Quench करो तो Martensite की तरह सख्त पर भंगुर हो जाता है—बिल्कुल बिना ब्रेक लिए लगातार 15 घंटे पढ़ने जैसा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): Iron-Carbon आरेख में Eutectoid बिंदु किस कार्बन प्रतिशत पर स्थित होता है?",
    a: "सही उत्तर: 0.8% कार्बन (727°C पर)।"
  },
  {
    id: "pr_cast",
    cat: "Production",
    step: 2,
    diag: "production",
    pyq_tag: "MPPGCL JE Manufacturing PYQ",
    title: "ढलाई एवं कास्टिंग प्रक्रियाएं (Patterns, Moulding Sand, Riser & Casting Defects)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "दूसरे चरण में पिघली हुई धातु को मोल्ड में डालते समय सिकुड़न गड्ढा (Shrinkage Cavity) बनने लगा!" },
      { sp: "C2", emo: "shocked", text: "अरे वीर! धातु ठंडी होकर सिकुड़ रही है—कास्टिंग अंदर से खोखली रह जाएगी!" },
      { sp: "C1", emo: "confident", text: "तुरंत Riser में तरल धातु भरो काका! Chvorinov's Rule ts = k(V/A)² के अनुसार Riser का जमने का समय कास्टिंग से ज्यादा होना चाहिए!" },
      { sp: "C3", emo: "smart", text: "और मोल्ड से पैटर्न आसानी से निकालने के लिए Draft (Taper) Allowance देते हैं, तथा Core को सहारा देने के लिए Chaplets लगाते हैं!" },
      { sp: "C1", emo: "happy", text: "Chills लगाने से दिशात्मक ठोसीकरण (Directional Solidification) भी पूरा हुआ!" }
    ],
    story_hi: "सही Riser और Chills लगाने से बिना किसी दोष के तलवार की मूठ ढलकर तैयार हो गई।",
    def_hi: "मुख्य परिभाषा: कास्टिंग में Riser तरल धातु का भंडार है जो ठोस होने के दौरान होने वाले आयतन संकुचन की पूर्ति करता है। Chvorinov's Rule के अनुसार ठोसीकरण समय ts = k(V/A)² होता है। पैटर्न पर Shrinkage, Draft, Machining एवं Shake भत्ते दिए जाते हैं।",
    def_en: "Risers compensate for liquid shrinkage during solidification. Chvorinov's rule states solidification time ts = k(V/A)². Chaplets support cores inside the mould cavity.",
    formula: "Solidification Time ts = k · (V / A)² | Gating Ratio = Pouring Basin : Runner : Ingate",
    dark: "कड़वा सच: Riser का काम कास्टिंग में खाली जगह (Shrinkage Cavity) भरना होता है, काश हमारी मार्कशीट के खाली नंबर भरने के लिए भी कोई Riser लगा होता।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): मोल्ड कैविटी के अंदर कोर (Core) को सहारा देने के लिए किसका उपयोग होता है?",
    a: "सही उत्तर: चैपलेट्स (Chaplets) का।"
  },
  {
    id: "pr_weld",
    cat: "Production",
    step: 3,
    diag: "production",
    pyq_tag: "MPPGCL JE Workshop & Welding PYQ",
    title: "वेल्डिंग, ब्रेजिंग, सोल्डरिंग एवं धातु रूपण (Welding & Metal Forming)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "तीसरे चरण में तलवार की मूठ और फलक को जोड़ने के लिए गैस वेल्डिंग और TIG वेल्डिंग टॉर्च जलाई गई!" },
      { sp: "C1", emo: "confident", text: "स्टील के लिए Neutral Flame (1:1), हाई-कार्बन स्टील के लिए Carburizing, और पीतल (Brass) के लिए Oxidizing Flame!" },
      { sp: "C3", emo: "smart", text: "TIG वेल्डिंग में गैर-उपभोज्य (Non-consumable) टंगस्टन इलेक्ट्रोड और Argon गैस लगती है, जबकि Brazing में फिलर धातु 450°C से ऊपर पिघलती है!" },
      { sp: "C2", emo: "ghost", text: "और Recrystallization तापमान से ऊपर धातु को पीटकर आकार देना क्या कहलाता है वीर?" },
      { sp: "C1", emo: "happy", text: "Hot Working काका! जिसमें धातु में Strain Hardening नहीं होती और बड़े आकार आसानी से बनते हैं!" }
    ],
    story_hi: "TIG वेल्डिंग और हॉट फोर्जिंग से तलवार का जोड़ इतना मजबूत बना कि माइक्रोस्कोप से भी दरार नहीं दिखी।",
    def_hi: "मुख्य परिभाषा: वेल्डिंग वह स्थायी बंधन प्रक्रिया है जिसमें ऊष्मा या दाब द्वारा मूल धातुओं को संगलित किया जाता है। Brazing में फिलर धातु का गलनांक 450°C से ऊपर तथा Soldering में 450°C से नीचे होता है। Recrystallization तापमान से ऊपर धातु विरूपण Hot Working कहलाता है।",
    def_en: "Neutral flame is used for mild steel; oxidizing flame for brass. Brazing uses filler melting above 450°C; soldering below 450°C. Hot working occurs above recrystallization temperature.",
    formula: "Resistance Welding Heat H = I² · R · t | True Strain ε = ln(Lf / L0)",
    dark: "कड़वा सच: Hot Working में धातु को Recrystallization तापमान के ऊपर पीटा जाता है तो उसमें कोई तनाव नहीं बचता, पर बेरोजगारी में बिना गर्म किए ही रोज ताने पड़ते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): TIG वेल्डिंग में किस प्रकार के इलेक्ट्रोड का उपयोग किया जाता है?",
    a: "सही उत्तर: गैर-उपभोज्य टंगस्टन इलेक्ट्रोड (Non-consumable Tungsten Electrode)।"
  },
  {
    id: "pr_cut",
    cat: "Production",
    step: 4,
    diag: "production",
    pyq_tag: "MPPGCL JE & SSC JE Guaranteed PYQ",
    title: "धातु कर्तन, टूल लाइफ एवं मशीन टूल्स (Metal Cutting, Taylor's Law & EDM/ECM)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "अंतिम चरण में अत्यंत कठोर मिश्रधातु की धार तेज करने के लिए साधारण टूल टूटने लगे!" },
      { sp: "C1", emo: "shocked", text: "कटिंग स्पीड बहुत ज्यादा बढ़ाने पर टेलर समीकरण V·T^n = C के अनुसार टूल की उम्र तेजी से घट रही है!" },
      { sp: "C3", emo: "smart", text: "इसलिए अपरंपरागत मशीनिंग चुनो वीर! Electrochemical Machining (ECM) में टूल घिसाव (Tool Wear) शून्य होता है, और EDM में स्पार्क इरोजन होता है!" },
      { sp: "C2", emo: "laugh", text: "नम्य धातुओं की तेज कटिंग में Continuous Chips और ढलवां लोहे में Discontinuous Chips बनते हैं!" },
      { sp: "N", emo: "happy", text: "ECM से चमकती हुई अभेद्य तलवार तैयार हो गई और अग्नि-भट्ठी का शाप समाप्त हुआ!" }
    ],
    story_hi: "डॉ. राधिका की सलाह पर वीर ने ECM और Grinding का उपयोग करके तलवार को अंतिम रूप दिया और प्रोडक्शन इंजीनियरिंग के चारों अध्याय पूरे किए।",
    def_hi: "मुख्य परिभाषा: टेलर टूल लाइफ समीकरण V·T^n = C दर्शाता है कि कर्तन वेग (V) बढ़ाने पर टूल जीवन (T) चरघातांकी रूप से घटता है। इलेक्ट्रोकेमिकल मशीनिंग (ECM) फैराडे के विद्युत अपघटन नियम पर कार्य करती है जिसमें टूल एवं वर्कपीस के बीच भौतिक संपर्क न होने से टूल घिसाव शून्य रहता है।",
    def_en: "Taylor's tool life equation: V·T^n = C. Ductile metals form continuous chips; brittle metals form discontinuous chips. Electrochemical machining (ECM) achieves zero tool wear.",
    formula: "Taylor Tool Life: V · T^n = C | MRR (Turning) = π · D · N · f · d",
    dark: "कड़वा सच: कटिंग स्पीड दोगुनी करने पर टूल की उम्र 1/8 रह जाती है—बिल्कुल रात 3 बजे तक Reels देखने पर अगले दिन की पढ़ाई की क्षमता की तरह।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): किस अपरंपरागत मशीनिंग प्रक्रिया में टूल घिसाव (Tool Wear) शून्य होता है?",
    a: "सही उत्तर: इलेक्ट्रोकेमिकल मशीनिंग (ECM) में।"
  },

  // ==================== 8. METROLOGY & INDUSTRIAL ENGINEERING (2 TOPICS) ====================
  {
    id: "mt_all",
    cat: "Metrology & IE",
    step: 1,
    diag: "production",
    pyq_tag: "MPPGCL JE Workshop Metrology PYQ",
    title: "मेट्रोलॉजी: लिमिट्स, फिट्स, टॉलरेंस एवं मापक यंत्र (Metrology & Precision Gauges)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "शाही तिजोरी के बाहर जासूस देव और हवलदार गप्पू को 0.01 mm की सटीकता से नकली चाबी पकड़नी थी!" },
      { sp: "C2", emo: "laugh", text: "देव साहब, मैंने वर्नियर कैलीपर से नापा है—एकदम 0.02 mm तक पक्का है!" },
      { sp: "C1", emo: "confident", text: "अरे गप्पू, चोर ने 0.01 mm की चूक की है—उसके लिए Outside Micrometer (LC = 0.01 mm) और Slip Gauges (Wringing) निकालो!" },
      { sp: "C3", emo: "smart", text: "होल-बेसिस प्रणाली ('H') मानक है, और साइन बार (Sine Bar: sinθ = h/L) केवल 45° कोण तक ही सटीक रीडिंग देता है!" },
      { sp: "C1", emo: "happy", text: "इंटरफेरेंस फिट (Shaft > Hole) पकड़ते ही असली चोर का सुराग मिल गया!" }
    ],
    story_hi: "जासूस देव ने माइक्रोमीटर और ऑप्टिकल फ्लैट से तिजोरी के ताले पर 0.01 mm की खरोंच पकड़ ली और चोर के भागने का रास्ता ढूंढ निकाला।",
    def_hi: "मुख्य परिभाषा: लिमिट्स एवं फिट्स में Clearance Fit (छिद्र > शाफ्ट), Interference Fit (शाफ्ट > छिद्र) तथा Transition Fit तीन प्रकार हैं। मानक Hole-basis प्रणाली में मूल छिद्र 'H' का निचला विचलन शून्य होता है। माइक्रोमीटर का अल्पतमांक 0.01 mm तथा वर्नियर कैलीपर का 0.02 mm होता है।",
    def_en: "In hole-basis system ('H'), fundamental deviation of hole is zero. Micrometer least count is 0.01 mm; Vernier caliper is 0.02 mm. Sine bar is accurate up to 45°.",
    formula: "Least Count = 1 MSD - 1 VSD | Sine Bar: sinθ = h / L (Accurate ≤ 45°)",
    dark: "कड़वा सच: साइन बार 45° से ऊपर जाते ही गलत रीडिंग देने लगता है, और हमारा दिमाग भी रात 12 बजे के बाद पढ़े हुए सारे फॉर्मूले गलत मिक्स करने लगता है।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): स्लिप गेजों को आपस में रगड़कर जोड़ने की क्रिया को क्या कहते हैं?",
    a: "सही उत्तर: रिंगिंग (Wringing)।"
  },
  {
    id: "ie_all",
    cat: "Metrology & IE",
    step: 2,
    diag: "production",
    pyq_tag: "MPPGCL JE & SSC JE Industrial PYQ",
    title: "औद्योगिक अभियांत्रिकी: PPC, EOQ, वर्क स्टडी, PERT-CPM एवं SQC (Industrial Engg)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "चोर हवाई अड्डे की ओर भाग रहा था—जासूस देव को सबसे छोटा रास्ता (Critical Path) चुनना था!" },
      { sp: "C1", emo: "confident", text: "प्रो. मेनन, PERT नेटवर्क में अपेक्षित समय निकालने का सूत्र क्या है ताकि हम चोर से पहले पहुंच सकें?" },
      { sp: "C3", emo: "smart", text: "te = (to + 4tm + tp) / 6! और क्रिटिकल पाथ नेटवर्क का सबसे लंबा रास्ता होता है जिसका कुल स्लैक (Total Float) शून्य होता है!" },
      { sp: "C2", emo: "laugh", text: "और आर्थिक आदेश मात्रा EOQ = √(2·D·Co / Ch) पर Ordering Cost और Holding Cost बराबर हो जाती हैं!" },
      { sp: "N", emo: "happy", text: "क्रिटिकल पाथ से पहुंचकर देव और गप्पू ने चोर को धर दबोचा और गायब हीरा बरामद कर लिया!" }
    ],
    story_hi: "जासूस देव ने PERT-CPM नेटवर्क से क्रिटिकल पाथ की गणना करके चोर को एयरपोर्ट गेट पर ही पकड़ लिया और केस हल हो गया।",
    def_hi: "मुख्य परिभाषा: आर्थिक आदेश मात्रा (EOQ = √(2DCo/Ch)) वह मात्रा है जिस पर कुल इन्वेंटरी लागत न्यूनतम होती है। PERT संभाव्य (Probabilistic — तीन समय अनुमान) तथा CPM नियतात्मक (Deterministic) नेटवर्क तकनीक है। क्रिटिकल पाथ पर स्थित गतिविधियों का कुल स्लैक शून्य होता है।",
    def_en: "At EOQ, ordering cost equals holding cost. PERT is probabilistic using three time estimates: te = (to + 4tm + tp)/6, whereas CPM is deterministic. Critical path has zero float.",
    formula: "EOQ = √(2·D·Co / Ch) | PERT te = (to + 4tm + tp) / 6 | BEP = FC / (SP - VC)",
    dark: "कड़वा सच: ABC Analysis में 10% टॉपिक्स परीक्षा के 70% अंक कवर करते हैं, पर हम बचे हुए 30% के पीछे भागकर पूरे 100% खराब कर लेते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): क्रिटिकल पाथ (Critical Path) पर स्थित किसी गतिविधि का कुल स्लैक (Total Float) कितना होता है?",
    a: "सही उत्तर: शून्य (Zero)।"
  },

  // ==================== 9. MP GK & NON-TECH (3 TOPICS) ====================
  {
    id: "nt_power",
    cat: "MP GK & Non-Tech",
    step: 1,
    diag: "mpgk",
    pyq_tag: "MPPGCL JE Must-Know GK PYQ",
    title: "MPPGCL पावर प्लांट्स एवं मध्य प्रदेश ऊर्जा क्षेत्र (MP Power Stations & GK)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "जबलपुर के शक्ति भवन में म.प्र. के सभी पावर स्टेशनों का होलोग्राफिक नक्शा चमक उठा!" },
      { sp: "C1", emo: "confident", text: "गोलू, MPPGCL के चारों बड़े थर्मल प्लांट याद रखो: श्री सिंगाजी (खंडवा — 2520 MW), सतपुड़ा (सारनी, बैतूल), अमरकंटक (चचाई) और संजय गांधी (उमरिया)!" },
      { sp: "C2", emo: "shocked", text: "और विंध्याचल सुपर थर्मल प्लांट (सिंगरौली — 4760 MW) किसका है प्रिया दीदी?" },
      { sp: "C3", emo: "smart", text: "यही तो परीक्षा का सबसे बड़ा जाल है गोलू! विंध्याचल NTPC का है, MPPGCL का नहीं! और म.प्र. का पहला थर्मल प्लांट चांदनी (नेपानगर, 1953) था!" },
      { sp: "C1", emo: "happy", text: "रीवा अल्ट्रा मेगा सोलर (750 MW, गुढ़ तहसील) एशिया के सबसे बड़े सोलर पार्कों में है—पहला सुराग अनलॉक!" }
    ],
    story_hi: "प्रिया, गोलू और गुरुजी ने मध्य प्रदेश के सभी ताप एवं जल विद्युत केंद्रों (इंदिरा सागर, बाणसागर, गांधी सागर) की सही लोकेशन लॉक करके नक्शे का पहला भाग खोल लिया।",
    def_hi: "मुख्य तथ्य (Official MP Power GK): MPPGCL का मुख्यालय शक्ति भवन, रामपुर (जबलपुर) में है। प्रमुख संयंत्र: श्री सिंगाजी TPS (डोंगलिया, खंडवा — 2520 MW), सतपुड़ा TPS (सारनी, बैतूल), अमरकंटक TPS (चचाई, अनूपपुर), संजय गांधी TPS (बिरसिंहपुर, उमरिया)। जल विद्युत: इंदिरा सागर (1000 MW, नर्मदा), बाणसागर (सोन नदी), गांधी सागर (चंबल नदी)।",
    def_en: "MPPGCL HQ is in Jabalpur. Major MPPGCL thermal stations are Shri Singaji (Khandwa, 2520 MW), Satpura (Sarni, Betul), Amarkantak (Anuppur), and Sanjay Gandhi (Umaria). Vindhyachal (Singrauli) is operated by NTPC.",
    formula: "MPPGCL HQ: Jabalpur | Rewa Solar: 750 MW | Singaji TPS: 2520 MW | First TPS: Chandni (1953)",
    dark: "कड़वा सच: MPPGCL का पेपर देने जा रहे हो और अगर सिंगाजी (खंडवा) और सारनी (बैतूल) के जिले गलत करके आए, तो पेपर बनाने वाला भी हंसेगा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): मध्य प्रदेश का प्रथम ताप विद्युत केंद्र (First Thermal Power Station) कौन-सा था?",
    a: "सही उत्तर: चांदनी ताप विद्युत केंद्र (नेपानगर, बुरहानपुर — 1953 में स्थापित)।"
  },
  {
    id: "nt_mpgk",
    cat: "MP GK & Non-Tech",
    step: 2,
    diag: "mpgk",
    pyq_tag: "MPPGCL & MPPEB Repeated GK PYQ",
    title: "मध्य प्रदेश सामान्य ज्ञान: नदियां, बांध, राष्ट्रीय उद्यान एवं संस्कृति (MP GK)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "नक्शे के दूसरे हिस्से में नर्मदा और चंबल की लहरें उठने लगीं और सतपुड़ा की पहाड़ियां सामने आ गईं!" },
      { sp: "C1", emo: "confident", text: "नर्मदा नदी अमरकंटक से निकलकर पश्चिम की ओर 1312 km (म.प्र. में 1077 km) बहती है और डेल्टा के बजाय एश्चुअरी (Estuary) बनाती है!" },
      { sp: "C2", emo: "laugh", text: "धुआंधार जलप्रपात भेड़ाघाट (जबलपुर) में है, और म.प्र. की सबसे ऊंची चोटी धूपगढ़ (1350 मीटर) पचमढ़ी में है!" },
      { sp: "C3", emo: "smart", text: "बालाघाट की मलाजखंड खदान तांबे के लिए, पन्ना हीरे के लिए, और कान्हा किसली म.प्र. के पहले राष्ट्रीय उद्यान के रूप में प्रसिद्ध हैं!" },
      { sp: "C1", emo: "happy", text: "बुंदेलखंड का लोक नृत्य 'राई' और मालवा का 'मटकी' भी याद हो गया—दूसरा ताला खुला!" }
    ],
    story_hi: "प्रिया और गुरुजी ने म.प्र. की नदियों, जलप्रपातों और खनिज क्षेत्रों की पहेली सुलझाकर नक्शे का दूसरा खंड अनलॉक किया।",
    def_hi: "मुख्य तथ्य (Official MP GK): नर्मदा म.प्र. की जीवन रेखा है (कुल लंबाई 1312 km, म.प्र. में 1077 km) जो खंभात की खाड़ी में गिरती है। बेतवा को म.प्र. की गंगा कहा जाता है। धूपगढ़ (1350 m) सतपुड़ा की सर्वोच्च चोटी है। बाघों की सर्वाधिक संख्या के कारण म.प्र. को 'टाइगर स्टेट' कहा जाता है।",
    def_en: "Narmada flows westward for 1312 km (1077 km in MP) forming an estuary. Dhupgarh (1350 m) in Pachmarhi is MP's highest peak. Balaghat leads in copper and manganese, while Panna leads in diamond production.",
    formula: "Narmada in MP = 1077 km | Highest Peak = Dhupgarh (1350 m) | First National Park = Kanha Kisli",
    dark: "कड़वा सच: नर्मदा बिना रुके 1312 किलोमीटर बहकर समुद्र तक पहुंच जाती है, और हम दो चैप्टर पढ़कर ही थक जाते हैं।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): मध्य प्रदेश की सर्वोच्च चोटी 'धूपगढ़' (1350 मीटर) किस पर्वत श्रेणी में स्थित है?",
    a: "सही उत्तर: सतपुड़ा पर्वत श्रेणी (महादेव पहाड़ियां, पचमढ़ी) में।"
  },
  {
    id: "nt_sci",
    cat: "MP GK & Non-Tech",
    step: 3,
    diag: "mpgk",
    pyq_tag: "MPPGCL Part-B 25 Marks Scorer PYQ",
    title: "सामान्य विज्ञान, गणित, रीजनिंग एवं व्याकरण (General Science, Aptitude & Reasoning)",
    dialogues: [
      { sp: "N", emo: "mystery", text: "अंतिम 25 अंकों के द्वार पर विज्ञान, गणित और रीजनिंग के तीन चमकते गोले घूम रहे थे!" },
      { sp: "C1", emo: "smart", text: "निकट दृष्टि दोष (Myopia) के लिए अवतल (Concave) लेंस, और दूर दृष्टि दोष के लिए उत्तल (Convex) लेंस लगता है!" },
      { sp: "C2", emo: "laugh", text: "कुली 50 किलो बोझ सिर पर रखकर चलता है फिर भी फिजिक्स कहती है Work = 0 (cos90° = 0)!" },
      { sp: "C3", emo: "serious", text: "घड़ी की दोनों सुइयां 12 घंटे में 11 बार व 24 घंटे में 22 बार मिलती हैं, कोण θ = |30H - 5.5M|, और A-B मिलकर काम xy/(x+y) दिन में करते हैं!" },
      { sp: "N", emo: "happy", text: "बधाई हो! तुमने MPPGCL JE का संपूर्ण 100 अंकों का खजाना अनलॉक कर लिया है—अब जीत तुम्हारी है!" }
    ],
    story_hi: "प्रिया, गोलू और गुरुजी ने विज्ञान, गणित और रीजनिंग के अंतिम सूत्र जोड़कर शक्ति भवन का मुख्य खजाना खोल दिया।",
    def_hi: "मुख्य तथ्य (Part-B General Science & Aptitude): ध्वनि अनुदैर्ध्य तरंग है जो निर्वात में नहीं चल सकती (इस्पात में सर्वाधिक गति)। लेंस क्षमता P = 1/f (मीटर में, मात्रक डायोप्टर)। खाने का सोडा NaHCO₃ तथा धावन सोडा Na₂CO₃·10H₂O है। रक्त का pH 7.4 होता है।",
    def_en: "Myopia is corrected by concave lens; hypermetropia by convex lens. Sound cannot travel in vacuum. Clock angle formula: θ = |30H - 5.5M|; hands coincide 11 times in 12 hours.",
    formula: "Work W = F·d·cosθ | Clock Angle θ = |30H - 5.5M| | Combined Work = xy / (x + y)",
    dark: "कड़वा सच: कुली सिर पर 50 किलो वजन रखकर प्लेटफॉर्म पर चलता है फिर भी फिजिक्स कहती है Work = 0 है—बिल्कुल हमारे बिना सिलेबस पूरा किए 10 घंटे लाइब्रेरी बैठने जैसा।",
    q: "पुराने पेपर का सवाल (MPPGCL PYQ): एक घड़ी में 4 बजकर 20 मिनट पर घंटे और मिनट की सुई के बीच कितने डिग्री का कोण बनेगा?",
    a: "सही उत्तर: θ = |30(4) - 5.5(20)| = |120 - 110| = 10°।"
  }
];
