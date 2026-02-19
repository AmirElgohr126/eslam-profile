
import React from 'react';
import { Scale, Gavel, Briefcase, FileText, Award, ShieldCheck, Users } from 'lucide-react';
import { EducationItem, ExperienceItem, Skill, Stat } from './types';

export const PERSONAL_INFO = {
  name: "إسلام ناجي نعمان الجحر",
  title: "محامي ابتدائي مقيد بنقابة المحامين",
  location: "دمياط – مصر",
  phone: "01029167259",
  whatsapp: "201029167259", // رقم الواتساب بكود مصر (20) بدون +
  email: "eslamelghour@gmail.com",
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "ليسانس حقوق",
    institution: "كلية الحقوق – جامعة دمياط",
    years: "2018 – 2022",
  },
  {
    degree: "دبلومة القانون الخاص",
    institution: "جامعة دمياط",
    years: "2023 – 2024",
  },
  {
    degree: "دبلومة القانون العام",
    institution: "جامعة دمياط",
    years: "2024 – 2025",
  },
  {
    degree: "ماجستير في القانون العام والخاص",
    institution: "جامعة دمياط",
    years: "2022 – 2025",
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "مزاولة مهنة المحاماة",
    period: "2022 - الآن",
    icon: <Gavel className="w-8 h-8 text-gold" />,
    description: [
      "تولي ومتابعة القضايا العمالية، المدنية، التجارية والجنائية.",
      "الترافع أمام المحاكم بمختلف درجاتها الابتدائية.",
      "إعداد وصياغة المذكرات القانونية والدفوع.",
      "صياغة ومراجعة العقود والاتفاقيات التجارية والقانونية."
    ]
  },
  {
    role: "صياغة المذكرات والبحوث",
    period: "خبرة تراكمية",
    icon: <FileText className="w-8 h-8 text-gold" />,
    description: [
      "إعداد المذكرات الجوابية والافتتاحية في القضايا المعقدة.",
      "البحث القانوني المعمق في أحكام محكمة النقض.",
      "متابعة مستجدات التشريعات والقوانين المصرية."
    ]
  },
  {
    role: "الاستشارات القانونية",
    period: "خبرة عملية",
    icon: <ShieldCheck className="w-8 h-8 text-gold" />,
    description: [
      "تقديم استشارات قانونية متخصصة للأفراد والشركات.",
      "تمثيل الموكلين في إجراءات التصالح والتفاوض.",
      "متابعة إجراءات التقاضي في كافة الدوائر الحكومية."
    ]
  }
];

export const SKILLS_DATA: Skill[] = [
  { name: "البحث القانوني" },
  { name: "صياغة المذكرات" },
  { name: "إعداد العقود" },
  { name: "الإجراءات القضائية" },
  { name: "الترافع" },
  { name: "مهارات الحاسب الآلي" },
  { name: "شهادة التحول الرقمي" },
];

export const STATS_DATA: Stat[] = [
  { label: "قضية ناجحة", value: "150+" },
  { label: "سنوات خبرة", value: "3+" },
  { label: "عميل راضٍ", value: "200+" },
  { label: "استشارة قانونية", value: "500+" },
];
