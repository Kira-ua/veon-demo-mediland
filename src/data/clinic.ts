// Facts for the homepage. Source: veon/client.json (fact ids in comments). Nothing here is invented.

export const FUTURE = "Розділ у розробці";

// company.contacts.phones[0], C-006
export const mainPhone = {
  display: "044 355-55-31",
  full: "+38 (044) 355-55-31",
  tel: "tel:+380443555531",
};

// company.contacts.messengers[0]
export const viber = { href: "viber://chat?number=%2B380670093464", display: "+380 67 009 34 64" };

// company.contacts.emails[0]
export const email = { href: "mailto:info@mediland.ua", display: "info@mediland.ua" };

// company.contacts.phones[1..5]; the labels are the places where the numbers stand on the current site.
export const otherPhones: { display: string; tel?: string; note?: string }[] = [
  { display: "+38 (067) 333-25-78", tel: "tel:+380673332578", note: "запис на прийом" },
  { display: "+38 (095) 365-00-04", tel: "tel:+380953650004", note: "контакт-центр" },
  { display: "+38 (050) 496-52-01", tel: "tel:+380504965201" },
  { display: "+38 (050) 184-04-98", tel: "tel:+380501840498" },
  { display: "2103", note: "короткий номер" },
];

// C-004
export const address = {
  street: "вул. Ростиславська (Маршала Рибалка), 11-Б",
  short: "вул. Ростиславська, 11-Б",
  city: "Київ",
  metro: "м. Лук'янівська / КПІ",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Київ, вул. Ростиславська, 11-Б, Mediland"),
};

// C-006. Hours as numbers for the Doba scale; the scale text is generated only from these.
export const hours = {
  contactCenter: { from: 8, to: 20, label: "щодня 08:00–20:00" },
  polyclinic: { weekdays: { from: 9, to: 18 }, saturday: { from: 9, to: 16 }, label: "пн–пт 9:00–18:00, сб 9:00–16:00" },
  inpatient: { from: 0, to: 24, label: "цілодобово" },
};

// socials (status: confirmed)
export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/mediland.ua/" },
  { name: "Facebook", href: "https://www.facebook.com/mediland.ua" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UC1oB7tEsmNUNPJMC5lsC5dw" },
];

// C-002
export const licence = "Ліцензія МОЗ України АЕ №638087";
export const legalName = "ПП «СИГМА»";

// products_services[0] + products_services[2]; grouped by the first letter (Ukrainian alphabet order).
export const directions = [
  "Алергологія", "Ангіохірургія", "Гастроентерологія", "Гінекологія", "Дерматологія", "Ендокринологія",
  "Інфекціологія", "Кардіологія", "Мамологія", "Неврологія", "Онкологія", "Ортопедія та травматологія",
  "Отоларингологія", "Офтальмологія", "Педіатрія", "Проктологія", "Пульмонологія", "Ревматологія",
  "Реконструктивна хірургія кисті", "Урологія", "Флебологія", "Хірургія",
];
export const checkups = "Чек-апи та пакети послуг";

// business_lines, products_services, C-005
export interface Route {
  id: string;
  title: string;
  lead: string;
  items: string[];
  note?: string;
  future: string;
  viberFirst?: boolean;
}
export const routes: Route[] = [
  {
    id: "konsultatsiia",
    title: "Консультація лікаря",
    lead: "Поліклініка для дорослих і дітей: 22 напрями в одній будівлі.",
    items: ["Консультації спеціалістів", "Терапія та сімейна медицина", "Педіатрія", "Онлайн-консультації"],
    future: "Лікарі",
  },
  {
    id: "diagnostyka",
    title: "Діагностика",
    lead: "Центр діагностики в тій самій будівлі, що й поліклініка.",
    items: ["МРТ і КТ", "УЗД, рентген, мамографія", "Ендоскопія: гастро- та колоноскопія", "Лабораторія", "Полісомнографія"],
    note: "Графік діагностики уточнюйте в контакт-центрі.",
    future: "Діагностика",
  },
  {
    id: "operatsiia",
    title: "Операція і стаціонар",
    lead: "Операційні, реанімація і стаціонар в одній будівлі.",
    items: ["Хірургічний стаціонар", "Операційні", "Інтенсивна терапія (реанімація)", "Денний стаціонар"],
    future: "Хірургія і стаціонар",
  },
  {
    id: "dytyni",
    title: "Дитині",
    lead: "Дітей приймають у поліклініці, а якщо потрібне лікування, є дитяче відділення стаціонару.",
    items: ["Педіатрія", "Консультації спеціалістів для дітей", "Дитяче відділення стаціонару"],
    future: "Педіатрія",
  },
  {
    id: "onkolohiia",
    title: "Онкологія",
    lead: "Операція, хіміотерапія і рішення консиліуму в одному місці.",
    items: ["Онкохірургія", "Хіміотерапія, окремий зал", "Онкоконсиліум"],
    future: "Онкологія",
  },
  {
    id: "estetyka",
    title: "Естетика і пластика",
    lead: "Центр медичної естетики і дерматології та пластична хірургія.",
    items: ["Косметологія і дерматологія", "Пластична хірургія", "Пересадка волосся", "Трихологія"],
    future: "Естетична медицина",
    viberFirst: true,
  },
];
