// 1. قاعدة بيانات الطيارات الأمريكية
const jetsData = {
    'USA-VIII': [
        {
            name: 'F-16C Fighting Falcon',
            img: 'america jets/F-16C.jpg',
            history: 'مقاتلة متعددة المهام أيقونية، صممت لتكون رشيقة جداً في القتالات الجوية القريبة والبعيدة.',
            speed: '2,120 km/h (Mach 2.05)',
            secondary: 'AIM-9M Sidewinder, AIM-120C AMRAAM, GBU-24 Paveway III',
            climb: '310 m/s',
            engine: 'General Electric F110-GE-129'
        }
    ],
    'USA-VII': [
        {
            name: 'F-16A Block 10',
            img: 'america jets/F-16A.jpg',
            history: 'النسخة الأولى من صقر القتال، ركزت على الرشاقة والوزن الخفيف في القتال الجوي.',
            speed: '2,100 km/h',
            secondary: 'AIM-9L Sidewinder, 20mm M61A1 Vulcan',
            climb: '280 m/s',
            engine: 'Pratt & Whitney F100-PW-200'
        },
        
    ],
    'USA-VI': [
        {
            name: 'F-86A-5 Sabre',
            img: 'america jets/F-86A-5 Sabre.jpg',
            history: 'أسطورة الحرب الكورية، أول مقاتلة أمريكية بجناح مائل لمواجهة طائرات الميغ.',
            speed: '1,100 km/h',
            secondary: '6x 12.7mm M3 Browning, 2x 1000lb Bombs',
            climb: '45 m/s',
            engine: 'General Electric J47-GE-13'
        }
    ],
    'USA-V': [ // بدلنا الرتبة من VI لـ V
        {
            name: 'F-86A-5 Sabre',
            img: 'america jets/F-86A-5 Sabre.jpg',
            history: 'أسطورة الحرب الكورية، أول مقاتلة أمريكية بجناح مائل (Swept-wing) لمواجهة طائرات الميغ-15، وتعتبر من أمتع الطائرات في القتال القريب.',
            speed: '1,100 km/h',
            secondary: '6x 12.7mm M3 Browning, 16x HVAR Rockets, 2x 1000lb Bombs',
            climb: '45 m/s',
            engine: 'General Electric J47-GE-13'
        }
    ],
    'USA-IV': [
        {
            name: 'P-51D-30 Mustang',
            img: 'america jets/P-51D-30 Mustang.jpg',
            history: 'أفضل مقاتلة في الحرب العالمية الثانية، صممت لمرافقة القاذفات لمدافات طويلة.',
            speed: '700 km/h',
            secondary: '6x 12.7mm M2 Browning, HVAR Rockets',
            climb: '16 m/s',
            engine: 'Packard V-1650-7 Merlin'
        }
    ],
    'USA-III': [
        {
            name: 'P-63A-5 Kingcobra',
            img: 'america jets/P-63A-5 Kingcobra.jpg',
            history: 'تطوير لطائرة P-39، تميزت بمدفع عيار 37mm في الأنف لإسقاط القاذفات.',
            speed: '660 km/h',
            secondary: '1x 37mm M4 Cannon, 4x 12.7mm M2',
            climb: '12 m/s',
            engine: 'Allison V-1710-93'
        }
    ],
    'USA-II': [
        {
            name: 'P-36G Hawk',
            img: 'america jets/P36G Hawk.jpg',
            history: 'مقاتلة من جيل ما قبل الحرب العالمية الثانية، كانت الأساس لتصميم طائرة P-40 الشهيرة.',
            speed: '520 km/h',
            secondary: '2x 12.7mm M2, 4x 7.62mm MG',
            climb: '10 m/s',
            engine: 'Wright R-1820-G205A'
        }
    ],
    'USA-I': [
        {
            name: 'F3F-2',
            img: 'america jets/F3F-2.jpg',
            history: 'آخر مقاتلة ذات جناحين (Biplane) تخدم في البحرية الأمريكية قبل الانتقال للطائرات الحديثة.',
            speed: '425 km/h',
            secondary: '1x 12.7mm, 1x 7.62mm, 2x 100lb Bombs',
            climb: '9 m/s',
            engine: 'Wright R-1820-22'
        }
    ]
};

// المنطق ديال التحكم (Logic)
const allFlags = document.querySelectorAll('[class^="flag-btn-"]');
const ranksSection = document.getElementById('ranks-section');
const jetsContainer = document.getElementById('jets-display-container');
const jetsList = document.getElementById('jets-list');
let currentCountry = "";

allFlags.forEach(btn => {
    btn.addEventListener('click', () => {
        currentCountry = btn.className.split('-').pop().toUpperCase();
        ranksSection.style.display = 'block';
        jetsContainer.style.display = 'none'; 
        ranksSection.scrollIntoView({ behavior: 'smooth' });
    });
});

document.querySelectorAll('.rank-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const rank = btn.innerText;
        showJets(currentCountry, rank);
    });
});

function showJets(country, rank) {
    const key = `${country}-${rank}`;
    const jets = jetsData[key];
    jetsList.innerHTML = ''; 

    if (jets) {
        jetsContainer.style.display = 'block';
        jets.forEach(jet => {
            const card = document.createElement('div');
            card.className = 'jet-card-animation';
            card.innerHTML = `
                <div class="jet-card">
                    <img src="${jet.img}" alt="${jet.name}">
                    <div class="jet-content">
                        <h3>${jet.name}</h3>
                        <p class="history">${jet.history}</p>
                        <div class="specs">
                            <span>🚀 <b>Speed:</b> ${jet.speed}</span>
                            <span>🔫 <b>Weapons:</b> ${jet.secondary}</span>
                            <span>📈 <b>Climb:</b> ${jet.climb}</span>
                            <span>🔥 <b>Engine:</b> ${jet.engine}</span>
                        </div>
                    </div>
                </div>
            `;
            jetsList.appendChild(card);
        });
        setTimeout(() => { jetsContainer.scrollIntoView({ behavior: 'smooth' }); }, 100);
    } else {
        alert("Soon! مزال ما زدناش المعلومات ديال هاد الرتبة لهاد الدولة");
    }
}