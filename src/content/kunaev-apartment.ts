import type { Locale } from '../i18n';

export const kunaevApartmentSlug = 'nearby/kunaev-apartment';
export const kunaevApartmentMap = 'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent('Мемориальная музей-квартира Д.А. Кунаева, Тулебаева 119, Алматы');

interface MuseumGuide {
  name: string;
  title: string;
  description: string;
  nearby: string;
  address: string;
  mapLabel: string;
  highlightsHeading: string;
  highlights: string[];
  visitHeading: string;
  visit: string[];
  sourceLabel: string;
  source: string;
}

export const kunaevApartment: Record<Locale, MuseumGuide> = {
  kk: {
    name: 'Д. А. Қонаевтың мемориалдық пәтер-музейі',
    title: 'Қонаевтың пәтер-музейі, Алматы | Келушілерге',
    description: 'Алматыдағы Төлебаев көшесі, 119 мекенжайындағы Қонаевтың мемориалдық пәтері. Панфилов саябағынан қалай баруға және сапарды қалай жоспарлауға болады.',
    nearby: 'Панфилов саябағы маңында',
    address: 'Төлебаев көшесі, 119, Алматы',
    mapLabel: 'Мекенжайды картадан ашу',
    highlightsHeading: 'Пәтерде не көруге болады?',
    highlights: [
      'Дінмұхамед Қонаев тұрған пәтердегі жұмыс кабинеті, қонақ бөлмесі мен жеке заттары сақталған. Қонақ күткенде пайдаланылған ыдыс-аяқ пен жеке кітапхана музей экспозициясына енген.',
      'Пәтер-музей Қонаевтың туғанына 100 жыл толуына орай 2012 жылы келушілерге есігін ашты.',
    ],
    visitHeading: 'Саябақтан бару және сапарды жоспарлау',
    visit: [
      'Панфилов саябағынан оңтүстік-батысқа қарай Төлебаев пен Қарасай батыр көшелерінің қиылысына барыңыз. Картадан Төлебаев көшесіндегі 119-үйді таңдаңыз. 117-үйде Д. А. Қонаев музейінің бөлек экспозициясы орналасқан.',
      'Екі экспозицияны бір сапарда көргіңіз келсе, әрқайсысының жұмыс уақытын және билет шарттарын алдын ала нақтылаңыз. Пәтерге баспалдақсыз кіру қажет болса, оны да музейден сұраңыз.',
    ],
    sourceLabel: 'Алматы қаласы музейлер бірлестігінің ресми парақшасы',
    source: 'https://www.almatymuseums.kz/kz/vnutrennyaya-muzeya-kvartiry-kunaeva',
  },
  ru: {
    name: 'Мемориальная музей-квартира Д. А. Кунаева',
    title: 'Музей-квартира Кунаева в Алматы | Как посетить',
    description: 'Мемориальная квартира Кунаева в Алматы, ул. Тулебаева, 119. Что сохранилось в квартире, как дойти от парка Панфиловцев и что уточнить перед визитом.',
    nearby: 'Рядом с парком Панфиловцев',
    address: 'Алматы, улица Тулебаева, 119',
    mapLabel: 'Открыть адрес на карте',
    highlightsHeading: 'Что посмотреть в квартире',
    highlights: [
      'В квартире, где жил Динмухамед Кунаев, сохранились рабочий кабинет, гостиная и личные вещи. В экспозиции можно увидеть его домашнюю библиотеку и посуду, которой пользовались при приёме гостей.',
      'Квартиру открыли для посетителей в 2012 году, к столетию со дня рождения Кунаева.',
    ],
    visitHeading: 'Как дойти от парка и спланировать визит',
    visit: [
      'От парка Панфиловцев идите на юго-запад к пересечению улиц Тулебаева и Карасай батыра. Для квартиры выбирайте на карте дом 119 по Тулебаева. В доме 117 находится отдельная экспозиция музея Кунаева.',
      'Если хотите посетить обе экспозиции за один день, уточните часы работы и условия покупки билетов для каждой из них. Если вам нужен вход без ступеней, узнайте о нём у сотрудников музея заранее.',
    ],
    sourceLabel: 'Официальная страница Объединения музеев города Алматы',
    source: 'https://www.almatymuseums.kz/vnutrennyaya-muzeya-kvartiry-kunaeva',
  },
  en: {
    name: 'Kunaev Memorial Apartment Museum',
    title: 'Kunaev Memorial Apartment Museum, Almaty | Visit',
    description: 'Visit Kunaev’s preserved apartment at 119 Tulebayev Street in Almaty. See what’s inside, how to walk from Panfilov Park and which address to use.',
    nearby: 'Near Panfilov Park',
    address: '119 Tulebayev Street, Almaty',
    mapLabel: 'Open the address in Google Maps',
    highlightsHeading: 'Inside the apartment',
    highlights: [
      'Dinmukhamed Kunaev’s former home preserves his study, living room and personal belongings. The displays include his private library and tableware used when receiving guests.',
      'The apartment opened to visitors in 2012, the year of Kunaev’s 100th birthday.',
    ],
    visitHeading: 'Walking from Panfilov Park and planning your visit',
    visit: [
      'From Panfilov Park, head southwest toward the intersection of Tulebayev and Karasay Batyr streets. Use number 119 for the apartment. Number 117 is the separate D. A. Kunaev Museum exhibition.',
      'If you plan to see both exhibits on the same day, confirm the opening hours and ticket terms for each. Ask the museum about step-free entry in advance if you need it.',
    ],
    sourceLabel: 'Official Almaty Museums listing',
    source: 'https://www.almatymuseums.kz/en/vnutrennyaya-muzeya-kvartiry-kunaeva',
  },
};
