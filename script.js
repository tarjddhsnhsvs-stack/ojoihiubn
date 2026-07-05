/* ============================================
   صيدلية أحمد فتحي - النسخة الاحترافية
   Ahmed Fathy Pharmacy - Professional Edition
   ============================================ */
(function () {
    'use strict';

    // ===== TRANSLATIONS =====
    const T = {
        ar: {
            pharmacyName: 'أحمد فتحي',
            morning: 'صباح الخير',
            evening: 'مساء الخير',
            searchPlaceholder: 'كيف يمكننا مساعدتك؟ ابحث عن منتج...',
            searchInProducts: 'البحث في المنتجات...',
            categories: 'تسوق حسب الأقسام',
            brands: 'تسوق حسب العلامة التجارية',
            viewAll: 'عرض الكل',
            addToCart: 'أضف للسلة',
            cart: 'سلة التسوق',
            cartEmpty: 'السلة فارغة',
            cartEmptyDesc: 'لم تضف أي منتجات بعد',
            total: 'الإجمالي',
            checkout: 'إتمام الشراء عبر واتساب',
            currency: 'ر.س',
            noProducts: 'لا توجد منتجات',
            noResults: 'لا توجد نتائج للبحث',
            sortDefault: 'الترتيب الافتراضي',
            sortPriceLow: 'السعر: الأقل أولاً',
            sortPriceHigh: 'السعر: الأعلى أولاً',
            sortName: 'الاسم',
            page: 'صفحة',
            prev: 'السابق',
            next: 'التالي',
            addedToCart: 'تمت الإضافة للسلة ✓',
            orderSuccess: 'تم إرسال الطلب بنجاح!',
            orderEmpty: 'السلة فارغة! أضف منتجات أولاً',
            delete: 'حذف',
            footerAbout: 'عن الصيدلية',
            footerAboutText: 'صيدلية أحمد فتحي - نقدم لكم أفضل المنتجات الصحية والتجميلية بأسعار تنافسية. نعمل من أجل صحتكم وسلامتكم على مدار الساعة.',
            footerContact: 'تواصل معنا',
            footerPhone: '0501234567',
            footerEmail: 'info@ahmadftahy.com',
            footerHours: '24/7 على مدار الساعة',
            footerLinks: 'روابط مهمة',
            footerLinkAbout: 'من نحن',
            footerLinkPolicy: 'سياسة الخصوصية',
            footerLinkTerms: 'الشروط والأحكام',
            footerLinkReturn: 'سياسة الإرجاع',
            footerCopyright: '© 2024 صيدلية أحمد فتحي. جميع الحقوق محفوظة.',
            products: 'منتج',
            // Categories
            catHairCare: 'العناية بالشعر',
            catMotherBaby: 'العناية بالأم والطفل',
            catSkinCare: 'العناية بالبشرة',
            catVitamins: 'الفيتامينات والمكملات',
            catDailyCare: 'منتجات العناية اليومية',
            // Subcategories
            subHairDye: 'الصبغات',
            subConditioner: 'بلسم ومسك',
            subShampoo: 'شامبو',
            subHairStyling: 'مصففات الشعر',
            subHairTreatment: 'معالجات الشعر',
            subBabyFood: 'طعام أطفال',
            subBabyMilk: 'حليب الأطفال',
            subDiapers: 'حفاضات',
            subBabyEssentials: 'مستلزمات الطفل',
            subMotherCare: 'العناية بالأم',
            subBodyCare: 'العناية بالجسم',
            subFaceCare: 'العناية بالوجه',
            subEyeCare: 'العناية بالعين',
            subSunProtection: 'الوقاية من الشمس',
            subSkinWhitening: 'تفتيح البشرة',
            subOmega: 'أوميجا وخلاصة الغذاء',
            subVitaminsByUse: 'فيتامينات حسب الاستعمال',
            subMultivitamins: 'فيتامينات متعددة',
            subMinerals: 'الأملاح والمعادن',
            subSpecialSupp: 'مكملات خاصة',
            subWomenCare: 'العناية بالمرأة',
            subOralCare: 'العناية بالفم والأسنان',
            subBodyFragrance: 'معطرات الجسم',
            subPersonalCare: 'العناية الشخصية',
            subHomeEssentials: 'مستلزمات المنزل',
            // Slider
            slide1Title: 'صيدلية أحمد فتحي',
            slide1Desc: 'نعمل من أجل صحتكم وسلامتكم على مدار الساعة',
            slide2Title: 'عروض العناية بالبشرة',
            slide2Desc: 'مجموعة متميزة من أفضل مستحضرات التجميل والعناية',
            slide3Title: 'أقوى منتجات الشعر',
            slide3Desc: 'شامبوهات ومغذيات لجميع أنواع الشعر بخصومات رائعة',
            slide4Title: 'كل ما يحتاجه طفلك',
            slide4Desc: 'منتجات لطيفة وآمنة لبشرة طفلك وشعره',
            slide5Title: 'فيتامينات ومكملات',
            slide5Desc: 'مكملات غذائية لدعم صحتك ونشاطك اليومي',
            slide6Title: 'عناية يومية متكاملة',
            slide6Desc: 'كل ما تحتاجه لروتينك اليومي بين يديك',
        },
        en: {
            pharmacyName: 'Ahmed Fathy',
            morning: 'Good Morning',
            evening: 'Good Evening',
            searchPlaceholder: 'How can we help? Search for a product...',
            searchInProducts: 'Search products...',
            categories: 'Shop by Category',
            brands: 'Shop by Brand',
            viewAll: 'View All',
            addToCart: 'Add to Cart',
            cart: 'Shopping Cart',
            cartEmpty: 'Cart is Empty',
            cartEmptyDesc: 'No products added yet',
            total: 'Total',
            checkout: 'Checkout via WhatsApp',
            currency: 'SAR',
            noProducts: 'No products found',
            noResults: 'No search results',
            sortDefault: 'Default Sort',
            sortPriceLow: 'Price: Low to High',
            sortPriceHigh: 'Price: High to Low',
            sortName: 'Name',
            page: 'Page',
            prev: 'Previous',
            next: 'Next',
            addedToCart: 'Added to Cart ✓',
            orderSuccess: 'Order sent successfully!',
            orderEmpty: 'Cart is empty! Add products first',
            delete: 'Remove',
            footerAbout: 'About Pharmacy',
            footerAboutText: 'Ahmed Fathy Pharmacy - We offer you the best health and beauty products at competitive prices. We work for your health and safety around the clock.',
            footerContact: 'Contact Us',
            footerPhone: '0501234567',
            footerEmail: 'info@ahmadftahy.com',
            footerHours: '24/7 Around the Clock',
            footerLinks: 'Quick Links',
            footerLinkAbout: 'About Us',
            footerLinkPolicy: 'Privacy Policy',
            footerLinkTerms: 'Terms & Conditions',
            footerLinkReturn: 'Return Policy',
            footerCopyright: '© 2024 Ahmed Fathy Pharmacy. All rights reserved.',
            products: 'Products',
            catHairCare: 'Hair Care',
            catMotherBaby: 'Mother & Baby',
            catSkinCare: 'Skin Care',
            catVitamins: 'Vitamins & Supplements',
            catDailyCare: 'Daily Care Products',
            subHairDye: 'Hair Dye',
            subConditioner: 'Conditioner',
            subShampoo: 'Shampoo',
            subHairStyling: 'Hair Styling',
            subHairTreatment: 'Hair Treatment',
            subBabyFood: 'Baby Food',
            subBabyMilk: 'Baby Milk',
            subDiapers: 'Diapers',
            subBabyEssentials: 'Baby Essentials',
            subMotherCare: 'Mother Care',
            subBodyCare: 'Body Care',
            subFaceCare: 'Face Care',
            subEyeCare: 'Eye Care',
            subSunProtection: 'Sun Protection',
            subSkinWhitening: 'Skin Whitening',
            subOmega: 'Omega & Extracts',
            subVitaminsByUse: 'Vitamins by Use',
            subMultivitamins: 'Multivitamins',
            subMinerals: 'Minerals & Salts',
            subSpecialSupp: 'Special Supplements',
            subWomenCare: 'Women Care',
            subOralCare: 'Oral & Dental Care',
            subBodyFragrance: 'Body Fragrances',
            subPersonalCare: 'Personal Care',
            subHomeEssentials: 'Home Essentials',
            slide1Title: 'Ahmed Fathy Pharmacy',
            slide1Desc: 'Working for your health & safety around the clock',
            slide2Title: 'Skincare Offers',
            slide2Desc: 'Premium collection of the best skincare products',
            slide3Title: 'Best Hair Products',
            slide3Desc: 'Shampoos & treatments for all hair types at great prices',
            slide4Title: 'Everything Your Baby Needs',
            slide4Desc: 'Gentle & safe products for your baby',
            slide5Title: 'Vitamins & Supplements',
            slide5Desc: 'Dietary supplements to support your daily health',
            slide6Title: 'Complete Daily Care',
            slide6Desc: 'Everything you need for your daily routine',
        }
    };

    // ===== APP STATE =====
    let lang = localStorage.getItem('pharmacy_lang') || 'ar';
    let cart = JSON.parse(localStorage.getItem('pharmacy_cart')) || [];
    let currentProductsData = [];
    let currentPage = 1;
    const PRODUCTS_PER_PAGE = 12;
    let currentSort = 'default';
    let currentProductSearch = '';

    function t(key) { return T[lang][key] || key; }

    // ===== PLACEHOLDER IMAGE GENERATOR =====
    function phImg(text, hue) {
        const displayText = text.length > 22 ? text.substring(0, 19) + '...' : text;
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'>
<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue},35%,96%)'/><stop offset='1' stop-color='hsl(${hue},45%,89%)'/></linearGradient></defs>
<rect width='300' height='300' fill='url(#g)'/>
<g transform='translate(150,115)' fill='hsl(${hue},40%,70%)' opacity='.3'><rect x='-18' y='-50' width='36' height='100' rx='10'/><rect x='-50' y='-18' width='100' height='36' rx='10'/></g>
<text x='150' y='215' font-family='Arial,sans-serif' font-size='15' fill='hsl(${hue},30%,45%)' text-anchor='middle' font-weight='700'>${displayText}</text>
<text x='150' y='245' font-family='Arial,sans-serif' font-size='12' fill='hsl(${hue},25%,60%)' text-anchor='middle'>Ahmed Fathy Pharmacy</text>
</svg>`;
        return 'data:image/svg+xml,' + encodeURIComponent(svg);
    }

    // ===== PRODUCT DATA =====
    // Existing products organized into new categories
    const existingProducts = {
        shampoo: [
            { id: 'sh001', name: 'DOVE Shampoo الزيوت المغذية', image: 'images4/ssj.jpg', price: 140 },
            { id: 'sh002', name: 'DOVE SHAMPOO الاصلاح المكثف', image: 'images4/images.jpg', price: 140 },
            { id: 'sh003', name: 'DOVE SHAMPOO بزيت الافوكادو', image: 'images4/ssaas.webp', price: 140 },
            { id: 'sh004', name: 'DOVE SHAMPOO ضد تساقط الشعر', image: 'images4/ssdds.jpg', price: 140 },
            { id: 'sh005', name: 'ELVIVE SHAMPOO للشعر التالف', image: 'images4/ssh.jpg', price: 185 },
            { id: 'sh006', name: 'ELVIVE SHAMPOO للشعر الفاقد الترطيب', image: 'images4/ssa.jpg', price: 185 },
            { id: 'sh007', name: 'ELVIVE SHAMPOO للشعر القابل للتساقط', image: 'images4/ssq.jpg', price: 185 },
            { id: 'sh008', name: 'ELVIVE SHAMPOO 200ML ترطيب', image: 'images4/SSSDD.webp', price: 95 },
            { id: 'sh009', name: 'ELVIVE SHAMPOO للشعر شديد الجفاف', image: 'images4/vvv.jpg', price: 185 },
            { id: 'sh010', name: 'ELVIVE CONDITIONER للشعر العادى', image: 'images4/ssw.jpg', price: 150 },
            { id: 'sh011', name: 'SPARKLE SHAMPOO للشعر العادي', image: 'images4/ssg.jpg', price: 100 },
            { id: 'sh012', name: 'SPARKLE SHAMPOO لشعر لامع', image: 'images4/ssr.jpg', price: 65 },
            { id: 'sh013', name: 'SPARKLE SHAMPOO للشعر الجاف', image: 'images4/stdfy.jpg', price: 65 },
            { id: 'sh014', name: 'VATIKA SHAMPOO يحافظ علي الرطوبة', image: 'images4/ssf.jpg', price: 90 },
            { id: 'sh015', name: 'VATIKA SHAMPOO يصلح ويحافظ', image: 'images4/ssd.jpg', price: 90 },
            { id: 'sh016', name: 'VATIKA SHAMPOO ضد تساقط الشعر', image: 'images4/ssp.jpg', price: 90 },
            { id: 'sh017', name: 'RECIPE SHAMPOO جوز الهند', image: 'images4/ssoo.jpg', price: 125 },
            { id: 'sh018', name: 'RECIPE SHAMPOO مارشميلو', image: 'images4/ssdd.jpg', price: 125 },
            { id: 'sh019', name: 'RECIPE SHAMPOO التوت', image: 'images4/ssnn.jpg', price: 125 },
            { id: 'sh020', name: 'RECIPE SHAMPOO الموكا', image: 'images4/sssw.jpg', price: 125 },
            { id: 'sh021', name: 'PANTENE SHAMPOO ضد تساقط الشعر', image: 'images4/ssee.jpg', price: 200 },
            { id: 'sh022', name: 'PANTENE SHAMPOO انسيابي وحريري', image: 'images4/sstt.jpg', price: 200 },
            { id: 'sh023', name: 'BOBANA SHAMPOO ARGAN OIL 400ML', image: 'images4/ssu.jpg', price: 130 },
            { id: 'sh024', name: 'BOBANA SHAMPOO COCONUT OIL 400ML', image: 'images4/SSAAC.webp', price: 130 },
            { id: 'sh025', name: 'CLEAR SHAMPOO ضد القشرة بالنعناع', image: 'images4/sst.jpg', price: 185 },
            { id: 'sh026', name: 'CLEAR SHAMPOO بخلاصة القهوة', image: 'images4/ssy.jpg', price: 185 },
            { id: 'sh027', name: 'SUNSILK SHAMPOO مرطب وانسيابي', image: 'images4/sshhm.jpg', price: 135 },
            { id: 'sh028', name: 'SUNSILK SHAMPOO ناعم وانسيابي', image: 'images4/zzz.jpg', price: 135 },
            { id: 'sh029', name: 'SUNSILK SHAMPOO ضد التساقط', image: 'images4/xxm.jpg', price: 135 },
            { id: 'sh030', name: 'SUNSILK SHAMPOO لمعان ساحر', image: 'images4/sse.jpg', price: 135 },
        ],
        conditioner: [
            { id: 'cn001', name: 'BOBANA LEAVE-IN CREAM BLACK GARLIC', image: 'images4/sso.webp', price: 110 },
            { id: 'cn002', name: 'BOBANA LEAVE-IN CREAM ARGAN OIL', image: 'images4/SSCXC.webp', price: 110 },
        ],
        babycare: [
            { id: 'bc001', name: 'PENDOULINE KIDS SHAMPOO 450ML', image: 'images5/bbqq.jpg', price: 200 },
            { id: 'bc002', name: 'PENDOULINE KIDS SHAMPOO 65ML', image: 'images5/bbww.png', price: 60 },
            { id: 'bc003', name: 'PENDOULINE BABY BATH 300ML', image: 'images5/bbee.jpg', price: 150 },
            { id: 'bc004', name: 'PENDOULINE CONDITIONER 300ML', image: 'images5/bbrr.webp', price: 150 },
            { id: 'bc005', name: 'PENDOULINE CURLY', image: 'images5/bbtt.jpg', price: 110 },
            { id: 'bc006', name: 'PENDULINE CURLY CONDITIONER', image: 'images5/bbyy.png', price: 150 },
            { id: 'bc007', name: 'PENDULINE KIDS FRESHENER BANANA', image: 'images5/bbuu.jpg', price: 80 },
            { id: 'bc008', name: 'PENDULINE KIDS HAIR CREAM NORMAL', image: 'images5/bbii.jpg', price: 125 },
            { id: 'bc009', name: 'PENDULINE KIDS HAIR CREAM CURLY', image: 'images5/bboo.png', price: 125 },
            { id: 'bc010', name: 'PENDULINE APRICOT OIL HAIR CREAM', image: 'images5/bbpp.jpg', price: 125 },
            { id: 'bc011', name: 'SUPER KIDS CURLY SHAMPOO', image: 'images5/ssqqq.jpg', price: 140 },
            { id: 'bc012', name: 'SUPER KIDS 3-IN-1 SHAMPOO', image: 'images5/sswww.jpg', price: 140 },
            { id: 'bc013', name: 'SUPER KIDS SHAMPOO SULFATE-FREE', image: 'images5/sseee.webp', price: 140 },
            { id: 'bc014', name: 'SUPER KIDS LEAVE-IN CONDITIONER', image: 'images5/ssrrr.webp', price: 150 },
            { id: 'bc015', name: 'SUPER KIDS CURLY REFRESHING SPRAY', image: 'images5/ssttt.webp', price: 110 },
            { id: 'bc016', name: 'SUPER KIDS ROLL-ON الازرق', image: 'images5/ssuuu.webp', price: 85 },
            { id: 'bc017', name: 'SUPER KIDS ROLL-ON الاصفر', image: 'images5/ssiii.jpg', price: 85 },
            { id: 'bc018', name: 'SUPER KIDS ROLL-ON البينك', image: 'images5/ssooo.webp', price: 85 },
            { id: 'bc019', name: 'SUPER KIDS HAIR MASK', image: 'images5/ssppp.jpg', price: 140 },
            { id: 'bc020', name: 'JOHNSON BABY SHAMPOO 500ML', image: 'images5/ggqq.webp', price: 450 },
            { id: 'bc021', name: 'JOHNSON BABY SHAMPOO 200ML', image: 'images5/ggww.webp', price: 100 },
            { id: 'bc022', name: 'JOHNSON BABY SHAMPOO 100ML', image: 'images5/ggee.jpg', price: 60 },
            { id: 'bc023', name: 'JOHNSON NO MORE TANGLES 300ML', image: 'images5/ggrr.jpg', price: 100 },
            { id: 'bc024', name: 'JOHNSON SLEEP TIME BATH 500ML', image: 'images5/gguu.jpeg', price: 100 },
            { id: 'bc025', name: 'JOHNSON BABY OIL 200ML', image: 'images5/ggaa.jpeg', price: 130 },
            { id: 'bc026', name: 'JOHNSON SLEEP TIME OIL 200ML', image: 'images5/ggss.webp', price: 130 },
            { id: 'bc027', name: 'JOHNSON ALOE VERA OIL 200ML', image: 'images5/ggdd.jpg', price: 130 },
        ],
        facecare: [
            { id: 'sc001', name: 'EVA ENRICHED WITH GLYCERIN 150ML', image: 'images7/nqq.png', price: 60 },
            { id: 'sc002', name: 'EVA ENRICHED YOGURT & CUCUMBER', image: 'images7/nww.jpg', price: 60 },
            { id: 'sc003', name: 'EVA CLEANSER HYALURONIC ACID', image: 'images7/nee.webp', price: 120 },
            { id: 'sc004', name: 'EVA WHITENING WHITE PEARL', image: 'images7/nrr.jpg', price: 110 },
            { id: 'sc005', name: 'STARVILLE FACIAL CLEANSER GEL 200ML', image: 'images7/ntt.png', price: 125 },
            { id: 'sc006', name: 'SHAAN FACIAL CLEANSER GEL', image: 'images7/nyy.png', price: 150 },
            { id: 'sc007', name: 'STARVILLE ACNE-PRONE LOTION', image: 'images7/nuu.png', price: 325 },
            { id: 'sc008', name: 'EVA ANTI-AGEING HYALURONIC', image: 'images7/nii.webp', price: 220 },
            { id: 'sc009', name: 'EVA ANTI-AGEING VITAMIN A', image: 'images7/noo.webp', price: 220 },
            { id: 'sc010', name: 'GARNIER VITAMIN C', image: 'images7/npp.jpg', price: 90 },
            { id: 'sc011', name: 'GARNIER SENSITIVE SKIN', image: 'images7/naa.jpg', price: 90 },
            { id: 'sc012', name: 'TOPI-GENT SEBUM 150ML', image: 'images7/nss.png', price: 245 },
            { id: 'sc013', name: 'DR.RASHEL WHITE SKIN', image: 'images7/ndd.png', price: 230 },
            { id: 'sc014', name: 'NEBULA ACNE FACIAL CLEANSER', image: 'images7/nff.webp', price: 250 },
            { id: 'sc015', name: 'MALINDA GEL FACE CLEANSER', image: 'images7/ngg.webp', price: 300 },
            { id: 'sc016', name: 'GACKODAN FACIAL WASH 150ML', image: 'images7/nhh.webp', price: 160 },
            { id: 'sc017', name: 'LI-TUP WHITENING CLEANSING FOAM', image: 'images7/njj.jpg', price: 190 },
            { id: 'sc018', name: 'TOPI-GENT DELICATE CLEANSING', image: 'images7/nkk.webp', price: 230 },
            { id: 'sc019', name: 'SYNOBAR FACIAL CLEANSER', image: 'images7/nll.png', price: 170 },
            { id: 'sc020', name: 'ARGENTO CLEAR FACIAL CLEANSER', image: 'images7/nzz.png', price: 195 },
            { id: 'sc021', name: 'NATRY FACIAL CLEANSER GEL', image: 'images7/nxx.jpg', price: 165 },
            { id: 'sc022', name: 'BOBANA VITAMIN C MASK', image: 'images7/nvv.jpg', price: 70 },
            { id: 'sc023', name: 'BOBANA HYALURONIC ACID MASK', image: 'images7/ncc.png', price: 70 },
        ],
        sunprotection: [
            { id: 'sp001', name: 'BOBAI CRYSTAL CLEAR GEL SPF50+', image: 'images6/bobi.jpg', price: 400 },
            { id: 'sp002', name: 'BOBAI SUNSCREEN 1+1 FREE', image: 'images6/boby.png', price: 225 },
            { id: 'sp003', name: 'BOBAI SUNSCREEN GEL TINTED 1+1', image: 'images6/bobu.webp', price: 300 },
            { id: 'sp004', name: 'BOBAI LOTION 1+1 FREE', image: 'images6/bobt.jpg', price: 250 },
            { id: 'sp005', name: 'BOBANA OFFER PACK', image: 'images6/bobr.png', price: 280 },
            { id: 'sp006', name: 'BOBAI CREAM SPF80 TINTED', image: 'images6/bobs.jpg', price: 195 },
            { id: 'sp007', name: 'BOBAI GEL SPF50+ TINTED ANTI-SHINE', image: 'images6/bobo.jpg', price: 275 },
            { id: 'sp008', name: 'BOBAI SUNSCREEN KIDS SPF30', image: 'images6/bobw.jpg', price: 250 },
            { id: 'sp009', name: 'BOBAI CREAM SPF50+ RICH-TEXTURE', image: 'images6/boba.jpg', price: 195 },
            { id: 'sp010', name: 'BOBAI GEL SPF50+ ANTI-SHINE', image: 'images6/bobd.png', price: 295 },
            { id: 'sp011', name: 'MASH 95 SUNSCREEN SPF50+', image: 'images8/qqaa.jpg', price: 160 },
            { id: 'sp012', name: 'MASH SUNSCREEN SPF45', image: 'images8/qqss.jpg', price: 160 },
            { id: 'sp013', name: 'INFINITY SUNSCREEN KIDS SPF45 1+1', image: 'images8/qqdd.webp', price: 275 },
            { id: 'sp014', name: 'INFINITY SUNSCREEN SPF50+ 1+1', image: 'images8/qqcc.webp', price: 265 },
            { id: 'sp015', name: 'ARGENTO SUNSCREEN GEL SPF50+ 1+1', image: 'images8/qqff.webp', price: 445 },
        ],
        bodycare: [
            { id: 'bd001', name: 'ARGENTO SUNSCREEN GEL 60ML 1+1', image: 'images8/qqhh.webp', price: 300 },
            { id: 'bd002', name: 'SHAAN CREAM PRO-VITAMIN B5', image: 'images8/qqoo.webp', price: 150 },
            { id: 'bd003', name: 'SHAAN SOOTHING GEL 200GM', image: 'images8/qqee.webp', price: 220 },
            { id: 'bd004', name: 'SHAAN BODY MILK 300ML', image: 'images8/qqrr.jpg', price: 220 },
            { id: 'bd005', name: 'HYDRAFEET CREAM 60GM', image: 'images8/qquu.webp', price: 60 },
            { id: 'bd006', name: 'EVA SUMMER TWIST BODY LOTION', image: 'images8/qqzz.jpg', price: 120 },
            { id: 'bd007', name: 'EVA GOLD SPELL BODY LOTION', image: 'images8/qqxx.webp', price: 120 },
            { id: 'bd008', name: 'NOLAVER CREAM 50GM', image: 'images8/qqvv.webp', price: 90 },
            { id: 'bd009', name: 'GLEAM-MIX CREAM 50GM', image: 'images8/qqbb.jpg', price: 150 },
            { id: 'bd010', name: 'DERMASOFT PLUS CREAM 60ML', image: 'images8/qqnn.webp', price: 120 },
            { id: 'bd011', name: 'PURELAN CREAM 30GM', image: 'images8/qqzzz.jpg', price: 40 },
            { id: 'bd012', name: 'MOIST-1 CREAM WITH UREA', image: 'images8/qqooo.jpg', price: 165 },
        ],
        skinwhitening: [
            { id: 'sw001', name: 'AZHA WHITENING CREAM SPF20', image: 'images8/qqpp.webp', price: 300 },
            { id: 'sw002', name: 'GARNIER VITAMIN C CREAM 25ML', image: 'images8/qqjj.jpg', price: 70 },
            { id: 'sw003', name: 'STARVILLE VITAMIN C SERUM 30ML', image: 'images8/qqkk.jpg', price: 250 },
            { id: 'sw004', name: 'KOLAGRA BIKINI WHITENING SET', image: 'images8/qqll.webp', price: 230 },
            { id: 'sw005', name: 'KOLAGRA NIACINAMIDE SERUM', image: 'images8/qqmm.jpg', price: 300 },
        ],
        vitamins: [
            { id: 'v001', name: 'NOU OMEGA-3 FISH OIL', image: 'images1/vvp.jpg', price: 1100 },
            { id: 'v002', name: 'NOU C-1000 IMMUNE SYSTEM', image: 'images1/vva.jpg', price: 1150 },
            { id: 'v003', name: 'NOU VITAMIN D-3 1000', image: 'images1/vvm.jpg', price: 800 },
            { id: 'v004', name: 'LIMITLESS POWER MAX', image: 'images1/vvk.png', price: 285 },
            { id: 'v005', name: 'LIMITLESS PROSTANORM MAX', image: 'images1/vvj.png', price: 410 },
            { id: 'v006', name: 'LIMITLESS CO Q10', image: 'images1/vvi.jpg', price: 320 },
            { id: 'v007', name: 'LIMITLESS TURMERIC 500G', image: 'images1/vvh.jpg', price: 385 },
            { id: 'v008', name: 'NERVIZAM', image: 'images1/vvy.webp', price: 450 },
            { id: 'v009', name: 'LIMITLESS LACTASE', image: 'images1/vvxx.jpg', price: 360 },
            { id: 'v010', name: 'LIMITLESS OMEGA-3 30TAB', image: 'images1/vvx.png', price: 198 },
            { id: 'v011', name: 'LIMITLESS PRENATAL ORIGINAL', image: 'images1/vvo.jpg', price: 165 },
            { id: 'v012', name: 'LIMITLESS MAN MAX', image: 'images1/vvz.webp', price: 240 },
            { id: 'v013', name: 'LIMITLESS WOMAN MAX', image: 'images1/vvl.webp', price: 240 },
            { id: 'v014', name: 'CENTRUM MEN 100TAB', image: 'images1/vve.jpg', price: 810 },
            { id: 'v015', name: 'CENTRUM WOMEN 30TAB', image: 'images1/vvw.jpg', price: 265 },
            { id: 'v016', name: 'CENTRUM WITH LUTEIN 30TAB', image: 'images1/vvt.webp', price: 265 },
            { id: 'v017', name: 'CENTRUM SILVER 30TAB', image: 'images1/vvr.jpg', price: 290 },
            { id: 'v018', name: 'ARGININE+CITRULLINE 1000MG', image: 'images1/vvb.webp', price: 290 },
            { id: 'v019', name: 'DOZOVA WOMAN MAX 30TAB', image: 'images1/vvg.jpg', price: 260 },
            { id: 'v020', name: 'DOZOVA MELATONIN 5MG 60TAB', image: 'images1/vvs.png', price: 250 },
            { id: 'v021', name: 'DOZOVA ASHWAGANDHA 300MG', image: 'images1/vvf.jpg', price: 400 },
            { id: 'v022', name: 'DOZOVA MAN MAX 30TAB', image: 'images1/vvd.jpg', price: 260 },
        ],
        medicaldevices: [
            { id: 'md001', name: 'ACCU-CHEK ACTIV جهاز سكر', image: 'images3/ggc.jpg', price: 600 },
            { id: 'md002', name: 'MIRENA', image: 'images3/gge.jpg', price: 1911 },
            { id: 'md003', name: 'GRANZIA ترمومتر ديجيتال', image: 'images3/ggf.jpg', price: 120 },
            { id: 'md004', name: 'GRANZIA جهاز ضغط', image: 'images3/ggg.jpg', price: 1500 },
            { id: 'md005', name: 'PERFECTA BIANCA شرائط سكر', image: 'images3/ggh.png', price: 450 },
            { id: 'md006', name: 'ACCU-CHEK INSTANT شرائط', image: 'images3/ggk.jpg', price: 650 },
            { id: 'md007', name: 'PEDO COMFORT ترمومتر', image: 'images3/ggn.jpg', price: 950 },
            { id: 'md008', name: 'DERMA ROLLER', image: 'images3/ggo.jpg', price: 230 },
            { id: 'md009', name: 'ACCU-CHEK INSTANT جهاز', image: 'images3/ggs.jpg', price: 500 },
            { id: 'md010', name: 'ACCU-CHEK PERFORMA شرائط', image: 'images3/ggq.jpg', price: 420 },
            { id: 'md011', name: 'COCO WAX جهاز شمع', image: 'images3/ggt.jpg', price: 195 },
            { id: 'md012', name: 'DIXY ميزان ديجيتال', image: 'images3/ggv.jpg', price: 800 },
            { id: 'md013', name: 'GRANZIA NEBULIZER جهاز بخار', image: 'images3/ggz.png', price: 1350 },
        ]
    };

    // Existing brand products
    const existingBrands = {
        'StarVille': [
            { id: 'bb001', name: 'STARVILLE MICELLAR WATER 100ML', image: 'images6/sstv.jpg', price: 75 },
            { id: 'bb002', name: 'STARVILLE EYE CONTOUR GEL 30GM', image: 'images6/sstq.png', price: 220 },
            { id: 'bb003', name: 'STARVILLE ACNE CREAM 60GM', image: 'images6/sste.png', price: 85 },
            { id: 'bb004', name: 'STARVILLE ACNE GEL TEA-TREE 30GM', image: 'images6/sstt.png', price: 120 },
            { id: 'bb005', name: 'STARVILLE ACNE LOTION 230ML', image: 'images6/ssty.png', price: 325 },
            { id: 'bb006', name: 'STARVILLE ACNE HYDRATE GEL 200ML', image: 'images6/sstu.jpg', price: 250 },
            { id: 'bb007', name: 'STARVILLE WHITENING CLEANSER 400ML', image: 'images6/ssti.png', price: 250 },
            { id: 'bb008', name: 'STARVILLE WHITENING CLEANSER 200ML', image: 'images6/sstp.png', price: 160 },
            { id: 'bb009', name: 'STARVILLE FACIAL CLEANSER GEL', image: 'images6/sstf.png', price: 125 },
            { id: 'bb010', name: 'STARVILLE ROLL-ON 60ML', image: 'images6/images.jpg', price: 130 },
            { id: 'bb011', name: 'STARVILLE ROLL-ON SMOOTH 60ML', image: 'images6/SSTRE.webp', price: 150 },
            { id: 'bb012', name: 'STARVILLE ROLL-ON FRAGRANCE FREE', image: 'images6/ssto.png', price: 140 },
            { id: 'bb013', name: 'STARVILLE ROLL-ON HAIR REDUCER', image: 'images6/sstg.jpg', price: 160 },
            { id: 'bb014', name: 'STARVILLE ROLL-ON LIGHT PINK', image: 'images6/ssth.jpg', price: 130 },
            { id: 'bb015', name: 'STARVILLE ROLL-ON RED BERRY', image: 'images6/SSTXX.jpg', price: 130 },
            { id: 'bb016', name: 'STARVILLE ROLL-ON FRESH BREEZE', image: 'images6/SSTCC.webp', price: 130 },
            { id: 'bb017', name: 'STARVILLE ACNE SOAP', image: 'images6/SSTZX.webp', price: 50 },
        ],
        'CLARY': [
            { id: 'cl001', name: 'CLARY HAIR MASK WITH PROCAPIL', image: 'images6/cclee.png', price: 360 },
            { id: 'cl002', name: 'CLARY FRESH SCALP PROCAPIL', image: 'images6/clyy.jpg', price: 370 },
            { id: 'cl003', name: 'CLARY LEAVE IN CREAM PROCAPIL', image: 'images6/clii.png', price: 300 },
            { id: 'cl004', name: 'CLARY HAIR FALL CONTROL 1+1', image: 'images6/clww.png', price: 465 },
            { id: 'cl005', name: 'CLARY SHAMPOO ANTI-DANDRUFF', image: 'images6/clrr.jpg', price: 320 },
            { id: 'cl006', name: 'CLARY SHAMPOO WITH PROCAPIL', image: 'images6/cltt.png', price: 300 },
            { id: 'cl007', name: 'CLARY HAIR SERUM CAPSICUM', image: 'images6/cluu.jpg', price: 350 },
            { id: 'cl008', name: 'CLARY CONDITIONER 300ML', image: 'images6/cclxx.webp', price: 320 },
            { id: 'cl009', name: 'CLARY HAIR MIST 200ML', image: 'images6/ccller.webp', price: 200 },
            { id: 'cl010', name: 'CLARY HAIR WATER 200ML', image: 'images6/cclkn.webp', price: 300 },
        ],
        'Bobai': [
            { id: 'bo001', name: 'BOBANA OFFER PACK', image: 'images6/bobr.png', price: 280 },
            { id: 'bo002', name: 'BOBAI LOTION FREE 1+1', image: 'images6/bobt.jpg', price: 250 },
            { id: 'bo003', name: 'BOBAI SUNSCREEN CREAM 1+1', image: 'images6/boby.png', price: 225 },
            { id: 'bo004', name: 'BOBAI GEL TINTED 1+1', image: 'images6/bobu.webp', price: 295 },
            { id: 'bo005', name: 'BOBAI CRYSTAL CLEAR GEL SPF50+', image: 'images6/bobi.jpg', price: 395 },
            { id: 'bo006', name: 'BOBAI KIDS SPF30 200ML', image: 'images6/bobw.jpg', price: 250 },
            { id: 'bo007', name: 'BOBAI CREAM SPF50+ RICH', image: 'images6/bobd.png', price: 195 },
            { id: 'bo008', name: 'BOBAI GEL SPF50+ TINTED', image: 'images6/bobo.jpg', price: 275 },
            { id: 'bo009', name: 'BOBAI GEL SPF50+ ANTI-SHINE', image: 'images6/boba.jpg', price: 295 },
            { id: 'bo010', name: 'BOBAI CREAM SPF80 TINTED', image: 'images6/bobs.jpg', price: 195 },
        ],
        'BLESS': [
            { id: 'bl001', name: 'BLESS CONDITIONER SHEA BUTTER 500ML', image: 'images6/bleq.png', price: 125 },
            { id: 'bl002', name: 'BLESS SHAMPOO TREATED HAIR 500ML', image: 'images6/blea.jpg', price: 125 },
            { id: 'bl003', name: 'BLESS CONDITIONER ARGAN OIL 500ML', image: 'images6/BLDFD.jpg', price: 125 },
            { id: 'bl004', name: 'BLESS SHAMPOO SHEA BUTTER 500ML', image: 'images6/blef.jpg', price: 125 },
            { id: 'bl005', name: 'BLESS SHAMPOO ARGAN OIL 300ML', image: 'images6/bleg.jpg', price: 85 },
            { id: 'bl006', name: 'BLESS SHAMPOO SHEA BUTTER 300ML', image: 'images6/bleh.jpg', price: 85 },
            { id: 'bl007', name: 'BLESS SHAMPOO VITAMIN E 300ML', image: 'images6/blej.png', price: 85 },
            { id: 'bl008', name: 'BLESS LEAVE-IN ARGAN OIL 250ML', image: 'images6/bler.png', price: 80 },
            { id: 'bl009', name: 'BLESS LEAVE-IN VITAMIN E 450ML', image: 'images6/blet.jpg', price: 130 },
            { id: 'bl010', name: 'BLESS LEAVE-IN SHEA BUTTER 250ML', image: 'images6/blei.jpg', price: 80 },
            { id: 'bl011', name: 'BLESS CURLY HAIR CONDITIONER', image: 'images6/bleo.jpg', price: 125 },
            { id: 'bl012', name: 'BLESS LEAVE-IN VITAMIN E 200ML', image: 'images6/blew.jpg', price: 75 },
        ]
    };

    // ===== PRODUCT GENERATOR =====
    // Templates for generating additional products per subcategory
    const subcatTemplates = {
        'hair-dye': [
            ['GARNIER COLOR NATURALS 1.0 أسود', 125], ['GARNIER COLOR NATURALS 3.0 بني غامق', 125],
            ['GARNIER COLOR NATURALS 4.0 بني', 125], ['GARNIER COLOR NATURALS 5.0 بني فاتح', 125],
            ['GARNIER COLOR NATURALS 6.0 أشقر غامق', 130], ['GARNIER COLOR NATURALS 7.0 أشقر', 130],
            ['L\'OREAL EXCELLENCE 1.0 أسود', 280], ['L\'OREAL EXCELLENCE 3.0 بني', 280],
            ['L\'OREAL EXCELLENCE 5.0 بني فاتح', 285], ['L\'OREAL EXCELLENCE 6.0 أشقر', 290],
            ['L\'OREAL EXCELLENCE 7.0 أشقر ذهبي', 290], ['L\'OREAL PREFERENCE أشقر رمادي', 350],
            ['PALETTE INTENSIVE 1.0 أسود', 150], ['PALETTE INTENSIVE 3.0 بني', 150],
            ['PALETTE INTENSIVE 5.0 بني فاتح', 155], ['PALETTE INTENSIVE 6.0 أشقر', 155],
            ['GARNIER OLIA 4.0 بني غامق', 260], ['GARNIER OLIA 6.0 أشقر', 265],
            ['KOLESTON PERFECT 4.0 بني', 200], ['KOLESTON PERFECT 6.0 أشقر', 210],
            ['WELLA COLOR TOUCH 5.0', 180], ['WELLA COLOR TOUCH 7.0', 185],
            ['REVLON COLORSILK 10 أسود', 160], ['REVLON COLORSILK 30 بني', 160],
            ['REVLON COLORSILK 50 بني فاتح', 165], ['IGORA ROYAL 4.0', 250],
            ['IGORA ROYAL 6.0', 255], ['MAJIREL 5.0 بني فاتح', 300],
            ['GARNIER COLOR SENSATION 1.0', 145], ['GARNIER COLOR SENSATION 5.0', 150],
        ],
        'conditioner': [
            ['DOVE CONDITIONER ترطيب يومي 350ML', 145], ['DOVE CONDITIONER اصلاح مكثف 350ML', 145],
            ['ELVIVE CONDITIONER للشعر التالف 400ML', 170], ['ELVIVE CONDITIONER TOTAL REPAIR 400ML', 175],
            ['PANTENE CONDITIONER حريري 360ML', 195], ['PANTENE CONDITIONER ضد التساقط', 200],
            ['TRESEMME CONDITIONER KERATIN 500ML', 220], ['TRESEMME CONDITIONER MOISTURE RICH', 225],
            ['HERBAL ESSENCES CONDITIONER ARGAN 400ML', 180], ['HERBAL ESSENCES CONDITIONER ALOE', 180],
            ['GARNIER FRUCTIS CONDITIONER 400ML', 160], ['GARNIER ULTRA DOUX CONDITIONER', 165],
            ['SUNSILK CONDITIONER ناعم وانسيابي', 130], ['SUNSILK CONDITIONER ضد التقصف', 135],
            ['CLEAR CONDITIONER ضد القشرة', 180], ['VATIKA CONDITIONER بالكيراتين', 95],
            ['HEAD & SHOULDERS CONDITIONER', 170], ['AUSSIE CONDITIONER 3 MINUTE', 250],
            ['JOHN FRIEDA CONDITIONER FRIZZ EASE', 320], ['OGX CONDITIONER ARGAN OIL', 280],
            ['L\'OREAL CONDITIONER EXTRAORDINARY OIL', 190], ['KERASTASE CONDITIONER NUTRITIVE', 550],
            ['MATRIX BIOLAGE CONDITIONER 400ML', 350], ['SCHWARZKOPF CONDITIONER REPAIR', 200],
            ['PALMOLIVE CONDITIONER NATURALS', 70], ['NIVEA CONDITIONER REPAIR & CARE', 140],
            ['DOVE CONDITIONER زيت الأرجان 350ML', 150], ['PANTENE CONDITIONER 3 MINUTE 200ML', 130],
        ],
        'hair-styling': [
            ['GATSBY STYLING WAX 75G', 95], ['GATSBY HAIR GEL HARD 200ML', 80],
            ['TRESEMME HEAT PROTECTION SPRAY', 180], ['TRESEMME STYLING GEL EXTRA HOLD', 160],
            ['L\'OREAL ELNETT HAIRSPRAY 250ML', 280], ['L\'OREAL STUDIO LINE GEL', 150],
            ['SCHWARZKOPF GOT2B GLUED SPRAY', 200], ['SCHWARZKOPF GOT2B GLUED GEL', 170],
            ['BRYLCREEM HAIR CREAM 150ML', 65], ['BRYLCREEM HAIR GEL STRONG', 70],
            ['VO5 HAIR WAX 75ML', 120], ['VO5 STYLING GEL EXTRA FIRM', 100],
            ['PANTENE MOUSSE EXTRA STRONG', 190], ['DOVE STYLING CREAM AMPLIFIED', 155],
            ['HERBAL ESSENCES MOUSSE 200ML', 170], ['GARNIER FRUCTIS STYLING GEL', 130],
            ['WELLA FLEXIBLE FINISH SPRAY', 210], ['MATRIX STYLING CREAM 150ML', 280],
            ['JOICO STYLING SPRAY 300ML', 350], ['MOROCCANOIL TREATMENT OIL 100ML', 500],
            ['CHI SILK INFUSION 177ML', 450], ['BIOSILK SILK THERAPY 167ML', 420],
            ['ARGAN OIL STYLING SERUM 100ML', 250], ['COCONUT OIL HAIR SERUM 50ML', 180],
            ['KERATIN SMOOTH SPRAY 200ML', 200], ['HEAT PROTECT SPRAY 250ML', 160],
            ['VOLUMIZING MOUSSE 300ML', 140], ['CURL DEFINING CREAM 200ML', 170],
            ['ANTI-FRIZZ SERUM 100ML', 190], ['SHINE SPRAY 150ML', 150],
        ],
        'hair-treatment': [
            ['CLARY HAIR MASK PROCAPIL 250ML', 360], ['BLESS HAIR MASK ARGAN 500ML', 150],
            ['DOVE INTENSIVE REPAIR MASK 300ML', 180], ['ELVIVE TOTAL REPAIR MASK 300ML', 200],
            ['PANTENE 3 MINUTE MIRACLE MASK', 195], ['TRESEMME KERATIN MASK 300ML', 220],
            ['GARNIER ULTIMATE BLENDS MASK', 160], ['HERBAL ESSENCES ARGAN MASK', 175],
            ['MOROCCANOIL RESTORATIVE MASK', 650], ['KERASTASE MASQUE NUTRITIVE', 700],
            ['MATRIX BIOLAGE MASK 150ML', 320], ['SCHWARZKOPF BONACURE MASK', 280],
            ['OGX ARGAN OIL MASK 237ML', 260], ['JOHN FRIEDA REPAIR MASK', 300],
            ['CANTU REPAIR CREAM 400ML', 250], ['SHEA MOISTURE DEEP MASK', 300],
            ['CASTOR OIL TREATMENT 100ML', 120], ['COCONUT OIL TREATMENT 200ML', 130],
            ['KERATIN PROTEIN MASK 300ML', 200], ['BIOTIN HAIR GROWTH SERUM', 280],
            ['HAIR GROWTH AMPOULES 10X10ML', 350], ['ARGAN REPAIR OIL 100ML', 250],
            ['ANTI-HAIR LOSS SERUM 50ML', 300], ['ROSEMARY SCALP TREATMENT', 180],
            ['JOJOBA NOURISHING OIL 100ML', 200], ['TEA TREE SCALP OIL 100ML', 150],
            ['MINOXIDIL SOLUTION 5% 60ML', 350], ['BIOTIN SUPPLEMENT 10000MCG', 280],
            ['CAFFEINE SCALP TONIC 200ML', 220], ['COLLAGEN HAIR MASK 250ML', 240],
        ],
        'baby-food': [
            ['CERELAC قمح 250G', 85], ['CERELAC قمح وتمر 250G', 85],
            ['CERELAC أرز 250G', 85], ['CERELAC قمح وفاكهة 250G', 90],
            ['CERELAC 3 حبوب وفواكه 250G', 90], ['HERO BABY PUREE تفاح 100G', 35],
            ['HERO BABY PUREE موز 100G', 35], ['HERO BABY PUREE مشكل 100G', 38],
            ['HERO BABY BISCUITS 180G', 50], ['HERO BABY CEREAL RICE 200G', 70],
            ['APTAMIL CEREAL OATS 250G', 95], ['APTAMIL CEREAL FRUITS 250G', 95],
            ['HIPP ORGANIC APPLE PUREE 100G', 45], ['HIPP ORGANIC BANANA 100G', 45],
            ['GERBER PUFFS BANANA 42G', 60], ['GERBER PUFFS STRAWBERRY 42G', 60],
            ['GERBER TEETHERS STRAWBERRY', 55], ['ORGANIC BABY FOOD MANGO 90G', 40],
            ['ORGANIC BABY FOOD PEACH 90G', 40], ['NESTLE YOGOLINO STRAWBERRY', 45],
            ['NESTLE YOGOLINO BANANA 4X100G', 65], ['ELLA\'S KITCHEN APPLE PUREE', 50],
            ['BABY RICE CEREAL 200G', 55], ['BABY OATS CEREAL 200G', 60],
            ['ORGANIC TEETHING WAFERS', 50], ['BABY SNACKS VEGGIE PUFFS', 45],
            ['BABY FRUIT MELTS 28G', 55], ['BABY CEREAL MULTIGRAIN 250G', 80],
            ['BABY PASTA STARS 200G', 45], ['BABY JUICE APPLE 200ML', 25],
        ],
        'baby-milk': [
            ['BEBELAC 1 400G حديثي الولادة', 180], ['BEBELAC 2 400G 6 أشهر', 175],
            ['BEBELAC 3 400G 1-3 سنوات', 170], ['S-26 GOLD 1 400G', 250],
            ['S-26 GOLD 2 400G', 240], ['S-26 GOLD 3 400G', 230],
            ['APTAMIL 1 400G', 260], ['APTAMIL 2 400G', 250],
            ['APTAMIL 3 400G', 245], ['SIMILAC ADVANCE 1 400G', 220],
            ['SIMILAC ADVANCE 2 400G', 210], ['SIMILAC GAIN 3 400G', 200],
            ['NIDO FORTIFIED 900G', 180], ['NIDO 1+ GROWING UP 900G', 190],
            ['NAN OPTIPRO 1 400G', 230], ['NAN OPTIPRO 2 400G', 220],
            ['NAN OPTIPRO 3 400G', 210], ['ENFAMIL A+ 1 400G', 240],
            ['ENFAMIL A+ 2 400G', 230], ['ENFAGROW A+ 3 400G', 220],
            ['HERO BABY 1 400G', 160], ['HERO BABY 2 400G', 155],
            ['HERO BABY 3 400G', 150], ['PEDIASURE VANILLA 400G', 200],
            ['PEDIASURE CHOCOLATE 400G', 200], ['LACTOGEN 1 400G', 140],
            ['LACTOGEN 2 400G', 135], ['ISOMIL ADVANCE SOY 400G', 250],
            ['BEBELAC COMFORT 400G', 200], ['S-26 COMFORT 400G', 260],
        ],
        'diapers': [
            ['PAMPERS PREMIUM CARE S1 (84)', 350], ['PAMPERS PREMIUM CARE S2 (68)', 340],
            ['PAMPERS PREMIUM CARE S3 (62)', 330], ['PAMPERS PREMIUM CARE S4 (54)', 320],
            ['PAMPERS PREMIUM CARE S5 (46)', 310], ['PAMPERS BABY DRY S3 (52)', 220],
            ['PAMPERS BABY DRY S4 (44)', 210], ['PAMPERS BABY DRY S5 (38)', 200],
            ['HUGGIES ULTRA COMFORT S3 (56)', 240], ['HUGGIES ULTRA COMFORT S4 (48)', 230],
            ['HUGGIES ULTRA COMFORT S5 (42)', 220], ['HUGGIES LITTLE SWIMMERS S3', 150],
            ['FINE BABY S1 (60)', 180], ['FINE BABY S2 (52)', 170],
            ['FINE BABY S3 (48)', 165], ['FINE BABY S4 (44)', 160],
            ['FINE BABY S5 (38)', 155], ['BABYJOY S3 (52)', 190],
            ['BABYJOY S4 (44)', 180], ['BABYJOY S5 (38)', 175],
            ['MOLFIX S3 (52)', 160], ['MOLFIX S4 (44)', 155],
            ['MOLFIX S5 (38)', 150], ['PANBEBE S3 (48)', 140],
            ['SANITA BAMBI S3 (52)', 200], ['SANITA BAMBI S4 (44)', 195],
            ['BABY WIPES SENSITIVE 72CT', 45], ['BABY WIPES PURE 80CT', 50],
            ['WATER WIPES 60CT', 80], ['BABY CHANGING PAD 10CT', 35],
        ],
        'baby-essentials': null, // Will use existingProducts.babycare
        'mother-care': [
            ['SUDOCREM ANTISEPTIC CREAM 125G', 180], ['SUDOCREM ANTISEPTIC 250G', 280],
            ['BEPANTHEN OINTMENT 30G', 120], ['BEPANTHEN CREAM 100G', 250],
            ['STRETCH MARK CREAM 150ML', 280], ['MAMA BELLY BUTTER 120G', 200],
            ['NURSING PADS 60CT', 80], ['BREAST PUMP MANUAL', 350],
            ['NIPPLE CREAM 30ML', 120], ['POST-PARTUM BELT', 250],
            ['PRENATAL VITAMINS 60TAB', 300], ['FOLIC ACID 5MG 30TAB', 50],
            ['IRON SUPPLEMENT 30TAB', 80], ['CALCIUM+VIT D 30TAB', 120],
            ['OMEGA-3 PRENATAL 30CAP', 200], ['GINGER TEA MORNING SICKNESS', 60],
            ['MATERNITY SUPPORT BAND', 200], ['NURSING COVER', 150],
            ['BABY BOTTLE SET 3PCS', 180], ['PACIFIER ORTHODONTIC 2PCS', 80],
            ['BOTTLE STERILIZER BAGS 5CT', 90], ['BREAST MILK STORAGE BAGS 25CT', 100],
            ['NIPPLE SHIELD 2PCS', 70], ['NURSING BRA PAD SET', 130],
            ['ANTI-COLIC BOTTLE 260ML', 120], ['BABY THERMOMETER DIGITAL', 110],
            ['NASAL ASPIRATOR', 75], ['BABY NAIL CLIPPER SET', 50],
            ['TEETHING GEL 10ML', 80], ['GRIPE WATER 150ML', 65],
        ],
        'eye-care': [
            ['STARVILLE EYE CONTOUR GEL 30ML', 220], ['LA ROCHE-POSAY PIGMENTCLAR EYES', 450],
            ['EUCERIN HYALURON-FILLER EYE', 380], ['BIODERMA SENSIBIO EYE CARE', 350],
            ['VICHY MINERAL 89 EYES', 400], ['AVENE SOOTHING EYE CREAM', 320],
            ['CERAVE EYE REPAIR CREAM 14ML', 280], ['NEUTROGENA HYDRO BOOST EYE', 250],
            ['OLAY EYES BRIGHTENING EYE', 300], ['ROC RETINOL CORREXION EYE', 450],
            ['CLINIQUE ALL ABOUT EYES 15ML', 500], ['KIEHL\'S CREAMY EYE TREATMENT', 480],
            ['THE ORDINARY CAFFEINE 5% 30ML', 180], ['ORDINARY RETINOL EYE', 200],
            ['ARGENTO EYE CREAM 15ML', 250], ['NATRY EYE SERUM 15ML', 200],
            ['SHAAN EYE CONTOUR 15ML', 180], ['TOPI-GENT EYE CREAM', 280],
            ['DARK CIRCLE CREAM 15ML', 160], ['EYE LIFT SERUM 20ML', 300],
            ['COLLAGEN EYE MASK 60PCS', 180], ['GOLD EYE PATCHES 30PAIRS', 200],
            ['VITAMIN C EYE CREAM 15ML', 220], ['RETINOL EYE CREAM 15ML', 250],
            ['PEPTIDE EYE SERUM 15ML', 280], ['HYALURONIC EYE GEL 20ML', 200],
            ['NIACINAMIDE EYE CREAM 15ML', 190], ['CAFFEINE EYE ROLLER 10ML', 150],
            ['CUCUMBER EYE GEL 20ML', 120], ['ALOE EYE SOOTHING 20ML', 110],
        ],
        'omega': null, // Will use part of existingProducts.vitamins
        'vitamins-use': null,
        'multivitamins': [
            ['CENTRUM ADULTS 100TAB', 750], ['CENTRUM ADULTS 30TAB', 250],
            ['CENTRUM SILVER 50+ 30TAB', 290], ['CENTRUM WOMEN 30TAB', 265],
            ['CENTRUM MEN 30TAB', 270], ['ONE A DAY MEN\'S 60TAB', 350],
            ['ONE A DAY WOMEN\'S 60TAB', 350], ['ALIVE MULTIVITAMIN 60TAB', 400],
            ['NATURE MADE MULTI 90TAB', 300], ['KIRKLAND DAILY MULTI 500TAB', 450],
            ['RAINBOW LIGHT WOMEN\'S ONE', 380], ['GARDEN OF LIFE MEN\'S 120TAB', 500],
            ['MEGA FOOD ONE DAILY 60TAB', 450], ['NOW ADAM MEN\'S MULTI 90TAB', 320],
            ['NOW EVE WOMEN\'S MULTI 90TAB', 320], ['OPTIMUM NUTRITION OPTI-MEN', 350],
            ['OPTIMUM NUTRITION OPTI-WOMEN', 350], ['GNC MEGA MEN 90TAB', 400],
            ['GNC WOMEN\'S ULTRA MEGA', 400], ['SOLGAR MULTI DAILY 90TAB', 380],
            ['NATURE\'S BOUNTY MULTI 100TAB', 280], ['VITABIOTICS WELLMAN 30TAB', 300],
            ['VITABIOTICS WELLWOMAN 30TAB', 300], ['PERFECTIL PLATINUM 30TAB', 450],
            ['SUPRADYN ENERGY 30TAB', 250], ['SUPRADYN KIDS GUMMIES 60', 200],
            ['PHARMA NORD BIO-MULTI 60TAB', 350], ['SWISSE MULTI MEN 60TAB', 380],
            ['SWISSE MULTI WOMEN 60TAB', 380], ['MULTIBIONTA VITALITY 30TAB', 280],
        ],
        'minerals': [
            ['CALCIUM 600MG + D3 60TAB', 120], ['CALCIUM CITRATE 500MG 120TAB', 180],
            ['MAGNESIUM 400MG 60TAB', 150], ['MAGNESIUM GLYCINATE 200MG', 200],
            ['ZINC 50MG 100TAB', 100], ['ZINC PICOLINATE 30MG 60CAP', 140],
            ['IRON 65MG 100TAB', 80], ['IRON BISGLYCINATE 36MG 60CAP', 150],
            ['POTASSIUM 99MG 100TAB', 90], ['SELENIUM 200MCG 100TAB', 120],
            ['CHROMIUM PICOLINATE 200MCG', 100], ['COPPER 2MG 100TAB', 70],
            ['MANGANESE 5MG 100TAB', 75], ['BORON 3MG 100TAB', 80],
            ['IODINE 150MCG 100TAB', 70], ['MOLYBDENUM 250MCG 100TAB', 75],
            ['CORAL CALCIUM 1000MG 120CAP', 250], ['CALCIUM + MAG + ZINC 90TAB', 160],
            ['BONE STRENGTH FORMULA 120TAB', 300], ['ELECTROLYTE POWDER 30SACHETS', 180],
            ['MINERAL COMPLEX 60TAB', 200], ['TRACE MINERALS DROPS 60ML', 250],
            ['CALCIUM D3 CHEWABLE 60TAB', 130], ['MAG + B6 60TAB', 140],
            ['ZINC + VITAMIN C 30TAB', 90], ['IRON + FOLIC ACID 30TAB', 70],
            ['CALCIUM 1000MG EFFERVESCENT 20', 80], ['MAGNESIUM CITRATE 500ML', 120],
            ['ELECTROLYTE TABLETS 40CT', 100], ['SEA MINERAL COMPLEX 90CAP', 280],
        ],
        'special-supp': [
            ['ASHWAGANDHA 300MG 60CAP', 400], ['MELATONIN 5MG 60TAB', 250],
            ['COLLAGEN PEPTIDES 300G', 500], ['TURMERIC CURCUMIN 500MG 60CAP', 350],
            ['PROBIOTICS 50B CFU 30CAP', 400], ['DIGESTIVE ENZYMES 90CAP', 280],
            ['COQ10 200MG 30CAP', 350], ['GLUCOSAMINE 1500MG 60TAB', 300],
            ['L-CARNITINE 500MG 60CAP', 250], ['GREEN TEA EXTRACT 500MG 60CAP', 180],
            ['GARCINIA CAMBOGIA 60CAP', 200], ['APPLE CIDER VINEGAR 60CAP', 150],
            ['SPIRULINA 500MG 200TAB', 250], ['CHLORELLA 500MG 120TAB', 280],
            ['MACA ROOT 500MG 60CAP', 200], ['GINSENG 250MG 60CAP', 250],
            ['ROYAL JELLY 1000MG 30CAP', 300], ['PROPOLIS 500MG 60CAP', 200],
            ['BEE POLLEN 500MG 100CAP', 180], ['BLACK SEED OIL 1000MG 60CAP', 220],
            ['BIOTIN 10000MCG 60TAB', 200], ['HYALURONIC ACID 100MG 60CAP', 350],
            ['RESVERATROL 500MG 60CAP', 400], ['MILK THISTLE 150MG 60CAP', 180],
            ['SAW PALMETTO 320MG 60CAP', 220], ['TRIBULUS 750MG 60CAP', 200],
            ['CREATINE MONOHYDRATE 500G', 350], ['WHEY PROTEIN ISOLATE 908G', 800],
            ['BCAA POWDER 300G', 400], ['PRE-WORKOUT 300G', 350],
        ],
        'women-care': [
            ['ALWAYS ULTRA THIN LONG 16CT', 50], ['ALWAYS ULTRA NIGHT 14CT', 55],
            ['ALWAYS LINERS DAILY 40CT', 35], ['ALWAYS COTTON SOFT REGULAR', 45],
            ['CAREFREE LINERS 40CT', 30], ['CAREFREE BREATHABLE 20CT', 35],
            ['KOTEX MAXI PADS NORMAL 30CT', 45], ['KOTEX ULTRA THIN NIGHT 14CT', 50],
            ['OB TAMPONS REGULAR 16CT', 60], ['TAMPAX PEARL REGULAR 20CT', 80],
            ['INTIMATE WASH 250ML', 120], ['INTIMATE CARE GEL 200ML', 100],
            ['VAGINAL PH TEST STRIPS 10', 80], ['OVULATION TEST KIT 7CT', 120],
            ['PREGNANCY TEST 2CT', 50], ['MENSTRUAL CUP SMALL', 200],
            ['HOT WATER BOTTLE', 80], ['PERIOD PAIN RELIEF PATCHES', 60],
            ['FEMININE WASH ROSE 300ML', 130], ['FEMININE DEODORANT SPRAY', 90],
            ['ANTI-CHAFING CREAM 50ML', 100], ['HAIR REMOVAL CREAM 100ML', 80],
            ['WAX STRIPS BODY 20CT', 70], ['WAX STRIPS FACE 20CT', 55],
            ['EPILATOR REPLACEMENT HEADS', 120], ['RAZOR WOMEN 3 BLADE 4CT', 80],
            ['SHAVING GEL WOMEN 200ML', 65], ['BODY SCRUB SUGAR 300G', 130],
            ['CELLULITE CREAM 200ML', 250], ['BREAST FIRMING CREAM 150ML', 200],
        ],
        'oral-care': [
            ['SENSODYNE REPAIR & PROTECT 75ML', 110], ['SENSODYNE RAPID RELIEF 75ML', 115],
            ['COLGATE TOTAL WHITENING 75ML', 55], ['COLGATE MAX FRESH 75ML', 45],
            ['SIGNAL CAVITY FIGHTER 120ML', 35], ['SIGNAL WHITE NOW 75ML', 50],
            ['ORAL-B PRO-EXPERT 75ML', 70], ['ORAL-B 3D WHITE 75ML', 75],
            ['PARODONTAX HERBAL 75ML', 90], ['PARODONTAX WHITENING 75ML', 95],
            ['CREST 3D WHITE 75ML', 80], ['CREST PRO-HEALTH 75ML', 85],
            ['LISTERINE COOL MINT 250ML', 65], ['LISTERINE TOTAL CARE 500ML', 110],
            ['ORAL-B MOUTHWASH 250ML', 55], ['COLGATE PLAX 500ML', 80],
            ['ORAL-B TOOTHBRUSH MEDIUM', 25], ['ORAL-B CROSS ACTION', 35],
            ['COLGATE SLIM SOFT BRUSH', 30], ['SENSODYNE TOOTHBRUSH SOFT', 40],
            ['ORAL-B DENTAL FLOSS 25M', 30], ['ORAL-B SUPER FLOSS 50CT', 45],
            ['INTERDENTAL BRUSH 8CT', 40], ['TONGUE SCRAPER STAINLESS', 35],
            ['TEETH WHITENING STRIPS 14CT', 200], ['DENTAL PICK SET 100CT', 25],
            ['ORAL-B KIDS TOOTHPASTE', 35], ['COLGATE KIDS STRAWBERRY', 30],
            ['KIDS TOOTHBRUSH SOFT 2CT', 25], ['FLUORIDE RINSE KIDS 250ML', 45],
        ],
        'body-fragrance': [
            ['DOVE DEO SPRAY ORIGINAL 150ML', 85], ['DOVE DEO SPRAY INVISIBLE 150ML', 90],
            ['NIVEA DEO SPRAY BLACK & WHITE', 75], ['NIVEA DEO SPRAY FRESH NATURAL', 70],
            ['REXONA DEO SPRAY COTTON DRY', 65], ['REXONA DEO SPRAY SHOWER CLEAN', 65],
            ['AXE DEO SPRAY DARK TEMPTATION', 80], ['AXE DEO SPRAY AFRICA', 80],
            ['OLD SPICE DEO SPRAY ORIGINAL', 90], ['OLD SPICE DEO STICK PURE', 95],
            ['SECRET DEO SPRAY COOL WATER', 85], ['DEGREE DEO SPRAY SHOWER CLEAN', 85],
            ['STARVILLE ROLL-ON 60ML ORIGINAL', 130], ['STARVILLE ROLL-ON FRESH', 130],
            ['AVON ROLL-ON SOFT MUSK', 50], ['AVON ROLL-ON LITTLE BLACK', 55],
            ['FA DEO SPRAY AQUA 150ML', 55], ['FA DEO SPRAY SPORT 150ML', 55],
            ['ADIDAS DEO SPRAY ICE DIVE', 60], ['ADIDAS DEO SPRAY VICTORY', 60],
            ['BODY MIST VANILLA 250ML', 120], ['BODY MIST CHERRY BLOSSOM', 120],
            ['BODY MIST COCONUT 250ML', 115], ['BODY MIST ROSE 250ML', 125],
            ['PERFUME OIL MUSK 10ML', 80], ['PERFUME OIL OUD 10ML', 120],
            ['HAND CREAM ROSE 75ML', 45], ['BODY BUTTER SHEA 200ML', 150],
            ['BODY LOTION COCOA 400ML', 100], ['BODY OIL ARGAN 100ML', 180],
        ],
        'personal-care': null, // Will use existingProducts.medicaldevices
        'home-essentials': [
            ['DETTOL ANTISEPTIC 500ML', 85], ['DETTOL HAND WASH 200ML', 40],
            ['DETTOL SURFACE CLEANER 500ML', 65], ['DETTOL WIPES 40CT', 50],
            ['HAND SANITIZER 500ML', 60], ['HAND SANITIZER GEL 250ML', 45],
            ['FIRST AID KIT BASIC', 150], ['BANDAGE ROLL 7.5CM', 15],
            ['ADHESIVE BANDAGES 100CT', 30], ['COTTON BALLS 100CT', 20],
            ['COTTON PADS 80CT', 25], ['MEDICAL TAPE 2.5CM', 15],
            ['THERMOMETER DIGITAL', 100], ['BLOOD PRESSURE MONITOR', 400],
            ['PULSE OXIMETER', 250], ['HOT WATER BOTTLE 2L', 80],
            ['ICE PACK REUSABLE', 40], ['HEATING PAD ELECTRIC', 200],
            ['INSECT REPELLENT SPRAY 100ML', 55], ['MOSQUITO PATCHES 24CT', 35],
            ['CALAMINE LOTION 100ML', 30], ['BURN CREAM 30G', 50],
            ['ANTISEPTIC CREAM 30G', 35], ['IODINE SOLUTION 100ML', 25],
            ['HYDROGEN PEROXIDE 100ML', 15], ['ALCOHOL 70% 500ML', 25],
            ['SURGICAL MASK 50CT', 40], ['N95 MASK 5CT', 60],
            ['LATEX GLOVES 100CT', 80], ['PILL ORGANIZER WEEKLY', 35],
        ],
    };

    // Brand product templates
    const brandTemplates = {
        'Jamieson': [
            ['JAMIESON OMEGA-3 1000MG 100CAP', 450], ['JAMIESON VITAMIN D3 1000IU 100TAB', 280],
            ['JAMIESON VITAMIN C 500MG 120TAB', 300], ['JAMIESON CALCIUM+D 100TAB', 250],
            ['JAMIESON IRON 50MG 60TAB', 150], ['JAMIESON ZINC 50MG 100TAB', 180],
            ['JAMIESON B COMPLEX 100TAB', 220], ['JAMIESON VITAMIN E 400IU 60CAP', 250],
            ['JAMIESON BIOTIN 2500MCG 60TAB', 200], ['JAMIESON COQ10 100MG 60CAP', 380],
            ['JAMIESON PROBIOTIC 10B 30CAP', 350], ['JAMIESON GLUCOSAMINE 120TAB', 320],
            ['JAMIESON MAGNESIUM 100TAB', 200], ['JAMIESON MELATONIN 3MG 100TAB', 220],
            ['JAMIESON WILD SALMON OIL 90CAP', 400], ['JAMIESON TURMERIC 60CAP', 280],
            ['JAMIESON COLLAGEN 60CAP', 350], ['JAMIESON MULTI WOMEN 90TAB', 380],
            ['JAMIESON MULTI MEN 90TAB', 380], ['JAMIESON PRENATAL 100TAB', 320],
            ['JAMIESON CRANBERRY 60CAP', 250], ['JAMIESON GARLIC 100CAP', 180],
            ['JAMIESON GINKGO BILOBA 60CAP', 220], ['JAMIESON SELENIUM 100TAB', 160],
            ['JAMIESON CHEWABLE C 500MG 120', 280], ['JAMIESON KIDS MULTI GUMMY', 250],
            ['JAMIESON FIBER 60TAB', 200], ['JAMIESON LUTEIN 40MG 30CAP', 300],
            ['JAMIESON OREGANO OIL 60CAP', 280], ['JAMIESON ASHWAGANDHA 60CAP', 300],
            ['JAMIESON ELDERBERRY 60CAP', 280], ['JAMIESON APPLE CIDER 60CAP', 200],
            ['JAMIESON ECHINACEA 60CAP', 220], ['JAMIESON ST JOHN\'S WORT 60TAB', 200],
            ['JAMIESON MILK THISTLE 60CAP', 250], ['JAMIESON SAW PALMETTO 60CAP', 230],
            ['JAMIESON FLAX OIL 1000MG 100CAP', 280], ['JAMIESON POTASSIUM 100TAB', 150],
            ['JAMIESON MULTI KIDS CHEWABLE', 220], ['JAMIESON SUBLINGUAL B12 60TAB', 200],
        ],
        'La Roche Posay': [
            ['LRP EFFACLAR GEL CLEANSER 200ML', 380], ['LRP EFFACLAR DUO+ 40ML', 420],
            ['LRP ANTHELIOS SPF50+ 50ML', 450], ['LRP ANTHELIOS INVISIBLE SPRAY', 480],
            ['LRP TOLERIANE SENSITIVE 40ML', 380], ['LRP TOLERIANE ULTRA EYES', 350],
            ['LRP HYALU B5 SERUM 30ML', 500], ['LRP HYALU B5 EYES 15ML', 420],
            ['LRP CICAPLAST BAUME B5 40ML', 280], ['LRP CICAPLAST BAUME 100ML', 380],
            ['LRP LIPIKAR LAIT 400ML', 350], ['LRP LIPIKAR BAUME AP+ 400ML', 400],
            ['LRP EFFACLAR ASTRINGENT 200ML', 280], ['LRP EFFACLAR MAT 40ML', 350],
            ['LRP REDERMIC R RETINOL 30ML', 550], ['LRP PIGMENTCLAR SERUM 30ML', 500],
            ['LRP PURE VITAMIN C10 30ML', 480], ['LRP ANTHELIOS KIDS SPF50+', 400],
            ['LRP KERIUM SHAMPOO 200ML', 350], ['LRP KERIUM ANTI-DANDRUFF', 380],
            ['LRP EFFACLAR FOAM 150ML', 300], ['LRP TOLERIANE CLEANSER 400ML', 320],
            ['LRP EFFACLAR SERUM 30ML', 450], ['LRP ANTHELIOS AGE CORRECT', 500],
            ['LRP RETINOL B3 SERUM 30ML', 520], ['LRP CICAPLAST SPRAY B5', 280],
            ['LRP LIPIKAR SYNDET AP+ 400ML', 300], ['LRP LIPIKAR HUILE 200ML', 280],
            ['LRP TOLERIANE DERMALLERGO', 420], ['LRP ISO-UREA BODY MILK', 350],
            ['LRP ANTHELIOS MINERAL SPF50', 450], ['LRP NUTRITIC INTENSE RICH', 400],
            ['LRP EFFACLAR PORE REFINER', 350], ['LRP ROSALIAC UV LEGERE', 400],
            ['LRP HYALU B5 CREAM 40ML', 480], ['LRP ANTHELIOS TINTED', 420],
            ['LRP SEROZINC SPRAY 150ML', 200], ['LRP LIPIKAR XERAND HAND', 120],
            ['LRP ANTHELIOS HYDRATING CREAM', 400], ['LRP TOLERIANE NIGHT CREAM', 380],
        ],
        'Bioderma': [
            ['BIODERMA SENSIBIO H2O 500ML', 380], ['BIODERMA SENSIBIO H2O 250ML', 250],
            ['BIODERMA SENSIBIO GEL 200ML', 300], ['BIODERMA SENSIBIO CREAM 40ML', 350],
            ['BIODERMA SEBIUM GEL 200ML', 280], ['BIODERMA SEBIUM MAT 30ML', 320],
            ['BIODERMA SEBIUM PORE REFINER', 300], ['BIODERMA SEBIUM H2O 500ML', 380],
            ['BIODERMA PHOTODERM MAX SPF50+', 400], ['BIODERMA PHOTODERM SPOT 30ML', 380],
            ['BIODERMA ATODERM CREAM 500ML', 350], ['BIODERMA ATODERM BAUME 500ML', 400],
            ['BIODERMA SEBIUM NIGHT CREAM', 350], ['BIODERMA CICABIO CREAM 40ML', 280],
            ['BIODERMA WHITE OBJECTIVE SERUM', 450], ['BIODERMA WHITE OBJECTIVE CREAM', 400],
            ['BIODERMA PIGMENTBIO C-CONCENTRATE', 500], ['BIODERMA PIGMENTBIO CREAM', 450],
            ['BIODERMA HYDRABIO SERUM 40ML', 400], ['BIODERMA HYDRABIO CREAM 40ML', 350],
            ['BIODERMA SENSIBIO EYE CARE 15ML', 300], ['BIODERMA SEBIUM AKN 30ML', 320],
            ['BIODERMA NODE DS+ SHAMPOO', 350], ['BIODERMA NODE SHAMPOOING 200ML', 280],
            ['BIODERMA ATODERM SHOWER OIL', 300], ['BIODERMA ATODERM HANDS 50ML', 120],
            ['BIODERMA PHOTODERM KIDS SPF50', 380], ['BIODERMA PHOTODERM LAIT 200ML', 350],
            ['BIODERMA CICABIO LOTION 40ML', 250], ['BIODERMA SEBIUM LOTION 200ML', 250],
            ['BIODERMA SENSIBIO TONER 200ML', 280], ['BIODERMA ATODERM LIP BALM', 100],
            ['BIODERMA PHOTODERM NUDE TOUCH', 400], ['BIODERMA SEBIUM GLOBAL 30ML', 350],
            ['BIODERMA HYDRABIO MASK 75ML', 300], ['BIODERMA SENSIBIO MASK 75ML', 280],
            ['BIODERMA ATODERM INTENSIVE', 380], ['BIODERMA PHOTODERM AQUAFLUIDE', 380],
            ['BIODERMA PIGMENTBIO NIGHT', 420], ['BIODERMA SEBIUM SENSITIVE', 300],
        ],
        'Mounjaro': [
            ['MOUNJARO 2.5MG PEN', 3500], ['MOUNJARO 5MG PEN', 3800],
            ['MOUNJARO 7.5MG PEN', 4000], ['MOUNJARO 10MG PEN', 4200],
            ['MOUNJARO 12.5MG PEN', 4500], ['MOUNJARO 15MG PEN', 4800],
            ['MOUNJARO NEEDLES 4MM 100CT', 150], ['MOUNJARO NEEDLES 5MM 100CT', 160],
            ['MOUNJARO ALCOHOL SWABS 100CT', 40], ['MOUNJARO SHARPS CONTAINER', 50],
            ['MOUNJARO COOLING CASE', 200], ['MOUNJARO PEN CASE TRAVEL', 120],
            ['GLUCOMETER WITH STRIPS 50', 400], ['BLOOD GLUCOSE STRIPS 50CT', 250],
            ['LANCETS 100CT', 80], ['BLOOD SUGAR LOG BOOK', 25],
            ['DIABETIC SOCKS 3 PAIRS', 120], ['FOOT CREAM DIABETIC 100ML', 150],
            ['SUGAR-FREE CANDY 100G', 40], ['SUGAR-FREE CHOCOLATE 100G', 60],
            ['INSULIN SYRINGE 1ML 100CT', 120], ['INSULIN PEN NEEDLES 31G 100', 140],
            ['KETONE TEST STRIPS 50CT', 200], ['HBA1C HOME TEST KIT', 350],
            ['CGM SENSOR 2 PACK', 600], ['LIBRE SENSOR', 500],
            ['INSULIN COOLING BAG', 180], ['DIABETES ID BRACELET', 80],
            ['PROTEIN BARS SUGAR-FREE 12CT', 250], ['FIBER SUPPLEMENT 60TAB', 120],
            ['CHROMIUM 200MCG 100TAB', 100], ['ALPHA LIPOIC ACID 60CAP', 250],
            ['CINNAMON EXTRACT 60CAP', 150], ['BERBERINE 500MG 60CAP', 300],
            ['BITTER MELON EXTRACT 60CAP', 180], ['FENUGREEK 60CAP', 120],
            ['VANADIUM 10MG 60TAB', 100], ['GYMNEMA SYLVESTRE 60CAP', 200],
            ['BANABA LEAF EXTRACT 60CAP', 180], ['DIABETIC FOOT CARE KIT', 250],
        ],
        'Eucerin': [
            ['EUCERIN AQUAPHOR 45ML', 200], ['EUCERIN AQUAPHOR 110ML', 350],
            ['EUCERIN PH5 WASHLOTION 200ML', 250], ['EUCERIN PH5 LOTION 400ML', 380],
            ['EUCERIN HYALURON-FILLER DAY SPF15', 500], ['EUCERIN HYALURON-FILLER NIGHT', 480],
            ['EUCERIN HYALURON-FILLER EYE', 400], ['EUCERIN HYALURON SERUM 30ML', 550],
            ['EUCERIN ANTI-PIGMENT DAY SPF30', 450], ['EUCERIN ANTI-PIGMENT NIGHT', 420],
            ['EUCERIN ANTI-PIGMENT SPOT 5ML', 350], ['EUCERIN ANTI-PIGMENT SERUM', 480],
            ['EUCERIN SUN GEL-CREAM SPF50+', 380], ['EUCERIN SUN FLUID SPF50+', 400],
            ['EUCERIN SUN SPRAY SPF50+ 200ML', 420], ['EUCERIN SUN KIDS SPF50+', 380],
            ['EUCERIN DERMOPURE CLEANSER', 280], ['EUCERIN DERMOPURE FLUID', 350],
            ['EUCERIN DERMOPURE MAT FLUID', 320], ['EUCERIN DERMOPURE SERUM', 400],
            ['EUCERIN UREA REPAIR CREAM 5%', 280], ['EUCERIN UREA REPAIR LOTION 10%', 350],
            ['EUCERIN UREA REPAIR FOOT 10%', 200], ['EUCERIN PH5 HAND CREAM 75ML', 120],
            ['EUCERIN ATOPI CONTROL CREAM', 400], ['EUCERIN ATOPI CONTROL LOTION', 380],
            ['EUCERIN VOLUME-FILLER DAY SPF15', 520], ['EUCERIN VOLUME-FILLER NIGHT', 500],
            ['EUCERIN ELASTICITY FILLER OIL', 550], ['EUCERIN ELASTICITY DAY', 480],
            ['EUCERIN ANTI-REDNESS CREAM', 350], ['EUCERIN DERMATOCLEAN MILK', 250],
            ['EUCERIN DERMATOCLEAN TONER', 230], ['EUCERIN DERMATOCLEAN GEL', 260],
            ['EUCERIN HYALURON-FILLER CC CREAM', 400], ['EUCERIN PH5 SHOWER OIL 400ML', 300],
            ['EUCERIN PH5 CREAM 75ML', 200], ['EUCERIN LIP ACTIVE SPF15', 80],
            ['EUCERIN HYALURON MIST SPRAY', 280], ['EUCERIN SUN TINTED CC CREAM', 380],
        ],
        'Melatime': [
            ['MELATIME WHITENING CREAM 50G', 280], ['MELATIME WHITENING SERUM 30ML', 320],
            ['MELATIME DARK SPOT CORRECTOR', 350], ['MELATIME VITAMIN C SERUM 30ML', 300],
            ['MELATIME NIACINAMIDE 10% 30ML', 280], ['MELATIME RETINOL SERUM 30ML', 320],
            ['MELATIME HYALURONIC ACID 30ML', 260], ['MELATIME SUNSCREEN SPF50+', 250],
            ['MELATIME CLEANSER GEL 200ML', 180], ['MELATIME TONER 200ML', 160],
            ['MELATIME NIGHT CREAM 50G', 300], ['MELATIME EYE CREAM 15ML', 250],
            ['MELATIME BODY LOTION 250ML', 200], ['MELATIME LIP BALM SPF30', 80],
            ['MELATIME PEEL MASK 100ML', 220], ['MELATIME SHEET MASK PACK 5', 150],
            ['MELATIME AHA/BHA TONER 200ML', 220], ['MELATIME EXFOLIATING SCRUB', 180],
            ['MELATIME SOOTHING CREAM 50G', 240], ['MELATIME HAND CREAM 75ML', 80],
            ['MELATIME KOJIC ACID SOAP 135G', 60], ['MELATIME ARBUTIN CREAM 50G', 280],
            ['MELATIME GLUTATHIONE CAPS 60', 400], ['MELATIME VITAMIN C TABS 60', 200],
            ['MELATIME COLLAGEN DRINK 10CT', 350], ['MELATIME HAIR SERUM 50ML', 250],
            ['MELATIME ACNE GEL 30ML', 200], ['MELATIME SCAR GEL 30ML', 220],
            ['MELATIME STRETCH MARK CREAM', 280], ['MELATIME INTIMATE WASH 200ML', 150],
            ['MELATIME FOOT CREAM 75ML', 120], ['MELATIME NECK CREAM 50G', 260],
            ['MELATIME CLAY MASK 100ML', 180], ['MELATIME MICELLAR WATER 400ML', 200],
            ['MELATIME BB CREAM SPF30 50ML', 250], ['MELATIME PRIMER 30ML', 200],
            ['MELATIME SETTING SPRAY 100ML', 180], ['MELATIME LIP SCRUB 10G', 60],
            ['MELATIME EYE PATCHES 30PR', 200], ['MELATIME VITAMIN E OIL 30ML', 150],
        ],
        'Tricoyel': [
            ['TRICOYEL ANTI-HAIR LOSS SHAMPOO', 350], ['TRICOYEL ANTI-HAIR LOSS LOTION', 400],
            ['TRICOYEL HAIR GROWTH SERUM 50ML', 450], ['TRICOYEL BIOTIN SHAMPOO 250ML', 300],
            ['TRICOYEL CAFFEINE SHAMPOO 250ML', 320], ['TRICOYEL KERATIN SHAMPOO 250ML', 280],
            ['TRICOYEL CONDITIONER REPAIR 250ML', 280], ['TRICOYEL HAIR MASK KERATIN', 300],
            ['TRICOYEL LEAVE-IN CREAM 150ML', 250], ['TRICOYEL SCALP TREATMENT 100ML', 350],
            ['TRICOYEL HAIR OIL ARGAN 100ML', 280], ['TRICOYEL HAIR SPRAY THERMAL', 220],
            ['TRICOYEL HAIR AMPOULES 10X10ML', 500], ['TRICOYEL MINOXIDIL 2% 60ML', 300],
            ['TRICOYEL MINOXIDIL 5% 60ML', 350], ['TRICOYEL DHT BLOCKER 60CAP', 400],
            ['TRICOYEL BIOTIN 5000MCG 60TAB', 250], ['TRICOYEL SAW PALMETTO 60CAP', 280],
            ['TRICOYEL COLLAGEN HAIR MASK', 350], ['TRICOYEL ONION OIL 100ML', 200],
            ['TRICOYEL ROSEMARY OIL 50ML', 180], ['TRICOYEL CASTOR OIL 100ML', 150],
            ['TRICOYEL JOJOBA OIL 50ML', 200], ['TRICOYEL TEA TREE OIL 30ML', 160],
            ['TRICOYEL PEPPERMINT OIL 30ML', 140], ['TRICOYEL HAIR SERUM SILK', 280],
            ['TRICOYEL PROTEIN TREATMENT', 320], ['TRICOYEL SCALP SCRUB 200ML', 250],
            ['TRICOYEL DRY SHAMPOO 200ML', 200], ['TRICOYEL SPLIT END SERUM', 220],
            ['TRICOYEL CURL CREAM 200ML', 250], ['TRICOYEL STRAIGHTENING CREAM', 280],
            ['TRICOYEL COLOR PROTECT SHAMPOO', 300], ['TRICOYEL DANDRUFF TREATMENT', 280],
            ['TRICOYEL HAIR VITAMINS GUMMY 60', 350], ['TRICOYEL DETANGLING SPRAY', 180],
            ['TRICOYEL HEAT PROTECT SPRAY', 200], ['TRICOYEL SHINE SERUM 50ML', 220],
            ['TRICOYEL VOLUME MOUSSE 200ML', 200], ['TRICOYEL EDGE CONTROL GEL', 150],
        ],
        'Pic Solution': [
            ['PIC SOLUTION THERMOMETER DIGITAL', 120], ['PIC SOLUTION IR THERMOMETER', 450],
            ['PIC SOLUTION BLOOD PRESSURE MON', 500], ['PIC SOLUTION NEBULIZER', 800],
            ['PIC SOLUTION GLUCOSE METER', 350], ['PIC SOLUTION GLUCOSE STRIPS 50', 250],
            ['PIC SOLUTION LANCETS 100CT', 60], ['PIC SOLUTION PULSE OXIMETER', 300],
            ['PIC SOLUTION SYRINGE 5ML 100CT', 80], ['PIC SOLUTION SYRINGE 10ML 50CT', 70],
            ['PIC SOLUTION NEEDLE 23G 100CT', 50], ['PIC SOLUTION BANDAGE 7.5CM', 20],
            ['PIC SOLUTION PLASTER ROLL 5M', 25], ['PIC SOLUTION GAUZE 7.5CM 100CT', 40],
            ['PIC SOLUTION COTTON 100G', 20], ['PIC SOLUTION ALCOHOL SWABS 100', 30],
            ['PIC SOLUTION ICE SPRAY 150ML', 80], ['PIC SOLUTION HOT COLD PACK', 60],
            ['PIC SOLUTION CERVICAL COLLAR', 150], ['PIC SOLUTION ARM SLING', 80],
            ['PIC SOLUTION KNEE SUPPORT', 120], ['PIC SOLUTION ANKLE SUPPORT', 100],
            ['PIC SOLUTION WRIST SUPPORT', 90], ['PIC SOLUTION ELBOW SUPPORT', 100],
            ['PIC SOLUTION BACK SUPPORT BELT', 200], ['PIC SOLUTION COMPRESSION SOCKS', 150],
            ['PIC SOLUTION FEEDING BOTTLE', 60], ['PIC SOLUTION NASAL ASPIRATOR', 50],
            ['PIC SOLUTION PILL CUTTER', 30], ['PIC SOLUTION PILL CRUSHER', 35],
            ['PIC SOLUTION PILL BOX WEEKLY', 40], ['PIC SOLUTION MEDICAL TAPE 5M', 20],
            ['PIC SOLUTION ELASTIC BANDAGE', 30], ['PIC SOLUTION SCISSORS MEDICAL', 45],
            ['PIC SOLUTION TOURNIQUET', 25], ['PIC SOLUTION STETHOSCOPE', 200],
            ['PIC SOLUTION GLOVES LATEX 100', 80], ['PIC SOLUTION GLOVES NITRILE 100', 100],
            ['PIC SOLUTION FACE MASK 50CT', 40], ['PIC SOLUTION SHARP CONTAINER', 50],
        ],
        'Vacation': [
            ['VACATION SUNSCREEN SPF50 150ML', 200], ['VACATION SUNSCREEN SPF30 200ML', 180],
            ['VACATION SUNSCREEN KIDS SPF50', 220], ['VACATION SUNSCREEN SPRAY SPF50', 250],
            ['VACATION AFTER SUN LOTION 200ML', 150], ['VACATION SELF-TANNING LOTION', 200],
            ['VACATION LIP BALM SPF30', 40], ['VACATION SUNSCREEN STICK SPF50', 120],
            ['VACATION TINTED SUNSCREEN SPF50', 230], ['VACATION MINERAL SUNSCREEN', 250],
            ['VACATION BODY MIST SPF30', 180], ['VACATION HAIR SUN SPRAY SPF15', 160],
            ['VACATION SUNSCREEN GEL SPF50', 220], ['VACATION SPORT SUNSCREEN SPF50', 230],
            ['VACATION FACE MIST SPF50', 200], ['VACATION OIL SPF30 100ML', 180],
            ['VACATION ALOE VERA GEL 200ML', 100], ['VACATION COOLING SPRAY 150ML', 120],
            ['VACATION SUNBURN RELIEF GEL', 130], ['VACATION TAN ACCELERATOR', 180],
            ['VACATION INSECT REPELLENT 100ML', 80], ['VACATION CITRONELLA SPRAY', 70],
            ['VACATION TRAVEL KIT SPF50', 300], ['VACATION FACE SPF50+ 50ML', 180],
            ['VACATION DRY TOUCH SPF50 200ML', 200], ['VACATION ULTRA LIGHT SPF50', 220],
            ['VACATION WATER RESISTANT SPF50', 230], ['VACATION SENSITIVE SKIN SPF50', 240],
            ['VACATION BRONZING OIL SPF15', 160], ['VACATION SHIMMER SPRAY SPF30', 200],
            ['VACATION MINERAL FACE SPF50', 250], ['VACATION BABY SPF50+ 100ML', 200],
            ['VACATION SPORT SPRAY SPF50+', 250], ['VACATION ANTI-AGING SPF50+', 280],
            ['VACATION MATTE FINISH SPF50', 220], ['VACATION CLEAR SPRAY SPF50', 230],
            ['VACATION DUO PACK SPF50 2X150', 350], ['VACATION FAMILY PACK SPF50', 400],
            ['VACATION TRAVEL SIZE SPF50 50ML', 90], ['VACATION POCKET SIZE SPF50 30ML', 60],
        ],
        'Dove': [
            ['DOVE BEAUTY BAR 135G', 35], ['DOVE BEAUTY BAR SENSITIVE 135G', 40],
            ['DOVE SHOWER GEL DEEPLY NOUR 250', 85], ['DOVE SHOWER GEL SENSITIVE 500ML', 130],
            ['DOVE BODY LOTION INTENSIVE 400ML', 120], ['DOVE BODY LOTION SILK 400ML', 125],
            ['DOVE HAND CREAM INTENSIVE 75ML', 50], ['DOVE LIP BALM ESSENTIAL', 35],
            ['DOVE SHAMPOO NOURISHING OIL 400', 140], ['DOVE SHAMPOO REPAIR 400ML', 140],
            ['DOVE CONDITIONER NOURISHING 350', 145], ['DOVE CONDITIONER REPAIR 350ML', 145],
            ['DOVE DEO SPRAY ORIGINAL 150ML', 85], ['DOVE DEO SPRAY INVISIBLE 150ML', 90],
            ['DOVE DEO ROLL-ON 50ML', 65], ['DOVE DEO STICK 40ML', 70],
            ['DOVE MEN BODY WASH 400ML', 120], ['DOVE MEN DEO SPRAY 150ML', 85],
            ['DOVE BABY WASH 400ML', 130], ['DOVE BABY LOTION 200ML', 90],
            ['DOVE BABY SHAMPOO 400ML', 130], ['DOVE BABY OIL 200ML', 100],
            ['DOVE BODY WASH MOUSSE ROSE', 130], ['DOVE SCRUB MACADAMIA 225ML', 110],
            ['DOVE HAIR MASK INTENSIVE 180ML', 100], ['DOVE HAIR OIL NOURISHING', 90],
            ['DOVE FACIAL CLEANSER 150ML', 80], ['DOVE MICELLAR WATER 240ML', 100],
            ['DOVE BODY POLISH SUGAR 298G', 120], ['DOVE DRY SHAMPOO 250ML', 95],
            ['DOVE HAIR THERAPY SERUM 100ML', 85], ['DOVE NOURISHING SECRETS LOTION', 110],
            ['DOVE SHOWER FOAM ARGAN 200ML', 100], ['DOVE BATH SALTS 900G', 130],
            ['DOVE ANTIPERSPIRANT CLINICAL', 110], ['DOVE HAND SANITIZER 200ML', 50],
            ['DOVE HAIR SPRAY 250ML', 90], ['DOVE MEN SHAMPOO FRESH 400ML', 130],
            ['DOVE DERMASPA BODY OIL 150ML', 140], ['DOVE SELF-TAN LOTION 200ML', 130],
        ],
        'Garnier': [
            ['GARNIER MICELLAR WATER 400ML', 130], ['GARNIER MICELLAR WATER OIL', 140],
            ['GARNIER VITAMIN C SERUM 30ML', 200], ['GARNIER VITAMIN C CREAM 50ML', 150],
            ['GARNIER PURE ACTIVE GEL 200ML', 90], ['GARNIER PURE ACTIVE 3IN1', 100],
            ['GARNIER ULTRA DOUX SHAMPOO 400', 120], ['GARNIER ULTRA DOUX CONDITIONER', 130],
            ['GARNIER FRUCTIS SHAMPOO 400ML', 110], ['GARNIER FRUCTIS CONDITIONER', 120],
            ['GARNIER HAIR FOOD BANANA 350ML', 140], ['GARNIER HAIR FOOD COCONUT', 140],
            ['GARNIER COLOR NATURALS 1.0', 125], ['GARNIER COLOR NATURALS 4.0', 125],
            ['GARNIER OLIA 5.0', 260], ['GARNIER OLIA 7.0', 265],
            ['GARNIER AMBRE SOLAIRE SPF30', 180], ['GARNIER AMBRE SOLAIRE SPF50', 220],
            ['GARNIER LIGHT CREAM 40ML', 100], ['GARNIER DARK SPOT CORRECTOR', 160],
            ['GARNIER HYDRA BOMB MASK 32G', 30], ['GARNIER CHARCOAL MASK 28G', 30],
            ['GARNIER BB CREAM LIGHT 50ML', 120], ['GARNIER HAND REPAIR 100ML', 50],
            ['GARNIER DEODORANT SPRAY 150ML', 55], ['GARNIER ROLL-ON MINERAL 50ML', 50],
            ['GARNIER BODY TONIC LOTION 400ML', 100], ['GARNIER BODY COCOA BUTTER', 110],
            ['GARNIER EYE ROLL-ON CAFFEINE', 120], ['GARNIER TISSUE MASK MOISTURE', 30],
            ['GARNIER SUM FACE GEL SPF50 50ML', 90], ['GARNIER FAST CLEAR GEL WASH', 80],
            ['GARNIER GREEN LABS SERUM CREAM', 180], ['GARNIER HYALURONIC ALOE GEL', 100],
            ['GARNIER CLEAN SKIN NATURALS', 70], ['GARNIER BIO ARGAN CREAM 50ML', 160],
            ['GARNIER FRUCTIS HAIR OIL 150ML', 100], ['GARNIER MEN DEO SPRAY 150ML', 55],
            ['GARNIER SKIN NATURALS TONER', 80], ['GARNIER PURE ACTIVE CHARCOAL', 110],
        ],
        "L'Oreal": [
            ['LOREAL REVITALIFT DAY CREAM 50ML', 300], ['LOREAL REVITALIFT NIGHT 50ML', 320],
            ['LOREAL REVITALIFT FILLER SERUM', 400], ['LOREAL REVITALIFT EYE CREAM', 280],
            ['LOREAL PARIS MICELLAR WATER 400', 150], ['LOREAL PARIS CLEANSER GEL 150ML', 120],
            ['LOREAL ELVIVE SHAMPOO REPAIR 400', 185], ['LOREAL ELVIVE CONDITIONER 400ML', 170],
            ['LOREAL ELVIVE HAIR MASK 300ML', 200], ['LOREAL ELVIVE OIL EXTRA 100ML', 180],
            ['LOREAL INFALLIBLE FOUNDATION 30', 280], ['LOREAL TRUE MATCH POWDER', 250],
            ['LOREAL LASH PARADISE MASCARA', 220], ['LOREAL MATTE LIPSTICK', 180],
            ['LOREAL STUDIO LINE GEL 150ML', 100], ['LOREAL ELNETT HAIRSPRAY 250ML', 280],
            ['LOREAL MEN EXPERT CLEANSER', 120], ['LOREAL MEN EXPERT MOISTURIZER', 150],
            ['LOREAL MEN EXPERT DEO 150ML', 85], ['LOREAL SERIEEXPERT SHAMPOO', 350],
            ['LOREAL TOTAL REPAIR 5 SHAMPOO', 185], ['LOREAL EXTRAORDINARY OIL CREAM', 200],
            ['LOREAL AGE PERFECT CREAM 50ML', 350], ['LOREAL GOLDEN AGE ROSY CREAM', 380],
            ['LOREAL UV DEFENDER SPF50 50ML', 200], ['LOREAL GLYCOLIC BRIGHT SERUM', 250],
            ['LOREAL HYALURONIC ACID SERUM', 280], ['LOREAL BRIGHT REVEAL PEEL', 200],
            ['LOREAL PURE CLAY MASK 50ML', 130], ['LOREAL SUBLIME BRONZE 200ML', 200],
            ['LOREAL CASTING CREME GLOSS', 180], ['LOREAL PREFERENCE HAIR COLOR', 350],
            ['LOREAL MAGIC RETOUCH SPRAY', 150], ['LOREAL HAIR SPA MASK 250ML', 300],
            ['LOREAL PROFESSIONNEL SHAMPOO', 380], ['LOREAL PROFESSIONNEL MASK', 400],
            ['LOREAL KIDS SHAMPOO 265ML', 100], ['LOREAL SKIN EXPERT TONER 200ML', 120],
            ['LOREAL COLOR RICHE LIP LINER', 150], ['LOREAL TELESCOPIC MASCARA', 250],
        ],
    };

    // ===== CATEGORY & SUBCATEGORY DEFINITIONS =====
    const categories = [
        {
            id: 'hair-care', titleKey: 'catHairCare', icon: '💇',
            subcategories: [
                { id: 'hair-dye', titleKey: 'subHairDye', icon: '🎨' },
                { id: 'conditioner', titleKey: 'subConditioner', icon: '🧴' },
                { id: 'shampoo', titleKey: 'subShampoo', icon: '🫧' },
                { id: 'hair-styling', titleKey: 'subHairStyling', icon: '💈' },
                { id: 'hair-treatment', titleKey: 'subHairTreatment', icon: '✨' },
            ]
        },
        {
            id: 'mother-baby', titleKey: 'catMotherBaby', icon: '👶',
            subcategories: [
                { id: 'baby-food', titleKey: 'subBabyFood', icon: '🍼' },
                { id: 'baby-milk', titleKey: 'subBabyMilk', icon: '🥛' },
                { id: 'diapers', titleKey: 'subDiapers', icon: '👶' },
                { id: 'baby-essentials', titleKey: 'subBabyEssentials', icon: '🧸' },
                { id: 'mother-care', titleKey: 'subMotherCare', icon: '🤱' },
            ]
        },
        {
            id: 'skin-care', titleKey: 'catSkinCare', icon: '🧖',
            subcategories: [
                { id: 'body-care', titleKey: 'subBodyCare', icon: '🧴' },
                { id: 'face-care', titleKey: 'subFaceCare', icon: '🧖' },
                { id: 'eye-care', titleKey: 'subEyeCare', icon: '👁️' },
                { id: 'sun-protection', titleKey: 'subSunProtection', icon: '☀️' },
                { id: 'skin-whitening', titleKey: 'subSkinWhitening', icon: '✨' },
            ]
        },
        {
            id: 'vitamins', titleKey: 'catVitamins', icon: '💊',
            subcategories: [
                { id: 'omega', titleKey: 'subOmega', icon: '🐟' },
                { id: 'vitamins-use', titleKey: 'subVitaminsByUse', icon: '💪' },
                { id: 'multivitamins', titleKey: 'subMultivitamins', icon: '💊' },
                { id: 'minerals', titleKey: 'subMinerals', icon: '🧬' },
                { id: 'special-supp', titleKey: 'subSpecialSupp', icon: '🌿' },
            ]
        },
        {
            id: 'daily-care', titleKey: 'catDailyCare', icon: '🏠',
            subcategories: [
                { id: 'women-care', titleKey: 'subWomenCare', icon: '👩' },
                { id: 'oral-care', titleKey: 'subOralCare', icon: '🦷' },
                { id: 'body-fragrance', titleKey: 'subBodyFragrance', icon: '🌸' },
                { id: 'personal-care', titleKey: 'subPersonalCare', icon: '🩺' },
                { id: 'home-essentials', titleKey: 'subHomeEssentials', icon: '🏠' },
            ]
        },
    ];

    const brands = [
        { id: 'Jamieson', name: 'Jamieson', logo: null },
        { id: 'La Roche Posay', name: 'La Roche-Posay', logo: null },
        { id: 'Bioderma', name: 'Bioderma', logo: null },
        { id: 'Bobai', name: 'Bobai', logo: 'images6/bobq.png' },
        { id: 'Mounjaro', name: 'Mounjaro', logo: null },
        { id: 'Eucerin', name: 'Eucerin', logo: null },
        { id: 'Melatime', name: 'Melatime', logo: null },
        { id: 'Tricoyel', name: 'Tricoyel', logo: null },
        { id: 'Pic Solution', name: 'Pic Solution', logo: null },
        { id: 'Vacation', name: 'Vacation', logo: null },
        { id: 'StarVille', name: 'StarVille', logo: 'images6/stvv.jpg' },
        { id: 'CLARY', name: 'CLARY', logo: 'images6/clqq.jpg' },
        { id: 'BLESS', name: 'BLESS', logo: 'images6/bless.jpg' },
        { id: 'Dove', name: 'Dove', logo: null },
        { id: 'Garnier', name: 'Garnier', logo: null },
        { id: "L'Oreal", name: "L'Oréal", logo: null },
    ];

    // ===== PRODUCT GENERATION =====
    const hueMap = {
        'hair-dye': 320, 'conditioner': 200, 'shampoo': 180, 'hair-styling': 260, 'hair-treatment': 340,
        'baby-food': 40, 'baby-milk': 30, 'diapers': 50, 'baby-essentials': 20, 'mother-care': 350,
        'body-care': 160, 'face-care': 300, 'eye-care': 270, 'sun-protection': 45, 'skin-whitening': 310,
        'omega': 210, 'vitamins-use': 130, 'multivitamins': 100, 'minerals': 190, 'special-supp': 140,
        'women-care': 330, 'oral-care': 170, 'body-fragrance': 290, 'personal-care': 220, 'home-essentials': 60,
    };

    const existingMapping = {
        'shampoo': existingProducts.shampoo,
        'conditioner': existingProducts.conditioner,
        'baby-essentials': existingProducts.babycare,
        'face-care': existingProducts.facecare,
        'sun-protection': existingProducts.sunprotection,
        'body-care': existingProducts.bodycare,
        'skin-whitening': existingProducts.skinwhitening,
        'personal-care': existingProducts.medicaldevices,
    };

    // Split vitamins across subcategories
    const vitaminProducts = existingProducts.vitamins;
    const omegaProducts = vitaminProducts.filter(p => p.name.includes('OMEGA') || p.name.includes('FISH'));
    const vitByUseProducts = vitaminProducts.filter(p =>
        p.name.includes('LIMITLESS') || p.name.includes('DOZOVA') || p.name.includes('NERVIZAM'));
    const multiVitProducts = vitaminProducts.filter(p => p.name.includes('CENTRUM'));

    function getSubcategoryProducts(subcatId) {
        const hue = hueMap[subcatId] || 160;
        let products = [];

        // Add existing products if available
        if (subcatId === 'omega') products = [...omegaProducts];
        else if (subcatId === 'vitamins-use') products = [...vitByUseProducts];
        else if (subcatId === 'multivitamins') products = [...multiVitProducts];
        else if (existingMapping[subcatId]) products = [...existingMapping[subcatId]];

        // Add generated products from templates
        const templates = subcatTemplates[subcatId];
        if (templates) {
            templates.forEach((tmpl, i) => {
                const id = `${subcatId}_g${i}`;
                // Check if similar product already exists
                if (!products.find(p => p.name === tmpl[0])) {
                    products.push({
                        id: id,
                        name: tmpl[0],
                        price: tmpl[1],
                        image: phImg(tmpl[0], hue),
                    });
                }
            });
        }

        // Ensure exactly 30 products
        return products.slice(0, 30);
    }

    function getBrandProducts(brandId) {
        let products = [];
        const hue = (brands.findIndex(b => b.id === brandId) * 23) % 360;

        // Add existing brand products
        if (existingBrands[brandId]) {
            products = [...existingBrands[brandId]];
        }

        // Add generated products
        const templates = brandTemplates[brandId];
        if (templates) {
            templates.forEach((tmpl, i) => {
                const id = `br_${brandId.replace(/\s+/g, '_')}_g${i}`;
                if (!products.find(p => p.name === tmpl[0])) {
                    products.push({
                        id: id,
                        name: tmpl[0],
                        price: tmpl[1],
                        image: phImg(tmpl[0], hue),
                    });
                }
            });
        }

        return products.slice(0, 40);
    }

    // Get ALL products for search
    function getAllProducts() {
        const all = [];
        const seen = new Set();
        categories.forEach(cat => {
            cat.subcategories.forEach(sub => {
                getSubcategoryProducts(sub.id).forEach(p => {
                    if (!seen.has(p.id)) { seen.add(p.id); all.push(p); }
                });
            });
        });
        brands.forEach(br => {
            getBrandProducts(br.id).forEach(p => {
                if (!seen.has(p.id)) { seen.add(p.id); all.push(p); }
            });
        });
        return all;
    }

    // ===== SLIDER DATA =====
    const slides = [
        { image: 'images2/slider1.png', titleKey: 'slide1Title', descKey: 'slide1Desc' },
        { image: 'images2/slider2.png', titleKey: 'slide2Title', descKey: 'slide2Desc' },
        { image: 'images2/slider3.png', titleKey: 'slide3Title', descKey: 'slide3Desc' },
        { image: 'images2/slider4.png', titleKey: 'slide4Title', descKey: 'slide4Desc' },
        { image: 'images2/slider5.png', titleKey: 'slide5Title', descKey: 'slide5Desc' },
        { image: 'images2/slider6.jpg', titleKey: 'slide6Title', descKey: 'slide6Desc' },
    ];

    // ===== DOM READY =====
    document.addEventListener('DOMContentLoaded', () => {
        initLanguage();
        initGreeting();
        initSlider();
        renderCategories();
        renderBrands();
        initSearch();
        initCart();
        updateCartUI();

        // Language toggle
        document.getElementById('langToggle').addEventListener('click', toggleLanguage);

        // Cart button
        document.getElementById('cartBtn').addEventListener('click', openCart);
    });

    // ===== GREETING =====
    function initGreeting() {
        updateGreeting();
        setInterval(updateGreeting, 60000);
    }

    function updateGreeting() {
        const hour = new Date().getHours();
        const el = document.getElementById('greetingText');
        const icon = document.getElementById('greetingIcon');
        if (hour >= 5 && hour < 17) {
            el.textContent = t('morning');
            icon.textContent = '☀️';
        } else {
            el.textContent = t('evening');
            icon.textContent = '🌙';
        }
    }

    // ===== LANGUAGE =====
    function initLanguage() {
        applyLanguage();
    }

    function toggleLanguage() {
        lang = lang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('pharmacy_lang', lang);
        applyLanguage();
    }

    function applyLanguage() {
        const body = document.body;
        if (lang === 'en') {
            body.classList.add('ltr');
            body.setAttribute('dir', 'ltr');
            document.documentElement.lang = 'en';
        } else {
            body.classList.remove('ltr');
            body.setAttribute('dir', 'rtl');
            document.documentElement.lang = 'ar';
        }

        // Update all translatable elements
        document.querySelectorAll('[data-t]').forEach(el => {
            el.textContent = t(el.dataset.t);
        });
        document.querySelectorAll('[data-t-placeholder]').forEach(el => {
            el.placeholder = t(el.dataset.tPlaceholder);
        });

        // Update toggle button
        const btn = document.getElementById('langToggle');
        btn.textContent = lang === 'ar' ? 'EN' : 'عربي';

        // Update dynamic content
        updateGreeting();
        renderCategories();
        renderBrands();

        // Update slider captions
        const slideEls = document.querySelectorAll('.slide');
        slideEls.forEach((el, i) => {
            if (slides[i]) {
                const h3 = el.querySelector('.slide-content h3');
                const p = el.querySelector('.slide-content p');
                if (h3) h3.textContent = t(slides[i].titleKey);
                if (p) p.textContent = t(slides[i].descKey);
            }
        });

        // Re-render products modal if open
        if (document.getElementById('productsModal').classList.contains('active')) {
            renderProductsPage();
        }

        // Update cart
        updateCartUI();

        // Update footer
        updateFooter();
    }

    function updateFooter() {
        const els = {
            'footerAboutTitle': 'footerAbout',
            'footerAboutText': 'footerAboutText',
            'footerContactTitle': 'footerContact',
            'footerLinksTitle': 'footerLinks',
            'footerCopyright': 'footerCopyright',
        };
        Object.entries(els).forEach(([id, key]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = t(key);
        });
    }

    // ===== SLIDER =====
    let currentSlide = 0;
    let slideInterval;

    function initSlider() {
        const track = document.getElementById('sliderTrack');
        const dotsContainer = document.getElementById('sliderDots');

        // Build slides
        slides.forEach((s, i) => {
            const div = document.createElement('div');
            div.className = 'slide' + (i === 0 ? ' active' : '');
            div.innerHTML = `
                <div class="slide-bg" style="background-image:url('${s.image}')"></div>
                <div class="slide-overlay"></div>
                <div class="slide-content">
                    <h3>${t(s.titleKey)}</h3>
                    <p>${t(s.descKey)}</p>
                </div>
            `;
            track.appendChild(div);

            const dot = document.createElement('button');
            dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => { goToSlide(i); resetAutoplay(); });
            dotsContainer.appendChild(dot);
        });

        document.getElementById('sliderPrev').addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoplay(); });
        document.getElementById('sliderNext').addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoplay(); });

        startAutoplay();
    }

    function goToSlide(index) {
        const slideEls = document.querySelectorAll('.slide');
        const dotEls = document.querySelectorAll('.slider-dot');
        slideEls[currentSlide]?.classList.remove('active');
        dotEls[currentSlide]?.classList.remove('active');
        currentSlide = ((index % slides.length) + slides.length) % slides.length;
        slideEls[currentSlide]?.classList.add('active');
        dotEls[currentSlide]?.classList.add('active');
    }

    function startAutoplay() { slideInterval = setInterval(() => goToSlide(currentSlide + 1), 3000); }
    function stopAutoplay() { clearInterval(slideInterval); }
    function resetAutoplay() { stopAutoplay(); startAutoplay(); }

    // ===== CATEGORIES =====
    function renderCategories() {
        const grid = document.getElementById('categoriesGrid');
        grid.innerHTML = '';
        categories.forEach(cat => {
            const card = document.createElement('div');
            card.className = 'category-card';
            card.innerHTML = `
                <div class="category-card-inner">
                    <div class="category-icon">${cat.icon}</div>
                    <div class="category-name">${t(cat.titleKey)}</div>
                    <div class="category-count">${cat.subcategories.length * 30} ${t('products')}</div>
                </div>
            `;
            card.addEventListener('click', () => openSubcategoryModal(cat));
            grid.appendChild(card);
        });
    }

    // ===== SUBCATEGORY MODAL =====
    function openSubcategoryModal(category) {
        const overlay = document.getElementById('subcategoryOverlay');
        const title = document.getElementById('subcategoryTitle');
        const list = document.getElementById('subcategoryList');

        title.textContent = t(category.titleKey);
        list.innerHTML = '';

        category.subcategories.forEach(sub => {
            const item = document.createElement('div');
            item.className = 'subcategory-item';
            item.innerHTML = `
                <div class="subcategory-item-icon">${sub.icon}</div>
                <span class="subcategory-item-name">${t(sub.titleKey)}</span>
                <span class="subcategory-item-arrow">◂</span>
            `;
            item.addEventListener('click', () => {
                closeSubcategoryModal();
                openProductsModal(t(sub.titleKey), getSubcategoryProducts(sub.id));
            });
            list.appendChild(item);
        });

        overlay.classList.add('active');

        // Close handlers
        document.getElementById('subcategoryClose').onclick = closeSubcategoryModal;
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeSubcategoryModal();
        });
    }

    function closeSubcategoryModal() {
        document.getElementById('subcategoryOverlay').classList.remove('active');
    }

    // ===== BRANDS =====
    function renderBrands() {
        const grid = document.getElementById('brandsGrid');
        grid.innerHTML = '';
        brands.forEach(brand => {
            const card = document.createElement('div');
            card.className = 'brand-card';
            if (brand.logo) {
                card.innerHTML = `
                    <img class="brand-logo" src="${brand.logo}" alt="${brand.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
                    <span class="brand-name-text" style="display:none">${brand.name}</span>
                `;
            } else {
                const hue = (brands.indexOf(brand) * 23) % 360;
                card.innerHTML = `
                    <div class="brand-logo" style="width:80px;height:60px;display:flex;align-items:center;justify-content:center;background:hsl(${hue},35%,95%);border-radius:8px;font-weight:800;font-size:0.75rem;color:hsl(${hue},40%,40%);text-align:center;padding:4px;">${brand.name}</div>
                    <span class="brand-name-text">${brand.name}</span>
                `;
            }
            card.addEventListener('click', () => {
                openProductsModal(brand.name, getBrandProducts(brand.id));
            });
            grid.appendChild(card);
        });
    }

    // ===== PRODUCTS MODAL =====
    function openProductsModal(title, products) {
        currentProductsData = products;
        currentPage = 1;
        currentSort = 'default';
        currentProductSearch = '';

        const modal = document.getElementById('productsModal');
        document.getElementById('productsModalTitle').textContent = title;
        document.getElementById('productsSearchInput').value = '';
        document.getElementById('productsSortSelect').value = 'default';

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        renderProductsPage();

        // Event listeners
        document.getElementById('productsSearchInput').oninput = (e) => {
            currentProductSearch = e.target.value.toLowerCase();
            currentPage = 1;
            renderProductsPage();
        };
        document.getElementById('productsSortSelect').onchange = (e) => {
            currentSort = e.target.value;
            currentPage = 1;
            renderProductsPage();
        };
        document.getElementById('productsBack').onclick = closeProductsModal;
        document.getElementById('productsClose').onclick = closeProductsModal;
    }

    function closeProductsModal() {
        document.getElementById('productsModal').classList.remove('active');
        document.body.style.overflow = '';
    }

    function getFilteredSortedProducts() {
        let filtered = [...currentProductsData];

        // Search filter
        if (currentProductSearch) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(currentProductSearch)
            );
        }

        // Sort
        switch (currentSort) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }

        return filtered;
    }

    function renderProductsPage() {
        const grid = document.getElementById('productsGrid');
        const paginationEl = document.getElementById('productsPagination');
        const filtered = getFilteredSortedProducts();
        const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);

        if (currentPage > totalPages) currentPage = totalPages || 1;

        const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
        const pageProducts = filtered.slice(start, start + PRODUCTS_PER_PAGE);

        // Render products
        grid.innerHTML = '';
        if (pageProducts.length === 0) {
            grid.innerHTML = `
                <div class="products-empty" style="grid-column:1/-1">
                    <div class="empty-icon">🔍</div>
                    <p>${t('noProducts')}</p>
                </div>
            `;
        } else {
            pageProducts.forEach(product => {
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = `
                    <div class="product-image-wrapper">
                        <img src="${product.image}" alt="${product.name}" loading="lazy"
                             onerror="this.src='${phImg(product.name, 160)}'">
                    </div>
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-price">${product.price.toFixed(2)} <span class="currency">${t('currency')}</span></div>
                        <button class="product-add-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
                            <span class="btn-icon">🛒</span> ${t('addToCart')}
                        </button>
                    </div>
                `;
                card.querySelector('.product-add-btn').addEventListener('click', handleAddToCart);
                grid.appendChild(card);
            });
        }

        // Render pagination
        paginationEl.innerHTML = '';
        if (totalPages > 1) {
            // Prev button
            const prevBtn = document.createElement('button');
            prevBtn.className = 'page-btn';
            prevBtn.textContent = lang === 'ar' ? '→' : '←';
            prevBtn.disabled = currentPage === 1;
            prevBtn.addEventListener('click', () => { currentPage--; renderProductsPage(); scrollProductsTop(); });
            paginationEl.appendChild(prevBtn);

            // Page numbers
            for (let i = 1; i <= totalPages; i++) {
                if (totalPages > 7 && i > 3 && i < totalPages - 1 && Math.abs(i - currentPage) > 1) {
                    if (i === 4 || i === totalPages - 2) {
                        const dots = document.createElement('span');
                        dots.className = 'page-btn';
                        dots.textContent = '...';
                        dots.style.cursor = 'default';
                        paginationEl.appendChild(dots);
                    }
                    continue;
                }
                const btn = document.createElement('button');
                btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
                btn.textContent = i;
                btn.addEventListener('click', () => { currentPage = i; renderProductsPage(); scrollProductsTop(); });
                paginationEl.appendChild(btn);
            }

            // Next button
            const nextBtn = document.createElement('button');
            nextBtn.className = 'page-btn';
            nextBtn.textContent = lang === 'ar' ? '←' : '→';
            nextBtn.disabled = currentPage === totalPages;
            nextBtn.addEventListener('click', () => { currentPage++; renderProductsPage(); scrollProductsTop(); });
            paginationEl.appendChild(nextBtn);
        }
    }

    function scrollProductsTop() {
        document.querySelector('.products-grid-wrapper')?.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ===== SEARCH =====
    function initSearch() {
        const input = document.getElementById('mainSearchInput');
        const results = document.getElementById('searchResults');
        let debounce;

        input.addEventListener('input', () => {
            clearTimeout(debounce);
            debounce = setTimeout(() => {
                const query = input.value.trim().toLowerCase();
                if (query.length < 2) {
                    results.classList.remove('active');
                    return;
                }

                const allProducts = getAllProducts();
                const matches = allProducts.filter(p =>
                    p.name.toLowerCase().includes(query)
                ).slice(0, 8);

                if (matches.length === 0) {
                    results.innerHTML = `<div class="search-no-results">${t('noResults')}</div>`;
                } else {
                    results.innerHTML = matches.map(p => `
                        <div class="search-result-item" data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-image="${p.image}">
                            <img src="${p.image}" alt="${p.name}" onerror="this.src='${phImg(p.name, 160)}'">
                            <div class="search-result-info">
                                <h4>${p.name}</h4>
                                <span class="search-result-price">${p.price.toFixed(2)} ${t('currency')}</span>
                            </div>
                            <button class="search-result-add">${t('addToCart')}</button>
                        </div>
                    `).join('');

                    results.querySelectorAll('.search-result-add').forEach(btn => {
                        btn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            const item = btn.closest('.search-result-item');
                            addToCart({
                                id: item.dataset.id,
                                name: item.dataset.name,
                                price: parseFloat(item.dataset.price),
                                image: item.dataset.image,
                            });
                        });
                    });
                }

                results.classList.add('active');
            }, 250);
        });

        // Close search results when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.search-wrapper')) {
                results.classList.remove('active');
            }
        });
    }

    // ===== CART =====
    function initCart() {
        // Load cart from localStorage
        cart = JSON.parse(localStorage.getItem('pharmacy_cart')) || [];
    }

    function saveCart() {
        localStorage.setItem('pharmacy_cart', JSON.stringify(cart));
    }

    function handleAddToCart(e) {
        const btn = e.currentTarget;
        addToCart({
            id: btn.dataset.id,
            name: btn.dataset.name,
            price: parseFloat(btn.dataset.price),
            image: btn.dataset.image,
        });
    }

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        saveCart();
        updateCartUI();
        showToast(t('addedToCart'), 'success');
    }

    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        saveCart();
        updateCartUI();
        renderCartItems();
    }

    function updateQuantity(productId, delta) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(productId);
                return;
            }
            saveCart();
            updateCartUI();
            renderCartItems();
        }
    }

    function updateCartUI() {
        const badge = document.getElementById('cartBadge');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.classList.toggle('hidden', totalItems === 0);
    }

    function openCart() {
        const overlay = document.getElementById('cartOverlay');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        renderCartItems();

        document.getElementById('cartClose').onclick = closeCart;
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeCart();
        });
    }

    function closeCart() {
        document.getElementById('cartOverlay').classList.remove('active');
        document.body.style.overflow = '';
    }

    function renderCartItems() {
        const container = document.getElementById('cartItemsList');
        const totalEl = document.getElementById('cartTotalValue');
        const checkoutBtn = document.getElementById('checkoutBtn');

        // Update header text
        document.getElementById('cartHeaderTitle').textContent = t('cart');
        document.getElementById('cartTotalLabel').textContent = t('total');
        checkoutBtn.querySelector('span').textContent = t('checkout');

        if (cart.length === 0) {
            container.innerHTML = `
                <div class="cart-empty">
                    <div class="empty-cart-icon">🛒</div>
                    <p>${t('cartEmpty')}</p>
                    <p style="font-size:0.85rem;margin-top:4px;color:var(--text-muted)">${t('cartEmptyDesc')}</p>
                </div>
            `;
            totalEl.textContent = '0.00 ' + t('currency');
            return;
        }

        let total = 0;
        container.innerHTML = '';

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='${phImg(item.name, 160)}'">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(2)} ${t('currency')}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}" title="${t('delete')}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;

            // Event listeners
            div.querySelector('[data-action="decrease"]').addEventListener('click', () => updateQuantity(item.id, -1));
            div.querySelector('[data-action="increase"]').addEventListener('click', () => updateQuantity(item.id, 1));
            div.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(item.id));

            container.appendChild(div);
        });

        totalEl.textContent = total.toFixed(2) + ' ' + t('currency');

        // Checkout
        checkoutBtn.onclick = checkout;
    }

    function checkout() {
        if (cart.length === 0) {
            showToast(t('orderEmpty'), 'error');
            return;
        }

        let msg = lang === 'ar'
            ? 'مرحباً، أود طلب المنتجات التالية:\n\n'
            : 'Hello, I would like to order:\n\n';

        let total = 0;
        const cur = t('currency');

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            msg += `- ${item.name}\n`;
            msg += lang === 'ar'
                ? `  الكمية: ${item.quantity} | السعر: ${item.price.toFixed(2)} ${cur}\n`
                : `  Qty: ${item.quantity} | Price: ${item.price.toFixed(2)} ${cur}\n`;
        });

        msg += '\n' + (lang === 'ar' ? '─'.repeat(30) : '─'.repeat(30));
        msg += '\n' + (lang === 'ar'
            ? `الإجمالي: ${total.toFixed(2)} ${cur}`
            : `Total: ${total.toFixed(2)} ${cur}`);
        msg += '\n\n' + (lang === 'ar'
            ? 'الرجاء تأكيد الطلب وتحديد طريقة الدفع والتوصيل.'
            : 'Please confirm the order and delivery method.');

        const whatsappNumber = '966501234567';
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

        showToast(t('orderSuccess'), 'success');

        setTimeout(() => {
            window.open(url, '_blank');
            cart = [];
            saveCart();
            updateCartUI();
            renderCartItems();
        }, 800);
    }

    // ===== TOAST =====
    function showToast(message, type = 'success') {
        // Remove existing toast
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

})();
