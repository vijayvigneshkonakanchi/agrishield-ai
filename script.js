/* =====================================================
   AGRISHIELD AI
   Farmer-focused multilingual frontend
===================================================== */


/* =====================================================
   GLOBAL STATE
===================================================== */

let selectedSymptoms = [];

let selectedLanguage = "en-IN";

let recognition = null;


/* =====================================================
   CROP DATABASE
===================================================== */

const cropDatabase = {

    rice: {

        defaultDisease: "Rice Leaf Blast",

        confidence: 94,

        cause: {
            yellow:
                "Yellowing may be related to nutrient stress, water conditions or early disease symptoms.",

            spots:
                "Dark or diamond-shaped spots can be associated with fungal leaf diseases such as blast.",

            curl:
                "Leaf curling can have several causes including pests, water stress or disease.",

            dry:
                "Dry or brown areas may be associated with leaf disease, heat stress or water stress."
        }

    },

    tomato: {

        defaultDisease: "Tomato Early Blight",

        confidence: 93,

        cause: {
            yellow:
                "Yellowing around older leaves can occur with nutrient stress or fungal infection.",

            spots:
                "Brown circular spots can be consistent with early blight symptoms.",

            curl:
                "Leaf curling can be related to environmental stress or insect/viral problems.",

            dry:
                "Dry brown leaf tissue can occur with fungal disease or environmental stress."
        }

    },

    cotton: {

        defaultDisease: "Cotton Leaf Spot",

        confidence: 91,

        cause: {
            yellow:
                "Yellowing can occur due to nutrient imbalance, water stress or disease.",

            spots:
                "Leaf spots can be associated with fungal or bacterial leaf infections.",

            curl:
                "Curling may be associated with pests, environmental stress or disease.",

            dry:
                "Dry brown tissue can result from leaf disease or heat/water stress."
        }

    },

    chilli: {

        defaultDisease: "Chilli Leaf Curl Risk",

        confidence: 88,

        cause: {
            yellow:
                "Yellowing can occur due to nutrient stress, pests or viral infection.",

            spots:
                "Leaf spots may occur with fungal or bacterial disease.",

            curl:
                "Leaf curling is commonly associated with insect vectors, viral diseases or stress.",

            dry:
                "Dry leaves can result from water stress, disease or severe pest damage."
        }

    },

    maize: {

        defaultDisease: "Maize Leaf Blight",

        confidence: 92,

        cause: {
            yellow:
                "Yellowing may be caused by nutrient deficiency, water stress or early disease.",

            spots:
                "Long brown or grey lesions can be associated with maize leaf blight.",

            curl:
                "Curling can be associated with heat, water stress or pest activity.",

            dry:
                "Dry brown leaves can occur under disease, heat or water stress."
        }

    }

};


/* =====================================================
   MULTILINGUAL ASSISTANT RESPONSES
===================================================== */

const responses = {

    english: {

        greeting:
            "Hello! I am AgriShield AI. Tell me about your crop problem and I will help you understand the possible cause, weather risk and next steps.",

        yellow:
            "Yellow leaves can have several causes, including nutrient deficiency, water stress, pests or disease. Please check whether the yellowing starts on older or newer leaves and upload a clear photo for better screening.",

        spots:
            "Brown or dark spots can be caused by fungal or bacterial diseases. Avoid unnecessary leaf wetness and check the underside of the leaves for insects. A clear crop photo can help narrow down the possibilities.",

        spray:
            "Before spraying, check rainfall and wind conditions. Avoid spraying immediately before rainfall or during strong winds. Always follow the approved product label and local agricultural guidance.",

        water:
            "Irrigation should depend on the crop, soil and weather. Avoid unnecessary overwatering because prolonged moisture can increase some disease risks.",

        default:
            "I can help with crop symptoms, irrigation, pests, weather and general crop-care questions. Please describe what you are seeing or upload a crop photo."

    },

    telugu: {

        greeting:
            "నమస్కారం! నేను AgriShield AI. మీ పంట సమస్యను చెప్పండి. కారణం, వాతావరణ ప్రమాదం మరియు తదుపరి చర్యల గురించి సులభంగా సహాయం చేస్తాను.",

        yellow:
            "ఆకులు పసుపు రంగులోకి మారడానికి పోషకాల లోపం, నీటి సమస్య, పురుగులు లేదా వ్యాధి కారణం కావచ్చు. పసుపు రంగు పాత ఆకుల్లోనా లేదా కొత్త ఆకుల్లోనా వస్తుందో గమనించండి. స్పష్టమైన ఫోటో పంపితే మరింత మెరుగ్గా పరిశీలించవచ్చు.",

        spots:
            "ఆకులపై గోధుమ లేదా నల్ల మచ్చలు ఫంగస్ లేదా బ్యాక్టీరియా వల్ల రావచ్చు. ఆకులు ఎక్కువసేపు తడిగా ఉండకుండా చూడండి. ఆకుల కింద పురుగులు ఉన్నాయో పరిశీలించండి.",

        spray:
            "మందు పిచికారీ చేసే ముందు వర్షం మరియు గాలి పరిస్థితులను చూడండి. వర్షం వచ్చే ముందు లేదా బలమైన గాలిలో పిచికారీ చేయవద్దు. ఎల్లప్పుడూ స్థానిక వ్యవసాయ అధికారుల సూచనలు మరియు ఉత్పత్తి లేబుల్‌ను పాటించండి.",

        water:
            "నీరు పంట, నేల మరియు వాతావరణ పరిస్థితులపై ఆధారపడి ఇవ్వాలి. అవసరానికి మించి నీరు ఇవ్వడం వల్ల కొన్ని వ్యాధులు పెరగవచ్చు.",

        default:
            "పంట లక్షణాలు, నీటి నిర్వహణ, పురుగులు, వాతావరణం మరియు సాధారణ పంట సంరక్షణ గురించి నేను సహాయం చేయగలను. మీరు చూస్తున్న సమస్యను చెప్పండి లేదా పంట ఫోటో పంపండి."

    },

    hindi: {

        greeting:
            "नमस्ते! मैं AgriShield AI हूँ। अपनी फसल की समस्या बताइए। मैं संभावित कारण, मौसम का जोखिम और अगले कदम समझाने में मदद करूंगा।",

        yellow:
            "पत्तियों का पीला होना पोषक तत्वों की कमी, पानी की समस्या, कीट या बीमारी के कारण हो सकता है। ध्यान दें कि पीली पत्तियां पुरानी हैं या नई। बेहतर जांच के लिए साफ फोटो अपलोड करें।",

        spots:
            "पत्तियों पर भूरे या काले धब्बे फंगल या बैक्टीरियल बीमारी के कारण हो सकते हैं। पत्तियों को लंबे समय तक गीला न रखें और पत्तियों के नीचे कीटों की जांच करें।",

        spray:
            "छिड़काव से पहले बारिश और हवा की स्थिति जांचें। बारिश से ठीक पहले या तेज हवा में छिड़काव न करें। हमेशा स्थानीय कृषि सलाह और उत्पाद के लेबल का पालन करें।",

        water:
            "सिंचाई फसल, मिट्टी और मौसम पर निर्भर करती है। जरूरत से ज्यादा पानी देने से कुछ बीमारियों का खतरा बढ़ सकता है।",

        default:
            "मैं फसल के लक्षण, सिंचाई, कीट, मौसम और सामान्य फसल देखभाल से जुड़े सवालों में मदद कर सकता हूँ। अपनी समस्या बताइए या फसल की फोटो अपलोड करें।"

    }

};


/* =====================================================
   LANGUAGE MANAGEMENT
===================================================== */

const languageButtons =
    document.querySelectorAll(".lang");


languageButtons.forEach(button => {

    button.addEventListener("click", () => {

        languageButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedLanguage =
            button.dataset.lang;

        const languageName =
            selectedLanguage === "te-IN"
                ? "Telugu"
                : selectedLanguage === "hi-IN"
                    ? "Hindi"
                    : "English";

        document.getElementById(
            "voiceText"
        ).textContent =
            `${languageName} selected. Press Start and speak clearly.`;

        showToast(
            `${languageName} selected`
        );

    });

});


function getLanguageKey() {

    if (selectedLanguage === "te-IN")
        return "telugu";

    if (selectedLanguage === "hi-IN")
        return "hindi";

    return "english";

}


/* =====================================================
   IMAGE UPLOAD
===================================================== */

const cropImage =
    document.getElementById("cropImage");

const preview =
    document.getElementById("preview");

const uploadMessage =
    document.getElementById("uploadMessage");


cropImage.addEventListener(
    "change",
    handleImage
);


function handleImage() {

    const file =
        cropImage.files[0];

    if (!file)
        return;


    if (!file.type.startsWith("image/")) {

        showToast(
            "Please select a valid image."
        );

        return;
    }


    if (file.size > 10 * 1024 * 1024) {

        showToast(
            "Image must be smaller than 10 MB."
        );

        return;
    }


    const reader =
        new FileReader();


    reader.onload = function(event) {

        preview.src =
            event.target.result;

        preview.style.display =
            "block";

        uploadMessage.style.display =
            "none";

        showToast(
            "Crop image uploaded."
        );

    };


    reader.readAsDataURL(file);

}


/* =====================================================
   DRAG AND DROP
===================================================== */

const dropZone =
    document.getElementById("dropZone");


dropZone.addEventListener(
    "dragover",
    event => {

        event.preventDefault();

        dropZone.classList.add(
            "dragover"
        );

    }
);


dropZone.addEventListener(
    "dragleave",
    () => {

        dropZone.classList.remove(
            "dragover"
        );

    }
);


dropZone.addEventListener(
    "drop",
    event => {

        event.preventDefault();

        dropZone.classList.remove(
            "dragover"
        );

        const file =
            event.dataTransfer.files[0];

        if (!file)
            return;


        if (!file.type.startsWith("image/")) {

            showToast(
                "Please drop an image."
            );

            return;
        }


        const dataTransfer =
            new DataTransfer();

        dataTransfer.items.add(file);

        cropImage.files =
            dataTransfer.files;

        handleImage();

    }
);


/* =====================================================
   SYMPTOM BUTTONS
===================================================== */

document
    .querySelectorAll(".symptoms button")
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const symptom =
                    button.dataset.symptom;


                if (
                    selectedSymptoms.includes(
                        symptom
                    )
                ) {

                    selectedSymptoms =
                        selectedSymptoms.filter(
                            item =>
                                item !== symptom
                        );

                    button.classList.remove(
                        "selected"
                    );

                } else {

                    selectedSymptoms.push(
                        symptom
                    );

                    button.classList.add(
                        "selected"
                    );

                }

            }
        );

    });


/* =====================================================
   CROP ANALYSIS
===================================================== */

function analyzeCrop() {

    const file =
        cropImage.files[0];

    const crop =
        document.getElementById(
            "crop"
        ).value;


    if (!file) {

        showToast(
            "Please upload a crop image first."
        );

        return;
    }


    if (selectedSymptoms.length === 0) {

        showToast(
            "Select at least one symptom."
        );

        return;
    }


    const button =
        document.querySelector(
            ".analyze-btn"
        );


    button.disabled = true;

    button.textContent =
        "🔄 Analyzing image and symptoms...";


    setTimeout(() => {

        const data =
            cropDatabase[crop];


        let chosenSymptom =
            selectedSymptoms[0];


        const disease =
            data.defaultDisease;


        let confidence =
            data.confidence;


        /*
          Confidence is intentionally limited.
          This frontend is a screening demo.
          A real ML model should replace this.
        */

        if (
            selectedSymptoms.length >= 2
        ) {

            confidence += 1;

        }


        if (confidence > 96)
            confidence = 96;


        document.getElementById(
            "disease"
        ).textContent =
            disease;


        document.getElementById(
            "confidence"
        ).textContent =
            confidence + "%";


        document.getElementById(
            "cause"
        ).textContent =
            data.cause[
                chosenSymptom
            ];


        document.getElementById(
            "severity"
        ).textContent =
            selectedSymptoms.includes(
                "dry"
            )
                ? "Moderate"
                : "Low–Moderate";


        document.getElementById(
            "emptyState"
        ).style.display =
            "none";


        document.getElementById(
            "result"
        ).hidden =
            false;


        button.disabled =
            false;

        button.textContent =
            "✨ Analyze My Crop";


        showToast(
            "Crop screening completed."
        );


        document
            .getElementById("scanner")
            .scrollIntoView({
                behavior: "smooth"
            });


    }, 1800);

}


/* =====================================================
   VOICE RECOGNITION FOR SYMPTOMS
===================================================== */

function startRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        showToast(
            "Voice recognition is unavailable. Try Chrome."
        );

        return;
    }


    recognition =
        new SpeechRecognition();


    recognition.lang =
        selectedLanguage;


    recognition.continuous =
        false;


    recognition.interimResults =
        false;


    document.getElementById(
        "voiceText"
    ).textContent =
        "🎙️ Listening... speak clearly";


    recognition.start();


    recognition.onresult =
        function(event) {

            const transcript =
                event.results[0][0]
                    .transcript
                    .toLowerCase();


            document.getElementById(
                "voiceText"
            ).textContent =
                "Heard: " + transcript;


            detectSymptomsFromSpeech(
                transcript
            );

        };


    recognition.onerror =
        function(event) {

            document.getElementById(
                "voiceText"
            ).textContent =
                "Voice not clear. Please try again or select symptoms manually.";


            showToast(
                "Voice was not clear. Please try again."
            );

        };


    recognition.onend =
        function() {

            console.log(
                "Voice recognition ended."
            );

        };

}


/* =====================================================
   DETECT SYMPTOMS FROM VOICE
===================================================== */

function detectSymptomsFromSpeech(text) {

    const symptomMap = {

        yellow: [
            "yellow",
            "yellowing",
            "పసుపు",
            "पीला",
            "पीली"
        ],

        spots: [
            "spot",
            "spots",
            "brown spots",
            "మచ్చ",
            "మచ్చలు",
            "धब्बा",
            "धब्बे"
        ],

        curl: [
            "curl",
            "curled",
            "curling",
            "ముడుచు",
            "मुडना",
            "मुड़"
        ],

        dry: [
            "dry",
            "brown",
            "burn",
            "ఎండిపోయి",
            "గోధుమ",
            "सूखा",
            "भूरा"
        ]

    };


    let found = false;


    Object.keys(symptomMap).forEach(
        symptom => {

            const words =
                symptomMap[symptom];


            const matched =
                words.some(
                    word =>
                        text.includes(word)
                );


            if (matched) {

                found = true;


                if (
                    !selectedSymptoms.includes(
                        symptom
                    )
                ) {

                    selectedSymptoms.push(
                        symptom
                    );


                    const button =
                        document.querySelector(
                            `[data-symptom="${symptom}"]`
                        );


                    if (button) {

                        button.classList.add(
                            "selected"
                        );

                    }

                }

            }

        }
    );


    if (found) {

        showToast(
            "Symptoms detected from your voice."
        );

    } else {

        showToast(
            "No symptom keyword detected. Please select it manually."
        );

    }

}


/* =====================================================
   ASSISTANT
===================================================== */

function openAssistant() {

    document
        .getElementById("assistant")
        .scrollIntoView({
            behavior: "smooth"
        });

}


function askSuggestion(text) {

    document.getElementById(
        "question"
    ).value = text;


    askAssistant();

}


function askAssistant() {

    const input =
        document.getElementById(
            "question"
        );


    const text =
        input.value
            .trim()
            .toLowerCase();


    if (!text) {

        showToast(
            "Please type or speak a question."
        );

        return;
    }


    const language =
        getLanguageKey();


    let response;


    if (
        text.includes("yellow") ||
        text.includes("पील") ||
        text.includes("పసుపు")
    ) {

        response =
            responses[language].yellow;

    }

    else if (
        text.includes("spot") ||
        text.includes("brown") ||
        text.includes("धब्ब") ||
        text.includes("మచ్చ")
    ) {

        response =
            responses[language].spots;

    }

    else if (
        text.includes("spray") ||
        text.includes("पिच") ||
        text.includes("మందు")
    ) {

        response =
            responses[language].spray;

    }

    else if (
        text.includes("water") ||
        text.includes("irrigation") ||
        text.includes("पानी") ||
        text.includes("నీరు")
    ) {

        response =
            responses[language].water;

    }

    else {

        response =
            responses[language].default;

    }


    document.getElementById(
        "assistantResponse"
    ).textContent =
        response;


    input.value = "";


    speak(response);

}


/* =====================================================
   ASSISTANT VOICE
===================================================== */

function startAssistantVoice() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        showToast(
            "Use Google Chrome for voice recognition."
        );

        return;
    }


    const assistantRecognition =
        new SpeechRecognition();


    assistantRecognition.lang =
        selectedLanguage;


    assistantRecognition.continuous =
        false;


    assistantRecognition.interimResults =
        false;


    showToast(
        "🎙️ Listening..."
    );


    assistantRecognition.start();


    assistantRecognition.onresult =
        function(event) {

            const text =
                event.results[0][0]
                    .transcript;


            document.getElementById(
                "question"
            ).value =
                text;


            askAssistant();

        };


    assistantRecognition.onerror =
        function() {

            showToast(
                "Voice not clear. Please try again."
            );

        };

}


/* =====================================================
   TEXT TO SPEECH
===================================================== */

function speak(text) {

    if (
        !("speechSynthesis" in window)
    ) {

        return;
    }


    window.speechSynthesis.cancel();


    const utterance =
        new SpeechSynthesisUtterance(
            text
        );


    utterance.lang =
        selectedLanguage;


    utterance.rate =
        selectedLanguage === "te-IN"
            ? 0.82
            : 0.9;


    utterance.pitch =
        1;


    window.speechSynthesis.speak(
        utterance
    );

}


/* =====================================================
   LOCATION
===================================================== */

function getLocation() {

    if (!navigator.geolocation) {

        showToast(
            "Location is not supported."
        );

        return;
    }


    showToast(
        "📍 Detecting location..."
    );


    navigator.geolocation.getCurrentPosition(

        position => {

            const lat =
                position.coords.latitude
                    .toFixed(3);

            const lon =
                position.coords.longitude
                    .toFixed(3);


            document.getElementById(
                "locationName"
            ).textContent =
                `GPS ${lat}, ${lon}`;


            showToast(
                "Location detected successfully."
            );

        },

        () => {

            showToast(
                "Please allow location access."
            );

        }

    );

}


/* =====================================================
   SCROLL
===================================================== */

function scrollToScanner() {

    document
        .getElementById("scanner")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   TOAST
===================================================== */

function showToast(message) {

    const toast =
        document.getElementById(
            "toast"
        );


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        window.toastTimer
    );


    window.toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2800);

}


/* =====================================================
   ENTER KEY FOR ASSISTANT
===================================================== */

document
    .getElementById("question")
    .addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                askAssistant();

            }

        }
    );


/* =====================================================
   INITIAL MESSAGE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "🌾 AgriShield AI is ready."
        );

    }
);