import type { EventItem } from "@/lib/types";

// Sample rows only. Dates are not real festival dates.
export const seedEvents: EventItem[] = [
  {
    slug: "test-raktdan-shivir-omerga", title: "TEST: रक्तदान शिविर, उमरगा", date: "2027-01-17", time: "10:00",
    place: "TEST स्थान, उमरगा", taluka: "omerga", summary: "नमूना आयोजन: रक्तदान शिविर की जानकारी यहाँ दिखेगी।",
    contactIds: ["kunal_ladda", "raman_mundada"], isTest: true,
  },
  {
    slug: "test-mahesh-navami-mahotsav", title: "TEST: महेश नवमी महोत्सव", date: "2027-03-14", endDate: "2027-03-15",
    place: "TEST स्थान, धाराशिव", taluka: "dharashiv", summary: "शोभायात्रा, रक्तदान शिविर और सम्मान समारोह।",
    description: "यह नमूना आयोजन है। असली तारीख, स्थान और कार्यक्रम संगठन से मिलने पर जोड़े जाएंगे।",
    contactIds: ["test_member_1"], isTest: true,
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
