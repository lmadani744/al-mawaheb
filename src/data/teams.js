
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
            year: '2010',
          },
          {
            name: 'عمر بنعيسى',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2010',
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
            year: '2010',
          },
          {
            name: 'محمد الزكري',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2010',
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
            year: '2010',
          },
          {
            name: 'أيوب أزروال',
            number: 8,
            photo: '/teams/default-player.png',
            year: '2010',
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
            year: '2010',
          },
          {
            name: 'ابراهيم الوعفي',
            number: 2,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'أيمن الوعفي',
            number: 3,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'محمد العوفي',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'محمد علي الوشكي',
            number: 5,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'يوسف بريبر',
            number: 6,
            photo: '/teams/default-player.png',
            year: '2010',
          },
          {
            name: 'ابراهيم الشريب',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2010',
          },
        ],
      },
      // {
      //   id: 'cat1-team3',
      //   name: 'الفريق الثالث',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
      // {
      //   id: 'cat1-team4',
      //   name: 'الفريق الرابع',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
      // {
      //   id: 'cat1-team5',
      //   name: 'الفريق الخامس',
      //   logo: '/teams/default-team.png',
      // coach: {
      //   name: 'ريان الزواق',
      //   photo: '/teams/default-player.png',
      //         },
      //   players: [],
      // },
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
        logo: '/teams/default-team.png',
        coach: {
        name: 'الغرباوي',
        photo: '/teams/default-player.png',
              },
        players: [
          {
            name: 'محمد الغرباوي',
            number: 1,
            photo: '/teams/default-player.png',
            year: '2010',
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
            year: '2010',
          },
          {
            name: 'أدم بنعبورة',
            number: 4,
            photo: '/teams/default-player.png',
            year: '2010',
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
            year: '2010',
          },
          {
            name: 'عدنان الزوجال',
            number: 7,
            photo: '/teams/default-player.png',
            year: '2010',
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
      // {
      //   id: 'cat2-team3',
      //   name: 'الفريق الثالث',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
      // {
      //   id: 'cat2-team4',
      //   name: 'الفريق الرابع',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
      // {
      //   id: 'cat2-team5',
      //   name: 'الفريق الخامس',
      //   logo: '/teams/default-team.png',
      //   players: [],
      // },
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
