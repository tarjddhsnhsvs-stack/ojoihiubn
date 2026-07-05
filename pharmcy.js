document.addEventListener('DOMContentLoaded', () => {

    // --- Dynamic Greeting (صباح الخير / مساء الخير) ---
    const greetingTextElement = document.getElementById('greeting-text');
    function setGreeting() {
        const hour = new Date().getHours();
        if (hour < 18) { // Before 6 PM
            greetingTextElement.textContent = 'صباح الخير';
        } else { // 6 PM or later
            greetingTextElement.textContent = 'مساء الخير';
        }
    }
    setGreeting(); // Set greeting on load
    setInterval(setGreeting, 60 * 60 * 1000); // Update greeting hourly, though it only changes at 6 PM

    // --- Product Data (Adjust product image paths if changed due to numeric names) ---
    const products = {
        'shampoos': [
            { id: 'sh001', name: 'DOVE Shampoo الزيوت المغذية للعناية بالشعر', image: 'images4/ssj.jpg', price: 140.00, description: ' ' },
            { id: 'sh002', name: 'DOVE SHAMPOO الاصلاح المكثف', image: 'images4/images.jpg', price: 140.00, description: '' },
            { id: 'sh003', name: 'DOVE SHAMPOO بزيت الافوكادوخلاصة الاذريون', image: 'images4/ssaas.webp', price: 140.00, description: '' },
            { id: 'sh004', name: 'DOVE SHAMPOO ضد تساقط الشعر', image: 'images4/ssdds.jpg', price: 140.00, description: '' },
            { id: 'sh005', name: 'ELVIVE SHAMPOO للشعر التالف', image: 'images4/ssh.jpg', price: 185.00, description: '' },
            { id: 'sh006', name: 'ELVIVE SHAMPOO للشعر الفاقد الترطيب', image: 'images4/ssa.jpg', price: 185.00, description: '' },
            { id: 'sh007', name: 'ELVIVE SHAMPOO للشعر القابل للتساقط', image: 'images4/ssq.jpg', price: 185.00, description: '' },
            { id: 'sh008', name: 'ELVIVE SHAMPOO 200ML للشعر الفاقد الترطيب ', image: 'images4/SSSDD.webp', price: 95.00, description: '' },
            { id: 'sh009', name: 'ELVIVE SHAMPOO للشعر شديد الجفاف', image: 'images4/vvv.jpg', price: 185.00, description: '' },
            { id: 'sh0010', name: 'ELVIVE CONDITIONER للشعر العادى و الجاف', image: 'images4/ssw.jpg', price: 150.00, description: '' },
            { id: 'sh0011', name: 'SPARKLE SHAMPOO  للشعر العادي', image: 'images4/ssg.jpg', price: 100.00, description: '' },
            { id: 'sh0012', name: 'SPARKLE SHAMPOO لشعر الامع', image: 'images4/ssr.jpg', price: 65.00, description: '' },
            { id: 'sh0013', name: 'SPARKLE SHAMPOO للشعر الجاف ', image: 'images4/stdfy.jpg', price: 65.00, description: '' },
            { id: 'sh0014', name: 'VATIKA SHAMPOO يحافظ علي الرطوبة', image: 'images4/ssf.jpg', price: 90.00, description: '' },
            { id: 'sh0015', name: 'VATIKA SHAMPOO يصلح ويحافظ', image: 'images4/ssd.jpg', price: 90.00, description: '' },
            { id: 'sh0016', name: 'VATIKA SHAMPOO للحماية من تساقط الشعر', image: 'images4/ssp.jpg', price: 90.00, description: '' },
            { id: 'sh0017', name: 'RECIPE SHAMPOO برائحة جوز الهند', image: 'images4/ssoo.jpg', price: 125.00, description: '' },
            { id: 'sh0018', name: 'RECIPE SHAMPOO برائحة المارشميلو', image: 'images4/ssdd.jpg', price: 125.00, description: '' },
            { id: 'sh0019', name: 'RECIPE SHAMPOO برائحة التوت ', image: 'images4/ssnn.jpg', price: 125.00, description: '' },
            { id: 'sh0020', name: 'RECIPE SHAMPOO برائحة الموكا', image: 'images4/sssw.jpg', price: 125.00, description: '' },
            { id: 'sh0021', name: 'PANTENE SHAMPOO ضد تساقط الشعر', image: 'images4/ssee.jpg', price: 200.00, description: '' },
            { id: 'sh0022', name: 'PANTENE SHAMPOO انسيابي وحريري', image: 'images4/sstt.jpg', price: 200.00, description: '' },
            { id: 'sh0023', name: ' BOBANA SHAMPOO ARGAN OIL 400ML', image: 'images4/ssu.jpg', price: 130.00, description: '' },
            { id: 'sh0024', name: 'BOBANA SHAMPOO COCONUT OIL 400ML', image: 'images4/SSAAC.webp', price: 130.00, description: 'بزيت جوز الهند لترطيب الشعر الجاف و الهائش' },
            { id: 'sh0025', name: 'BOBANA LEAVE-IN CREAM BLACK GARLIC OIL GARLIC OIL 200ML', image: 'images4/sso.webp', price: 110.00, description: ' كريم بوبانا بزيت الثوم الاسود' },
            { id: 'sh0026', name: 'BOBANA LEAVE-IN CREAM ARGAN OIL 200ML', image: 'images4/SSCXC.webp', price: 110.00, description: 'كريم بوبانا بزيت الارجان' },
            { id: 'sh0027', name: 'CLEAR SHAMPOO 360 ضد القشرة بالنعناع المنعش', image: 'images4/sst.jpg', price: 185.00, description: '' },
            { id: 'sh0028', name: 'CLEAR SHAMPOO 360 بخلاصة بن القهوة ', image: 'images4/ssy.jpg', price: 185.00, description: '' },
            { id: 'sh0029', name: 'SUNSILK SHAMPOO لشعر مرطب وانسيابي بشكل طبيعي ', image: 'images4/sshhm.jpg', price: 135.00, description: 'لشعر مرطب وانسيابي بشكل طبيعي ' },
            { id: 'sh0030', name: 'SUNSILK SHAMPOO 350ML ناعم وانسيابي ', image: 'images4/zzz.jpg', price: 135.00, description: '' },
            { id: 'sh0031', name: 'SUNSILK SHAMPOO 350ML الحل لتساقط الشعر', image: 'images4/xxm.jpg', price: 135.00, description: '' },
            { id: 'sh0032', name: 'SUNSILK SHAMPOO 350ML لمعان ساحر للشعر الاسود', image: 'images4/sse.jpg', price: 135.00, description: '' },
        ],
        'medical-devices': [
            { id: 'md001', name: 'ACCU-CHEK ACTIV جهاز ', image: 'images3/ggc.jpg', price: 600.00, description: 'جهاز قياس سكر' },
            { id: 'md002', name: 'MIRENA', image: 'images3/gge.jpg', price: 1911.00, description: '' },
            { id: 'md003', name: 'GRANZIA ترمومتر ديجيتال', image: 'images3/ggf.jpg', price: 120.00, description: 'ترمومتر ديجيتال' },
            { id: 'md004', name: 'GRANZIA جهاز ضعط', image: 'images3/ggg.jpg', price: 1500.00, description: 'جهاز قياس ضغط الدم ' },
            { id: 'md005', name: 'PERFECTA BIANCA شرائط جهاز', image: 'images3/ggh.png', price: 450.00, description: 'شرائط جهاز السكر' },
            { id: 'md006', name: 'ACCU-CHEK INSTANT 50 شرائط', image: 'images3/ggk.jpg', price: 650.00, description: 'شرائط جهاز سكر ' },
            { id: 'md007', name: 'pedo comfort', image: 'images3/ggn.jpg', price: 950.00, description: 'لقياس درجة الحرارة بدقة وسرعة.' },
            { id: 'md008', name: 'DERMA ROLLER', image: 'images3/ggo.jpg', price: 230.00, description: '' },
            { id: 'md009', name: 'ACCU-CHEK INSTANT جهاز سكر', image: 'images3/ggs.jpg', price: 500.00, description: 'جهاز سكر' },
            { id: 'md0010', name: 'ACCU-CHEK PERFORMA 50 شرئط ', image: 'images3/ggq.jpg', price: 420.00, description: 'شرئط سكر ' },
            { id: 'md0011', name: 'coco wax جهاز شامع ', image: 'images3/ggt.jpg', price: 195.00, description: 'جهاز شامع' },
            { id: 'md0012', name: 'Dixy  ميزان', image: 'images3/ggv.jpg', price: 800.00, description: 'ميزان ديجيتال' },
            { id: 'md0013', name: 'GRANZIA NEBULIZER', image: 'images3/ggz.png', price: 1350.00, description: 'جهاز بخار' },
        ],
        'vitamins': [
            { id: 'v001', name: 'NOU OMEGA-3 FISH OIL ', image: 'images1/vvp.jpg', price: 1100.00, description: '' },
            { id: 'v002', name: 'NOU C-1000 IMMUNE SYSTEM ', image: 'images1/vva.jpg', price: 1150.00, description: '' },
            { id: 'v003', name: 'NOU VITAMIN D-3 1000', image: 'images1/vvm.jpg', price: 800.00, description: '' },
            { id: 'v004', name: 'LIMITLESS POWER MAX ', image: 'images1/vvk.png', price: 285.00, description: '' },
            { id: 'v005', name: 'LIMITLESS PROSTANORM MAX ', image: 'images1/vvj.png', price: 410.00, description: '' },
            { id: 'v006', name: 'LIMITLESS CO Q10', image: 'images1/vvi.jpg', price: 320.00, description: '' },
            { id: 'v007', name: 'LIMITLESS TURMERIC 500G', image: 'images1/vvh.jpg', price: 385.00, description: '' },
            { id: 'v008', name: 'NERVIZAM ', image: 'images1/vvy.webp', price: 450.00, description: '' },
            { id: 'v009', name: 'LIMITLESS LACTASE', image: 'images1/vvxx.jpg', price: 360.00, description: '' },
            { id: 'v0010', name: 'LIMITLESS OMEGA-3 30 TAB', image: 'images1/vvx.png', price: 198.00, description: '' },
            { id: 'v0011', name: 'LIMITLESS PRENATAL ORIGINAL ', image: 'images1/vvo.jpg', price: 165.00, description: '' },
            { id: 'v0012', name: 'LIMITLESS MAN MAX ', image: 'images1/vvz.webp', price: 240.00, description: '' },
            { id: 'v0013', name: 'LIMITLESS WOMAN MAX', image: 'images1/vvl.webp', price: 240.00, description: '' },
            { id: 'v0014', name: 'CENTRUM MEN 100TAB', image: 'images1/vve.jpg', price: 810.00, description: '' },
            { id: 'v0015', name: 'CENTRUM WOMEN 30TAB', image: 'images1/vvw.jpg', price: 265.00, description:'' },
            { id: 'v0016', name: 'CENTRUM WITH LUTEIN 30TAB', image: 'images1/vvt.webp', price: 265.00, description: '' },
            { id: 'v0017', name: 'CENTRUM SILVER 30TAB', image: 'images1/vvr.jpg', price: 290.00, description: '' },            
            { id: 'v0018', name: 'ARGININE +CITRULLINE 1000MG', image: 'images1/vvb.webp', price: 290.00, description: '' },
            { id: 'v0019', name: 'DOZOVA WOMAN MAX 30TAB', image: 'images1/vvg.jpg', price: 260.00, description: '' },
            { id: 'v0020', name: 'DOZOVA MELATONIN 5MG 60TAB', image: 'images1/vvs.png', price: 250.00, description: '' },
            { id: 'v0021', name: 'DOZOVA ASHWAGANDHA 300MG 60TAB', image: 'images1/vvf.jpg', price: 400.00, description: '' },
            { id: 'v0022', name: 'DOZOVA MAN MAX 30TAB', image: 'images1/vvd.jpg', price: 260.00, description: '' },
        ],
        'baby-care': [
            { id: 'bc001', name: 'PENDOULINE KIDS SHAMPOO 450ML', image: 'images5/bbqq.jpg', price: 200.00, description: '' },
            { id: 'bc002', name: 'PENDOULINE KIDS SHAMPOO 65ML', image: 'images5/bbww.png', price: 60.00, description: '' },
            { id: 'bc003', name: 'PENDOULINE BABY BATH BLUE CHAMOMILE 300ML', image: 'images5/bbee.jpg', price: 150.00, description: '' },
            { id: 'bc004', name: 'PENDOULINE CONDITIONER WITH SHE 300ML', image: 'images5/bbrr.webp', price: 150.00, description: '' },
            { id: 'bc005', name: 'PENDOULINE CURLY ', image: 'images5/bbtt.jpg', price: 110.00, description: '' },
            { id: 'bc006', name: 'PENDULINE CURLY KIDS CONDITIONER', image: 'images5/bbyy.png', price: 150.00, description: '' },
            { id: 'bc007', name: 'PENDULINE KIDS A/RFRESHENER BANANA BLAST', image: 'images5/bbuu.jpg', price: 80.00, description: '' },
            { id: 'bc008', name: 'PENDULINE KIDS HAIR CREAM NORMAL & DRY HAIR ', image: 'images5/bbii.jpg', price: 125.00, description: '' },
            { id: 'bc009', name: 'PENDULINE KIDS HAIR CREAM WITH SHEA BUTTER CURLY HAIR', image: 'images5/bboo.png', price: 125.00, description: '' },
            { id: 'bc0010', name: 'PENDULINE APRICOTOIL KIDS HAIR CREAM WAVY HAIR', image: 'images5/bbpp.jpg', price: 125.00, description: '' },
            { id: 'bc0011', name: 'SUPER KIDS CURIY SHAMPOO', image: 'images5/ssqqq.jpg', price: 140.00, description: '' },
            { id: 'bc0012', name: 'SUPER KIDS 3-IN-1 SHOMPOO CONDITIONER &BATH GEL', image: 'images5/sswww.jpg', price: 140.00, description: '' },
            { id: 'bc0013', name: 'SUPER KIDS SHAMPOO SUIFAT-FREE & PARABEN-FREE ', image: 'images5/sseee.webp', price: 140.00, description: '' },
            { id: 'bc0014', name: 'SUPER KIDS LEAVE-IN CONDITIONER ', image: 'images5/ssrrr.webp', price: 150.00, description: '' },
            { id: 'bc0015', name: 'SUPER KIDS CURIY REFRESHING SPRAY', image: 'images5/ssttt.webp', price: 110.00, description: '' },
            { id: 'bc0016', name: 'SUPER KIDS ROLL-ON الازرق', image: 'images5/ssuuu.webp', price: 85.00, description: '' },
            { id: 'bc0017', name: 'SUPER KIDS ROLL-ON الاصفر', image: 'images5/ssiii.jpg', price: 85.00, description: '' },
            { id: 'bc0018', name: 'SUPER KIDS ROLL-ON البينك', image: 'images5/ssooo.webp', price: 85.00, description: '' },
            { id: 'bc0019', name: 'SUPER KIDS HAIR MASK ', image: 'images5/ssppp.jpg', price: 140.00, description: '' },
            { id: 'bc0020', name: 'JOHNSON BABY SHAMPOO 500ML ', image: 'images5/ggqq.webp', price: 450.00, description: '' },
            { id: 'bc0021', name: 'JOHNSON BABY SHAMPOO 200ML', image: 'images5/ggww.webp', price: 100.00, description: '' },
            { id: 'bc0022', name: 'JOHNSON BABY SHAMPOO 100ML', image: 'images5/ggee.jpg', price: 60.00, description: '' },
            { id: 'bc0023', name: 'JOHNSON NO MORE TANGIES KIDS SHAMPOO 300ML', image: 'images5/ggrr.jpg', price: 100.00, description: '' },
            { id: 'bc0024', name: 'JOHNSON SLEEP TIME BATH 500ML', image: 'images5/gguu.jpeg', price: 100.00, description: '' },
            { id: 'bc0025', name: 'JOHNSON BABY OIL 200ML', image: 'images5/ggaa.jpeg', price: 130.00, description: '' },
            { id: 'bc0026', name: 'JOHNSON SLEEP TIME OIL 200ML', image: 'images5/ggss.webp', price: 130.00, description: '' },
            { id: 'bc0027', name: 'JOHNSON ALOE VERA OIL 200ML', image: 'images5/ggdd.jpg', price: 130.00, description: '' },
        ],
        'skin-care': [
            { id: 'sc001', name: 'EVA ENRICHED WITH GLYCERIN 150ML', image: 'images7/nqq.png', price: 60.00, description: '' },
            { id: 'sc002', name: 'EVA ENRICHED WITH YOGURT & CUCUMBER' , image: 'images7/nww.jpg', price: 60.00, description: '' },
            { id: 'sc003', name: 'EVA CLEANSER HYALURONIC ACID', image: 'images7/nee.webp', price: 120.00, description: '' },
            { id: 'sc004', name: 'EVA WHITENING WHITE PEARL ', image: 'images7/nrr.jpg', price: 110.00, description: '' },
            { id: 'sc005', name: 'STARVILLE FACIAL CLEANSER GEL200ML', image: 'images7/ntt.png', price: 125.00, description: '' },
            { id: 'sc006', name: 'SHAAN FACIAL CLEANSER GEL', image: 'images7/nyy.png', price: 150.00, description: '' },
            { id: 'sc007', name: 'STARVILLE ACNE-PRONE SKIN LOTION', image: 'images7/nuu.png', price: 325.00, description: '' },
            { id: 'sc008', name: 'EVA ANTI-AGEING  1.5% HYALURONICACID', image: 'images7/nii.webp', price: 220.00, description: '' },
            { id: 'sc009', name: 'EVA ANTI-AGEING VITAMIN A', image: 'images7/noo.webp', price: 220.00, description: '' },
            { id: 'sc0010', name: 'GARNIER VITAMIN C ', image: 'images7/npp.jpg', price: 90.00, description: '' },
            { id: 'sc0011', name: 'GARNIER SKINACTIVE SENSITVE SKIN ', image: 'images7/naa.jpg', price: 90.00, description: '' },
            { id: 'sc0012', name: 'TOPI-GENT SEBUM 150MLغسول للوجها', image: 'images7/nss.png', price: 245.00, description: '' },
            { id: 'sc0013', name: 'DR.RASHEL WHITE SKIN ', image: 'images7/ndd.png', price: 230.00, description: '' },
            { id: 'sc0014', name: 'NEBULA ACNE FACIAL CLEANSER 200ML', image: 'images7/nff.webp', price: 250.00, description: '' },
            { id: 'sc0015', name: 'MALINDA GEL FACE CLEANSER GEL', image: 'images7/ngg.webp', price: 300.00, description: '' },
            { id: 'sc0016', name: 'GACKODAN FACIAL WASH 150ML', image: 'images7/nhh.webp', price: 160.00, description: '' },
            { id: 'sc0017', name: 'LI-TUP CLEANSER WHITENING CLEANSING FOAM ', image: 'images7/njj.jpg', price: 190.00, description: '' },
            { id: 'sc0018', name: 'TOPI-GENT DELICATE CLEANSING FOAM', image: 'images7/nkk.webp', price: 230.00, description: '' },
            { id: 'sc0019', name: 'SYNOBAR FACIAL CLEANSER SOAP FREE', image: 'images7/nll.png', price: 170.00, description: '' },
            { id: 'sc0020', name: 'ARGENTO CLEAR FACIAL CLEANSER 200ML', image: 'images7/nzz.png', price: 195.00, description: '' },
            { id: 'sc0021', name: 'NATRY FACIAL CLEANSER CLEANSING FOAMING GEL', image: 'images7/nxx.jpg', price: 165.00, description: '' },
            { id: 'sc0022', name: 'BOBANA VITAMIN C قناع فيتامين سي', image: 'images7/nvv.jpg', price: 70.00, description: '' },
            { id: 'sc0023', name: 'BOBANA HYALURONIC ACID قناع حمض الهيالورونيك', image: 'images7/ncc.png', price: 70.00, description: '' },
        ],
        'medicines': [
            { id: 'med001', name: 'BOBAI CRYSTAL CLEAR GEL 1+1 SPF50+', image: 'images6/bobi.jpg', price: 400.00, description: '' },
            { id: 'med002', name: 'BOBAI SUNSCREEN 1+1 FREE', image: 'images6/boby.png', price: 225.00, description: '' },
            { id: 'med003', name: 'BOBAI SUNSCREEN GEL TINTED 1+1 FREE', image: 'images6/bobu.webp', price: 300.00, description: '' },
            { id: 'med004', name: 'BOBAI LOTION 1+1 FREE ', image: 'images6/bobt.jpg', price: 250.00, description: '' },
            { id: 'med005', name: 'BOBANA OFFER PACK', image: 'images6/bobr.png', price: 280.00, description: '' },
            { id: 'med006', name: 'BOBAI SUNSCREEN CREAM SPF80 TINTED 60GM', image: 'images6/bobs.jpg', price: 195.00, description: '' },
            { id: 'med007', name: 'BOBAI SUNSCREEN GEL SPF50+ TINTED ANTI-SHINE 50GM', image: 'images6/bobo.jpg', price: 275.00, description: '' },
            { id: 'med008', name: 'BOBAI SUNSCREEN KIDS SPF30UVA 200ML', image: 'images6/bobw.jpg', price: 250.00, description: '' },
            { id: 'med009', name: 'BOBAI SUNSCREEN CREAM SPF50+UVA RICH-TEXTURE 50GM', image: 'images6/boba.jpg', price: 195.00, description: '' },
            { id: 'med0010', name: 'BOBAI SUNSCREEN GEL SPF50+UVA ANTI-SHINE 60GM', image: 'images6/bobd.png', price: 295.00, description: '' },
            { id: 'med0011', name: 'MASH 95 SUNSCREEN LOTION 50+ 60ML ', image: 'images8/qqaa.jpg', price: 160.00, description: 'م' },
            { id: 'med0012', name: 'MASH SUNSCREEN LOTION SPF45 UVB 60ML', image: 'images8/qqss.jpg', price: 160.00, description: '' },
            { id: 'med0013', name: 'INFINITY CARE SUNSCREEN KIDS SPF45 1+1 OFFER', image: 'images8/qqdd.webp', price: 275.00, description: '' },
            { id: 'med0014', name: 'INFINITY CARE SUNSCREEN LOTION SPF50+ 1+1 OFFER', image: 'images8/qqcc.webp', price: 265.00, description: '' },
            { id: 'med0015', name: 'ARGENTO PROFIT SUNSCREEN GEL SPF50+ 1+1', image: 'images8/qqff.webp', price: 445.00, description: '' },
            { id: 'med0016', name: 'ARGENTO PROFIT SUNSCREEN GEL SPF50+ 60ML 1+1 ', image: 'images8/qqhh.webp', price: 300.00, description: '' },
            { id: 'med0017', name: 'SHAAN CREAM PRO-VITAMIN B5 120GM', image: 'images8/qqoo.webp', price: 150.00, description: '' },
            { id: 'med0018', name: 'SHAAN SOOTHING GEL 200GM', image: 'images8/qqee.webp', price: 220.00, description: '' },
            { id: 'med0019', name: 'SHSSN BODYMILK 300ML', image: 'images8/qqrr.jpg', price: 220.00, description: '' },
            { id: 'med0020', name: 'AZHA WHITENING CREAM SPF20 75GM', image: 'images8/qqpp.webp', price: 300.00, description: '' },
            { id: 'med0020', name: 'HYDRAFEET CREAM 60GM', image: 'images8/qquu.webp', price: 60.00, description: '' },
            { id: 'med0021', name: 'GARNIER SKINACTIVE VITAMIN C CREAM 25ML', image: 'images8/qqjj.jpg', price: 70.00, description: '' },
            { id: 'med0022', name: 'STARVILLE VITAMIN C SERUM 30ML', image: 'images8/qqkk.jpg', price: 250.00, description: '' },
            { id: 'med0023', name: 'KOLAGRA BIKINI WHITENING WASH&CREAM', image: 'images8/qqll.webp', price: 230.00, description: '' },
            { id: 'med0024', name: 'EVA SUMMER JWIST BODY LOTION ', image: 'images8/qqzz.jpg', price: 120.00, description: '' },
            { id: 'med0025', name: 'EVA GOLD SPELL BODY LOTION ', image: 'images8/qqxx.webp', price: 120.00, description: '' },
            { id: 'med0026', name: 'Nolaver cream 50gm', image: 'images8/qqvv.webp', price: 90.00, description: '' },
            { id: 'med0027', name: 'Gleam-mix cream 50gm', image: 'images8/qqbb.jpg', price: 150.00, description: '' },
            { id: 'med0028', name: 'DERMASOFT PLUS CREAM 60ML', image: 'images8/qqnn.webp', price: 120.00, description: '' },
            { id: 'med0029', name: 'KOLAGRA NIACINAMIDE SERUM LIPOSOMAL FORMULA', image: 'images8/qqmm.jpg', price: 300.00, description: '' },
            { id: 'med0030', name: 'PURELAN CREAM 30GRAM', image: 'images8/qqzzz.jpg', price: 40.00, description: '' },
            { id: 'med0031', name: 'MOIST-1 CREAM WITH UREA', image: 'images8/qqooo.jpg', price: 165.00, description: '' },
            
        ],
    };

    const brandProducts = {
        'StarVille': [
            { id: 'bb001', name: 'STARVILLE MICELLAR WATER NO RINSE 100ML', image: 'images6/sstv.jpg', price: 75.00, description: 'MICELLAR WATER NO RINSE 100ML'},
            { id: 'bb002', name: 'STARVILLE EYE CONTOUR GEL 30GM', image: 'images6/sstq.png', price: 220.00, description: 'EYE CONTOUR GEL 30GM'},
            { id: 'bb003', name: 'STARVILLE ACNE-PRONE SKIN CREAM 60GM', image: 'images6/sste.png', price: 85.00, description: 'ACNE-PRONE SKIN CREAM 60GM'},
            { id: 'bb004', name: 'STARVILLE ACNE-PRONE SKIN GEL TEA-TREE-OIL 30GM', image: 'images6/sstt.png', price: 120.00, description: 'ACNE-PRONE SKIN GEL TEA-TREE-OIL 30GM'},
            { id: 'bb005', name: 'STARVILLE ACNE-PRONE LOTION 230ML', image: 'images6/ssty.png', price: 325.00, description: 'STARVILLE ACNE-PRONE LOTION 230ML'},
            { id: 'bb006', name: 'STARVILLE ACNE-PRONE SKIN HYDRATE GEL 200ML', image: 'images6/sstu.jpg', price: 250.00, description: 'STARVILLE ACNE-PRONE SKIN HYDRATE GEL 200ML'},
            { id: 'bb007', name: 'STARVILLE WHITENING CLEANSER 400ML', image: 'images6/ssti.png', price: 250.00, description: 'STARVILLE WHITENING CLEANSER 400ML'},
            { id: 'bb008', name: 'STARVILLE WHITENING CLEANSER 200ML', image: 'images6/sstp.png', price: 160.00, description: 'STARVILLE WHITENING CLEANSER 200ML'},
            { id: 'bb009', name: 'STARVILLE FACIAL CLEANSER GEL 200ML', image: 'images6/sstf.png', price: 125.00, description: 'STARVILLE FACIAL CLEANSER GEL 200ML'},
            { id: 'bb0010', name: 'STARVILLE ROLL-ON 60ML', image: 'images6/images.jpg', price: 130.00, description: 'STARVILLE ROLL-ON 60ML'},
            { id: 'bb0011', name: 'STARVILLE ROLL-ON SMOOTH MOVE 60ML', image: 'images6/SSTRE.webp', price: 150.00, description: 'يهدئ البشرة بعد الشمس.'},
            { id: 'bb0012', name: 'STARVILLE ROLL-ON FRAGRAN CEFREE 60ML', image: 'images6/ssto.png', price: 140.00, description: 'STARVILLE ROLL-ON'},
            { id: 'bb0013', name: 'STARVILLE ROLL-ON HAIR REDUCER 60ML', image: 'images6/sstg.jpg', price: 160.00, description: 'STARVILLE ROLL-ON 60ML'},
            { id: 'bb0014', name: 'STARVILLE ROLL-ON LIGHT PINK 60ML', image: 'images6/ssth.jpg', price: 130.00, description: 'STARVILLE ROLL-ON 60ML'},
            { id: 'bb0015', name: 'STARVILLE ROLL-ON RED BERRY 60ML', image: 'images6/SSTXX.jpg', price: 130.00, description: 'STARVILLE ROLL-ON 60ML'},
            { id: 'bb0016', name: 'StarVille ROLL-ON FRESH BREEZE 60ML', image: 'images6/SSTCC.webp', price: 130.00, description: 'STARVILLE ROLL-ON 60ML'},
            { id: 'bb0017', name: 'StarVille Acne-prone skin SOAP', image: 'images6/SSTZX.webp', price: 50.00, description: 'STARVILLE ACNE-PRONE SKIN SOAP'},
        ],
        'CLARY': [
            { id: 'lrp001', name: 'Clary Hair Mask', image: 'images6/cclee.png', price: 360.00, description: 'WITH PROCAPIL' },
            { id: 'lrp002', name: 'CLARY Fresh Scalp', image: 'images6/clyy.jpg', price: 370.00, description: 'PROCAPIL & MATCHA' },
            { id: 'lrp003', name: 'CLARY Leave in Cream', image: 'images6/clii.png', price: 300.00, description: 'WITH PROCAPIL' },
            { id: 'lrp004', name: 'CLARY HAIR FALL CONTROL 1+1', image: 'images6/clww.png', price: 465.00, description: 'CODITIONER + SHAMPOO' },
            { id: 'lrp005', name: 'CLARY Shampoo ANTI-DANDRUFF', image: 'images6/clrr.jpg', price: 320.00, description: 'ANTI-DANDRUFF SCLAREANCE.TEA TREE OIL &SALICYLIC ' },
            { id: 'lrp006', name: 'CLARY Shampoo', image: 'images6/cltt.png', price: 300.00, description: 'WITH PROCAPIL' },
            { id: 'lrp007', name: 'CLARY HARI SERUM', image: 'images6/cluu.jpg', price: 350.00, description: 'CAPSICUM EXTRACT' },
            { id: 'lrp008', name: 'CLARY CONDITIONER 300ML', image: 'images6/cclxx.webp', price: 320.00, description: 'CLARY CONDITIONER 300ML' },
            { id: 'lrp009', name: 'CLARY HAIN MIST 200ML', image: 'images6/ccller.webp', price: 200.00, description: 'CLARY HAIN MIST 300ML' },
            { id: 'lrp0010', name: 'CLARY HAIR WATER 200ML', image: 'images6/cclkn.webp', price: 300.00, description: 'CLARY HAIR WATER 200ML' },
        ],
        'BOBAI': [
            { id: 'jams001', name: 'BOBANA OFFER PACK', image: 'images6/bobr.png', price: 280.00, description: 'حماية فائقة من اشعة الشمس للبشرة العادية و الجافة' },
            { id: 'jams002', name: 'BOBAI LOTION FREE 1+1', image: 'images6/bobt.jpg', price: 250.00, description: 'OFFER PACK 1+1' },
            { id: 'jams003', name: 'BOBAI Sunscreen CREAM 1+1 free', image: 'images6/boby.png', price: 225.00, description: 'SPF 50+' },
            { id: 'jams004', name: 'BOBAI GEL TINTED 1+1', image: 'images6/bobu.webp', price: 295.00, description: 'GEL SPF 50+ TINTED 1+1 FREE MEDIUM TINT' },
            { id: 'jams005', name: 'BOBAI CRYSTAL CLEAR GEL SPF50+ 1+1', image: 'images6/bobi.jpg', price: 395.00, description: 'GEL SPF50+ SUNSCYEEN UVB/UVA' },
            { id: 'jams006', name: 'BOBAI KIDS SPF 30 UVA 200ML', image: 'images6/bobw.jpg', price: 250.00, description: 'BOBAI SUNSCREEN KIDS SPF 30 UVA ' },
            { id: 'jams007', name: 'BOBAI CREAM SPF 50+ UVA RICH TEXTURE ', image: 'images6/bobd.png', price: 195.00, description: 'BOBAI SUNSCREEN CREAM SPF 50+ UVA' },
            { id: 'jams008', name: 'BOBAI GEL SPF50+ TINTED ANTI-SHINE 50ML', image: 'images6/bobo.jpg', price: 275.00, description: 'BOBAI GEL SPF 50+ TINTED ANTI -SHINE 50GM' },
            { id: 'jams009', name: 'BOAI GEL SPF50+ ANTI-SHINE 60GM', image: 'images6/boba.jpg', price: 295.00, description: 'BOBAI GEL SPF 50+ ANTI- SHINE 60GM' },
            { id: 'jams0010', name: 'BOBAI CREAM SPF80 TINTED 60GM', image: 'images6/bobs.jpg', price: 195.00, description: 'BOBAI CREAM SPF 80 TINTED 60GM' },
        ],
        'BLESS': [
            { id: 'bio001', name: 'BLESS CONDITIONER WITH SHEA BUTTER 500ML', image: 'images6/bleq.png', price: 125.00, description: 'BLESS CONDITIONER WITH SHEA BUTTER 500ML' },
            { id: 'bio002', name: 'BLESS SHAMPOO FOR HAIR TREATED 500ML', image: 'images6/blea.jpg', price: 125.00, description: 'BLESS SHAMPOO FOR HAIR TREATED 500ML' },
            { id: 'bio003', name: 'BLESS CONDITIONER WITH ARGAN OIL 500ML', image: 'images6/BLDFD.jpg', price: 125.00, description: 'BLESS CONDITIONER WITH ARGAN OIL 500ML' },
            { id: 'bio004', name: 'BLESS SHAMPOO WITH SHEA BUTTER 500ML', image: 'images6/blef.jpg', price: 125.00, description: 'BLESS SHAMPOO WITH SHER BUTTER 500ML' },
            { id: 'bio005', name: 'BLESS SHAMPOO WITH ARGAN OIL 300ML', image: 'images6/bleg.jpg', price: 85.00, description: 'BLESS SHAMPOO WITH ARGAN OIL 300ML' },
            { id: 'bio006', name: 'BLESS SHAMPOO WITH SHEA BUTTER 300ML', image: 'images6/bleh.jpg', price: 85.00, description: 'BLESS SHAMPOO WITH SHEA BUTTER 300ML' },
            { id: 'bio007', name: 'BLESS SHAMPOO WITH VITAMIN E 300ML', image: 'images6/blej.png', price: 85.00, description: 'BLESS SHAMPOO WITH VITAMIN E 300ML' },
            { id: 'bio008', name: 'BLESS LEAVE IN CREAM WITH ARGAN OIL 250ML', image: 'images6/bler.png', price: 80.00, description: 'BLESS LEAVE IN CREAM ARGAN OIL 250ML' },
            { id: 'bio009', name: 'BLESS LEAVE IN CREAM WITH VITAMIN E 450ML', image: 'images6/blet.jpg', price: 130.00, description: 'BLESS LEAVE IN CREAM WITH VITAMIN E450ML' },
            { id: 'bio0010', name: 'BLESS LEAVE IN CREAM WITH SHEA BUTTER 250ML', image: 'images6/blei.jpg', price: 80.00, description: 'BLESS LEAVE IN CREAM WITH SHEA BUTTER 250ML' },
            { id: 'bio0012', name: 'BLESS ACTIVATOR CONDITIONER CURI HAIR', image: 'images6/bleo.jpg', price: 125.00, description: 'BLESS CURI HAIR CONDITIONER' },
            { id: 'bio0013', name: 'BLESS LEAVE IN CREAM WITH VITAMIN E 200ML', image: 'images6/blew.jpg', price: 75.00, description: 'BLESS LEAVE IN CREAM WITH VITAMIN E 200ML' },
        ]
    };

    // --- Pharmacy Image Banner Slider ---
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const bannerContainer = document.querySelector('.pharmacy-banner-container');
    let slideInterval;

    function showSlide(index) {
        if (slides.length === 0) return;
        
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        slideInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoplay() {
        if (slideInterval) {
            clearInterval(slideInterval);
        }
    }

    // Event listeners for controls
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            prevSlide();
            startAutoplay(); // Reset timer on click
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            nextSlide();
            startAutoplay(); // Reset timer on click
        });
    }

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = parseInt(e.target.dataset.index);
            showSlide(index);
            startAutoplay(); // Reset timer on click
        });
    });

    if (bannerContainer) {
        bannerContainer.addEventListener('mouseenter', stopAutoplay);
        bannerContainer.addEventListener('mouseleave', startAutoplay);
    }

    // Initialize slider
    showSlide(currentSlide);
    startAutoplay();


    // --- View Switching (Main Content vs. Products Display) ---
    const mainContent = document.getElementById('main-content');
    const productsDisplaySection = document.getElementById('products-display-section');
    const backButton = document.getElementById('back-to-main');
    const currentDisplayTitle = document.getElementById('current-display-title');
    const productListContainer = document.getElementById('product-list-container');

    function showProductsDisplay(title, items, isBrand = false) {
        currentDisplayTitle.textContent = title;
        productListContainer.innerHTML = '';


// ====== دالة جديدة لعرض رسالة "تمت الإضافة إلى السلة" ======
function displayAddToCartMessage() {
    const messageElement = document.getElementById('add-to-cart-message');
    if (messageElement) {
        messageElement.style.display = 'block'; // إظهار الرسالة
        // إخفاء الرسالة تلقائيًا بعد 3 ثوانٍ (يمكنك تغيير المدة: 3000 ملي ثانية = 3 ثوانٍ)
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 3000);
    }
}
// ==========================================================


        if (items.length === 0) {
            productListContainer.innerHTML = '<p style="text-align: center; color: #666;">لا توجد منتجات في هذه الفئة حالياً.</p>';
        } else {
            items.forEach(product => {
                const productCard = document.createElement('div');
                productCard.classList.add('product-card');
                // Updated innerHTML for card-like product display (image on top, then name, price, button)
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}">
                    <div class="product-card-details">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                    </div>
                    <div class="price">${product.price.toFixed(2)} جنيه</div>
                    <button class="add-to-cart-btn" data-id="${product.id}"
                            data-name="${product.name}"
                            data-price="${product.price}"
                            data-image="${product.image}">
                        أضف للسلة
                    </button>
                `;
                productListContainer.appendChild(productCard);
            });
            productListContainer.querySelectorAll('.add-to-cart-btn').forEach(button => {
                button.addEventListener('click', addToCart);
            });
        }
        mainContent.classList.add('hidden');
        productsDisplaySection.classList.remove('hidden');
    }

    function showMainContent() {
        mainContent.classList.remove('hidden');
        productsDisplaySection.classList.add('hidden');
    }


    // Event listeners for Category Tiles
    document.querySelectorAll('.category-tile').forEach(tile => {
        tile.addEventListener('click', (event) => {
            const category = event.currentTarget.dataset.category;
            const categoryName = event.currentTarget.querySelector('span').textContent;
            showProductsDisplay(categoryName, products[category]);
        });
    });

    // Event listeners for Brand Tiles
    document.querySelectorAll('.brand-tile').forEach(tile => {
        tile.addEventListener('click', (event) => {
            const brand = event.currentTarget.dataset.brand;
            const brandName = event.currentTarget.querySelector('img').alt;
            showProductsDisplay(`منتجات ${brandName}`, brandProducts[brand], true);
        });
    });

    // Back button functionality
    backButton.addEventListener('click', showMainContent);


    // --- Shopping Cart Modal Functionality ---
    let cart = JSON.parse(localStorage.getItem('pharmacyCart')) || [];
    const cartModal = document.getElementById('cartModal');
    const openCartModalBtn = document.getElementById('openCartModal');
    const closeCartModalBtn = document.getElementById('closeCartModal');
    const modalCartItemsContainer = document.getElementById('modal-cart-items');
    const modalCartTotalSpan = document.getElementById('modal-cart-total');
    const modalEmptyCartMessage = document.getElementById('modal-empty-cart-message');
    const cartCountSpan = document.getElementById('cart-count');


    function saveCart() {
        localStorage.setItem('pharmacyCart', JSON.stringify(cart));
        updateCartCount();
    }

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountSpan.textContent = totalItems;
        cartCountSpan.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }

    function updateModalCartDisplay() {
        modalCartItemsContainer.innerHTML = '';
        let total = 0;

        if (cart.length === 0) {
            modalEmptyCartMessage.style.display = 'block';
        } else {
            modalEmptyCartMessage.style.display = 'none';
            cart.forEach(item => {
                const cartItemDiv = document.createElement('div');
                cartItemDiv.classList.add('cart-item');
                cartItemDiv.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p>${item.price.toFixed(2)} جنيه</p>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <input type="number" value="${item.quantity}" min="1" class="cart-item-quantity-input" data-id="${item.id}" readonly>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        <button class="remove-from-cart-btn" data-id="${item.id}">حذف</button>
                    </div>
                `;
                modalCartItemsContainer.appendChild(cartItemDiv);
                total += item.price * item.quantity;
            });
        }
        modalCartTotalSpan.textContent = total.toFixed(2);

        // Add event listeners for new quantity buttons
        modalCartItemsContainer.querySelectorAll('.quantity-btn.minus').forEach(button => {
            button.addEventListener('click', decreaseQuantity);
        });
        modalCartItemsContainer.querySelectorAll('.quantity-btn.plus').forEach(button => {
            button.addEventListener('click', increaseQuantity);
        });
        modalCartItemsContainer.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', removeFromCart);
        });
        saveCart();
    }

    function addToCart(event) {
        const productId = event.target.dataset.id;
        const productName = event.target.dataset.name;
        const productPrice = parseFloat(event.target.dataset.price);
        const productImage = event.target.dataset.image;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: productId,
                name: productName,
                price: productPrice,
                image: productImage,
                quantity: 1
            });
        }
        updateModalCartDisplay();
        displayAddToCartMessage();
    }

    function increaseQuantity(event) {
        const productId = event.target.dataset.id;
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity++;
            updateModalCartDisplay();
        }
    }

    function decreaseQuantity(event) {
        const productId = event.target.dataset.id;
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity--;
            if (item.quantity <= 0) {
                cart = cart.filter(cartItem => cartItem.id !== productId);
            }
            updateModalCartDisplay();
        }
    }

    function removeFromCart(event) {
        const productId = event.target.dataset.id;
        cart = cart.filter(item => item.id !== productId);
        updateModalCartDisplay();
    }

    // Open/Close Cart Modal
    openCartModalBtn.addEventListener('click', () => {
        cartModal.style.display = 'block';
        updateModalCartDisplay();
    });

    closeCartModalBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Checkout function for WhatsApp
    window.checkout = function() {
        if (cart.length === 0) {
            alert('سلة التسوق فارغة! الرجاء إضافة منتجات قبل تأكيد الطلب.');
            return;
        }

        let whatsappMessage = "مرحباً، أود طلب المنتجات التالية:\n\n";
        let totalOrderPrice = 0;

        cart.forEach(item => {
            whatsappMessage += `- ${item.name} (الكمية: ${item.quantity}) - السعر: ${item.price.toFixed(2)} جنيه\n`;
            totalOrderPrice += item.price * item.quantity;
        });

        whatsappMessage += `\nالإجمالي: ${totalOrderPrice.toFixed(2)} جنيه\n`;
        whatsappMessage += "الرجاء تأكيد الطلب وتحديد طريقة الدفع والتوصيل.";

        const encodedMessage = encodeURIComponent(whatsappMessage);
        const whatsappNumber = "201001528040"; // Replace with your pharmacy's WhatsApp number

        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    };

    // Initial load: Update cart count
    updateCartCount();
});