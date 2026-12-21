/* ===== تقييمات عملاء الحجاز لنقل العفش ===== */

var REAL = [];

var DEMO = [
  {
    name: "أحمد محمد - مدينة نصر",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvIUppWkHziufp7aZSWH9UM0m3wieMS8x_uPvzUWUGxdNnO01UFBPgFSc&s", fallbackImg: "assets/review-avatar-1.svg",
    stars: 5,
    text: "بصراحة شركة محترمة جداً، نقلت العفش من مدينة نصر للتجمع الخامس وكل حاجة وصلت سليمة. العمال محترمين والتغليف ممتاز والتزموا بالسعر المتفق عليه."
  },
  {
    name: "منى محمود - التجمع الخامس",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNt6hrQRd2_tvcx97I9IxN4JWCNm7dqyVDq35ZeeYzgyG4hDu45_CQcW0&s", fallbackImg: "assets/review-avatar-2.svg",
    stars: 5,
    text: "كنت قلقانة جداً على العفش والزجاج، لكن فريق الحجاز غلفوا كل حاجة كويس جداً وفكوا وركبوا الأثاث بمنتهى الاحترافية. تجربة ممتازة."
  },
  {
    name: "محمد إبراهيم - الهرم",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlwGSCzsDmw8qWT2dje--Fk2Hz5etrb_3PHwpA8SB_ZiyHEX6CIoh-NZY&s", fallbackImg: "assets/review-avatar-3.svg",
    stars: 5,
    text: "استخدمت معاهم ونش رفع العفش عشان ساكن في الدور السابع، والشغل كان سريع ومنظم ومفيش أي حاجة اتخدشت. السعر مناسب جداً."
  },
  {
    name: "سارة أحمد - الشيخ زايد",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbBDdSx5xG5_hWuaLdmVGDNHCqYN0lsBXfrUnyHB8C_Q59NISjWA02qBRQ&s", fallbackImg: "assets/review-avatar-4.svg",
    stars: 4,
    text: "شركة كويسة والعمال عندهم خبرة في التعامل مع الأثاث. حصل تأخير بسيط في الوصول لكن النقل والتغليف كانوا ممتازين والسعر زي ما اتفقنا."
  },
  {
    name: "محمود حسن - المعادي",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2OGMseoONlpogQ4PmaDvCizyrWekPWcZ-yxt6MFXyQ1sqKh9fmumDecgT&s", fallbackImg: "assets/review-avatar-5.svg",
    stars: 5,
    text: "من أفضل تجارب نقل العفش اللي جربتها. فريق كامل من النجارين والعمال وعربية مجهزة، خلصوا نقل الشقة في نفس اليوم من غير أي مشاكل."
  },
  {
    name: "أسماء خالد - أكتوبر",
    img: "assets/review-avatar-6.svg", fallbackImg: "assets/review-avatar-6.svg",
    stars: 5,
    text: "تعامل محترم من أول المكالمة لحد ما خلصوا النقل. اهتموا بالأجهزة الكهربائية والتحف والحاجات القابلة للكسر، وكل حاجة وصلت بحالتها."
  }
];

window.DREAM_REVIEWS = REAL.length ? REAL : DEMO;
window.DREAM_REVIEWS_IS_DEMO = !REAL.length;
