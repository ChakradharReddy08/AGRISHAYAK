// AGRISAHAYAK - Local Crop Doctor AI with 100% Multilingual Support (Telugu, Hindi, English)

const CROP_DISEASE_TRANSLATIONS = {
  te: {
    classes: {
      "Tomato Septoria leaf spot": "టమోటా సెప్టోరియా ఆకు మచ్చ తెగులు (Tomato Septoria Leaf Spot)",
      "Tomato Early blight leaf": "టమోటా ముందస్తు ఎండు తెగులు (Tomato Early Blight)",
      "Tomato leaf late blight": "టమోటా లేట్ బ్లైట్ తెగులు (Tomato Late Blight)",
      "Tomato leaf bacterial spot": "టమోటా బ్యాక్టీరియల్ ఆకు మచ్చ తెగులు (Tomato Bacterial Spot)",
      "Tomato leaf mosaic virus": "టమోటా మొజాయిక్ వైరస్ తెగులు (Tomato Mosaic Virus)",
      "Tomato leaf yellow virus": "టమోటా ఆకు పసుపు ముడుత వైరస్ (Tomato Leaf Curl Virus)",
      "Tomato mold leaf": "టమోటా ఆకు బూజు తెగులు (Tomato Leaf Mold)",
      "Tomato two spotted spider mites leaf": "టమోటా ఎర్ర నల్లి / పేను తెగులు (Two-Spotted Spider Mites)",
      "Tomato leaf": "ఆరోగ్యకరమైన టమోటా ఆకు (Healthy Tomato Leaf)",
      
      "Potato leaf early blight": "బంగాళాదుంప ముందస్తు ఎండు తెగులు (Potato Early Blight)",
      "Potato leaf late blight": "బంగాళాదుంప లేట్ బ్లైట్ తెగులు (Potato Late Blight)",
      "Potato leaf": "ఆరోగ్యకరమైన బంగాళాదుంప ఆకు (Healthy Potato Leaf)",
      
      "Apple Scab Leaf": "యాపిల్ స్కాబ్ తెగులు (Apple Scab)",
      "Apple rust leaf": "యాపిల్ తుప్పు తెగులు (Apple Rust)",
      "Apple leaf": "ఆరోగ్యకరమైన యాపిల్ ఆకు (Healthy Apple Leaf)",
      
      "grape leaf black rot": "ద్రాక్ష నల్ల కుళ్ళు తెగులు (Grape Black Rot)",
      "grape leaf": "ఆరోగ్యకరమైన ద్రాక్ష ఆకు (Healthy Grape Leaf)",
      
      "Corn Gray leaf spot": "మొక్కజొన్న బూడిద ఆకు మచ్చ తెగులు (Corn Gray Leaf Spot)",
      "Corn leaf blight": "మొక్కజొన్న ఆకు ఎండు తెగులు (Corn Leaf Blight)",
      "Corn rust leaf": "మొక్కజొన్న తుప్పు తెగులు (Corn Rust)",
      
      "Bell_pepper leaf spot": "కాప్సికం ఆకు మచ్చ తెగులు (Bell Pepper Leaf Spot)",
      "Bell_pepper leaf": "ఆరోగ్యకరమైన కాప్సికం ఆకు (Healthy Bell Pepper Leaf)",
      
      "Squash Powdery mildew leaf": "గుమ్మడి బూడిద తెగులు (Powdery Mildew)",
      "Blueberry leaf": "బ్లూబెర్రీ ఆకు (Blueberry Leaf)",
      "Cherry leaf": "చెర్రీ ఆకు (Cherry Leaf)",
      "Peach leaf": "పీచ్ ఆకు (Peach Leaf)",
      "Raspberry leaf": "రాస్ప్బెర్రీ ఆకు (Raspberry Leaf)",
      "Soybean leaf": "సోయాబీన్ ఆకు (Soybean Leaf)",
      "Soyabean leaf": "సోయాబీన్ ఆకు (Soybean Leaf)",
      "Strawberry leaf": "స్ట్రాబెర్రీ ఆకు (Strawberry Leaf)"
    },
    labels: {
      detection: "గుర్తించిన తెగులు / వ్యాధి",
      cause: "వ్యాధి కారణం",
      symptoms: "ప్రధాన లక్షణాలు",
      precautions: "ముందు జాగ్రత్తలు",
      treatment: "నివారణ & చికిత్స మందులు",
      fertilizer: "సిఫార్సు చేసిన ఎరువులు"
    },
    knowledge: {
      "tomato": {
        cause: "ఆల్టర్నేరియా సోలానీ / సెప్టోరియా లైకోపెర్సిసి అనే శిలీంధ్రం (ఫంగస్) సంక్రమణ వల్ల వస్తుంది.",
        symptoms: "ఆకులపై ఏకకేంద్ర వలయాలతో గోధుమ రంగు మచ్చలు ఏర్పడి, ఆకులు పసుపు రంగులోకి మారి రాలిపోవడం.",
        precautions: "సోకిన ఆకులను వెంటనే తొలగించి నాశనం చేయండి. మొక్కలపై నుండి నేరుగా నీరు చల్లవద్దు (డ్రిప్ వాడండి). మొక్కల మధ్య గాలి వెలుతురు కోసం తగినంత దూరం పాటించండి.",
        treatment: "సిఫార్సు చేసిన మందులు: క్లోరోథలోనిల్ (బ్రావో), మాంకోజెబ్ (డైథేన్ M-45 2.5 గ్రా/లీటర్), లేదా కాపర్ ఆక్సిక్లోరైడ్ (బ్లైటాక్స్ 3 గ్రా/లీటర్) పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: కాల్షియం నైట్రేట్ మరియు పొటాషియం సల్ఫేట్ (0-0-50) వాడి మొక్క రోగనిరోధక శక్తిని పెంచండి."
      },
      "potato": {
        cause: "ఆల్టర్నేరియా సోలానీ లేదా ఫైటోఫ్తోరా ఇన్ఫెస్టాన్స్ అనే ఫంగస్ వల్ల అధిక తేమ సమయంలో వస్తుంది.",
        symptoms: "ఆకులు మరియు కాండంపై ముదురు రంగు గాయాలు, తడిసిన మచ్చలు మరియు తేమలో తెల్లటి బూజు.",
        precautions: "ఆరోగ్యకరమైన విత్తన దుంపలను వాడండి, పంట మార్పిడి చేయండి, పొలంలో మురుగు నీరు నిలవకుండా చూడండి.",
        treatment: "సిఫార్సు చేసిన మందులు: మెటలాక్సిల్ + మాంకోజెబ్ (రిడోమిల్ గోల్డ్ 2 గ్రా/లీటర్) లేదా డైథేన్ M-45 పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: NPK 10-26-26 లేదా పొటాషియం సల్ఫేట్ (SOP) వాడండి. అధిక నత్రజని వేయవద్దు."
      },
      "apple": {
        cause: "వెంచురియా ఇనాక్వాలిస్ (Venturia inaequalis) అనే ఫంగస్ వల్ల వస్తుంది.",
        symptoms: "ఆకులు మరియు పండ్లపై ఆలివ్-ఆకుపచ్చ నుండి గోధుమ రంగు మచ్చలు ఏర్పడటం.",
        precautions: "రాలిన ఆకులను ఏరి కాల్చివేయండి, తోట పరిశుభ్రత పాటించండి.",
        treatment: "సిఫార్సు చేసిన మందులు: కాప్టాన్ 50 WP, మాంకోజెబ్ (డైథేన్ M-45), లేదా మైక్లోబుటానిల్ పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: NPK 10-10-10 లేదా 20-20-20 సమతుల్య ఎరువులు వాడండి."
      },
      "grape": {
        cause: "గిగ్నార్డియా బిడ్వెల్లి (Guignardia bidwellii) ఫంగస్ వల్ల వస్తుంది.",
        symptoms: "ఆకులపై గుండ్రని గోధుమ రంగు గాయాలు, పండ్లు నల్లగా ముడుచుకుపోయి కుళ్ళిపోవడం.",
        precautions: "సోకిన పండ్లను తొలగించండి, తీగల్లో గాలి ప్రసరణ మెరుగుపరచండి.",
        treatment: "సిఫార్సు చేసిన మందులు: మాంకోజెబ్ (డైథేన్ M-45) లేదా మైక్లోబుటానిల్ పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: NPK 10-10-10, జింక్ సల్ఫేట్ మరియు బోరాన్ స్ప్రే చేయండి."
      },
      "corn": {
        cause: "ఫంగస్ సంక్రమణ (పుక్సినియా సోర్గి లేదా బైపోలారిస్ మేడిస్) వల్ల వస్తుంది.",
        symptoms: "ఆకులపై ఎర్రటి గోధుమ రంగు తుప్పు మచ్చలు లేదా పొడవాటి బూడిద రంగు మచ్చలు.",
        precautions: "తెగులు తట్టుకునే విత్తన రకాలను వాడండి, పొలంలో పరిశుభ్రత పాటించండి.",
        treatment: "సిఫార్సు చేసిన మందులు: మాంకోజెబ్ (డైథేన్ M-45) లేదా అజోక్సిస్ట్రోబిన్ పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: యూరియా మరియు మ్యూరియేట్ ఆఫ్ పొటాష్ (MOP) సమతుల్యంగా వాడండి."
      },
      "chilli": {
        cause: "జెమిని వైరస్ వల్ల వస్తుంది, ఇది తెల్లదోమలు (Whiteflies) ద్వారా వ్యాపిస్తుంది.",
        symptoms: "ఆకులు పైకి ముడుచుకుపోవడం, నరాలు లావుగా మారడం, మొక్క ఎదుగుదల క్షీణించడం.",
        precautions: "పసుపు రంగు జిగురు అట్టలు ఏర్పాటు చేయండి, తెల్లదోమలను అరికట్టండి.",
        treatment: "సిఫార్సు చేసిన మందులు: డైఫెంథియురాన్ (పెగాసస్ 1.25 గ్రా/లీటర్) లేదా వేప నూనె (10,000 PPM) 2-3 మి.లీ/లీటర్ పిచికారీ చేయండి.",
        fertilizer: "ఎరువులు: 19-19-19 నీటిలో కరిగే ఎరువులు మరియు మైక్రోన్యూట్రియెంట్స్ వాడండి."
      },
      "rice": {
        cause: "మాగ్నాపోర్తే ఒరైజే ఫంగస్ వల్ల వస్తుంది.",
        symptoms: "ఆకులపై కంటి ఆకారపు గోధుమ రంగు మచ్చలు, మెడ విరుపు తెగులు.",
        precautions: "నత్రజని అధికంగా వాడవద్దు, తెగులు తట్టుకునే రకాలను ఎంచుకోండి.",
        treatment: "ట్రైసైక్లాజోల్ 75 WP (బాన్ 0.6 గ్రా/లీటర్) పిచికారీ చేయండి.",
        fertilizer: "సమతుల్య NPK ఎరువులు మరియు పొటాష్ తగిన మోతాదులో వాడండి."
      },
      "cotton": {
        cause: "తెల్లదోమల ద్వారా వ్యాపించే కాటన్ లీఫ్ కర్ల్ వైరస్.",
        symptoms: "ఆకులు పైకి ముడుచుకోవడం, నరాలు దళసరి కావడం, కాయల సంఖ్య తగ్గడం.",
        precautions: "తెల్లదోమల నివారణ చర్యలు చేపట్టండి.",
        treatment: "డయాఫెంథియురాన్ లేదా అసిటామైప్రిడ్ పిచికారీ చేయండి.",
        fertilizer: "పొటాష్ ఎరువులు మరియు సమతుల్య పోషకాలు అందించండి."
      }
    }
  },
  hi: {
    classes: {
      "Tomato Septoria leaf spot": "टमाटर सेप्टोरिया पत्ती धब्बा रोग (Tomato Septoria Leaf Spot)",
      "Tomato Early blight leaf": "टमाटर अगेती झुलसा रोग (Tomato Early Blight)",
      "Tomato leaf late blight": "टमाटर पछेती झुलसा रोग (Tomato Late Blight)",
      "Tomato leaf bacterial spot": "टमाटर जीवाणु पत्ती धब्बा (Tomato Bacterial Spot)",
      "Tomato leaf mosaic virus": "टमाटर मोज़ेक वायरस रोग (Tomato Mosaic Virus)",
      "Tomato leaf yellow virus": "टमाटर पत्ती पीला मरोड़िया वायरस (Tomato Leaf Curl Virus)",
      "Tomato mold leaf": "टमाटर पत्ती फफूंद (Tomato Leaf Mold)",
      "Tomato two spotted spider mites leaf": "टमाटर लाल मकड़ी कीट (Two-Spotted Spider Mites)",
      "Tomato leaf": "स्वस्थ टमाटर की पत्ती (Healthy Tomato Leaf)",
      "Potato leaf early blight": "आलू अगेती झुलसा रोग (Potato Early Blight)",
      "Potato leaf late blight": "आलू पछेती झुलसा रोग (Potato Late Blight)",
      "Potato leaf": "स्वस्थ आलू की पत्ती (Healthy Potato Leaf)",
      "Apple Scab Leaf": "सेब स्कैब रोग (Apple Scab)",
      "Apple rust leaf": "सेब रतुआ रोग (Apple Rust)",
      "Apple leaf": "स्वस्थ सेब की पत्ती (Healthy Apple Leaf)",
      "grape leaf black rot": "अंगूर काला सड़न रोग (Grape Black Rot)",
      "grape leaf": "स्वस्थ अंगूर की पत्ती (Healthy Grape Leaf)",
      "Corn Gray leaf spot": "मक्का ग्रे पत्ती धब्बा रोग (Corn Gray Leaf Spot)",
      "Corn leaf blight": "मक्का पत्ती झुलसा रोग (Corn Leaf Blight)",
      "Corn rust leaf": "मक्का रतुआ रोग (Corn Rust)",
      "Bell_pepper leaf spot": "शिमला मिर्च पत्ती धब्बा रोग (Bell Pepper Leaf Spot)",
      "Bell_pepper leaf": "स्वस्थ शिमला मिर्च की पत्ती (Healthy Bell Pepper)"
    },
    labels: {
      detection: "पहचानी गई बीमारी",
      cause: "कारण",
      symptoms: "प्रमुख लक्षण",
      precautions: "सावधानियां",
      treatment: "उपचार एवं दवाएं",
      fertilizer: "अनुशंसित उर्वरक"
    }
  }
};

class LocalCropAI {
  constructor() {
    this.model = null;
    this.classes = {};
    this.knowledgeBase = [];
    this.isLoaded = false;
    this.imgSize = 416; // The actual input shape from the trained model
    this.init();
  }

  getCurrentLang() {
    if (window.agriSahayakApp && window.agriSahayakApp.lang) {
      return window.agriSahayakApp.lang;
    }
    try {
      const saved = localStorage.getItem('farmDirect_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.lang) return parsed.lang;
      }
    } catch(e) {}
    return 'te';
  }

  async init() {
    try {
      console.log("Loading Custom AI Model and Data...");
      const classRes = await fetch('./AI/best_names.json');
      this.classes = await classRes.json();

      const csvRes = await fetch('./AI/agriculture_knowledge.csv');
      const csvText = await csvRes.text();
      this.parseCSV(csvText);

      // Load specific trained ONNX Model
      this.model = await window.ort.InferenceSession.create('./AI/best.onnx');
      this.isLoaded = true;
      console.log("Custom AI Ready!");
    } catch (e) {
      console.error("AI Init Error:", e);
    }
  }

  parseCSV(csvText) {
    const lines = csvText.split('\n');
    if (lines.length === 0) return;
    
    // Simple regex for CSV parsing that handles quotes
    const parseLine = (line) => {
      const result = [];
      let current = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          result.push(current);
          current = '';
        } else {
          current += char;
        }
      }
      result.push(current);
      return result;
    };

    const headers = parseLine(lines[0]).map(h => h.trim());
    
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const values = parseLine(lines[i]);
      let obj = {};
      for (let j = 0; j < headers.length; j++) {
        obj[headers[j]] = values[j] ? values[j].trim() : '';
      }
      this.knowledgeBase.push(obj);
    }
  }

  async predictImage(imageElement) {
    const lang = this.getCurrentLang();
    if (!this.isLoaded) {
      return lang === 'te' 
        ? "AI మోడల్ ఇంకా లోడ్ అవుతోంది, దయచేసి కాసేపు వేచి ఉండండి." 
        : (lang === 'hi' ? "AI लोड हो रहा है, कृपया प्रतीक्षा करें।" : "AI is still loading, please wait.");
    }
    
    // 1. Preprocess Image
    const canvas = document.createElement('canvas');
    canvas.width = this.imgSize;
    canvas.height = this.imgSize;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(imageElement, 0, 0, this.imgSize, this.imgSize);
    const imgData = ctx.getImageData(0, 0, this.imgSize, this.imgSize).data;
    
    const float32Data = new Float32Array(3 * this.imgSize * this.imgSize);
    for (let i = 0; i < this.imgSize * this.imgSize; i++) {
      float32Data[i] = imgData[i * 4] / 255.0;            // R
      float32Data[this.imgSize * this.imgSize + i] = imgData[i * 4 + 1] / 255.0;  // G
      float32Data[2 * this.imgSize * this.imgSize + i] = imgData[i * 4 + 2] / 255.0; // B
    }
    
    const tensor = new window.ort.Tensor('float32', float32Data, [1, 3, this.imgSize, this.imgSize]);
    
    try {
      const results = await this.model.run({ images: tensor });
      const output = results.output0.data; 
      
      const numRows = results.output0.dims[1]; // e.g. 34 (4 boxes + 30 classes)
      const numCols = results.output0.dims[2]; // e.g. 3549 anchors
      
      let bestClass = -1;
      let maxConf = 0;
      
      for (let col = 0; col < numCols; col++) {
        for (let row = 4; row < numRows; row++) {
          const conf = output[row * numCols + col];
          if (conf > maxConf) {
            maxConf = conf;
            bestClass = row - 4; 
          }
        }
      }
      
      if (maxConf > 0.15) { // Adjusted confidence threshold
        const diseaseName = this.classes[bestClass] || "Unknown Plant";
        return await this.formatKnowledgeResponse(diseaseName, null, true);
      } else {
        return lang === 'te'
          ? "ఈ చిత్రంలో ఎటువంటి తీవ్రమైన మొక్కల తెగులు స్పష్టంగా గుర్తించబడలేదు. దయచేసి ఆకు మరింత స్పష్టంగా కనిపించేలా దగ్గరగా ఫోటో తీసి ప్రయత్నించండి."
          : (lang === 'hi'
            ? "इस पौधे की पत्ती में कोई गंभीर बीमारी स्पष्ट रूप से नहीं पाई गई। कृपया पत्ती की स्पष्ट और नज़दीकी तस्वीर लें।"
            : "I could not detect any clear plant diseases in this image with high confidence. Please try a closer or clearer photo.");
      }
    } catch (e) {
      console.error(e);
      return (lang === 'te' ? "చిత్రాన్ని విశ్లేషించడంలో సమస్య ఏర్పడింది: " : "Error processing image: ") + e.message;
    }
  }

  async predictText(query) {
    const lang = this.getCurrentLang();
    if (!this.isLoaded) {
      return lang === 'te' 
        ? "AI మోడల్ ఇంకా లోడ్ అవుతోంది, దయచేసి కాసేపు వేచి ఉండండి." 
        : "AI is still loading, please wait.";
    }
    const q = query.toLowerCase().trim();
    if (q === 'hello' || q === 'hi' || q === 'hey' || q.startsWith('hello') || q.startsWith('hi ') || q.startsWith('hey ') || q === 'నమస్కారం' || q === 'హలో' || q.startsWith('నమస్తే')) {
      return lang === 'te'
        ? "నమస్కారం రైతు సోదరులారా! నేను మీ పంటల డాక్టర్ AI సహాయకుడిని. మీకు ఈరోజు పంటలు, ఎరువులు లేదా తెగుళ్ల నివారణలో ఎలా సహాయపడగలను?"
        : (lang === 'hi'
          ? "नमस्ते किसान भाई! मैं आपका फसल डॉक्टर AI सहायक हूँ। आज मैं आपकी फसलों और रोगों के उपचार में कैसे सहायता कर सकता हूँ?"
          : "Hi, I am Crop Doctor! How can I assist you today?");
    }

    // Direct Telugu Agricultural Keyword Resolver
    if (lang === 'te') {
      const teluguMappings = [
        { keys: ['టమోటా', 'టమాటా', 'సెప్టోరియా', 'టమాటో'], disease: 'Tomato Septoria leaf spot' },
        { keys: ['బంగాళాదుంప', 'ఆలూ', 'దుంప'], disease: 'Potato leaf early blight' },
        { keys: ['వరి', 'వరి పంట', 'అగ్గి తెగులు', 'వరి అగ్గి'], disease: 'Rice Blast' },
        { keys: ['మిరప', 'మిర్చి', 'తామర', 'ముడుత', 'ముడత'], disease: 'Chilli Leaf Curl' },
        { keys: ['మొక్కజొన్న', 'జొన్న', 'తుప్పు తెగులు'], disease: 'Corn Common Rust' },
        { keys: ['ద్రాక్ష', 'ద్రాక్ష పండు'], disease: 'Grape Black Rot' },
        { keys: ['ఆపిల్', 'ఆపిల్ పండు'], disease: 'Apple Scab' },
        { keys: ['పత్తి', 'దూది'], disease: 'Cotton Leaf Curl' },
        { keys: ['ఎరువు', 'ఎరువులు', 'సేంద్రీయ', 'పోషకాలు'], disease: 'Tomato Septoria leaf spot' }
      ];

      for (const m of teluguMappings) {
        if (m.keys.some(k => q.includes(k))) {
          return await this.formatKnowledgeResponse(m.disease, null);
        }
      }
    }
    
    let bestMatch = null;
    let maxScore = 0;
    
    this.knowledgeBase.forEach(row => {
      let score = 0;
      const combined = `${row.Plant || ''} ${row.Disease || ''} ${row.Symptoms || ''}`.toLowerCase();
      
      const words = q.split(' ');
      words.forEach(w => {
        if (w.length > 3 && combined.includes(w)) score++;
      });
      
      if (score > maxScore) {
        maxScore = score;
        bestMatch = row;
      }
    });
    
    if (bestMatch && maxScore > 0) {
      return await this.formatKnowledgeResponse(bestMatch.Disease || bestMatch.Plant, bestMatch);
    }

    return lang === 'te'
      ? "దీనికి సంబంధించిన సమాచారం డేటాబేస్‌లో లభించలేదు. దయచేసి 'టమోటా తెగులు', 'ఆకు మచ్చ', 'వరి అగ్గి తెగులు' లేదా 'మిర్చి ముడుత' వంటి నిర్దిష్ట పంట వ్యాధి పేరుతో అడగండి."
      : (lang === 'hi'
        ? "मुझे इसके बारे में विशिष्ट जानकारी नहीं मिली। कृपया फसल रोग जैसे 'टमाटर झुलसा' या 'आलू अगेती रोग' के बारे में पूछें।"
        : "I couldn't find specific information about that. Try asking about a specific crop disease like 'Apple Scab' or 'Tomato Blight'.");
  }
  
  async formatKnowledgeResponse(diseaseName, row = null) {
    const lang = this.getCurrentLang();

    if (!row) {
      // Improve matching: strip "leaf", "spot", "virus" etc and check word overlaps
      const cleanDisease = diseaseName.toLowerCase().replace(/leaf/g, '').replace(/spot/g, '').replace(/_/g, ' ').trim();
      const keywords = cleanDisease.split(' ').filter(w => w.length > 2);
      
      let bestScore = 0;
      this.knowledgeBase.forEach(r => {
        if (!r.Disease) return;
        const csvDisease = r.Disease.toLowerCase();
        let score = 0;
        keywords.forEach(kw => {
          if (csvDisease.includes(kw)) score++;
        });
        if (score > bestScore) {
          bestScore = score;
          row = r;
        }
      });
      // Fallback if no great match, just take first that includes plant name
      if (bestScore === 0) {
        row = this.knowledgeBase.find(r => r.Plant && cleanDisease.includes(r.Plant.toLowerCase()));
      }
    }
    
    // Choose labels by language
    const langConfig = CROP_DISEASE_TRANSLATIONS[lang] || CROP_DISEASE_TRANSLATIONS.te;
    const labels = (langConfig && langConfig.labels) || {
      detection: "Detection",
      cause: "Cause",
      symptoms: "Symptoms",
      precautions: "Precautions",
      treatment: "Treatment",
      fertilizer: "Recommended Fertilizer"
    };

    // Determine Disease Display Name in chosen language
    let displayDisease = diseaseName;
    if (langConfig && langConfig.classes && langConfig.classes[diseaseName]) {
      displayDisease = langConfig.classes[diseaseName];
    }

    // Determine Knowledge fields
    let causeText = row ? (row.Cause || 'N/A') : 'N/A';
    let symptomsText = row ? (row.Symptoms || 'N/A') : 'N/A';
    let precautionsText = row ? (row.Precautions || 'N/A') : 'N/A';
    let treatmentText = row ? (row.Treatment || 'N/A') : 'N/A';
    let fertilizerText = row ? (row.Fertilizer || 'N/A') : 'N/A';

    // If Telugu, check if curated Telugu knowledge exists for this crop
    if (lang === 'te' && langConfig.knowledge) {
      const lowerDisease = diseaseName.toLowerCase();
      let matchedCropKey = null;
      for (const k of Object.keys(langConfig.knowledge)) {
        if (lowerDisease.includes(k) || (row && row.Plant && row.Plant.toLowerCase().includes(k))) {
          matchedCropKey = k;
          break;
        }
      }

      if (matchedCropKey) {
        const kObj = langConfig.knowledge[matchedCropKey];
        causeText = kObj.cause;
        symptomsText = kObj.symptoms;
        precautionsText = kObj.precautions;
        treatmentText = kObj.treatment;
        fertilizerText = kObj.fertilizer;
      }
    }

    let baseResponse = '';
    if (lang === 'te') {
      baseResponse = `<b>${labels.detection}:</b> ${displayDisease}\n\n` +
             `<b>${labels.cause}:</b> ${causeText}\n\n` +
             `<b>${labels.symptoms}:</b> ${symptomsText}\n\n` +
             `<b>${labels.precautions}:</b> ${precautionsText}\n\n` +
             `<b>${labels.treatment}:</b> ${treatmentText}\n\n` +
             `<b>${labels.fertilizer}:</b> ${fertilizerText}`;
    } else if (lang === 'hi') {
      baseResponse = `<b>${labels.detection}:</b> ${displayDisease}\n\n` +
             `<b>${labels.cause}:</b> ${causeText}\n\n` +
             `<b>${labels.symptoms}:</b> ${symptomsText}\n\n` +
             `<b>${labels.precautions}:</b> ${precautionsText}\n\n` +
             `<b>${labels.treatment}:</b> ${treatmentText}\n\n` +
             `<b>${labels.fertilizer}:</b> ${fertilizerText}`;
    } else {
      baseResponse = `<b>Detection:</b> ${diseaseName}\n\n` +
             `<b>Cause:</b> ${causeText}\n\n` +
             `<b>Symptoms:</b> ${symptomsText}\n\n` +
             `<b>Precautions:</b> ${precautionsText}\n\n` +
             `<b>Treatment:</b> ${treatmentText}\n\n` +
             `<b>Recommended Fertilizer:</b> ${fertilizerText}`;
    }

    // Try to get real-time precautions and fertilizers from Gemini if configured
    if (window.agriSahayakApp && window.agriSahayakApp.callLiveGeminiAPI) {
       try {
         const prompt = `The user's plant was just diagnosed with: ${diseaseName}. Please provide exact chemicals, fungicides, fertilizers, and remedies. Provide the entire response strictly in language code: ${lang}.`;
         const realTimeInfo = await window.agriSahayakApp.callLiveGeminiAPI(prompt, null, lang);
         if (realTimeInfo) {
           const formattedRealTime = realTimeInfo.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>');
           const headerAdvice = lang === 'te' ? '🌟 <b>నిజ సమయ నిపుణుల సలహా (AI Advice):</b>' : '🌟 <b>Real-Time Expert AI Advice:</b>';
           baseResponse += `\n\n---\n\n${headerAdvice}\n\n${formattedRealTime}`;
         }
       } catch (e) {
         console.log("Could not fetch real-time info from Gemini", e);
       }
    }

    return baseResponse;
  }
}

window.localCropAI = new LocalCropAI();
