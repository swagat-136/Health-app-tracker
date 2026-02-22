/* ============================================
   healthbot. — Health Knowledge Base
   Comprehensive disease, symptom, and nutrition data
   ============================================ */

const HealthKnowledgeBase = {

    // ─── Disease Database ────────────────────────────────────────
    diseases: {
        "common_cold": {
            name: "Common Cold",
            category: "Respiratory",
            symptoms: ["runny nose", "sneezing", "sore throat", "cough", "congestion", "mild headache", "mild body aches", "low-grade fever"],
            description: "A viral infection of the upper respiratory tract. Usually harmless and resolves within 7-10 days.",
            causes: "Over 200 viruses can cause the common cold, with rhinoviruses being the most common.",
            riskFactors: ["Weakened immune system", "Seasonal changes (fall/winter)", "Close contact with infected individuals", "Lack of sleep", "Stress"],
            treatment: ["Rest and adequate sleep", "Stay hydrated — drink water, juice, clear broth", "Over-the-counter cold remedies (decongestants, antihistamines)", "Saltwater gargle for sore throat", "Honey for cough relief (adults)"],
            prevention: ["Frequent handwashing", "Avoid touching face", "Maintain distance from sick individuals", "Get adequate sleep", "Maintain a healthy diet"],
            whenToSeeDoctor: "If symptoms last more than 10 days, fever above 103°F (39.4°C), or difficulty breathing.",
            severity: "mild"
        },
        "influenza": {
            name: "Influenza (Flu)",
            category: "Respiratory",
            symptoms: ["high fever", "severe body aches", "fatigue", "chills", "headache", "cough", "sore throat", "runny nose", "vomiting", "diarrhea"],
            description: "A contagious respiratory illness caused by influenza viruses. More severe than the common cold and can lead to complications.",
            causes: "Influenza A, B, and C viruses. Spread through respiratory droplets.",
            riskFactors: ["Age (under 5 or over 65)", "Pregnancy", "Chronic medical conditions", "Weakened immune system", "Obesity"],
            treatment: ["Antiviral medications (oseltamivir/Tamiflu if caught early)", "Rest and hydration", "Over-the-counter pain relievers", "Fever reducers (acetaminophen, ibuprofen)"],
            prevention: ["Annual flu vaccination", "Hand hygiene", "Avoid close contact with sick people", "Cover coughs and sneezes", "Disinfect frequently touched surfaces"],
            whenToSeeDoctor: "Seek immediate care for difficulty breathing, persistent chest pain, confusion, severe vomiting, or flu symptoms that improve then return with worse cough/fever.",
            severity: "moderate"
        },
        "covid19": {
            name: "COVID-19",
            category: "Respiratory",
            symptoms: ["fever", "cough", "fatigue", "loss of taste", "loss of smell", "shortness of breath", "body aches", "sore throat", "headache", "diarrhea", "congestion"],
            description: "An infectious disease caused by the SARS-CoV-2 virus. Symptoms range from mild to severe and can affect multiple organ systems.",
            causes: "SARS-CoV-2 virus, primarily spread through respiratory droplets and aerosols.",
            riskFactors: ["Older age", "Underlying health conditions (heart disease, diabetes, lung disease)", "Weakened immune system", "Obesity", "Unvaccinated status"],
            treatment: ["Mild cases: rest, hydration, OTC medications", "Moderate/severe: antiviral medications (Paxlovid)", "Severe cases may require hospitalization, oxygen therapy, or ventilation", "Monoclonal antibody treatments"],
            prevention: ["Vaccination and boosters", "Mask-wearing in high-risk settings", "Hand hygiene", "Social distancing when ill", "Good ventilation"],
            whenToSeeDoctor: "Seek emergency care for trouble breathing, persistent chest pain, new confusion, inability to stay awake, or bluish lips/skin.",
            severity: "moderate-severe"
        },
        "type2_diabetes": {
            name: "Type 2 Diabetes",
            category: "Metabolic",
            symptoms: ["increased thirst", "frequent urination", "fatigue", "blurred vision", "slow-healing wounds", "frequent infections", "unexplained weight loss", "numbness in hands or feet", "darkened skin patches"],
            description: "A chronic metabolic disorder characterized by insulin resistance and high blood sugar levels. The body either doesn't produce enough insulin or can't effectively use the insulin it produces.",
            causes: "Combination of genetic and lifestyle factors leading to insulin resistance.",
            riskFactors: ["Obesity or overweight", "Sedentary lifestyle", "Family history", "Age over 45", "History of gestational diabetes", "Polycystic ovary syndrome"],
            treatment: ["Lifestyle modifications (diet and exercise)", "Blood sugar monitoring", "Metformin and other oral medications", "Insulin therapy (if needed)", "Regular medical checkups"],
            prevention: ["Maintain healthy weight", "Regular physical activity (150+ min/week)", "Balanced diet rich in whole grains, fruits, vegetables", "Limit sugar and processed foods", "Regular health screenings"],
            whenToSeeDoctor: "If you experience frequent urination, extreme thirst, unexplained weight loss, or blurred vision. Annual screenings recommended for those over 45.",
            severity: "chronic"
        },
        "hypertension": {
            name: "Hypertension (High Blood Pressure)",
            category: "Cardiovascular",
            symptoms: ["headache", "shortness of breath", "nosebleeds", "dizziness", "chest pain", "visual changes", "fatigue"],
            description: "Often called the 'silent killer', hypertension occurs when blood pressure in the arteries is persistently elevated. Many people have no symptoms for years while organ damage occurs.",
            causes: "Primary (essential) hypertension develops gradually with no identifiable cause. Secondary hypertension is caused by an underlying condition.",
            riskFactors: ["Age", "Family history", "Obesity", "Sedentary lifestyle", "High sodium diet", "Excessive alcohol", "Smoking", "Stress", "Chronic kidney disease"],
            treatment: ["Lifestyle changes (DASH diet, exercise, weight loss)", "ACE inhibitors", "Angiotensin II receptor blockers (ARBs)", "Calcium channel blockers", "Diuretics", "Beta-blockers"],
            prevention: ["Regular blood pressure monitoring", "Reduce sodium intake (<2,300 mg/day)", "Regular exercise", "Maintain healthy weight", "Limit alcohol", "Manage stress", "Don't smoke"],
            whenToSeeDoctor: "If reading consistently above 130/80 mmHg. Seek emergency care if above 180/120 mmHg with symptoms.",
            severity: "chronic"
        },
        "migraine": {
            name: "Migraine",
            category: "Neurological",
            symptoms: ["severe headache", "throbbing pain", "nausea", "vomiting", "sensitivity to light", "sensitivity to sound", "visual disturbances", "dizziness", "fatigue"],
            description: "A primary headache disorder characterized by recurrent episodes of moderate to severe headache, usually on one side of the head, often accompanied by nausea and sensory sensitivity.",
            causes: "Exact cause unknown. Believed to involve changes in brainstem function, neurotransmitter imbalances, and genetic factors.",
            riskFactors: ["Family history", "Female gender", "Hormonal changes", "Stress", "Certain foods and drinks", "Sleep disturbances", "Sensory stimuli"],
            treatment: ["Pain-relief medications (triptans, NSAIDs)", "Anti-nausea medications", "Preventive medications (beta-blockers, antidepressants, anti-seizure drugs)", "CGRP monoclonal antibodies", "Botox injections"],
            prevention: ["Identify and avoid triggers", "Regular sleep schedule", "Stress management", "Regular meals", "Stay hydrated", "Regular exercise", "Limit caffeine"],
            whenToSeeDoctor: "Seek care if headaches are increasing in frequency or severity, or if accompanied by fever, stiff neck, confusion, seizures, double vision, weakness, or numbness.",
            severity: "moderate"
        },
        "asthma": {
            name: "Asthma",
            category: "Respiratory",
            symptoms: ["wheezing", "shortness of breath", "chest tightness", "cough", "difficulty breathing", "rapid breathing"],
            description: "A chronic respiratory condition in which the airways narrow, swell, and may produce extra mucus. This can make breathing difficult and trigger coughing, wheezing, and shortness of breath.",
            causes: "Exact cause unknown. Likely a combination of genetic and environmental factors.",
            riskFactors: ["Family history of asthma or allergies", "Childhood respiratory infections", "Exposure to allergens or irritants", "Obesity", "Smoking or secondhand smoke"],
            treatment: ["Quick-relief inhalers (albuterol)", "Long-acting bronchodilators", "Inhaled corticosteroids", "Leukotriene modifiers", "Combination inhalers", "Biologic therapies for severe asthma"],
            prevention: ["Identify and avoid triggers", "Follow asthma action plan", "Get flu and pneumonia vaccines", "Monitor breathing", "Use air purifiers", "Regular medical checkups"],
            whenToSeeDoctor: "Seek emergency care if rapid worsening of shortness of breath, no improvement after using quick-relief inhaler, or shortness of breath with minimal physical activity.",
            severity: "chronic"
        },
        "gastritis": {
            name: "Gastritis",
            category: "Gastrointestinal",
            symptoms: ["stomach pain", "nausea", "vomiting", "bloating", "loss of appetite", "indigestion", "burning sensation in stomach"],
            description: "Inflammation of the stomach lining that can be acute (sudden onset) or chronic (long-term). Can lead to ulcers and increase the risk of stomach cancer if untreated.",
            causes: "H. pylori infection, excessive alcohol use, prolonged NSAID use, autoimmune disorders, stress, or bile reflux.",
            riskFactors: ["H. pylori infection", "Regular NSAID use", "Excessive alcohol consumption", "Stress", "Autoimmune conditions", "Older age"],
            treatment: ["Antibiotics (for H. pylori)", "Proton pump inhibitors (PPIs)", "H2 blockers", "Antacids", "Avoid irritants (alcohol, spicy foods, NSAIDs)", "Dietary modifications"],
            prevention: ["Eat smaller, more frequent meals", "Avoid spicy and acidic foods", "Limit alcohol", "Don't smoke", "Manage stress", "Use NSAIDs sparingly"],
            whenToSeeDoctor: "If you have stomach pain lasting more than a week, vomiting blood, blood in stool, or unexplained weight loss.",
            severity: "moderate"
        },
        "anemia": {
            name: "Anemia",
            category: "Blood",
            symptoms: ["fatigue", "weakness", "pale skin", "shortness of breath", "dizziness", "cold hands and feet", "headache", "rapid heartbeat", "chest pain"],
            description: "A condition where you lack enough healthy red blood cells to carry adequate oxygen to your body's tissues. Iron-deficiency anemia is the most common type.",
            causes: "Iron deficiency, vitamin B12 deficiency, folate deficiency, chronic diseases, bone marrow disorders, or genetic conditions (sickle cell, thalassemia).",
            riskFactors: ["Poor diet lacking iron, B12, or folate", "Menstruation (heavy periods)", "Pregnancy", "Chronic conditions", "Family history", "Age over 65"],
            treatment: ["Iron supplements", "Vitamin B12 supplements or injections", "Folate supplements", "Dietary changes (iron-rich foods)", "Treatment of underlying conditions", "Blood transfusions (severe cases)"],
            prevention: ["Iron-rich diet (red meat, beans, lentils, spinach)", "Vitamin C to enhance iron absorption", "B12 from animal products or supplements", "Regular blood tests"],
            whenToSeeDoctor: "If you experience persistent fatigue, shortness of breath, dizziness, or pale skin.",
            severity: "moderate"
        },
        "anxiety_disorder": {
            name: "Anxiety Disorder",
            category: "Mental Health",
            symptoms: ["excessive worry", "restlessness", "fatigue", "difficulty concentrating", "irritability", "muscle tension", "sleep problems", "rapid heartbeat", "sweating", "trembling"],
            description: "A group of mental health disorders characterized by significant feelings of anxiety and fear. Includes generalized anxiety disorder (GAD), panic disorder, social anxiety disorder, and specific phobias.",
            causes: "Combination of genetic, environmental, psychological, and developmental factors. Brain chemistry, personality, and life events play roles.",
            riskFactors: ["Family history", "Trauma or stressful life events", "Chronic health conditions", "Substance use", "Personality type", "Other mental health disorders"],
            treatment: ["Cognitive behavioral therapy (CBT)", "Exposure therapy", "Medications (SSRIs, SNRIs, buspirone, benzodiazepines)", "Relaxation techniques", "Mindfulness meditation"],
            prevention: ["Regular physical activity", "Adequate sleep", "Stress management techniques", "Limit caffeine and alcohol", "Social support", "Professional help early"],
            whenToSeeDoctor: "When anxiety interferes with daily life, relationships, or work. Seek immediate help if you have thoughts of self-harm.",
            severity: "moderate-chronic"
        },
        "depression": {
            name: "Depression (Major Depressive Disorder)",
            category: "Mental Health",
            symptoms: ["persistent sadness", "loss of interest", "fatigue", "sleep changes", "appetite changes", "difficulty concentrating", "feelings of worthlessness", "thoughts of death", "body aches", "irritability"],
            description: "A common and serious mood disorder that causes a persistent feeling of sadness and loss of interest. It affects how you feel, think, and handle daily activities.",
            causes: "Combination of biological, psychological, and social factors. Chemical imbalances, genetics, trauma, and life circumstances contribute.",
            riskFactors: ["Family history", "Major life changes", "Trauma or abuse", "Chronic illness", "Certain medications", "Substance abuse", "Social isolation"],
            treatment: ["Psychotherapy (CBT, interpersonal therapy)", "Antidepressant medications (SSRIs, SNRIs)", "Combination of therapy and medication", "Exercise and lifestyle changes", "Transcranial magnetic stimulation (TMS)", "Electroconvulsive therapy (severe cases)"],
            prevention: ["Regular exercise", "Strong social connections", "Stress management", "Adequate sleep", "Avoiding alcohol and drugs", "Early treatment of symptoms"],
            whenToSeeDoctor: "If feelings of sadness or hopelessness last more than two weeks or interfere with daily function. Seek immediate help for suicidal thoughts — call 988 (Suicide & Crisis Lifeline).",
            severity: "moderate-severe"
        },
        "urinary_tract_infection": {
            name: "Urinary Tract Infection (UTI)",
            category: "Urological",
            symptoms: ["burning urination", "frequent urination", "cloudy urine", "strong-smelling urine", "pelvic pain", "blood in urine", "urgency to urinate"],
            description: "An infection in any part of the urinary system — kidneys, ureters, bladder, and urethra. Most infections involve the lower urinary tract (bladder and urethra).",
            causes: "Usually caused by bacteria (most commonly E. coli) entering the urinary tract through the urethra.",
            riskFactors: ["Female anatomy", "Sexual activity", "Certain birth control methods", "Menopause", "Urinary tract abnormalities", "Catheter use", "Weakened immune system"],
            treatment: ["Antibiotics (trimethoprim/sulfamethoxazole, nitrofurantoin, ciprofloxacin)", "Increased fluid intake", "Pain relief (phenazopyridine)", "Cranberry products (may help prevent recurrence)"],
            prevention: ["Drink plenty of water", "Wipe front to back", "Urinate after sexual activity", "Avoid irritating feminine products", "Consider probiotics"],
            whenToSeeDoctor: "If you experience burning urination, frequent urination, or blood in urine. Seek immediate care for fever with UTI symptoms (may indicate kidney infection).",
            severity: "mild-moderate"
        },
        "allergies": {
            name: "Allergies",
            category: "Immune",
            symptoms: ["sneezing", "runny nose", "itchy eyes", "watery eyes", "nasal congestion", "itchy throat", "skin rash", "hives", "swelling"],
            description: "An immune system response to a substance (allergen) that doesn't bother most people. Common allergens include pollen, dust mites, pet dander, certain foods, and insect stings.",
            causes: "The immune system mistakenly identifies a harmless substance as a threat and produces antibodies (IgE) against it.",
            riskFactors: ["Family history of allergies or asthma", "Being a child", "Having asthma", "Other allergic conditions"],
            treatment: ["Antihistamines (cetirizine, loratadine, fexofenadine)", "Decongestants", "Nasal corticosteroid sprays", "Allergy shots (immunotherapy)", "Epinephrine for anaphylaxis", "Avoiding known allergens"],
            prevention: ["Identify and avoid triggers", "Keep windows closed during high pollen days", "Use HEPA air filters", "Wash bedding regularly", "Shower after being outdoors"],
            whenToSeeDoctor: "If OTC medications don't provide relief, or for severe reactions. Seek emergency care for signs of anaphylaxis (throat swelling, difficulty breathing, rapid pulse).",
            severity: "mild-moderate"
        },
        "iron_deficiency": {
            name: "Iron Deficiency",
            category: "Nutritional",
            symptoms: ["fatigue", "weakness", "pale skin", "brittle nails", "cold hands and feet", "headache", "dizziness", "cravings for ice or dirt", "rapid heartbeat"],
            description: "A condition where the body doesn't have enough iron to produce adequate hemoglobin, the protein in red blood cells that carries oxygen.",
            causes: "Inadequate dietary iron intake, blood loss (menstruation, internal bleeding), poor iron absorption, pregnancy.",
            riskFactors: ["Heavy menstrual periods", "Vegetarian/vegan diet", "Pregnancy", "Frequent blood donation", "GI disorders affecting absorption"],
            treatment: ["Iron supplements (ferrous sulfate)", "Dietary changes (red meat, spinach, beans, fortified cereals)", "Vitamin C to enhance absorption", "IV iron infusions (severe cases)", "Treat underlying cause of blood loss"],
            prevention: ["Iron-rich diet", "Pair iron-rich foods with vitamin C", "Avoid tea/coffee with meals (inhibits absorption)", "Regular blood tests for at-risk groups"],
            whenToSeeDoctor: "If you experience persistent fatigue, weakness, or unusual cravings. Get tested if you're in a high-risk group.",
            severity: "moderate"
        },
        "back_pain": {
            name: "Lower Back Pain",
            category: "Musculoskeletal",
            symptoms: ["lower back pain", "muscle stiffness", "limited range of motion", "pain radiating to legs", "numbness", "tingling", "difficulty standing straight"],
            description: "Pain in the lower back region that can range from a dull, constant ache to a sudden, sharp sensation. It's one of the most common reasons for missed work and doctor visits.",
            causes: "Muscle or ligament strain, bulging or ruptured discs, arthritis, skeletal irregularities, or osteoporosis.",
            riskFactors: ["Age (increases after 30)", "Sedentary lifestyle", "Excess weight", "Poor posture", "Improper lifting", "Psychological conditions", "Smoking"],
            treatment: ["OTC pain relievers (NSAIDs, acetaminophen)", "Physical therapy", "Hot/cold therapy", "Exercise and stretching", "Muscle relaxants", "Surgery (rare, for specific conditions)"],
            prevention: ["Regular exercise (core strengthening)", "Maintain healthy weight", "Practice good posture", "Lift properly (with legs, not back)", "Ergonomic workspace setup", "Regular stretching"],
            whenToSeeDoctor: "Seek care if pain lasts more than a few weeks, is severe, spreads down legs, causes numbness/tingling, or is accompanied by unexplained weight loss, fever, or bladder/bowel issues.",
            severity: "mild-moderate"
        }
    },

    // ─── Symptom Categories for Checker ─────────────────────────
    symptomCategories: {
        "General": {
            icon: "🤒",
            symptoms: ["fever", "fatigue", "weakness", "chills", "sweating", "unexplained weight loss", "loss of appetite", "malaise"]
        },
        "Head & Neurological": {
            icon: "🧠",
            symptoms: ["headache", "severe headache", "dizziness", "confusion", "difficulty concentrating", "memory problems", "sensitivity to light", "sensitivity to sound", "visual disturbances"]
        },
        "Respiratory": {
            icon: "🫁",
            symptoms: ["cough", "shortness of breath", "wheezing", "chest tightness", "rapid breathing", "difficulty breathing", "sore throat", "runny nose", "congestion", "sneezing"]
        },
        "Digestive": {
            icon: "🫃",
            symptoms: ["nausea", "vomiting", "diarrhea", "stomach pain", "bloating", "indigestion", "loss of appetite", "burning sensation in stomach", "constipation"]
        },
        "Musculoskeletal": {
            icon: "💪",
            symptoms: ["body aches", "muscle stiffness", "joint pain", "lower back pain", "neck pain", "muscle tension", "limited range of motion", "numbness", "tingling"]
        },
        "Cardiovascular": {
            icon: "❤️",
            symptoms: ["chest pain", "rapid heartbeat", "high blood pressure", "shortness of breath", "dizziness", "cold hands and feet", "swelling in legs"]
        },
        "Skin": {
            icon: "🖐️",
            symptoms: ["rash", "hives", "itching", "pale skin", "darkened skin patches", "slow-healing wounds", "brittle nails", "swelling"]
        },
        "Mental Health": {
            icon: "🧘",
            symptoms: ["excessive worry", "restlessness", "irritability", "persistent sadness", "loss of interest", "sleep problems", "feelings of worthlessness", "thoughts of death"]
        },
        "Urinary": {
            icon: "🚰",
            symptoms: ["frequent urination", "burning urination", "blood in urine", "cloudy urine", "strong-smelling urine", "pelvic pain", "urgency to urinate", "increased thirst"]
        },
        "Eyes, Ears, Nose": {
            icon: "👁️",
            symptoms: ["blurred vision", "itchy eyes", "watery eyes", "nosebleeds", "loss of taste", "loss of smell", "itchy throat", "ear pain"]
        }
    },

    // ─── Nutrition Database ─────────────────────────────────────
    nutrition: {
        heartHealth: {
            title: "Heart-Healthy Foods",
            foods: [
                { name: "Salmon & Fatty Fish", benefit: "Rich in omega-3 fatty acids that reduce inflammation and lower triglycerides", servingTip: "2-3 servings per week" },
                { name: "Oatmeal", benefit: "Contains soluble fiber (beta-glucan) that lowers LDL cholesterol", servingTip: "1 cup daily" },
                { name: "Berries", benefit: "High in antioxidants and polyphenols that protect blood vessels", servingTip: "1 cup daily" },
                { name: "Nuts (Almonds, Walnuts)", benefit: "Healthy fats, fiber, and vitamin E for cardiovascular protection", servingTip: "A handful (1 oz) daily" },
                { name: "Olive Oil", benefit: "Monounsaturated fats reduce bad cholesterol and blood clotting", servingTip: "2-3 tablespoons daily" },
                { name: "Dark Leafy Greens", benefit: "Vitamin K, nitrates, and antioxidants support blood vessel function", servingTip: "2+ cups daily" }
            ]
        },
        immuneBoost: {
            title: "Immune-Boosting Foods",
            foods: [
                { name: "Citrus Fruits", benefit: "High in Vitamin C which increases white blood cell production", servingTip: "1-2 servings daily" },
                { name: "Garlic", benefit: "Contains allicin with antimicrobial and immune-stimulating properties", servingTip: "2-3 cloves daily" },
                { name: "Ginger", benefit: "Anti-inflammatory and antioxidant effects support immune response", servingTip: "1-2 inches fresh ginger daily" },
                { name: "Yogurt", benefit: "Probiotics support gut health, where 70% of immune system resides", servingTip: "1 cup daily" },
                { name: "Spinach", benefit: "Rich in vitamin C, beta-carotene, and antioxidants", servingTip: "2+ cups daily" },
                { name: "Turmeric", benefit: "Curcumin has powerful anti-inflammatory and antioxidant effects", servingTip: "½-1 teaspoon daily" }
            ]
        },
        brainHealth: {
            title: "Brain-Boosting Foods",
            foods: [
                { name: "Blueberries", benefit: "Anthocyanins delay brain aging and improve memory", servingTip: "½ cup daily" },
                { name: "Fatty Fish", benefit: "Omega-3s (DHA) are essential for brain structure and function", servingTip: "2-3 servings per week" },
                { name: "Dark Chocolate", benefit: "Flavonoids, caffeine, and antioxidants enhance memory and mood", servingTip: "1-2 squares daily (70%+ cocoa)" },
                { name: "Broccoli", benefit: "High in vitamin K, linked to better brain function in older adults", servingTip: "1 cup several times per week" },
                { name: "Pumpkin Seeds", benefit: "Rich in zinc, magnesium, and iron — critical for brain signaling", servingTip: "1 oz daily" },
                { name: "Eggs", benefit: "Choline supports neurotransmitter production (acetylcholine)", servingTip: "1-2 eggs daily" }
            ]
        },
        diabetesFriendly: {
            title: "Diabetes-Friendly Foods",
            foods: [
                { name: "Non-Starchy Vegetables", benefit: "Low glycemic impact, high in fiber, vitamins, and minerals", servingTip: "Fill half your plate" },
                { name: "Whole Grains", benefit: "Fiber slows glucose absorption, steadying blood sugar", servingTip: "Choose brown rice, quinoa, whole wheat" },
                { name: "Lean Proteins", benefit: "Minimal impact on blood sugar, promotes satiety", servingTip: "Palm-sized portion per meal" },
                { name: "Legumes", benefit: "High fiber and protein with low glycemic index", servingTip: "½ cup per meal" },
                { name: "Avocado", benefit: "Healthy fats improve insulin sensitivity", servingTip: "½ avocado daily" },
                { name: "Cinnamon", benefit: "May improve insulin sensitivity and lower blood sugar", servingTip: "½-1 teaspoon daily" }
            ]
        }
    },

    // ─── Health Tips ────────────────────────────────────────────
    healthTips: [
        "💧 Drinking 8 glasses of water daily helps maintain optimal body function and energy levels.",
        "🛌 Adults need 7-9 hours of quality sleep per night for optimal health and cognitive function.",
        "🚶 Walking just 30 minutes a day can reduce your risk of heart disease by up to 35%.",
        "🧘 Practicing 10 minutes of mindfulness daily can significantly reduce stress and anxiety levels.",
        "🥦 Eating 5+ servings of fruits and vegetables daily reduces your risk of chronic diseases by 20%.",
        "☀️ Getting 15-20 minutes of sunlight daily helps your body produce essential Vitamin D.",
        "🦷 Flossing daily can add up to 6 years to your life expectancy by reducing cardiovascular disease risk.",
        "😊 Laughter boosts your immune system and triggers the release of endorphins — the body's natural feel-good chemicals.",
        "🧠 Learning new skills at any age creates new neural pathways and helps prevent cognitive decline.",
        "💪 Strength training just twice a week can reduce body fat, increase lean muscle mass, and boost metabolism.",
        "🍵 Green tea contains catechins — powerful antioxidants that may reduce the risk of several cancers.",
        "🫁 Deep breathing exercises for 5 minutes can lower blood pressure and reduce cortisol levels.",
        "🥜 A handful of nuts daily provides healthy fats, protein, and essential minerals for heart health.",
        "📱 Reducing screen time before bed improves sleep quality by preserving natural melatonin production.",
        "🏃 Regular exercise releases BDNF (Brain-Derived Neurotrophic Factor), which supports memory and learning.",
        "🧄 Garlic has been used medicinally for centuries and may help reduce blood pressure by up to 10%.",
        "🍎 An apple a day provides quercetin, a flavonoid with anti-inflammatory and immune-boosting effects.",
        "🧊 Cold showers can boost circulation, improve immunity, and increase alertness.",
        "🥗 The Mediterranean diet is consistently ranked as one of the healthiest diets worldwide.",
        "💤 Napping for 20 minutes can improve alertness, mood, and performance without disrupting nighttime sleep."
    ],

    // ─── Emergency Information ──────────────────────────────────
    emergencyInfo: {
        title: "Emergency Health Information",
        disclaimer: "⚠️ If you are experiencing a medical emergency, call your local emergency number (911 in the US) immediately.",
        signs: [
            { condition: "Heart Attack", symptoms: "Chest pain/pressure, pain spreading to arm/jaw, shortness of breath, cold sweat, nausea", action: "Call 911 immediately. Chew aspirin if not allergic. Begin CPR if person is unresponsive." },
            { condition: "Stroke", symptoms: "Face drooping, arm weakness, speech difficulty (remember F.A.S.T.)", action: "Call 911 immediately. Note the time symptoms started. Do not give food or drink." },
            { condition: "Severe Allergic Reaction", symptoms: "Throat swelling, difficulty breathing, rapid pulse, dizziness, skin rash/hives", action: "Use epinephrine auto-injector if available. Call 911. Lay the person flat with legs elevated." },
            { condition: "Choking", symptoms: "Inability to speak, cough, or breathe; clutching throat; turning blue", action: "Perform Heimlich maneuver (abdominal thrusts). Call 911 if obstruction doesn't clear." },
            { condition: "Seizure", symptoms: "Uncontrolled shaking, loss of consciousness, confusion after episode", action: "Clear area of hazards. Turn person on side. Don't restrain or put anything in mouth. Call 911 if seizure lasts > 5 min." },
            { condition: "Severe Bleeding", symptoms: "Heavy or uncontrollable bleeding from wound", action: "Apply firm, direct pressure with clean cloth. Elevate injured area. Call 911. Do not remove embedded objects." }
        ],
        hotlines: [
            { name: "Emergency Services", number: "911", description: "For life-threatening emergencies" },
            { name: "Poison Control", number: "1-800-222-1222", description: "For poisoning emergencies" },
            { name: "Suicide & Crisis Lifeline", number: "988", description: "24/7 crisis support" },
            { name: "Crisis Text Line", number: "Text HOME to 741741", description: "Text-based crisis support" }
        ]
    },

    // ─── Exercise Recommendations ───────────────────────────────
    exercises: {
        backPain: {
            title: "Exercises for Lower Back Pain",
            exercises: [
                { name: "Cat-Cow Stretch", description: "On all fours, alternate between arching and rounding your back. Hold each position for 5 seconds.", reps: "10 repetitions, 2-3 sets" },
                { name: "Pelvic Tilts", description: "Lie on your back with knees bent. Flatten your back against the floor by tightening abs and tilting pelvis.", reps: "10-15 repetitions, 2-3 sets" },
                { name: "Bird Dog", description: "On all fours, extend opposite arm and leg simultaneously. Hold for 5 seconds.", reps: "10 repetitions each side" },
                { name: "Knee-to-Chest Stretch", description: "Lie on back, pull one knee toward chest. Hold for 15-30 seconds.", reps: "3 times each leg" },
                { name: "Bridges", description: "Lie on back with knees bent, lift hips toward ceiling. Hold for 5-10 seconds.", reps: "10-15 repetitions, 2-3 sets" }
            ],
            precautions: "Stop any exercise that increases pain. Start slowly and gradually increase. Consult a healthcare provider before beginning any exercise program if you have severe or chronic pain."
        },
        stressRelief: {
            title: "Exercises for Stress Relief",
            exercises: [
                { name: "4-7-8 Breathing", description: "Inhale for 4 seconds, hold for 7 seconds, exhale slowly for 8 seconds.", reps: "4 cycles, 2-3 times daily" },
                { name: "Progressive Muscle Relaxation", description: "Tense each muscle group for 5 seconds, then release for 30 seconds. Start from toes, work upward.", reps: "Full body, once daily" },
                { name: "Walking Meditation", description: "Walk slowly and mindfully for 10-15 minutes, focusing on each step and your breath.", reps: "Once daily" },
                { name: "Yoga Sun Salutation", description: "A flowing sequence of 12 poses that combine movement with breath.", reps: "3-5 rounds" },
                { name: "Body Scan Meditation", description: "Lie down and mentally scan your body from head to toe, noticing and releasing tension.", reps: "10-20 minutes daily" }
            ],
            precautions: "If you experience heightened anxiety during any exercise, stop and try a different technique. Consider professional guidance if stress is severely impacting your life."
        }
    },

    // ─── Utility: Get random health tip ─────────────────────────
    getRandomTip() {
        return this.healthTips[Math.floor(Math.random() * this.healthTips.length)];
    },

    // ─── Utility: Search diseases by symptoms ───────────────────
    findDiseasesBySymptoms(symptoms) {
        const results = [];
        const normalizedSymptoms = symptoms.map(s => s.toLowerCase().trim());

        for (const [key, disease] of Object.entries(this.diseases)) {
            const diseaseSymptoms = disease.symptoms.map(s => s.toLowerCase());
            const matchingSymptoms = normalizedSymptoms.filter(s =>
                diseaseSymptoms.some(ds => ds.includes(s) || s.includes(ds))
            );

            if (matchingSymptoms.length > 0) {
                const matchScore = matchingSymptoms.length / diseaseSymptoms.length;
                results.push({
                    ...disease,
                    key,
                    matchingSymptoms,
                    matchCount: matchingSymptoms.length,
                    matchScore: Math.round(matchScore * 100),
                    totalSymptoms: diseaseSymptoms.length
                });
            }
        }

        // Sort by match count (descending), then by score
        results.sort((a, b) => b.matchCount - a.matchCount || b.matchScore - a.matchScore);
        return results;
    },

    // ─── Utility: Search disease by name ────────────────────────
    findDiseaseByName(query) {
        const normalizedQuery = query.toLowerCase().trim();
        for (const [key, disease] of Object.entries(this.diseases)) {
            if (disease.name.toLowerCase().includes(normalizedQuery) || key.includes(normalizedQuery.replace(/\s+/g, '_'))) {
                return disease;
            }
        }
        return null;
    },

    // ─── Utility: Get nutrition info by topic ───────────────────
    getNutritionInfo(topic) {
        const normalizedTopic = topic.toLowerCase();
        if (normalizedTopic.includes('heart') || normalizedTopic.includes('cardio')) return this.nutrition.heartHealth;
        if (normalizedTopic.includes('immune') || normalizedTopic.includes('immunity') || normalizedTopic.includes('cold') || normalizedTopic.includes('flu')) return this.nutrition.immuneBoost;
        if (normalizedTopic.includes('brain') || normalizedTopic.includes('memory') || normalizedTopic.includes('cognitive')) return this.nutrition.brainHealth;
        if (normalizedTopic.includes('diabetes') || normalizedTopic.includes('blood sugar') || normalizedTopic.includes('glucose')) return this.nutrition.diabetesFriendly;
        return null;
    }
};
