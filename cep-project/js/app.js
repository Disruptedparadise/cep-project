/* ============================================
   myScheme — App JavaScript
   ============================================ */

// ─── MULTI-LANGUAGE TRANSLATIONS ───
const translations = {
  en: {
    site_title: "myScheme",
    govt_subtitle: "Government of India",
    nav_home: "Home",
    nav_about: "About Us",
    nav_search: "Search",
    nav_eligibility: "Eligibility",
    nav_dashboard: "Dashboard",
    nav_support: "Support",
    nav_signin: "Sign In",
    nav_schemes: "Schemes",
    nav_states: "States",
    hero_badge: "Active Schemes Now",
    hero_title: "Discover Government Schemes Made for You",
    hero_subtitle: "AI-powered search to find, check eligibility, and apply for government schemes — scholarships, subsidies, pensions, and more — in minutes, not hours.",
    search_placeholder: 'Search schemes or ask: "scholarships for engineering students"',
    search_btn: "Search",
    smart_mode: "Smart",
    keyword_mode: "Keyword",
    stats_schemes: "Active Schemes",
    stats_ministries: "Ministries",
    stats_states: "States & UTs",
    stats_beneficiaries: "Beneficiaries",
    filter_category: "Category",
    filter_state: "State",
    filter_target: "Target Group",
    filter_benefit: "Benefit Type",
    filter_clear: "Clear",
    schemes_found: "schemes found",
    sort_relevance: "Sort by: Relevance",
    sort_popular: "Most Popular",
    sort_rating: "Highest Rated",
    sort_deadline: "Approaching Deadline",
    verified: "Verified",
    details: "Details →",
    apply: "Apply →",
    found_for: "schemes currently match your profile!",
    eligible_title: "Great news! You are eligible for",
    eligible_schemes: "schemes.",
    dashboard_welcome: "Welcome back,",
    dashboard_desc: "Here is a summary of your applications and saved schemes.",
    dash_search_placeholder: "Search your saved schemes, applications...",
    overview: "Overview",
    my_applications: "My Applications",
    saved_schemes: "Saved Schemes",
    profile_docs: "Profile & Documents",
    settings: "Settings",
    active_applications: "Active Applications",
    saved: "Saved Schemes",
    approved_benefits: "Approved Benefits",
    recent_activity: "Recent Activity",
    applied_on: "Applied on",
    under_review: "Under Review",
    approved: "Approved",
    food_security: "Food Security",
    startup: "StartUp"
  },
  hi: {
    site_title: "मेरीस्कीम",
    govt_subtitle: "भारत सरकार",
    nav_home: "होम",
    nav_about: "हमारे बारे में",
    nav_search: "खोज",
    nav_eligibility: "पात्रता",
    nav_dashboard: "डैशबोर्ड",
    nav_support: "सहायता",
    nav_signin: "साइन इन",
    nav_schemes: "योजनाएं",
    nav_states: "राज्य",
    hero_badge: "सक्रिय योजनाएं",
    hero_title: "अपने लिए बनी सरकारी योजनाएं खोजें",
    hero_subtitle: "AI-संचालित खोज से सरकारी योजनाओं को खोजें, पात्रता जांचें और आवेदन करें — छात्रवृत्ति, सब्सिडी, पेंशन और बहुत कुछ।",
    search_placeholder: 'योजनाएं खोजें या पूछें: "इंजीनियरिंग छात्रों के लिए छात्रवृत्ति"',
    search_btn: "खोज",
    smart_mode: "स्मार्ट",
    keyword_mode: "कीवर्ड",
    stats_schemes: "सक्रिय योजनाएं",
    stats_ministries: "मंत्रालय",
    stats_states: "राज्य और केंद्रशासित",
    stats_beneficiaries: "लाभार्थी",
    filter_category: "श्रेणी",
    filter_state: "राज्य",
    filter_target: "लक्ष्य समूह",
    filter_benefit: "लाभ प्रकार",
    filter_clear: "साफ़ करें",
    schemes_found: "योजनाएं मिलीं",
    sort_relevance: "क्रमबद्ध: प्रासंगिकता",
    sort_popular: "सबसे लोकप्रिय",
    sort_rating: "सर्वोच्च रेटिंग",
    sort_deadline: "निकट समय सीमा",
    verified: "सत्यापित",
    details: "विवरण →",
    apply: "आवेदन करें →",
    found_for: "योजनाएं आपकी प्रोफ़ाइल से मेल खाती हैं!",
    eligible_title: "बधाई हो! आप",
    eligible_schemes: "योजनाओं के लिए पात्र हैं।",
    dashboard_welcome: "आपका स्वागत है,",
    dashboard_desc: "आपके आवेदनों और सहेजी गई योजनाओं का सारांश।",
    dash_search_placeholder: "अपनी सहेजी गई योजनाएं, आवेदन खोजें...",
    overview: "अवलोकन",
    my_applications: "मेरे आवेदन",
    saved_schemes: "सहेजी गई योजनाएं",
    profile_docs: "प्रोफ़ाइल और दस्तावेज़",
    settings: "सेटिंग्स",
    active_applications: "सक्रिय आवेदन",
    saved: "सहेजी गई योजनाएं",
    approved_benefits: "स्वीकृत लाभ",
    recent_activity: "हाल की गतिविधि",
    applied_on: "आवेदन तिथि",
    under_review: "समीक्षाधीन",
    approved: "स्वीकृत",
    food_security: "खाद्य सुरक्षा",
    startup: "स्टार्टअप"
  },
  mr: {
    site_title: "मायस्कीम",
    govt_subtitle: "भारत सरकार",
    nav_home: "मुखपृष्ठ",
    nav_about: "आमच्याबद्दल",
    nav_search: "शोध",
    nav_eligibility: "पात्रता",
    nav_dashboard: "डॅशबोर्ड",
    nav_support: "मदत",
    nav_signin: "साइन इन",
    nav_schemes: "योजना",
    nav_states: "राज्ये",
    hero_badge: "सक्रिय योजना",
    hero_title: "तुमच्यासाठी बनवलेल्या सरकारी योजना शोधा",
    hero_subtitle: "AI-समर्थित शोधाद्वारे सरकारी योजना शोधा, पात्रता तपासा आणि अर्ज करा — शिष्यवृत्ती, अनुदान, पेन्शन आणि अधिक.",
    search_placeholder: 'योजना शोधा किंवा विचारा: "अभियांत्रिकी विद्यार्थ्यांसाठी शिष्यवृत्ती"',
    search_btn: "शोध",
    smart_mode: "स्मार्ट",
    keyword_mode: "कीवर्ड",
    stats_schemes: "सक्रिय योजना",
    stats_ministries: "मंत्रालये",
    stats_states: "राज्ये आणि केंद्रशासित",
    stats_beneficiaries: "लाभार्थी",
    filter_category: "श्रेणी",
    filter_state: "राज्य",
    filter_target: "लक्ष्य गट",
    filter_benefit: "लाभ प्रकार",
    filter_clear: "साफ करा",
    schemes_found: "योजना सापडल्या",
    sort_relevance: "क्रमवारी: प्रासंगिकता",
    sort_popular: "सर्वात लोकप्रिय",
    sort_rating: "सर्वोच्च रेटिंग",
    sort_deadline: "जवळ येणारी मुदत",
    verified: "सत्यापित",
    details: "तपशील →",
    apply: "अर्ज करा →",
    found_for: "योजना तुमच्या प्रोफाइलशी जुळतात!",
    eligible_title: "अभिनंदन! तुम्ही",
    eligible_schemes: "योजनांसाठी पात्र आहात.",
    dashboard_welcome: "आपले स्वागत आहे,",
    dashboard_desc: "तुमच्या अर्जांचा आणि जतन केलेल्या योजनांचा सारांश.",
    dash_search_placeholder: "जतन केलेल्या योजना, अर्ज शोधा...",
    overview: "विहंगावलोकन",
    my_applications: "माझे अर्ज",
    saved_schemes: "जतन केलेल्या योजना",
    profile_docs: "प्रोफाइल आणि कागदपत्रे",
    settings: "सेटिंग्ज",
    active_applications: "सक्रिय अर्ज",
    saved: "जतन केलेल्या योजना",
    approved_benefits: "मंजूर लाभ",
    recent_activity: "अलीकडील क्रियाकलाप",
    applied_on: "अर्ज दिनांक",
    under_review: "पुनरावलोकनाधीन",
    approved: "मंजूर",
    food_security: "अन्न सुरक्षा",
    startup: "स्टार्टअप"
  },
  ta: {
    site_title: "மைஸ்கீம்",
    govt_subtitle: "இந்திய அரசு",
    nav_home: "முகப்பு",
    nav_about: "எங்களைப் பற்றி",
    nav_search: "தேடல்",
    nav_eligibility: "தகுதி",
    nav_dashboard: "டாஷ்போர்டு",
    nav_support: "ஆதரவு",
    nav_signin: "உள்நுழைக",
    nav_schemes: "திட்டங்கள்",
    nav_states: "மாநிலங்கள்",
    hero_badge: "செயலில் உள்ள திட்டங்கள்",
    hero_title: "உங்களுக்காக உருவாக்கப்பட்ட அரசுத் திட்டங்களைக் கண்டறியவும்",
    hero_subtitle: "AI-இயங்கும் தேடல் மூலம் அரசுத் திட்டங்களைக் கண்டறிந்து, தகுதியைச் சரிபார்த்து, விண்ணப்பிக்கவும் — உதவித்தொகை, மானியம், ஓய்வூதியம் மற்றும் பல.",
    search_placeholder: 'திட்டங்களைத் தேடுங்கள் அல்லது கேளுங்கள்: "பொறியியல் மாணவர்களுக்கான உதவித்தொகை"',
    search_btn: "தேடு",
    smart_mode: "ஸ்மார்ட்",
    keyword_mode: "கீவேர்டு",
    stats_schemes: "செயலில் உள்ள திட்டங்கள்",
    stats_ministries: "அமைச்சகங்கள்",
    stats_states: "மாநிலங்கள் மற்றும் யூனியன் பிரதேசங்கள்",
    stats_beneficiaries: "பயனாளிகள்",
    filter_category: "வகை",
    filter_state: "மாநிலம்",
    filter_target: "இலக்கு குழு",
    filter_benefit: "பயன் வகை",
    filter_clear: "அழி",
    schemes_found: "திட்டங்கள் கண்டுபிடிக்கப்பட்டன",
    sort_relevance: "வரிசை: பொருத்தம்",
    sort_popular: "மிகவும் பிரபலமான",
    sort_rating: "அதிக மதிப்பீடு",
    sort_deadline: "நெருங்கும் காலக்கெடு",
    verified: "சரிபார்க்கப்பட்டது",
    details: "விவரங்கள் →",
    apply: "விண்ணப்பிக்க →",
    found_for: "திட்டங்கள் உங்கள் சுயவிவரத்துடன் பொருந்துகின்றன!",
    eligible_title: "நல்ல செய்தி! நீங்கள்",
    eligible_schemes: "திட்டங்களுக்குத் தகுதியானவர்.",
    dashboard_welcome: "மீண்டும் வரவேற்கிறோம்,",
    dashboard_desc: "உங்கள் விண்ணப்பங்கள் மற்றும் சேமித்த திட்டங்களின் சுருக்கம்.",
    dash_search_placeholder: "சேமித்த திட்டங்கள், விண்ணப்பங்களைத் தேடுங்கள்...",
    overview: "கண்ணோட்டம்",
    my_applications: "எனது விண்ணப்பங்கள்",
    saved_schemes: "சேமித்த திட்டங்கள்",
    profile_docs: "சுயவிவரம் மற்றும் ஆவணங்கள்",
    settings: "அமைப்புகள்",
    active_applications: "செயலில் உள்ள விண்ணப்பங்கள்",
    saved: "சேமித்த திட்டங்கள்",
    approved_benefits: "அனுமதிக்கப்பட்ட பயன்கள்",
    recent_activity: "சமீபத்திய செயல்பாடு",
    applied_on: "விண்ணப்பித்த தேதி",
    under_review: "மதிப்பாய்வில்",
    approved: "அனுமதிக்கப்பட்டது",
    food_security: "உணவு பாதுகாப்பு",
    startup: "ஸ்டார்ட்அப்"
  },
  gu: {
    site_title: "માયસ્કીમ",
    govt_subtitle: "ભારત સરકાર",
    nav_home: "હોમ",
    nav_about: "અમારા વિશે",
    nav_search: "શોધ",
    nav_eligibility: "પાત્રતા",
    nav_dashboard: "ડેશબોર્ડ",
    nav_support: "સહાય",
    nav_signin: "સાઇન ઇન",
    nav_schemes: "યોજનાઓ",
    nav_states: "રાજ્યો",
    hero_badge: "સક્રિય યોજનાઓ",
    hero_title: "તમારા માટે બનાવેલી સરકારી યોજનાઓ શોધો",
    hero_subtitle: "AI-સંચાલિત શોધ દ્વારા સરકારી યોજનાઓ શોધો, પાત્રતા તપાસો અને અરજી કરો — શિષ્યવૃત્તિ, સબસિડી, પેન્શન અને વધુ.",
    search_placeholder: 'યોજનાઓ શોધો અથવા પૂછો: "એન્જિનિયરિંગ વિદ્યાર્થીઓ માટે શિષ્યવૃત્તિ"',
    search_btn: "શોધ",
    smart_mode: "સ્માર્ટ",
    keyword_mode: "કીવર્ડ",
    stats_schemes: "સક્રિય યોજનાઓ",
    stats_ministries: "મંત્રાલયો",
    stats_states: "રાજ્યો અને કેન્દ્રશાસિત",
    stats_beneficiaries: "લાભાર્થીઓ",
    filter_category: "શ્રેણી",
    filter_state: "રાજ્ય",
    filter_target: "લક્ષ્ય જૂથ",
    filter_benefit: "લાભ પ્રકાર",
    filter_clear: "સાફ કરો",
    schemes_found: "યોજનાઓ મળી",
    sort_relevance: "ક્રમ: સુસંગતતા",
    sort_popular: "સૌથી લોકપ્રિય",
    sort_rating: "સૌથી વધુ રેટિંગ",
    sort_deadline: "નજીકની સમયમર્યાદા",
    verified: "ચકાસાયેલ",
    details: "વિગતો →",
    apply: "અરજી કરો →",
    found_for: "યોજનાઓ તમારી પ્રોફાઇલ સાથે મેળ ખાય છે!",
    eligible_title: "શુભ સમાચાર! તમે",
    eligible_schemes: "યોજનાઓ માટે પાત્ર છો.",
    dashboard_welcome: "ફરી સ્વાગત છે,",
    dashboard_desc: "તમારી અરજીઓ અને સાચવેલી યોજનાઓનો સારાંશ.",
    dash_search_placeholder: "સાચવેલી યોજનાઓ, અરજીઓ શોધો...",
    overview: "ઝાંખી",
    my_applications: "મારી અરજીઓ",
    saved_schemes: "સાચવેલી યોજનાઓ",
    profile_docs: "પ્રોફાઇલ અને દસ્તાવેજો",
    settings: "સેટિંગ્સ",
    active_applications: "સક્રિય અરજીઓ",
    saved: "સાચવેલી યોજનાઓ",
    approved_benefits: "મંજૂર લાભો",
    recent_activity: "તાજેતરની પ્રવૃત્તિ",
    applied_on: "અરજી તારીખ",
    under_review: "સમીક્ષા હેઠળ",
    approved: "મંજૂર",
    food_security: "ખાદ્ય સુરક્ષા",
    startup: "સ્ટાર્ટઅપ"
  },
  kn: {
    site_title: "ಮೈಸ್ಕೀಮ್",
    govt_subtitle: "ಭಾರತ ಸರ್ಕಾರ",
    nav_home: "ಮುಖಪುಟ",
    nav_about: "ನಮ್ಮ ಬಗ್ಗೆ",
    nav_search: "ಹುಡುಕು",
    nav_eligibility: "ಅರ್ಹತೆ",
    nav_dashboard: "ಡ್ಯಾಶ್ಬೋರ್ಡ್",
    nav_support: "ಸಹಾಯ",
    nav_signin: "ಸೈನ್ ಇನ್",
    nav_schemes: "ಯೋಜನೆಗಳು",
    nav_states: "ರಾಜ್ಯಗಳು",
    hero_badge: "ಸಕ್ರಿಯ ಯೋಜನೆಗಳು",
    hero_title: "ನಿಮಗಾಗಿ ರಚಿಸಲಾದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    hero_subtitle: "AI-ಚಾಲಿತ ಹುಡುಕಾಟದ ಮೂಲಕ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ, ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ — ವಿದ್ಯಾರ್ಥಿವೇತನ, ಸಬ್ಸಿಡಿ, ಪಿಂಚಣಿ ಮತ್ತು ಹೆಚ್ಚು.",
    search_placeholder: 'ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ ಅಥವಾ ಕೇಳಿ: "ಎಂಜಿನಿಯರಿಂಗ್ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ"',
    search_btn: "ಹುಡುಕು",
    smart_mode: "ಸ್ಮಾರ್ಟ್",
    keyword_mode: "ಕೀವರ್ಡ್",
    stats_schemes: "ಸಕ್ರಿಯ ಯೋಜನೆಗಳು",
    stats_ministries: "ಸಚಿವಾಲಯಗಳು",
    stats_states: "ರಾಜ್ಯಗಳು ಮತ್ತು ಕೇಂದ್ರಾಡಳಿತ",
    stats_beneficiaries: "ಫಲಾನುಭವಿಗಳು",
    filter_category: "ವರ್ಗ",
    filter_state: "ರಾಜ್ಯ",
    filter_target: "ಗುರಿ ಗುಂಪು",
    filter_benefit: "ಲಾಭ ಪ್ರಕಾರ",
    filter_clear: "ಸ್ಪಷ್ಟ",
    schemes_found: "ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿವೆ",
    sort_relevance: "ವಿಂಗಡನೆ: ಪ್ರಸ್ತುತತೆ",
    sort_popular: "ಅತ್ಯಂತ ಜನಪ್ರಿಯ",
    sort_rating: "ಅತ್ಯಧಿಕ ರೇಟಿಂಗ್",
    sort_deadline: "ಸಮೀಪಿಸುತ್ತಿರುವ ಗಡುವು",
    verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
    details: "ವಿವರಗಳು →",
    apply: "ಅರ್ಜಿ ಸಲ್ಲಿಸಿ →",
    found_for: "ಯೋಜನೆಗಳು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತವೆ!",
    eligible_title: "ಶುಭ ಸುದ್ದಿ! ನೀವು",
    eligible_schemes: "ಯೋಜನೆಗಳಿಗೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ.",
    dashboard_welcome: "ಮರುಸ್ವಾಗತ,",
    dashboard_desc: "ನಿಮ್ಮ ಅರ್ಜಿಗಳು ಮತ್ತು ಉಳಿಸಿದ ಯೋಜನೆಗಳ ಸಾರಾಂಶ.",
    dash_search_placeholder: "ಉಳಿಸಿದ ಯೋಜನೆಗಳು, ಅರ್ಜಿಗಳನ್ನು ಹುಡುಕಿ...",
    overview: "ಅವಲೋಕನ",
    my_applications: "ನನ್ನ ಅರ್ಜಿಗಳು",
    saved_schemes: "ಉಳಿಸಿದ ಯೋಜನೆಗಳು",
    profile_docs: "ಪ್ರೊಫೈಲ್ ಮತ್ತು ದಾಖಲೆಗಳು",
    settings: "ಸೆಟ್ಟಿಂಗ್ಗಳು",
    active_applications: "ಸಕ್ರಿಯ ಅರ್ಜಿಗಳು",
    saved: "ಉಳಿಸಿದ ಯೋಜನೆಗಳು",
    approved_benefits: "ಅನುಮೋದಿತ ಪ್ರಯೋಜನಗಳು",
    recent_activity: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ",
    applied_on: "ಅರ್ಜಿ ದಿನಾಂಕ",
    under_review: "ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ",
    approved: "ಅನುಮೋದಿಸಲಾಗಿದೆ",
    food_security: "ಆಹಾರ ಭದ್ರತೆ",
    startup: "ಸ್ಟಾರ್ಟ್ಅಪ್"
  },
  bn: {
    site_title: "মাইস্কিম",
    govt_subtitle: "ভারত সরকার",
    nav_home: "হোম",
    nav_about: "আমাদের সম্পর্কে",
    nav_search: "অনুসন্ধান",
    nav_eligibility: "যোগ্যতা",
    nav_dashboard: "ড্যাশবোর্ড",
    nav_support: "সাহায্য",
    nav_signin: "সাইন ইন",
    nav_schemes: "স্কিম",
    nav_states: "রাজ্য",
    hero_badge: "সক্রিয় স্কিম",
    hero_title: "আপনার জন্য তৈরি সরকারি স্কিমগুলি আবিষ্কার করুন",
    hero_subtitle: "AI-চালিত অনুসন্ধানের মাধ্যমে সরকারি স্কিমগুলি খুঁজুন, যোগ্যতা পরীক্ষা করুন এবং আবেদন করুন — বৃত্তি, ভর্তুকি, পেনশন এবং আরও অনেক কিছু।",
    search_placeholder: 'স্কিম অনুসন্ধান করুন বা জিজ্ঞাসা করুন: "ইঞ্জিনিয়ারিং ছাত্রদের জন্য বৃত্তি"',
    search_btn: "অনুসন্ধান",
    smart_mode: "স্মার্ট",
    keyword_mode: "কীওয়ার্ড",
    stats_schemes: "সক্রিয় স্কিম",
    stats_ministries: "মন্ত্রণালয়",
    stats_states: "রাজ্য ও কেন্দ্রশাসিত",
    stats_beneficiaries: "সুবিধাভোগী",
    filter_category: "বিভাগ",
    filter_state: "রাজ্য",
    filter_target: "লক্ষ্য গোষ্ঠী",
    filter_benefit: "সুবিধার ধরন",
    filter_clear: "পরিষ্কার",
    schemes_found: "স্কিম পাওয়া গেছে",
    sort_relevance: "সাজান: প্রাসঙ্গিকতা",
    sort_popular: "সর্বাধিক জনপ্রিয়",
    sort_rating: "সর্বোচ্চ রেটিং",
    sort_deadline: "নিকটবর্তী শেষ তারিখ",
    verified: "যাচাই করা",
    details: "বিবরণ →",
    apply: "আবেদন করুন →",
    found_for: "স্কিমগুলি আপনার প্রোফাইলের সাথে মেলে!",
    eligible_title: "শুভ সংবাদ! আপনি",
    eligible_schemes: "টি স্কিমের জন্য যোগ্য।",
    dashboard_welcome: "আবার স্বাগতম,",
    dashboard_desc: "আপনার আবেদন এবং সংরক্ষিত স্কিমগুলির সারাংশ।",
    dash_search_placeholder: "সংরক্ষিত স্কিম, আবেদন অনুসন্ধান করুন...",
    overview: "ওভারভিউ",
    my_applications: "আমার আবেদন",
    saved_schemes: "সংরক্ষিত স্কিম",
    profile_docs: "প্রোফাইল এবং ডকুমেন্ট",
    settings: "সেটিংস",
    active_applications: "সক্রিয় আবেদন",
    saved: "সংরক্ষিত স্কিম",
    approved_benefits: "অনুমোদিত সুবিধা",
    recent_activity: "সাম্প্রতিক কার্যকলাপ",
    applied_on: "আবেদনের তারিখ",
    under_review: "পর্যালোচনাধীন",
    approved: "অনুমোদিত",
    food_security: "খাদ্য নিরাপত্তা",
    startup: "স্টার্টআপ"
  },
  te: {
    site_title: "మైస్కీమ్",
    govt_subtitle: "భారత ప్రభుత్వం",
    nav_home: "హోమ్",
    nav_about: "మా గురించి",
    nav_search: "శోధన",
    nav_eligibility: "అర్హత",
    nav_dashboard: "డాష్‌బోర్డ్",
    nav_support: "సహాయం",
    nav_signin: "సైన్ ఇన్",
    nav_schemes: "పథకాలు",
    nav_states: "రాష్ట్రాలు",
    hero_badge: "క్రియాశీల పథకాలు",
    hero_title: "మీ కోసం రూపొందించిన ప్రభుత్వ పథకాలను కనుగొనండి",
    hero_subtitle: "AI-ఆధారిత శోధన ద్వారా ప్రభుత్వ పథకాలను కనుగొనండి, అర్హతను తనిఖీ చేయండి మరియు దరఖాస్తు చేయండి — స్కాలర్‌షిప్‌లు, సబ్సిడీలు, పెన్షన్‌లు మరియు మరిన్ని.",
    search_placeholder: 'పథకాలను శోధించండి లేదా అడగండి: "ఇంజనీరింగ్ విద్యార్థులకు స్కాలర్‌షిప్"',
    search_btn: "శోధన",
    smart_mode: "స్మార్ట్",
    keyword_mode: "కీవర్డ్",
    stats_schemes: "క్రియాశీల పథకాలు",
    stats_ministries: "మంత్రిత్వ శాఖలు",
    stats_states: "రాష్ట్రాలు మరియు కేంద్రపాలిత",
    stats_beneficiaries: "లబ్ధిదారులు",
    filter_category: "వర్గం",
    filter_state: "రాష్ట్రం",
    filter_target: "లక్ష్య సమూహం",
    filter_benefit: "లాభం రకం",
    filter_clear: "క్లియర్",
    schemes_found: "పథకాలు కనుగొనబడ్డాయి",
    sort_relevance: "క్రమం: ఔచిత్యం",
    sort_popular: "అత్యంత ప్రజాదరణ",
    sort_rating: "అత్యధిక రేటింగ్",
    sort_deadline: "సమీపించే గడువు",
    verified: "ధృవీకరించబడింది",
    details: "వివరాలు →",
    apply: "దరఖాస్తు చేయండి →",
    found_for: "పథకాలు మీ ప్రొఫైల్‌తో సరిపోలాయి!",
    eligible_title: "శుభవార్త! మీరు",
    eligible_schemes: "పథకాలకు అర్హులు.",
    dashboard_welcome: "తిరిగి స్వాగతం,",
    dashboard_desc: "మీ దరఖాస్తులు మరియు సేవ్ చేసిన పథకాల సారాంశం.",
    dash_search_placeholder: "సేవ్ చేసిన పథకాలు, దరఖాస్తులను శోధించండి...",
    overview: "అవలోకనం",
    my_applications: "నా దరఖాస్తులు",
    saved_schemes: "సేవ్ చేసిన పథకాలు",
    profile_docs: "ప్రొఫైల్ మరియు డాక్యుమెంట్లు",
    settings: "సెట్టింగ్‌లు",
    active_applications: "క్రియాశీల దరఖాస్తులు",
    saved: "సేవ్ చేసిన పథకాలు",
    approved_benefits: "ఆమోదించిన ప్రయోజనాలు",
    recent_activity: "ఇటీవలి కార్యకలాపం",
    applied_on: "దరఖాస్తు తేదీ",
    under_review: "సమీక్షలో ఉంది",
    approved: "ఆమోదించబడింది",
    food_security: "ఆహార భద్రత",
    startup: "స్టార్టప్"
  }
};

let currentLang = 'en';

function applyTranslations(lang) {
  const t = translations[lang] || translations.en;
  currentLang = lang;
  
  // Translate elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
  
  // Update lang selector
  const langSelector = document.getElementById('langSelector');
  if (langSelector) langSelector.value = lang;
  
  // Update HTML lang attribute
  document.documentElement.lang = lang;
  
  localStorage.setItem('myscheme-lang', lang);
}

document.addEventListener('DOMContentLoaded', () => {
  // ─── LANGUAGE SELECTOR ───
  const langSelector = document.getElementById('langSelector');
  if (langSelector) {
    const savedLang = localStorage.getItem('myscheme-lang') || 'en';
    applyTranslations(savedLang);
    
    langSelector.addEventListener('change', (e) => {
      applyTranslations(e.target.value);
    });
  }

  // ─── NAV SCROLL EFFECT ───
  const mainNav = document.getElementById('mainNav');
  if (mainNav) {
    window.addEventListener('scroll', () => {
      mainNav.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // ─── MOBILE NAV TOGGLE ───
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });
  }

  // ─── DARK MODE TOGGLE ───
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const savedTheme = localStorage.getItem('myscheme-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('myscheme-theme', next);
      themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';

      // Update contrast toggle to dark-appropriate contrast styling
      if (next === 'dark') {
        // Dark mode: body gets dark background
        document.body.style.background = 'var(--color-white)';
      }
    });
  }

  // ─── FONT SIZE CONTROLS ───
  let currentFontScale = parseFloat(localStorage.getItem('myscheme-font-scale') || '1');
  applyFontScale(currentFontScale);

  document.getElementById('fontIncrease')?.addEventListener('click', () => {
    currentFontScale = Math.min(currentFontScale + 0.1, 1.5);
    applyFontScale(currentFontScale);
  });
  document.getElementById('fontDecrease')?.addEventListener('click', () => {
    currentFontScale = Math.max(currentFontScale - 0.1, 0.8);
    applyFontScale(currentFontScale);
  });
  document.getElementById('fontDefault')?.addEventListener('click', () => {
    currentFontScale = 1;
    applyFontScale(currentFontScale);
  });

  function applyFontScale(scale) {
    document.documentElement.style.fontSize = (scale * 100) + '%';
    localStorage.setItem('myscheme-font-scale', scale.toString());
  }

  // ─── HIGH CONTRAST TOGGLE ───
  const contrastToggle = document.getElementById('contrastToggle');
  if (contrastToggle) {
    const savedContrast = localStorage.getItem('myscheme-contrast') || 'normal';
    if (savedContrast === 'high') {
      document.documentElement.setAttribute('data-contrast', 'high');
      contrastToggle.style.background = 'rgba(255,255,255,0.3)';
    }
    contrastToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-contrast');
      const next = current === 'high' ? 'normal' : 'high';
      document.documentElement.setAttribute('data-contrast', next === 'high' ? 'high' : '');
      localStorage.setItem('myscheme-contrast', next);
      contrastToggle.style.background = next === 'high' ? 'rgba(255,255,255,0.3)' : '';
    });
  }

  // ─── COUNTER ANIMATION ───
  const statElements = document.querySelectorAll('[data-count]');
  if (statElements.length > 0) {
    const observerOptions = { threshold: 0.5 };
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          animateCounter(el, target, suffix);
          counterObserver.unobserve(el);
        }
      });
    }, observerOptions);

    statElements.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el, target, suffix) {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    let current = 0;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = formatNumber(Math.floor(current)) + (suffix ? ' ' + suffix : '+');
    }, stepDuration);
  }

  function formatNumber(num) {
    if (num >= 1000) {
      return num.toLocaleString('en-IN');
    }
    return num.toString();
  }

  // ─── SCROLL REVEAL ANIMATIONS ───
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ─── SEARCH SUGGESTIONS ───
  const suggestions = document.querySelectorAll('.search-suggestion');
  const heroSearchInput = document.getElementById('heroSearchInput');
  suggestions.forEach(sug => {
    sug.addEventListener('click', () => {
      const query = sug.getAttribute('data-query');
      if (heroSearchInput) {
        heroSearchInput.value = query;
        heroSearchInput.focus();
      }
    });
  });

  // ─── SEARCH MODE TOGGLE ───
  const searchModeBtns = document.querySelectorAll('.search-mode-btn');
  searchModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      searchModeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (heroSearchInput) {
        const mode = btn.getAttribute('data-mode');
        heroSearchInput.placeholder = mode === 'smart'
          ? 'Search schemes or ask: "scholarships for engineering students"'
          : 'Search by scheme name or keyword...';
      }
    });
  });

  // ─── VOICE SEARCH (Web Speech API) ───
  const voiceBtn = document.getElementById('voiceSearchBtn');
  if (voiceBtn && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-IN';

    voiceBtn.addEventListener('click', () => {
      if (voiceBtn.classList.contains('listening')) {
        recognition.stop();
        return;
      }
      recognition.start();
      voiceBtn.classList.add('listening');
    });

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map(r => r[0].transcript)
        .join('');
      if (heroSearchInput) heroSearchInput.value = transcript;
    };

    recognition.onend = () => {
      voiceBtn.classList.remove('listening');
    };

    recognition.onerror = () => {
      voiceBtn.classList.remove('listening');
    };
  }

  // ─── BOOKMARK TOGGLE ───
  document.querySelectorAll('.scheme-card-bookmark').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('saved');
      btn.textContent = btn.classList.contains('saved') ? '♥' : '♡';
    });
  });

  // ─── FAQ ACCORDION ───
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });

  // ─── CHATBOT FAB ───
  const chatbotFab = document.getElementById('chatbotFab');
  if (chatbotFab) {
    chatbotFab.addEventListener('click', () => {
      // Open chatbot panel (would open a chat drawer)
      alert('AI Assistant coming soon! 🤖\n\nAsk me anything about government schemes.');
    });
  }

  // ─── SEARCH FORM SUBMIT ───
  const heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = heroSearchInput?.value?.trim();
        if (query) {
          window.location.href = `search.html?q=${encodeURIComponent(query)}`;
        }
      }
    });
  }

  // ─── MEGA MENU MOBILE TOGGLE ───
  document.querySelectorAll('.nav-item').forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link && window.innerWidth <= 1024) {
      link.addEventListener('click', (e) => {
        const megaMenu = item.querySelector('.mega-menu');
        if (megaMenu) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });
    }
  });

  // ─── ELIGIBILITY WIZARD STATE (for eligibility page) ───
  if (document.getElementById('eligibilityWizard')) {
    initEligibilityWizard();
  }

  // ─── SEARCH PAGE FILTERS (for search page) ───
  if (document.getElementById('searchPage')) {
    initSearchPage();
  }

  // ─── DASHBOARD (for dashboard page) ───
  if (document.getElementById('dashboardPage')) {
    initDashboard();
  }
});

// ═══════════════════════════════════════════
// ELIGIBILITY WIZARD
// ═══════════════════════════════════════════
function initEligibilityWizard() {
  let currentStep = 0;
  const totalSteps = 5;
  const answers = {};

  const steps = document.querySelectorAll('.wizard-step');
  const progressFill = document.querySelector('.wizard-progress-fill');
  const stepIndicators = document.querySelectorAll('.wizard-step-indicator');
  const matchCount = document.getElementById('matchCount');
  const prevBtn = document.getElementById('wizardPrev');
  const nextBtn = document.getElementById('wizardNext');

  function showStep(index) {
    steps.forEach((step, i) => {
      step.classList.toggle('active', i === index);
    });
    stepIndicators?.forEach((ind, i) => {
      ind.classList.toggle('active', i === index);
      ind.classList.toggle('completed', i < index);
    });
    if (progressFill) {
      progressFill.style.width = ((index / (totalSteps - 1)) * 100) + '%';
    }
    if (prevBtn) prevBtn.style.display = index === 0 ? 'none' : 'flex';
    if (nextBtn) {
      nextBtn.textContent = index === totalSteps - 1 ? 'See My Schemes →' : 'Next →';
    }
    updateMatchCount(index);
  }

  function updateMatchCount(step) {
    const counts = [3500, 2847, 1523, 847, 423, 423];
    if (matchCount) {
      const target = counts[Math.min(step, counts.length - 1)];
      matchCount.textContent = target.toLocaleString() + ' ' + (translations[currentLang]?.found_for || 'schemes currently match your profile!');
    }
  }

  // Option selection
  document.querySelectorAll('.wizard-option').forEach(opt => {
    opt.addEventListener('click', () => {
      const group = opt.closest('.wizard-options');
      const isMulti = group?.getAttribute('data-multi') === 'true';

      if (!isMulti) {
        group?.querySelectorAll('.wizard-option').forEach(o => o.classList.remove('selected'));
      }
      opt.classList.toggle('selected');

      const stepEl = opt.closest('.wizard-step');
      const field = stepEl?.getAttribute('data-field');
      if (field) {
        if (isMulti) {
          answers[field] = Array.from(group.querySelectorAll('.wizard-option.selected'))
            .map(o => o.getAttribute('data-value'));
        } else {
          answers[field] = opt.getAttribute('data-value');
        }
      }
    });
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps - 1) {
        currentStep++;
        showStep(currentStep);
      } else {
        // Show results
        const resultsSection = document.getElementById('eligibilityResults');
        const wizardSection = document.getElementById('eligibilityWizard');
        if (wizardSection) wizardSection.style.display = 'none';
        if (resultsSection) {
          resultsSection.style.display = 'block';
          resultsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
      }
    });
  }

  showStep(0);
}

// ═══════════════════════════════════════════
// SEARCH PAGE — ADVANCED FILTERING
// ═══════════════════════════════════════════
function initSearchPage() {
  const filterChips = document.querySelectorAll('.filter-chip');
  const clearBtn = document.getElementById('clearFiltersBtn') || document.querySelector('.filter-section .badge');
  const resultsCount = document.getElementById('resultsCount');
  
  // Click handler for each filter chip
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      applyFilters();
    });
  });

  // Clear all filters
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      filterChips.forEach(chip => chip.classList.remove('active'));
      
      // Reset results count to 24
      if (resultsCount) resultsCount.textContent = '24';
      
      // Reset sort
      const sortSelect = document.getElementById('sortSelect');
      if (sortSelect) sortSelect.value = 'relevance';
      
      // Reset search input
      const pageSearchInput = document.querySelector('.page-search-input');
      if (pageSearchInput) pageSearchInput.value = '';
      
      // Show all scheme cards
      const schemeCards = document.querySelectorAll('.scheme-card');
      schemeCards.forEach(card => card.style.display = '');
      
      updateResultsCount();
    });
  }

  // Search input functionality
  const pageSearchInput = document.querySelector('.page-search-input');
  const pageSearchBtn = document.querySelector('.search-submit');
  
  if (pageSearchBtn) {
    pageSearchBtn.addEventListener('click', () => {
      const query = pageSearchInput?.value?.trim();
      if (query) {
        filterResults(query);
      }
    });
  }
  
  if (pageSearchInput) {
    pageSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = pageSearchInput.value.trim();
        if (query) {
          filterResults(query);
        }
      }
    });
  }

  // Sort dropdown with actual sorting
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const sortValue = e.target.value;
      sortCards(sortValue);
    });
  }

  // View toggle
  const viewBtns = document.querySelectorAll('.view-toggle-btn');
  const schemeResults = document.getElementById('schemeResults');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-view');
      if (schemeResults) {
        schemeResults.className = view === 'list' ? 'scheme-results-list' : 'scheme-results-grid';
      }
    });
  });
  
  // Initial count
  updateResultsCount();
}

// ─── ACTIVE FILTER STATE ───
function getActiveFilters() {
  const filters = { category: [], state: [], target: [], benefit: [] };
  
  document.querySelectorAll('.filter-chips').forEach(group => {
    const groupName = group.getAttribute('data-filter-group');
    if (!groupName) return;
    
    group.querySelectorAll('.filter-chip.active').forEach(chip => {
      const value = chip.getAttribute('data-filter');
      if (value && filters[groupName]) {
        filters[groupName].push(value);
      }
    });
  });
  
  return filters;
}

// ─── APPLY ALL FILTERS ───
function applyFilters() {
  const filters = getActiveFilters();
  const schemeCards = document.querySelectorAll('.scheme-card');
  const resultsCount = document.getElementById('resultsCount');
  
  const hasAnyFilter = filters.category.length > 0 || filters.state.length > 0 || 
                        filters.target.length > 0 || filters.benefit.length > 0;
  
  // If no filters active, show all
  if (!hasAnyFilter) {
    schemeCards.forEach(card => card.style.display = '');
    if (resultsCount) resultsCount.textContent = schemeCards.length;
    return;
  }
  
  let visibleCount = 0;
  
  schemeCards.forEach(card => {
    let matches = true;
    
    // Check category filters
    if (filters.category.length > 0) {
      const cardCat = card.getAttribute('data-category') || '';
      if (!filters.category.some(f => cardCat.includes(f))) {
        matches = false;
      }
    }
    
    // Check state filters
    if (matches && filters.state.length > 0) {
      const cardState = card.getAttribute('data-state') || '';
      if (!filters.state.some(f => cardState.includes(f))) {
        matches = false;
      }
    }
    
    // Check target group filters
    if (matches && filters.target.length > 0) {
      const cardTarget = card.getAttribute('data-target') || '';
      if (!filters.target.some(f => cardTarget.split(',').map(t => t.trim()).includes(f))) {
        matches = false;
      }
    }
    
    // Check benefit type filters
    if (matches && filters.benefit.length > 0) {
      const cardBenefit = card.getAttribute('data-benefit') || '';
      if (!filters.benefit.some(f => cardBenefit.split(',').map(b => b.trim()).includes(f))) {
        matches = false;
      }
    }
    
    card.style.display = matches ? '' : 'none';
    if (matches) visibleCount++;
  });
  
  if (resultsCount) resultsCount.textContent = visibleCount;
}

// ─── UPDATE RESULTS COUNT ───
function updateResultsCount() {
  const schemeCards = document.querySelectorAll('.scheme-card');
  const resultsCount = document.getElementById('resultsCount');
  let visible = 0;
  schemeCards.forEach(card => {
    if (card.style.display !== 'none') visible++;
  });
  if (resultsCount && visible === 0) {
    // Count all visible (default all visible)
    visible = schemeCards.length;
  }
  if (resultsCount) resultsCount.textContent = visible;
}

// ─── SORT CARDS ───
function sortCards(sortBy) {
  const container = document.getElementById('schemeResults');
  if (!container) return;
  
  const cards = Array.from(container.querySelectorAll('.scheme-card'));
  
  cards.sort((a, b) => {
    switch (sortBy) {
      case 'popular': {
        const popA = parseInt(a.getAttribute('data-popular') || '0');
        const popB = parseInt(b.getAttribute('data-popular') || '0');
        return popB - popA;
      }
      case 'rating': {
        const rateA = parseFloat(a.getAttribute('data-rating') || '0');
        const rateB = parseFloat(b.getAttribute('data-rating') || '0');
        return rateB - rateA;
      }
      case 'deadline':
        return 0; // No deadline data available yet
      default: // relevance - keep original order
        return 0;
    }
  });
  
  // Re-append sorted cards
  cards.forEach(card => container.appendChild(card));
}

// ─── SEARCH FILTER ───
function filterResults(query) {
  const schemeCards = document.querySelectorAll('.scheme-card');
  const resultsCount = document.getElementById('resultsCount');
  let visibleCount = 0;
  
  schemeCards.forEach(card => {
    const text = card.textContent.toLowerCase();
    const queryLower = query.toLowerCase();
    
    if (text.includes(queryLower)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
  
  if (resultsCount) {
    resultsCount.textContent = visibleCount;
  }
}

// ═══════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════
function initDashboard() {
  // Tab switching
  const tabBtns = document.querySelectorAll('.dash-tab-btn');
  const tabPanels = document.querySelectorAll('.dash-tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-tab');
      document.getElementById(target)?.classList.add('active');
    });
  });
  
  // Dashboard search
  const dashSearchInput = document.getElementById('dashSearchInput');
  const dashSearchBtn = document.getElementById('dashSearchBtn');
  const dashSearchResults = document.getElementById('dashSearchResults');
  
  if (dashSearchBtn && dashSearchInput && dashSearchResults) {
    function performDashSearch() {
      const query = dashSearchInput.value.trim().toLowerCase();
      if (!query) {
        dashSearchResults.classList.remove('active');
        return;
      }
      
      // Search through page content for matching items
      const allText = document.querySelector('.dash-content')?.textContent || '';
      const appCards = document.querySelectorAll('.app-card, .saved-scheme-card');
      let results = [];
      
      appCards.forEach(card => {
        if (card.textContent.toLowerCase().includes(query)) {
          const title = card.querySelector('h4')?.textContent || 'Scheme';
          const desc = card.querySelector('p')?.textContent || '';
          results.push({ title, desc });
        }
      });
      
      if (results.length > 0) {
        dashSearchResults.innerHTML = results.map(r => 
          `<div style="padding:var(--space-3) var(--space-4); border-bottom:1px solid var(--color-gray-100); cursor:pointer;" 
                onclick="document.querySelector('[data-tab=tab-saved]')?.click(); this.closest('.dashboard-search-results').classList.remove('active')">
             <strong>${r.title}</strong>
             <div style="font-size:12px; color:var(--color-gray-500);">${r.desc}</div>
           </div>`
        ).join('');
        dashSearchResults.classList.add('active');
      } else {
        dashSearchResults.innerHTML = `<div style="padding:var(--space-4); text-align:center; color:var(--color-gray-500); font-size:14px;">No matching schemes found</div>`;
        dashSearchResults.classList.add('active');
      }
    }
    
    dashSearchBtn.addEventListener('click', performDashSearch);
    dashSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') performDashSearch();
    });
    
    // Close search results on click outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#dashSearchContainer')) {
        dashSearchResults.classList.remove('active');
      }
    });
  }
}
