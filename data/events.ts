import type { EventItem } from "@/lib/types";

// Rows with isTest are samples; their dates are not real.
export const seedEvents: EventItem[] = [
  {
    slug: "test-raktdan-shivir-omerga", title: "TEST: रक्तदान शिविर, उमरगा", date: "2027-01-17", time: "10:00",
    place: "TEST स्थान, उमरगा", taluka: "omerga", summary: "नमूना आयोजन: रक्तदान शिविर की जानकारी यहाँ दिखेगी।",
    contactIds: ["kunal_ladda", "raman_mundada"], isTest: true,
  },
  // Real. Jyeshtha Shukla Navami, checked for Dharashiv sunrise. Venue and programme are not announced yet.
  {
    slug: "mahesh-navami-2027", title: "महेश नवमी", date: "2027-06-12",
    summary: "माहेश्वरी समाज का उत्पत्ति दिवस। कार्यक्रम और स्थान की जानकारी जल्द घोषित होगी।",
  },
  {
    slug: "test-career-margdarshan-shivir", title: "TEST: करियर मार्गदर्शन शिविर", date: "2027-07-25", time: "11:00",
    place: "TEST स्थान, तुळजापूर", taluka: "tuljapur", summary: "नमूना आयोजन: विद्यार्थियों के लिए शिक्षा और करियर मार्गदर्शन।",
    contactIds: ["test_member_11"], isTest: true,
  },
  {
    slug: "test-deepavali-sneh-milan", title: "TEST: दीपावली स्नेह मिलन", date: "2027-11-21", time: "18:00",
    place: "TEST स्थान, धाराशिव", taluka: "dharashiv", summary: "नमूना आयोजन: परिवारों के साथ स्नेह मिलन।", isTest: true,
  },
  {
    slug: "test-box-cricket-spardha", title: "TEST: बॉक्स क्रिकेट स्पर्धा", date: "2027-12-12", time: "09:00",
    place: "TEST स्थान, कळंब", taluka: "kalamb", summary: "नमूना आयोजन: तालुका टीमों के बीच क्रिकेट स्पर्धा।",
    contactIds: ["test_member_13"], isTest: true,
  },
];
