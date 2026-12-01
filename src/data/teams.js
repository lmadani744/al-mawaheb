
// ============================================================
// بيانات الفرق المشاركة — دوري المواهب
// 8 فرق لكل فئة
// ============================================================

export const MAX_TEAMS = 8

export const CATEGORIES_DATA = [
  // ==========================================================
  // الفئة الأولى: الأشبال (11 - 15 سنة)
  // ==========================================================
  {
    key: 'cat1',
    title: 'الفئة الأولى',
    age: '11 – 15',
    blurb: 'الأشبال',
    teams: [
      {
        id: 'chababsebtzinat',
        name: 'نادي شباب سبت الزينات',
        logo: '/teams/cat1/chabab-zinat.jpeg',
        coach: {
        name: 'ريان الزواق',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'أدم أزروال',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'عمر بنعيسى',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'داود بنعيسى',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'أبو بكر بونكاب',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'محمد الزكري',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'عبد الله دودوح',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'بلال العوفي',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2014',
          },
          {
            name: 'أيوب أزروال',
            number: 8,
            photo: '/teams/default-player.png',
            year: '2011',
          },
        ],
      },
      {
        id: 'chababcherarba',
        name: 'شباب الشراربة',
        logo: '/teams/default-team.png',
        coach: {
        name: 'هشام الشريب',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'أيوب الوعفي',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'ابراهيم الوعفي',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          {
            name: 'أيمن الوعفي',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'محمد العوفي',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2014',
          },
          {
            name: 'محمد علي الوشكي',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'يوسف بريبر',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          {
            name: 'ابراهيم الشريب',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2011',
          },
        ],
      },
      {
        id: 'chababkalaya',
        name: 'شباب قلعية',
        logo: '/teams/default-team.png',
        coach: {
        name: 'منتصر الغرباوي',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'محمد الطويل',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'محمد رابح',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'عادل رابح',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          {
            name: 'ابراهيم المقدم',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'الياس المقدم',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          {
            name: 'سليمان بليط',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'أكرم الدراز',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'محمد سعيد الأشهوب',
            number: 8,
            photo: '/teams/default-player.png',
            year: '2010',
          },
        ],
      },
      {
        id: 'chababkhereb',
        name: 'شباب الخرب',
        logo: '/teams/default-team.png',
      coach: {
        name: 'عبد الصمد الحجوجي',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'مراد العمارتي',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'علي عمران',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'سعد العسري',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'محمد بن مسعود',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'سي محمد العوفي',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          // {
          //   name: 'سليمان بليط',
          //   number: 6,
          //   photo: '/teams/default-player.png',
          //   year: '2012',
          // },
          // {
          //   name: 'أكرم الدراز',
          //   number: 7,
          //   photo: '/teams/default-player.png',
          //   year: '2010',
          // },
          // {
          //   name: 'محمد سعيد الأشهوب',
          //   number: 8,
          //   photo: '/teams/default-player.png',
          //   year: '2010',
          // },
        ],
      },
      {
        id: 'chababnhal',
        name: 'شباب النحل',
        logo: '/teams/default-team.png',
      coach: {
        name: 'البشير المعتصم',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'إلياس المعتصم',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'إسماعيل بضراوي',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'محمد كليطة',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'مهدي الشركي',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'محمد حدوا',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2011',
          },
          {
            name: 'إسماعيل العوفي',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2012',
          },
          {
            name: 'سليمان العوفي',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2013',
          },
          // {
          //   name: 'محمد سعيد الأشهوب',
          //   number: 8,
          //   photo: '/teams/default-player.png',
          //   year: '2010',
          // },
        ],
      },
      // {
      //   id: 'cat1-team6',
      //   name: 'الفريق السادس',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
      // {
      //   id: 'cat1-team7',
      //   name: 'الفريق السابع',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
      // {
      //   id: 'cat1-team8',
      //   name: 'الفريق الثامن',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
    ],
  },

  // ==========================================================
  // الفئة الثانية: الشباب (16 - 20 سنة)
  // ==========================================================
  {
    key: 'cat2',
    title: 'الفئة الثانية',
    age: '16 – 20',
    blurb: 'الشباب',
    teams: [
      {
        id: 'brotherhood',
        name: 'BrotherHood FC',
        logo: '/teams/cat2/brotherhood/brotherhood.jpeg',
        coach: {
        name: 'الغرباوي',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'محمد الغرباوي',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'منتصر الغرباوي',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'صلاح الدين المريحي',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'أدم بنعبورة',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'عثمان أيت درى',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'ياسر العسري',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'عدنان الزوجال',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2008',
          },
        ],
      },
      {
        id: 'chababcherarba',
        name: 'شباب الشراربة',
        logo: '/teams/default-team.png',
      coach: {
        name: 'هشام الشريب',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'أدم فرجاني',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'محمد الوعفي',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'حسام الدراوي',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'محمد بوعروق',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'أسامة الوعفي',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'هشام الشريب',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2010',
          },
        ],
      },
      {
        id: 'nojom',
        name: 'فريق النجوم',
        logo: '/teams/cat2/nojom/nojom.jpeg',
        coach: {
        name: 'سهيل الخضراوي',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'رضوان عروس',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'عبد الله الديب',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'يحيى أحجيج',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'موسى ركدو',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'رضا لحلو',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'عبد الله الهروس',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          // {
          //   name: 'عدنان الزوجال',
          //   number: 7,
          //   photo: '/teams/default-player.png',
          //   year: '2008',
          // },
        ],
      },
      {
        id: 'noujoumkalaya',
        name: 'نجوم قلعية',
        logo: '/teams/cat2/noujoumkalaya/noujoumkalaya.jpeg',
        coach: {
        name: 'عماد الطويل',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'الأمين الأشهوب',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'محمد المقدم',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'عبد السلام بنكاوي',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'بلال بنكاوي',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'حمزة أصوفي',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'عبد القادر بنكاوي',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'بدر الدين المزنود',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2008',
          },
        ],
      },
      {
        id: 'ajaxhakama',
        name: 'أجاكس حكامة',
        logo: '/teams/cat2/ajaxhakama/ajaxhakama.jpeg',
        coach: {
        name: 'يحيى أمطوط ',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'يحيى أمطوط ',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'سليمان ألبشا',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'سليمان دويب نجار',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2008',
          },
          {
            name: 'منصف أيت أحمد',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2007',
          },
          {
            name: 'بلال الخياط',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'محمد أمين زيدي',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2009',
          },
          {
            name: 'عبدالله البقالي',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2008',
          },
        ],
      },
      // {
      //   id: 'cat2-team6',
      //   name: 'الفريق السادس',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
      // {
      //   id: 'cat2-team7',
      //   name: 'الفريق السابع',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
      // {
      //   id: 'cat2-team8',
      //   name: 'الفريق الثامن',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
    ],
  },
]
