/* ============================================
   healthbot. — Symptom Analysis Engine
   Intelligent symptom matching and response generation
   ============================================ */

const SymptomChecker = {

    // ─── Analyze symptoms and generate detailed response ────────
    analyze(symptoms, duration = '', severity = '') {
        const results = HealthKnowledgeBase.findDiseasesBySymptoms(symptoms);

        if (results.length === 0) {
            return this.generateNoMatchResponse(symptoms);
        }

        return this.generateAnalysisResponse(results, symptoms, duration, severity);
    },

    // ─── Generate analysis response ────────────────────────────
    generateAnalysisResponse(results, symptoms, duration, severity) {
        const topResults = results.slice(0, 4);
        let response = `### 🩺 Symptom Analysis Report\n\n`;
        response += `**Symptoms reported:** ${symptoms.join(', ')}\n`;

        if (duration) {
            response += `**Duration:** ${this.formatDuration(duration)}\n`;
        }
        if (severity) {
            response += `**Severity:** ${severity.charAt(0).toUpperCase() + severity.slice(1)}\n`;
        }

        response += `\n---\n\n`;
        response += `Based on your symptoms, here are the **possible conditions** I've identified (ranked by relevance):\n\n`;

        topResults.forEach((result, index) => {
            const matchEmoji = result.matchScore >= 60 ? '🔴' : result.matchScore >= 35 ? '🟡' : '🟢';
            response += `### ${index + 1}. ${result.name} ${matchEmoji}\n`;
            response += `**Match Confidence:** ${result.matchScore}% (${result.matchCount}/${result.totalSymptoms} symptoms matched)\n`;
            response += `**Category:** ${result.category}\n\n`;
            response += `${result.description}\n\n`;

            response += `**Matching symptoms:** ${result.matchingSymptoms.join(', ')}\n\n`;

            response += `**Recommended actions:**\n`;
            result.treatment.slice(0, 3).forEach(t => {
                response += `- ${t}\n`;
            });

            response += `\n**When to see a doctor:** ${result.whenToSeeDoctor}\n\n`;

            if (index < topResults.length - 1) {
                response += `---\n\n`;
            }
        });

        // Add severity-based urgency
        if (severity === 'severe' || duration === 'month') {
            response += `\n<div class="warning-box">⚠️ <strong>Important:</strong> Given the severity and/or duration of your symptoms, I strongly recommend consulting a healthcare professional as soon as possible. Do not delay seeking medical attention.</div>\n`;
        }

        response += `\n<div class="info-box">ℹ️ <strong>Disclaimer:</strong> This analysis is for informational purposes only and is not a medical diagnosis. The accuracy depends on the symptoms provided. Always consult a qualified healthcare professional for proper diagnosis and treatment.</div>\n`;

        response += `\nWould you like me to provide more details about any of these conditions, or is there anything else I can help you with?`;

        return response;
    },

    // ─── No match response ──────────────────────────────────────
    generateNoMatchResponse(symptoms) {
        let response = `### 🩺 Symptom Analysis\n\n`;
        response += `**Symptoms reported:** ${symptoms.join(', ')}\n\n`;
        response += `I wasn't able to find a strong match for your specific combination of symptoms in my knowledge base. This could mean:\n\n`;
        response += `1. **The condition may require more specific symptoms** — can you provide additional details?\n`;
        response += `2. **The symptoms may be too general** — try describing them more specifically\n`;
        response += `3. **The condition may not be in my database** — I recommend consulting a healthcare professional\n\n`;
        response += `<div class="info-box">ℹ️ If your symptoms are severe, worsening, or causing significant concern, please seek medical attention immediately.</div>\n\n`;
        response += `Can you tell me more about your symptoms? For example:\n- When did they start?\n- Are they constant or intermittent?\n- Does anything make them better or worse?`;

        return response;
    },

    // ─── Format duration label ──────────────────────────────────
    formatDuration(duration) {
        const map = {
            'today': 'Just today',
            'few-days': 'A few days',
            'week': 'About a week',
            'weeks': '2-4 weeks',
            'month': 'More than a month'
        };
        return map[duration] || duration;
    }
};

/* ============================================
   Chat Response Engine
   Intelligent NLP-lite response generation
   ============================================ */

const ResponseEngine = {

    // ─── Process user message and generate response ─────────────
    processMessage(message) {
        const lowerMsg = message.toLowerCase().trim();

        // Greeting
        if (this.isGreeting(lowerMsg)) {
            return this.greetingResponse();
        }

        // Emergency
        if (this.isEmergency(lowerMsg)) {
            return this.emergencyResponse();
        }

        // BMI question
        if (this.isBmiQuestion(lowerMsg)) {
            return this.bmiResponse();
        }

        // Disease query
        const diseaseResult = this.checkDiseaseQuery(lowerMsg);
        if (diseaseResult) {
            return this.diseaseResponse(diseaseResult);
        }

        // Nutrition query
        const nutritionResult = this.checkNutritionQuery(lowerMsg);
        if (nutritionResult) {
            return this.nutritionResponse(nutritionResult);
        }

        // Exercise query
        if (this.isExerciseQuery(lowerMsg)) {
            return this.exerciseResponse(lowerMsg);
        }

        // Mental health
        if (this.isMentalHealthQuery(lowerMsg)) {
            return this.mentalHealthResponse(lowerMsg);
        }

        // Symptom description
        const symptoms = this.extractSymptoms(lowerMsg);
        if (symptoms.length >= 1) {
            return SymptomChecker.analyze(symptoms);
        }

        // General health question
        if (this.isHealthQuestion(lowerMsg)) {
            return this.generalHealthResponse(lowerMsg);
        }

        // Fallback
        return this.fallbackResponse();
    },

    // ─── Check patterns ─────────────────────────────────────────

    isGreeting(msg) {
        const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'what\'s up', 'sup'];
        return greetings.some(g => msg.startsWith(g) || msg === g);
    },

    isEmergency(msg) {
        const emergencyWords = ['emergency', 'heart attack', 'stroke', 'can\'t breathe', 'choking', 'severe bleeding', 'unconscious', 'seizure', 'anaphylaxis', 'dying', 'call 911'];
        return emergencyWords.some(w => msg.includes(w));
    },

    isBmiQuestion(msg) {
        return msg.includes('bmi') || msg.includes('body mass index') || (msg.includes('weight') && msg.includes('height'));
    },

    isExerciseQuery(msg) {
        const exerciseWords = ['exercise', 'workout', 'stretching', 'yoga', 'fitness', 'physical activity', 'training'];
        return exerciseWords.some(w => msg.includes(w));
    },

    isMentalHealthQuery(msg) {
        const mentalHealthWords = ['depressed', 'depression', 'anxiety', 'anxious', 'stressed', 'stress', 'mental health', 'sad', 'lonely', 'panic', 'overwhelmed', 'burnout', 'self-harm', 'suicidal'];
        return mentalHealthWords.some(w => msg.includes(w));
    },

    isHealthQuestion(msg) {
        const healthWords = ['health', 'healthy', 'diet', 'vitamin', 'mineral', 'supplement', 'sleep', 'water', 'hydration', 'calories', 'protein', 'fiber', 'blood pressure', 'cholesterol'];
        return healthWords.some(w => msg.includes(w));
    },

    // ─── Extract symptoms from message ──────────────────────────
    extractSymptoms(msg) {
        const allSymptoms = new Set();
        for (const category of Object.values(HealthKnowledgeBase.symptomCategories)) {
            category.symptoms.forEach(s => allSymptoms.add(s));
        }
        for (const disease of Object.values(HealthKnowledgeBase.diseases)) {
            disease.symptoms.forEach(s => allSymptoms.add(s));
        }

        const found = [];
        for (const symptom of allSymptoms) {
            if (msg.includes(symptom.toLowerCase())) {
                found.push(symptom);
            }
        }

        // Also check for common phrasing
        const phraseMap = {
            'head hurts': 'headache',
            'running nose': 'runny nose',
            'feel sick': 'nausea',
            'throwing up': 'vomiting',
            'can\'t sleep': 'sleep problems',
            'hard to breathe': 'shortness of breath',
            'tummy ache': 'stomach pain',
            'belly ache': 'stomach pain',
            'heartburn': 'burning sensation in stomach',
            'feeling tired': 'fatigue',
            'always tired': 'fatigue',
            'feel weak': 'weakness',
            'feel dizzy': 'dizziness',
            'dizzy': 'dizziness',
            'can\'t focus': 'difficulty concentrating',
            'feeling down': 'persistent sadness',
            'feeling anxious': 'excessive worry',
            'worried all the time': 'excessive worry',
            'peeing a lot': 'frequent urination',
            'pee burns': 'burning urination',
            'itchy': 'itching',
            'can\'t taste': 'loss of taste',
            'can\'t smell': 'loss of smell',
            'eyes hurt': 'itchy eyes',
            'stuffy nose': 'congestion',
            'blocked nose': 'congestion',
            'sore body': 'body aches',
            'aching body': 'body aches',
            'high temperature': 'fever',
            'temperature': 'fever'
        };

        for (const [phrase, symptom] of Object.entries(phraseMap)) {
            if (msg.includes(phrase) && !found.includes(symptom)) {
                found.push(symptom);
            }
        }

        return [...new Set(found)];
    },

    // ─── Response generators ────────────────────────────────────

    greetingResponse() {
        const greetings = [
            `### 👋 Hello! Welcome to HealthBot\n\nI'm your AI health assistant, here to help you with:\n\n- **🩺 Symptom Analysis** — Describe your symptoms for possible condition identification\n- **🔍 Disease Information** — Ask about any health condition\n- **🥗 Nutrition Guidance** — Get dietary recommendations\n- **🏃 Fitness Advice** — Exercise and wellness tips\n- **📊 BMI Calculator** — Check your body mass index\n\nHow can I assist you today? You can start by describing any symptoms you're experiencing or asking a health-related question.`,

            `### 👋 Hi there! I'm HealthBot.\n\nThink of me as your personal health consultant. I'm ready to help with symptom analysis, disease information, nutrition advice, and more.\n\n**Quick tip:** The more details you provide about your symptoms, the more accurate my analysis will be!\n\nWhat would you like to know about your health today?`
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    },

    emergencyResponse() {
        const info = HealthKnowledgeBase.emergencyInfo;
        let response = `### 🚨 Emergency Information\n\n`;
        response += `<div class="warning-box">⚠️ <strong>${info.disclaimer}</strong></div>\n\n`;

        response += `**Emergency warning signs to watch for:**\n\n`;
        info.signs.forEach(sign => {
            response += `**${sign.condition}:**\n`;
            response += `- *Symptoms:* ${sign.symptoms}\n`;
            response += `- *Action:* ${sign.action}\n\n`;
        });

        response += `### 📞 Emergency Hotlines\n\n`;
        info.hotlines.forEach(h => {
            response += `- **${h.name}:** ${h.number} — ${h.description}\n`;
        });

        response += `\nAre you or someone else in immediate danger? If so, please call emergency services right away.`;
        return response;
    },

    bmiResponse() {
        return `### 📊 BMI Calculator\n\nYou can use the **BMI Calculator** tool in the sidebar, or tell me your **weight (in kg)** and **height (in cm)**, and I'll calculate it for you!\n\n**BMI Categories:**\n- **Underweight:** < 18.5\n- **Normal weight:** 18.5 – 24.9\n- **Overweight:** 25.0 – 29.9\n- **Obese:** ≥ 30.0\n\n<div class="info-box">ℹ️ BMI is a screening tool and doesn't directly measure body fat. Factors like muscle mass, age, sex, and ethnicity can affect BMI interpretation.</div>\n\nWould you like to calculate your BMI, or do you have other health questions?`;
    },

    checkDiseaseQuery(msg) {
        const diseaseKeywords = [
            'diabetes', 'hypertension', 'blood pressure', 'flu', 'influenza', 'covid',
            'asthma', 'migraine', 'gastritis', 'anemia', 'anxiety', 'depression',
            'uti', 'urinary infection', 'allergy', 'allergies', 'cold', 'iron deficiency',
            'back pain'
        ];

        for (const keyword of diseaseKeywords) {
            if (msg.includes(keyword)) {
                return HealthKnowledgeBase.findDiseaseByName(keyword);
            }
        }
        return null;
    },

    diseaseResponse(disease) {
        let response = `### 📋 ${disease.name}\n\n`;
        response += `**Category:** ${disease.category} | **Severity:** ${disease.severity}\n\n`;
        response += `${disease.description}\n\n`;

        response += `### Symptoms\n`;
        disease.symptoms.forEach(s => {
            response += `- ${s.charAt(0).toUpperCase() + s.slice(1)}\n`;
        });

        response += `\n### Causes\n${disease.causes}\n\n`;

        response += `### Risk Factors\n`;
        disease.riskFactors.forEach(r => {
            response += `- ${r}\n`;
        });

        response += `\n### Treatment Options\n`;
        disease.treatment.forEach(t => {
            response += `- ${t}\n`;
        });

        response += `\n### Prevention\n`;
        disease.prevention.forEach(p => {
            response += `- ${p}\n`;
        });

        response += `\n### ⚕️ When to See a Doctor\n${disease.whenToSeeDoctor}\n\n`;

        response += `<div class="info-box">ℹ️ This information is for educational purposes only. Consult a healthcare professional for personalized medical advice.</div>\n\n`;
        response += `Would you like to know more about specific aspects of ${disease.name}, or do you have any other health questions?`;

        return response;
    },

    checkNutritionQuery(msg) {
        const nutritionKeywords = ['food', 'eat', 'diet', 'nutrition', 'nutrient', 'meal', 'vitamin', 'healthy eating'];
        if (!nutritionKeywords.some(w => msg.includes(w))) return null;

        return HealthKnowledgeBase.getNutritionInfo(msg) || HealthKnowledgeBase.nutrition.heartHealth;
    },

    nutritionResponse(nutritionData) {
        let response = `### 🥗 ${nutritionData.title}\n\n`;
        response += `Here are the top recommended foods:\n\n`;

        nutritionData.foods.forEach((food, i) => {
            response += `**${i + 1}. ${food.name}**\n`;
            response += `- *Benefit:* ${food.benefit}\n`;
            response += `- *Serving:* ${food.servingTip}\n\n`;
        });

        response += `<div class="info-box">ℹ️ Individual dietary needs vary. Consult a nutritionist or dietitian for a personalized meal plan, especially if you have food allergies or medical conditions.</div>\n\n`;
        response += `Would you like nutrition information for a specific health goal (heart health, immune support, brain function, diabetes management)?`;

        return response;
    },

    exerciseResponse(msg) {
        let exerciseData;
        if (msg.includes('back') || msg.includes('spine') || msg.includes('posture')) {
            exerciseData = HealthKnowledgeBase.exercises.backPain;
        } else if (msg.includes('stress') || msg.includes('relax') || msg.includes('calm') || msg.includes('anxiety')) {
            exerciseData = HealthKnowledgeBase.exercises.stressRelief;
        } else {
            // General exercise advice
            return `### 🏃 Exercise & Fitness Guidance\n\nRegular physical activity is one of the most important things you can do for your health. Here are **general recommendations**:\n\n**For Adults (18-64):**\n- **Aerobic:** At least 150 minutes of moderate-intensity or 75 minutes of vigorous-intensity per week\n- **Strength:** Muscle-strengthening activities 2+ days per week\n- **Flexibility:** Stretch major muscle groups 2-3 times per week\n- **Balance:** Balance exercises for older adults\n\n**Benefits of Regular Exercise:**\n- Reduces risk of heart disease by up to 35%\n- Lowers risk of type 2 diabetes by 50%\n- Reduces risk of depression by 30%\n- Improves sleep quality\n- Boosts immune function\n- Enhances cognitive function and memory\n\nI can provide specific exercises for:\n- **Back pain relief** 🔙\n- **Stress reduction** 🧘\n\nWould you like tailored exercise recommendations for a specific concern?`;
        }

        let response = `### 🏃 ${exerciseData.title}\n\n`;
        exerciseData.exercises.forEach((ex, i) => {
            response += `**${i + 1}. ${ex.name}**\n`;
            response += `${ex.description}\n`;
            response += `*Repetitions:* ${ex.reps}\n\n`;
        });

        response += `<div class="warning-box">⚠️ ${exerciseData.precautions}</div>\n\n`;
        response += `Would you like me to explain any of these exercises in more detail, or do you have other questions?`;

        return response;
    },

    mentalHealthResponse(msg) {
        let response = `### 🧘 Mental Health Support\n\n`;
        response += `I acknowledge what you're going through. Mental health is just as important as physical health, and seeking information is a positive step.\n\n`;

        if (msg.includes('suicidal') || msg.includes('self-harm') || msg.includes('kill') || msg.includes('end my life')) {
            response += `<div class="warning-box">🚨 <strong>If you are in crisis or having thoughts of suicide, please reach out immediately:</strong>\n\n`;
            response += `- **988 Suicide & Crisis Lifeline:** Call or text 988 (US)\n`;
            response += `- **Crisis Text Line:** Text HOME to 741741\n`;
            response += `- **International Association for Suicide Prevention:** https://www.iasp.info/resources/Crisis_Centres/\n\n`;
            response += `You are not alone. Help is available 24/7.</div>\n\n`;
        }

        if (msg.includes('anxiety') || msg.includes('anxious') || msg.includes('panic') || msg.includes('worried')) {
            const disease = HealthKnowledgeBase.diseases.anxiety_disorder;
            response += `**About Anxiety:**\n${disease.description}\n\n`;
            response += `**Immediate coping strategies:**\n`;
            response += `- **4-7-8 Breathing:** Inhale for 4 sec, hold for 7, exhale for 8\n`;
            response += `- **Grounding (5-4-3-2-1):** Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste\n`;
            response += `- **Progressive muscle relaxation:** Tense and release each muscle group\n`;
            response += `- **Limit caffeine and sugar intake**\n`;
            response += `- **Regular physical activity** (even a 10-minute walk helps)\n\n`;
        }

        if (msg.includes('depress') || msg.includes('sad') || msg.includes('lonely') || msg.includes('hopeless')) {
            const disease = HealthKnowledgeBase.diseases.depression;
            response += `**About Depression:**\n${disease.description}\n\n`;
            response += `**Steps you can take:**\n`;
            response += `- **Talk to someone you trust** — sharing feelings reduces their weight\n`;
            response += `- **Maintain a daily routine** — structure provides stability\n`;
            response += `- **Physical activity** — even 20 minutes of walking can lift mood\n`;
            response += `- **Avoid alcohol** — it's a depressant and can worsen symptoms\n`;
            response += `- **Sleep hygiene** — aim for consistent sleep/wake times\n`;
            response += `- **Seek professional help** — therapy and/or medication are highly effective\n\n`;
        }

        if (msg.includes('stress') || msg.includes('overwhelmed') || msg.includes('burnout')) {
            response += `**Managing Stress:**\n`;
            response += `- **Prioritize self-care** — it's not selfish, it's necessary\n`;
            response += `- **Set boundaries** — learn to say no when needed\n`;
            response += `- **Break tasks into smaller steps** — reduces feeling overwhelmed\n`;
            response += `- **Practice mindfulness** — even 5 minutes daily makes a difference\n`;
            response += `- **Connect with others** — social support is a powerful stress buffer\n`;
            response += `- **Limit news/social media** if it increases stress\n\n`;
        }

        response += `<div class="info-box">ℹ️ Mental health conditions are <strong>treatable</strong>. If symptoms persist for more than two weeks or interfere with daily life, please consult a mental health professional. There is no shame in seeking help.</div>\n\n`;
        response += `Is there a specific aspect of mental health you'd like to discuss further?`;

        return response;
    },

    generalHealthResponse(msg) {
        if (msg.includes('sleep')) {
            return `### 🛌 Sleep Health Guide\n\n**Recommended Sleep Duration:**\n- **Adults (18-64):** 7-9 hours\n- **Older adults (65+):** 7-8 hours\n- **Teenagers (14-17):** 8-10 hours\n- **Children (6-13):** 9-11 hours\n\n**Tips for Better Sleep:**\n1. **Consistent schedule** — Same bedtime and wake time daily, even weekends\n2. **Cool, dark room** — Optimal temperature: 65-68°F (18-20°C)\n3. **No screens 1 hour before bed** — Blue light suppresses melatonin\n4. **Avoid caffeine after 2 PM** — Its effects last 6+ hours\n5. **Regular exercise** — But not within 3 hours of bedtime\n6. **Relaxation routine** — Reading, warm bath, or meditation\n7. **Limit alcohol** — It disrupts REM sleep\n\n**When to See a Doctor About Sleep:**\n- Chronic insomnia (3+ nights/week for 3+ months)\n- Loud snoring with breathing pauses (possible sleep apnea)\n- Excessive daytime sleepiness despite adequate sleep\n\nWould you like more specific advice about any sleep-related issue?`;
        }

        if (msg.includes('water') || msg.includes('hydration')) {
            return `### 💧 Hydration Guide\n\n**Daily Water Intake Recommendations:**\n- **Men:** About 3.7 liters (15.5 cups) total\n- **Women:** About 2.7 liters (11.5 cups) total\n- This includes water from all beverages and food\n\n**Signs of Dehydration:**\n- Dark yellow urine\n- Dry mouth and lips\n- Fatigue\n- Headache\n- Dizziness\n- Decreased urination\n\n**Tips to Stay Hydrated:**\n1. Carry a reusable water bottle\n2. Set reminders to drink water\n3. Eat water-rich foods (watermelon, cucumbers, oranges)\n4. Drink a glass of water before each meal\n5. Flavor water with fruit slices if you find it bland\n\n**Hydration is especially important during:**\n- Exercise\n- Hot weather\n- Illness (fever, vomiting, diarrhea)\n- Pregnancy and breastfeeding\n\nWould you like to know how hydration affects a specific aspect of your health?`;
        }

        return `### 💡 General Health Advice\n\nHere are the **pillars of good health** that everyone should focus on:\n\n**1. 🥗 Balanced Nutrition**\n- Eat a variety of whole foods\n- Limit processed foods and added sugars\n- Include fruits, vegetables, whole grains, lean proteins\n\n**2. 🏃 Regular Exercise**\n- 150+ minutes of moderate aerobic activity per week\n- Strength training 2x per week\n\n**3. 🛌 Quality Sleep**\n- 7-9 hours for adults\n- Consistent sleep schedule\n\n**4. 💧 Proper Hydration**\n- 8+ glasses of water daily\n\n**5. 🧘 Stress Management**\n- Mindfulness, meditation, or deep breathing\n- Regular breaks and self-care\n\n**6. 🩺 Preventive Care**\n- Regular health checkups\n- Age-appropriate screenings\n- Stay up-to-date on vaccinations\n\nIs there a specific health topic you'd like me to dive deeper into?`;
    },

    fallbackResponse() {
        return `### 🤔 I'd Be Happy to Help!\n\nI didn't quite catch a specific health topic in your message, but I'm here to assist with:\n\n- **Symptom Analysis** — Tell me your symptoms (e.g., "I have a headache and feel dizzy")\n- **Disease Information** — Ask about any condition (e.g., "Tell me about diabetes")\n- **Nutrition Advice** — Ask about healthy eating (e.g., "What foods boost immunity?")\n- **Exercise Guidance** — Get activity tips (e.g., "Exercises for back pain")\n- **Mental Health** — Get support and resources\n- **BMI Calculator** — Calculate your body mass index\n\n**Try asking:**\n> "What could cause frequent headaches and fatigue?"\n> "What are the symptoms of hypertension?"\n> "What foods are good for heart health?"\n\nHow can I help you today?`;
    }
};
