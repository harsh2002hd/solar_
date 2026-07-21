import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "about": "About",
        "services": "Services",
        "projects": "Projects",
        "reviews": "Reviews",
        "contact": "Contact",
        "careers": "Careers",
        "getQuote": "Get Free Quote"
      },
      "hero": {
        "badge": "Government Approved Solar EPC Company | Kota, Rajasthan",
        "title1": "Trusted Solar Panel",
        "title2": "Installation Company in Kota, Rajasthan",
        "desc": "Khushi Solar Panel is a government-approved solar EPC company providing rooftop solar installation, commercial solar systems, agricultural solar pumps, and complete PM Surya Ghar subsidy assistance across Rajasthan.",
        "quoteBtn": "Get Free Quote",
        "callBtn": "Call Now",
        "waBtn": "WhatsApp Us",
        "highlight1": "Free Site Survey",
        "highlight2": "Government Subsidy Assistance",
        "highlight3": "Professional Installation"
      },
      "about": {
        "title1": "Welcome to",
        "title2": "Khushi Solar Panel",
        "p1": "Khushi Solar Panel is a government-approved solar EPC company based in Kota, Rajasthan. Although we are a young company, our team is committed to delivering reliable, high-quality, and affordable solar energy solutions.",
        "p2": "We specialize in rooftop solar systems for residential, commercial, and industrial customers, along with agricultural solar pump installations. Every project is executed with a strong focus on safety, quality, and customer satisfaction.",
        "p3": "As the demand for clean energy grows, our vision is to become one of Rajasthan’s most trusted renewable energy companies by continuously improving our services and expanding into new clean energy solutions."
      },
      "mission": {
        "missionTitle": "Our Mission",
        "missionDesc": "To make solar energy simple, affordable, and accessible by providing reliable solar solutions backed by quality workmanship and excellent customer support.",
        "visionTitle": "Our Vision",
        "visionDesc": "To become one of Rajasthan’s most trusted solar EPC companies by delivering innovative, sustainable, and customer-focused renewable energy solutions."
      },
      "leadership": {
        "title1": "Our",
        "title2": "Leadership",
        "yogeshRole": "Founder & Managing Director",
        "yogeshDesc": "Leads the company’s business operations, customer relationships, and overall growth while ensuring high standards of service and customer satisfaction.",
        "rajRole": "Director – Projects",
        "rajDesc": "Oversees engineering, project planning, installation, quality control, and timely execution of solar projects."
      },
      "services": {
        "title1": "Our",
        "title2": "Services",
        "desc": "We offer a comprehensive range of solar energy solutions tailored to meet the diverse needs of our clients.",
        "resTitle": "Residential Rooftop Solar",
        "resDesc": "Customized rooftop solar solutions for homes under applicable government subsidy schemes.",
        "comTitle": "Commercial Rooftop Solar",
        "comDesc": "Solar systems for offices, shops, educational institutions, hospitals, hotels, and commercial buildings.",
        "indTitle": "Industrial Solar Solutions",
        "indDesc": "Reliable solar installations designed to help industries reduce long-term electricity costs.",
        "agrTitle": "Agricultural Solar Pump",
        "agrDesc": "Efficient solar-powered irrigation solutions for farmers to increase yield and save costs.",
        "learnMore": "Learn More"
      },
      "future": {
        "title1": "Growing With",
        "title2": "The Future",
        "desc": "As the world transitions to cleaner energy, we are preparing to introduce advanced solutions that will power the next generation of sustainable living.",
        "item1": "Battery Energy Storage Systems",
        "item2": "Hybrid Solar Solutions",
        "item3": "Annual Maintenance Contracts (AMC)",
        "item4": "EV Charging Solutions",
        "item5": "Large C&I Solar Projects"
      },
      "whyUs": {
        "title1": "Why Choose",
        "title2": "Us",
        "gov": "Government Approved",
        "govDesc": "Certified Solar EPC Company",
        "pro": "Professional Team",
        "proDesc": "Experienced engineers & installers",
        "high": "High-Quality Products",
        "highDesc": "Tier-1 panels and inverters",
        "cust": "Customized Solutions",
        "custDesc": "Tailored to your specific needs",
        "trans": "Transparent Pricing",
        "transDesc": "No hidden costs, clear ROI",
        "time": "Timely Completion",
        "timeDesc": "Projects delivered on schedule",
        "rel": "Reliable Support",
        "relDesc": "Dedicated after-sales service",
        "foc": "Customer-Focused",
        "focDesc": "Your satisfaction is our priority"
      },
      "pmSurya": {
        "title1": "PM Surya Ghar",
        "title2": "Muft Bijli Yojana",
        "desc": "Take advantage of the government subsidy scheme for residential rooftop solar. We provide end-to-end assistance to make your transition to solar seamless and hassle-free.",
        "step1": "Understanding the PM Surya Ghar Scheme",
        "step2": "Site assessment and capacity planning",
        "step3": "Solar system selection",
        "step4": "Documentation guidance",
        "step5": "Professional Installation",
        "step6": "Net-metering coordination",
        "step7": "Subsidy application support"
      },
      "projects": {
        "title1": "Featured",
        "title2": "Projects",
        "all": "All",
        "residential": "Residential",
        "commercial": "Commercial",
        "agricultural": "Agricultural",
        "loc": "Location",
        "cap": "Capacity",
        "date": "Completion Date"
      },
      "gallery": {
        "title1": "Our",
        "title2": "Gallery"
      },
      "reviews": {
        "title1": "What Our",
        "title2": "Customers Say",
        "exc": "Excellent",
        "based": "Based on 50+ reviews"
      },
      "contact": {
        "title1": "Get In",
        "title2": "Touch",
        "info": "Contact Information",
        "office": "Our Office",
        "phone": "Phone Numbers",
        "email": "Email Address",
        "reqQuote": "Request a Free Quote",
        "yName": "Your Name",
        "yPhone": "Phone Number",
        "sReq": "Service Required",
        "msg": "Message (Optional)",
        "submit": "Submit Inquiry",
        "call": "Call Now",
        "wa": "WhatsApp"
      },
      "footer": {
        "desc": "A government-approved Solar EPC company dedicated to providing reliable, affordable, and high-quality solar solutions across Rajasthan.",
        "links": "Quick Links",
        "services": "Our Services",
        "contact": "Contact Us",
        "rights": "All rights reserved.",
        "privacy": "Privacy Policy",
        "terms": "Terms & Conditions"
      },
      "partners": {
        "title": "Authorized Installation Partner"
      },
      "careers": {
        "title1": "Join Our",
        "title2": "Team",
        "openings": "Current Openings",
        "noOpenings": "There are no openings currently. Please check back later or send us your resume for future opportunities."
      }
    }
  },
  hi: {
    translation: {
      "nav": {
        "home": "होम",
        "about": "हमारे बारे में",
        "services": "सेवाएं",
        "projects": "प्रोजेक्ट्स",
        "reviews": "समीक्षाएं",
        "contact": "संपर्क करें",
        "careers": "करियर",
        "getQuote": "मुफ्त कोटेशन प्राप्त करें"
      },
      "hero": {
        "badge": "सरकार द्वारा मान्यता प्राप्त सोलर EPC कंपनी | कोटा, राजस्थान",
        "title1": "भरोसेमंद सोलर पैनल",
        "title2": "इंस्टॉलेशन कंपनी कोटा, राजस्थान में",
        "desc": "ख़ुशी सोलर पैनल एक सरकार द्वारा मान्यता प्राप्त सोलर EPC कंपनी है जो पूरे राजस्थान में रूफटॉप सोलर इंस्टॉलेशन, कमर्शियल सोलर सिस्टम, कृषि सोलर पंप और पीएम सूर्य घर सब्सिडी की पूरी सहायता प्रदान करती है।",
        "quoteBtn": "मुफ्त कोटेशन प्राप्त करें",
        "callBtn": "अभी कॉल करें",
        "waBtn": "हमें WhatsApp करें",
        "highlight1": "मुफ्त साइट सर्वेक्षण",
        "highlight2": "सरकारी सब्सिडी सहायता",
        "highlight3": "पेशेवर स्थापना"
      },
      "about": {
        "title1": "खुशी सोलर पैनल में",
        "title2": "आपका स्वागत है",
        "p1": "ख़ुशी सोलर पैनल कोटा, राजस्थान में स्थित एक सरकार द्वारा मान्यता प्राप्त सोलर EPC कंपनी है। हालाँकि हम एक युवा कंपनी हैं, हमारी टीम भरोसेमंद, उच्च गुणवत्ता वाले और किफायती सौर ऊर्जा समाधान देने के लिए प्रतिबद्ध है।",
        "p2": "हम आवासीय, व्यावसायिक और औद्योगिक ग्राहकों के लिए रूफटॉप सोलर सिस्टम के साथ-साथ कृषि सोलर पंप स्थापना के विशेषज्ञ हैं। हर प्रोजेक्ट सुरक्षा, गुणवत्ता और ग्राहकों की संतुष्टि पर विशेष ध्यान देकर पूरा किया जाता है।",
        "p3": "जैसे-जैसे स्वच्छ ऊर्जा की मांग बढ़ रही है, हमारा दृष्टिकोण अपनी सेवाओं में लगातार सुधार करके और नए स्वच्छ ऊर्जा समाधानों का विस्तार करके राजस्थान की सबसे भरोसेमंद नवीकरणीय ऊर्जा कंपनियों में से एक बनना है।"
      },
      "mission": {
        "missionTitle": "हमारा मिशन",
        "missionDesc": "गुणवत्तापूर्ण काम और बेहतरीन ग्राहक सहायता द्वारा समर्थित भरोसेमंद सौर समाधान प्रदान करके सौर ऊर्जा को सरल, किफायती और सुलभ बनाना।",
        "visionTitle": "हमारा दृष्टिकोण",
        "visionDesc": "अभिनव, टिकाऊ और ग्राहक-केंद्रित नवीकरणीय ऊर्जा समाधान प्रदान करके राजस्थान की सबसे भरोसेमंद सोलर EPC कंपनियों में से एक बनना।"
      },
      "leadership": {
        "title1": "हमारा",
        "title2": "नेतृत्व",
        "yogeshRole": "संस्थापक और प्रबंध निदेशक",
        "yogeshDesc": "उच्च स्तर की सेवा और ग्राहकों की संतुष्टि सुनिश्चित करते हुए कंपनी के व्यापार संचालन, ग्राहक संबंधों और समग्र विकास का नेतृत्व करते हैं।",
        "rajRole": "निदेशक - प्रोजेक्ट्स",
        "rajDesc": "सौर परियोजनाओं की इंजीनियरिंग, योजना, स्थापना, गुणवत्ता नियंत्रण और समय पर पूरा होने की देखरेख करते हैं।"
      },
      "services": {
        "title1": "हमारी",
        "title2": "सेवाएं",
        "desc": "हम अपने ग्राहकों की विविध आवश्यकताओं को पूरा करने के लिए सौर ऊर्जा समाधानों की एक विस्तृत श्रृंखला प्रदान करते हैं।",
        "resTitle": "आवासीय रूफटॉप सोलर",
        "resDesc": "लागू सरकारी सब्सिडी योजनाओं के तहत घरों के लिए अनुकूलित रूफटॉप सौर समाधान।",
        "comTitle": "व्यावसायिक रूफटॉप सोलर",
        "comDesc": "कार्यालयों, दुकानों, शैक्षणिक संस्थानों, अस्पतालों, होटलों और व्यावसायिक इमारतों के लिए सौर प्रणाली।",
        "indTitle": "औद्योगिक सोलर समाधान",
        "indDesc": "उद्योगों को दीर्घकालिक बिजली लागत कम करने में मदद करने के लिए डिज़ाइन किए गए विश्वसनीय सौर इंस्टॉलेशन।",
        "agrTitle": "कृषि सोलर पंप",
        "agrDesc": "किसानों की उपज बढ़ाने और लागत बचाने के लिए कुशल सौर-संचालित सिंचाई समाधान।",
        "learnMore": "और जानें"
      },
      "future": {
        "title1": "भविष्य के साथ",
        "title2": "बढ़ते कदम",
        "desc": "जैसे-जैसे दुनिया स्वच्छ ऊर्जा की ओर बढ़ रही है, हम उन्नत समाधान पेश करने की तैयारी कर रहे हैं जो स्थायी जीवन की अगली पीढ़ी को शक्ति प्रदान करेंगे।",
        "item1": "बैटरी एनर्जी स्टोरेज सिस्टम",
        "item2": "हाइब्रिड सोलर समाधान",
        "item3": "वार्षिक रखरखाव अनुबंध (AMC)",
        "item4": "EV चार्जिंग समाधान",
        "item5": "बड़े C&I सौर प्रोजेक्ट्स"
      },
      "whyUs": {
        "title1": "हमें क्यों",
        "title2": "चुनें",
        "gov": "सरकार द्वारा मान्यता प्राप्त",
        "govDesc": "प्रमाणित सोलर EPC कंपनी",
        "pro": "पेशेवर टीम",
        "proDesc": "अनुभवी इंजीनियर और इंस्टॉलर",
        "high": "उच्च गुणवत्ता वाले उत्पाद",
        "highDesc": "टियर-1 पैनल और इन्वर्टर",
        "cust": "अनुकूलित समाधान",
        "custDesc": "आपकी विशिष्ट आवश्यकताओं के अनुरूप",
        "trans": "पारदर्शी मूल्य निर्धारण",
        "transDesc": "कोई छिपी हुई लागत नहीं",
        "time": "समय पर काम पूरा",
        "timeDesc": "परियोजनाएं समय पर दी गईं",
        "rel": "विश्वसनीय समर्थन",
        "relDesc": "समर्पित बिक्री के बाद की सेवा",
        "foc": "ग्राहक केंद्रित",
        "focDesc": "आपकी संतुष्टि हमारी प्राथमिकता है"
      },
      "pmSurya": {
        "title1": "पीएम सूर्य घर",
        "title2": "मुफ्त बिजली योजना",
        "desc": "आवासीय रूफटॉप सोलर के लिए सरकारी सब्सिडी योजना का लाभ उठाएं। हम आपके सोलर में परिवर्तन को सहज बनाने के लिए शुरू से अंत तक सहायता प्रदान करते हैं।",
        "step1": "पीएम सूर्य घर योजना को समझना",
        "step2": "साइट का मूल्यांकन और क्षमता योजना",
        "step3": "सोलर सिस्टम का चयन",
        "step4": "दस्तावेज़ीकरण मार्गदर्शन",
        "step5": "पेशेवर स्थापना",
        "step6": "नेट-मीटरिंग समन्वय",
        "step7": "सब्सिडी आवेदन समर्थन"
      },
      "projects": {
        "title1": "प्रमुख",
        "title2": "प्रोजेक्ट्स",
        "all": "सभी",
        "residential": "आवासीय",
        "commercial": "व्यावसायिक",
        "agricultural": "कृषि",
        "loc": "स्थान",
        "cap": "क्षमता",
        "date": "पूरा होने की तिथि"
      },
      "gallery": {
        "title1": "हमारी",
        "title2": "गैलरी"
      },
      "reviews": {
        "title1": "हमारे ग्राहक",
        "title2": "क्या कहते हैं",
        "exc": "उत्कृष्ट",
        "based": "50+ समीक्षाओं के आधार पर"
      },
      "contact": {
        "title1": "हमसे",
        "title2": "संपर्क करें",
        "info": "संपर्क जानकारी",
        "office": "हमारा कार्यालय",
        "phone": "फोन नंबर",
        "email": "ईमेल पता",
        "reqQuote": "मुफ्त कोटेशन का अनुरोध करें",
        "yName": "आपका नाम",
        "yPhone": "फ़ोन नंबर",
        "sReq": "आवश्यक सेवा",
        "msg": "संदेश (वैकल्पिक)",
        "submit": "पूछताछ सबमिट करें",
        "call": "अभी कॉल करें",
        "wa": "WhatsApp करें"
      },
      "footer": {
        "desc": "राजस्थान भर में विश्वसनीय, किफायती और उच्च गुणवत्ता वाले सौर समाधान प्रदान करने के लिए समर्पित एक सरकार द्वारा मान्यता प्राप्त सोलर EPC कंपनी।",
        "links": "त्वरित लिंक",
        "services": "हमारी सेवाएं",
        "contact": "संपर्क करें",
        "rights": "सर्वाधिकार सुरक्षित।",
        "privacy": "गोपनीयता नीति",
        "terms": "नियम और शर्तें"
      },
      "partners": {
        "title": "अधिकृत इंस्टालेशन पार्टनर"
      },
      "careers": {
        "title1": "हमारी टीम में",
        "title2": "शामिल हों",
        "openings": "वर्तमान रिक्तियां",
        "noOpenings": "वर्तमान में कोई रिक्तियां नहीं हैं। कृपया बाद में देखें या भविष्य के अवसरों के लिए हमें अपना बायोडाटा भेजें।"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
