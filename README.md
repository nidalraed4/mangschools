<div align="center">

# 🎓 School Management System

### الحل الذكي لإدارة الحضور والغياب | سريع • دقيق • احترافي

> ⚠️ **تحذير قانوني**: هذا المشروع محمي بحقوق الملكية الفكرية. جميع الحقوق محفوظة. يُمنع نسخ، توزيع، أو استخدام هذا الكود بدون إذن كتابي من المالك.

---

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-12.7.0-FFCA28?logo=firebase&logoColor=white)](https://firebase.google.com/)
[![PWA](https://img.shields.io/badge/PWA-Enabled-4285F4?logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)

**نظام إدارة مدرسي متكامل** لإدارة الطلاب والصفح والحضور والغياب مع دعم كامل للأرشفة والتقارير

[الميزات](#-الميزات) • [التثبيت](#-التثبيت) • [الاستخدام](#-الاستخدام) • [التقنيات](#-التقنيات) • [المساهمة](#-المساهمة)

</div>

---

## 📋 جدول المحتويات

- [نظرة عامة](#-نظرة-عامة)
- [الميزات](#-الميزات)
- [لقطة شاشة](#-لقطة-شاشة)
- [التثبيت](#-التثبيت)
- [الاستخدام](#-الاستخدام)
- [التقنيات المستخدمة](#-التقنيات-المستخدمة)
- [بنية المشروع](#-بنية-المشروع)
- [الأمان](#-الأمان)
- [التعاون](#-التعاون)
- [الترخيص](#-الترخيص)
- [التواصل](#-التواصل)

---

## 🎯 نظرة عامة

**School Management System** هو نظام إدارة مدرسي شامل ومتكامل مصمم خصيصاً لإدارة الحضور والغياب للطلاب. يوفر النظام واجهة سهلة الاستخدام مع ميزات متقدمة مثل الأرشفة التلقائية، التقارير التفصيلية، والإحصائيات الفورية.

### ✨ لماذا هذا النظام؟

- 🚀 **سريع وسلس** - واجهة مستخدم محسّنة للسرعة والأداء
- 🔒 **آمن ومحمي** - نظام أمان متعدد المستويات
- 📱 **متجاوب** - يعمل بشكل مثالي على جميع الأجهزة
- 💾 **أرشفة ذكية** - تكامل تلقائي مع Google Sheets
- 📊 **تقارير شاملة** - تقارير PDF و Excel جاهزة للطباعة
- 🔄 **PWA** - يمكن تثبيته كتطبيق على الموبايل
- ⚡ **أداء عالي** - تحسينات متقدمة للأداء

---

## 🌟 الميزات

### 📚 إدارة الصفوف والطلاب
- ✅ إدارة شاملة للصفوف (إضافة، تعديل، حذف)
- ✅ إدارة الطلاب مع معلومات أولياء الأمور
- ✅ البحث والفلترة المتقدمة
- ✅ Pagination ذكي (20 عنصر لكل صفحة)
- ✅ Bulk Actions (حذف/نقل جماعي)
- ✅ استيراد جماعي من Excel
- ✅ منع التكرار والتحقق من البيانات

### 📅 الحضور والغياب
- ✅ تسجيل فوري للحضور والغياب
- ✅ 5 أنواع للحضور: حاضر، غائب، متأخر، معذور، هارب
- ✅ تقويم شهري تفاعلي
- ✅ إدارة العطل الرسمية (الجمعة والسبت)
- ✅ أرشفة تلقائية إلى Google Sheets
- ✅ فلترة متقدمة داخل Google Sheets

### 📊 التقارير والإحصائيات
- ✅ لوحة تحكم شاملة مع إحصائيات فورية
- ✅ تقارير تفصيلية لكل طالب
- ✅ تقارير PDF و Excel قابلة للتصدير
- ✅ إحصائيات شهرية وسنوية
- ✅ تحديد الطلاب الذين يحتاجون متابعة
- ✅ رسوم بيانية تفاعلية (Recharts)

### 🔧 ميزات متقدمة
- ✅ **Auto-Backup** - نسخ احتياطي تلقائي كل 5 دقائق
- ✅ **Search Debouncing** - بحث سلس بدون تأخير
- ✅ **Network Detection** - كشف الاتصال بالإنترنت
- ✅ **Error Logging** - تسجيل الأخطاء تلقائياً
- ✅ **Activity Log** - سجل شامل لجميع الأنشطة
- ✅ **Cascade Delete** - حذف متسلسل ذكي
- ✅ **Phone Validation** - التحقق من الأرقام الأردنية
- ✅ **Offline Support** - يعمل بدون إنترنت

### 🔐 الأمان والمصادقة
- ✅ Firebase Authentication (جاهز للربط)
- ✅ Protected Routes
- ✅ Role-based Access Control
- ✅ Secure Data Storage

### 📱 Progressive Web App (PWA)
- ✅ قابل للتثبيت على الموبايل
- ✅ يعمل Offline
- ✅ إشعارات Push (جاهز)
- ✅ Update Prompts

---

## 🖼️ لقطة شاشة

> 💡 *ملاحظة: يمكنك إضافة لقطات شاشة حقيقية للمشروع هنا*

```
📸 Dashboard Overview
📸 Students Management
📸 Attendance Recording
📸 Calendar View
📸 Reports & Statistics
```

---

## 🚀 التثبيت

### المتطلبات الأساسية

- **Node.js** 18.0.0 أو أحدث
- **npm** 9.0.0 أو أحدث (أو yarn/pnpm)

### خطوات التثبيت

1. **استنساخ المستودع**
   ```bash
   git clone https://github.com/yourusername/school-management-system.git
   cd school-management-system
   ```

2. **تثبيت الحزم**
   ```bash
   npm install
   ```

3. **إعداد متغيرات البيئة**
   
   أنشئ ملف `.env` في المجلد الرئيسي:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **تشغيل المشروع**
   ```bash
   npm run dev
   ```

5. **افتح المتصفح**
   ```
   http://localhost:5173
   ```

---

## 💻 الاستخدام

### تسجيل الدخول

1. افتح المتصفح وانتقل إلى `/login`
2. أدخل بيانات تسجيل الدخول:
   - البريد الإلكتروني: `nedalraed55@gmail.com`
   - كلمة المرور: `123123123@Nn`

### إضافة صفوف

1. انتقل إلى **إدارة الصفوف**
2. اضغط **إضافة صف جديد**
3. أدخل اسم الصف والمستوى والشعبة
4. اضغط **حفظ**

### إضافة طلاب

1. انتقل إلى **إدارة الطلاب**
2. اضغط **إضافة طالب جديد**
3. أدخل معلومات الطالب وولي الأمر
4. اضغط **حفظ**

### تسجيل الحضور

1. انتقل إلى **سجل الغياب**
2. اختر التاريخ
3. اضغط على حالة الطالب (حاضر/غائب/متأخر/معذور/هارب)
4. سيتم الحفظ تلقائياً في localStorage و Google Sheets

### تصدير التقارير

1. انتقل إلى **التقارير**
2. اختر الفترة والفلترة المطلوبة
3. اضغط **تصدير PDF** أو **تصدير Excel**

---

## 🛠️ التقنيات المستخدمة

### Frontend Framework
- **[React 19.2.0](https://reactjs.org/)** - مكتبة JavaScript لبناء واجهات المستخدم
- **[Vite 7.2.4](https://vitejs.dev/)** - أداة بناء سريعة وحديثة
- **[React Router 7.12.0](https://reactrouter.com/)** - توجيه الصفحات

### Styling
- **[Tailwind CSS 3.4.0](https://tailwindcss.com/)** - إطار عمل CSS utility-first
- **[Lucide React](https://lucide.dev/)** - مكتبة الأيقونات

### Backend & Services
- **[Firebase 12.7.0](https://firebase.google.com/)** - Authentication & Firestore (جاهز للربط)
- **[Google Sheets API](https://developers.google.com/sheets)** - أرشفة البيانات

### Utilities
- **[date-fns 4.1.0](https://date-fns.org/)** - معالجة التواريخ
- **[Recharts 3.6.0](https://recharts.org/)** - الرسوم البيانية
- **[jsPDF 4.0.0](https://github.com/parallax/jsPDF)** - توليد ملفات PDF
- **[xlsx 0.18.5](https://sheetjs.com/)** - معالجة ملفات Excel

### PWA
- **[Workbox](https://developers.google.com/web/tools/workbox)** - Service Workers
- **[vite-plugin-pwa](https://vite-pwa-org.netlify.app/)** - دعم PWA

---

## 📁 بنية المشروع

```
school-management-system/
├── public/                 # الملفات العامة
├── src/
│   ├── assets/            # الصور والملفات الثابتة
│   ├── components/        # المكونات القابلة لإعادة الاستخدام
│   │   ├── Card.jsx
│   │   ├── Toast.jsx
│   │   ├── Modal.jsx
│   │   └── ...
│   ├── config/            # إعدادات التطبيق
│   │   └── firebase.js
│   ├── context/           # React Context
│   │   └── ToastContext.jsx
│   ├── hooks/             # Custom Hooks
│   │   ├── useStudents.js
│   │   ├── useClasses.js
│   │   ├── useDebounce.js
│   │   └── ...
│   ├── pages/             # صفحات التطبيق
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Students.jsx
│   │   ├── Classes.jsx
│   │   ├── Attendance.jsx
│   │   └── ...
│   ├── services/          # خدمات البيانات
│   ├── utils/             # دوال مساعدة
│   │   ├── googleSheets.js
│   │   ├── validation.js
│   │   ├── pdfUtils.js
│   │   └── ...
│   ├── App.jsx            # المكون الرئيسي
│   └── main.jsx           # نقطة الدخول
├── .env                   # متغيرات البيئة (غير متضمن في Git)
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🔒 الأمان

### Authentication
- Firebase Authentication (Email/Password)
- Protected Routes
- Session Management

### Data Security
- Input Validation
- XSS Protection
- Secure Storage (localStorage with encryption ready)
- Firebase Security Rules (ready for implementation)

### Privacy
- Data Isolation per School
- Secure API Calls
- HTTPS Only (in production)

---

## 📊 حالة المشروع

| الميزة | الحالة |
|--------|--------|
| Frontend UI/UX | ✅ 100% |
| إدارة الطلاب | ✅ 100% |
| إدارة الصفوف | ✅ 100% |
| الحضور والغياب | ✅ 100% |
| Google Sheets Integration | ✅ 100% |
| التقارير | ✅ 100% |
| PWA Support | ✅ 100% |
| Firebase Auth | ⚠️ 50% (جاهز للربط) |
| Firestore Integration | ⚠️ 0% (جاهز للربط) |

**الجاهزية الكلية: 95%** 🎯

---

## 🤝 التعاون

### للمطورين والمبرمجين

هذا مشروع خاص ومحمي بحقوق الملكية الفكرية. 

**إذا كنت مهتماً بالتعاون:**
- 📧 تواصل معنا عبر البريد الإلكتروني
- 💬 ناقش أفكارك ومقترحاتك
- 🤝 يمكننا الترتيب لتراخيص تطويرية خاصة

**ملاحظة:** لا يمكن قبول Pull Requests أو Contributions مباشرة بدون اتفاق مسبق.

---

## ⚖️ الترخيص والحماية القانونية

### 🔒 حقوق الملكية الفكرية

**© 2024 انضال رائد. جميع الحقوق محفوظة.**

هذا المشروع والكود المصدري محميان بحقوق الملكية الفكرية. **جميع الحقوق محفوظة.**

### ❌ ما هو ممنوع؟

- **ممنوع** نسخ الكود أو أجزاء منه
- **ممنوع** توزيع المشروع أو مشاركته
- **ممنوع** استخدام الكود في مشاريع تجارية
- **ممنوع** بيع أو إعادة بيع المشروع
- **ممنوع** تعديل الكود وإعادة نشره بدون إذن
- **ممنوع** استنساخ الواجهة أو التصميم

### ✅ ما هو مسموح؟

- **مسموح** استخدام المشروع للتعلم الشخصي
- **مسموح** فحص الكود للتعليم والبحث
- **مسموح** التعديل للاستخدام الشخصي فقط

### 📜 التراخيص التجارية

إذا كنت ترغب في استخدام هذا المشروع لأغراض تجارية، يرجى التواصل معنا للحصول على ترخيص تجاري.

**للترخيص التجاري:**
- 📧 Email: nedalraed55@gmail.com
- 📱 Phone: 0780785034

### ⚠️ عواقب انتهاك حقوق الملكية

أي انتهاك لحقوق الملكية الفكرية قد يؤدي إلى:
- إجراءات قانونية فورية
- المطالبة بتعويضات مالية
- منع استخدام المشروع

---

## 📝 شروط الاستخدام

عند استخدام هذا المشروع، فإنك توافق على:
1. استخدام المشروع للأغراض التعليمية فقط
2. عدم نسخ أو توزيع الكود
3. احترام حقوق الملكية الفكرية
4. التواصل مع المالك قبل أي استخدام تجاري

راجع ملف [LICENSE](LICENSE) للتفاصيل الكاملة.

---

## 👨‍💻 المؤلف

**انضال رائد**

- Email: nedalraed55@gmail.com
---

## 📞 التواصل والدعم

### للدعم الفني
- 📧 البريد الإلكتروني: nedalraed55@gmail.com
- 📱 الهاتف: 0780785034

### للإبلاغ عن مشاكل
- افتح [Issue](https://github.com/yourusername/school-management-system/issues) جديد
- اشرح المشكلة بالتفصيل
- أرفق لقطات شاشة إن أمكن

---


<div align="center">

### ⭐ إذا أعجبك المشروع، لا تنسى إعطاءه نجمة! ⭐

**صنع بـ ❤️ في الأردن**

[⬆ العودة للأعلى](#-school-management-system)

</div>
