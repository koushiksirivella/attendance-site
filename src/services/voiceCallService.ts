// Telugu Conversational AI Voice Service for Smart Attendance System

export interface TeluguCallPayload {
  studentName: string;
  rollNumber: string;
  parentPhone: string;
  periodName: string;
  periodTiming: string;
  branch: string;
  section: string;
  className?: string;
  date: string;
}

export interface ConversationTurnDef {
  id: string;
  speaker: 'ai' | 'parent';
  teluguText: string;
  englishText: string;
  timestamp: string;
}

export interface ConversationChoice {
  key: string;
  icon: string;
  teluguPrompt: string;
  englishPrompt: string;
  parentReplyTelugu: string;
  parentReplyEnglish: string;
  aiResponseTelugu: string;
  aiResponseEnglish: string;
  category: 'health' | 'function' | 'transit' | 'emergency';
}

export const TELUGU_CONVERSATION_CHOICES: ConversationChoice[] = [
  {
    key: '1',
    icon: '🤒',
    teluguPrompt: 'ఆరోగ్యం బాగాలేదు / జ్వరం వచ్చింది (Health/Fever)',
    englishPrompt: 'Child is sick with fever / doctor visit',
    parentReplyTelugu: 'నమస్కారం అండి, అతనికి రాత్రి నుంచి చాలా జ్వరం వచ్చింది. అందుకే ఈరోజు కాలేజీకి పంపలేదు.',
    parentReplyEnglish: 'Hello, he had high fever since last night. That is why I kept him at home today.',
    aiResponseTelugu: 'అయ్యో, అవునా అండి. అతనికి బాగా విశ్రాంతి ఇవ్వండి. రేపు అతను కాలేజీకి వచ్చేటప్పుడు డాక్టర్ ప్రిస్క్రిప్షన్ లేదా లీవ్ లెటర్ ఇవ్వమనండి. మేము సిస్టమ్‌లో మెడికల్ లీవ్ నమోదు చేశాము. ధన్యవాదాలు.',
    aiResponseEnglish: 'We understand. Please ensure he rests well. Kindly have him bring a medical leave letter tomorrow. We have recorded medical leave. Thank you.',
    category: 'health',
  },
  {
    key: '2',
    icon: '🚗',
    teluguPrompt: 'కుటుంబ ఫంక్షన్ / ఊరికి వెళ్ళాము (Family Function)',
    englishPrompt: 'Family function / out of station with parents',
    parentReplyTelugu: 'మా ఊర్లో ముఖ్యమైన ఫ్యామిలీ ఫంక్షన్ ఉంది అండి. కుటుంబంతో కలిసి ఊరికి వచ్చాము, అందుకే రాలేకపోయాడు.',
    parentReplyEnglish: 'We have an important family function in our hometown. The whole family traveled together, so he could not attend.',
    aiResponseTelugu: 'సరేనండి, కుటుంబ కార్యక్రమం సెలవుగా నమోదు చేసుకున్నాము. రేపు తప్పకుండా క్లాస్‌కు పంపించండి. మిస్ అయిన నోట్స్ స్నేహితుల నుండి తీసుకోమని చెప్పండి. ధన్యవాదాలు.',
    aiResponseEnglish: 'Understood. We have logged this under family leave. Please ensure he attends tomorrow and collects missed class notes. Thank you.',
    category: 'function',
  },
  {
    key: '3',
    icon: '🚌',
    teluguPrompt: 'కాలేజ్ బస్సు మిస్ అయింది (Missed Bus / Transit Delay)',
    englishPrompt: 'Missed college bus, arriving late by auto',
    parentReplyTelugu: 'అతను ఉదయమే బయల్దేరాడు అండి, కానీ కాలేజ్ బస్సు మిస్ అయింది. ఇప్పుడు వేరే వాహనంలో వస్తున్నాడు, కొద్దిసేపట్లో కాలేజీకి చేరుకుంటాడు.',
    parentReplyEnglish: 'He left home in the morning but missed the bus. He is traveling by another vehicle now and will arrive shortly.',
    aiResponseTelugu: 'సరేనండి, ట్రాన్సిట్ ఆలస్యం రికార్డ్ చేశాము. అతను కాలేజీకి చేరుకోగానే క్లాస్ టీచర్‌ను కలిసి లేట్ ఎంట్రీ పర్మిషన్ స్లిప్ తీసుకోమనండి. ధన్యవాదాలు.',
    aiResponseEnglish: 'Noted transit delay. Advise him to report to his class teacher immediately upon arrival to get a late-entry slip. Thank you.',
    category: 'transit',
  },
  {
    key: '4',
    icon: '🚨',
    teluguPrompt: 'ఉదయమే బయలుదేరాడు! రాలేదా?! (EMERGENCY / Unaccounted)',
    englishPrompt: 'Left home at 8 AM! Has he not reached?! (Emergency Alert)',
    parentReplyTelugu: 'అయ్యో! అతను ఉదయం 8 గంటలకే కాలేజీకి బయల్దేరాడు! ఇంకా కాలేజీకి రాలేదా?! నా గుండె గుభిల్లుమంది!',
    parentReplyEnglish: 'Oh no! He left for college at 8:00 AM! Did he not reach campus yet?! I am very worried!',
    aiResponseTelugu: 'అయ్యో! ఇది చాలా ముఖ్యమైన విషయం. అతను ఇంకా క్లాస్‌కు రాలేదు. మేము వెంటనే క్యాంపస్ సెక్యూరిటీ గేట్ మరియు హెచ్‌ఓడీ గారికి అత్యవసర అలర్ట్ పంపుతున్నాము. దయచేసి మీరు కూడా అతని మొబైల్‌కు కాల్ చేయండి. మేము వెంటనే మీకు అప్‌డేట్ ఇస్తాము.',
    aiResponseEnglish: 'Emergency alert! The student has not reached class. We are immediately alerting campus security and the department head. Please try calling his phone immediately as well. We will assist you.',
    category: 'emergency',
  },
];

export const generateTeluguScript = (payload: TeluguCallPayload & { gender?: 'male' | 'female' }): { telugu: string; english: string; transliteration: string } => {
  const className = payload.className || `${payload.branch} - ${payload.section}`;
  const isFemale = payload.gender === 'female' || (payload.studentName && (
    payload.studentName.includes('Sneha') || payload.studentName.includes('Harika') ||
    payload.studentName.includes('Ananya') || payload.studentName.includes('Pooja') ||
    payload.studentName.includes('Keerthi') || payload.studentName.includes('Bhavana')
  ));
  const relationTelugu = isFemale ? 'అమ్మాయి' : 'అబ్బాయి';
  const relationEnglish = isFemale ? 'daughter' : 'son';

  const telugu = `నమస్కారం అండి, మేము MIC కాలేజ్ ఆఫ్ టెక్నాలజీ (MIC College of Technology) నుండి మాట్లాడుతున్నాము. ` +
    `ఈరోజు మీ ${relationTelugu} ${payload.studentName} (రోల్ నంబర్: ${payload.rollNumber}), ` +
    `తరగతి ${className}, ${payload.periodName} కి కాలేజీకి రాలేదు. ` +
    `ఎందుకు మీ ${relationTelugu} ఆబ్సెంట్ అయ్యారు? దయచేసి కారణం చెప్పగలరా అండి?`;

  const english = `Hello, we are calling from MIC College of Technology. ` +
    `Today your ${relationEnglish} ${payload.studentName} (Roll No: ${payload.rollNumber}), ` +
    `class ${className}, was absent for ${payload.periodName} (${payload.periodTiming}). ` +
    `Why is your ${relationEnglish} absent? Could you please tell us the reason?`;

  const transliteration = `Namaskaram andi, memu MIC College of Technology nundi maatlaaduthunnamu. ` +
    `Eeroju mee ${relationTelugu === 'అమ్మాయి' ? 'ammaayi' : 'baabu'} ${payload.studentName}, Roll Number: ${payload.rollNumber}, ` +
    `class ${className}, ${payload.periodName} ki college-ku raaledu. ` +
    `Enduku mee ${relationTelugu === 'అమ్మాయి' ? 'ammaayi' : 'baabu'} absent ayyaaru? Dayachesi kaaranam cheppagalara andi?`;

  return { telugu, english, transliteration };
};

// Web Speech Synthesis Engine
export const speakTeluguMessage = (
  text: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
): (() => void) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis is not supported');
    if (onError) onError('SpeechSynthesis not supported');
    return () => {};
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const teluguVoice = voices.find(v => v.lang === 'te-IN' || v.lang.startsWith('te'));
  const indianVoice = voices.find(v => v.lang === 'en-IN' || v.lang.includes('India'));

  if (teluguVoice) {
    utterance.voice = teluguVoice;
    utterance.lang = 'te-IN';
  } else if (indianVoice) {
    utterance.voice = indianVoice;
    utterance.lang = 'en-IN';
  } else {
    utterance.lang = 'te-IN';
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    if (onEnd) onEnd();
  };

  utterance.onerror = (e) => {
    console.warn('Speech synthesis note:', e);
    if (onError) onError(e);
  };

  try {
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('TTS Speak error:', err);
    if (onError) onError(err);
  }

  return () => {
    window.speechSynthesis.cancel();
  };
};

// Spoken Voice Alert for Attendance ("This person was absent today at this time")
export const speakAttendanceAlert = (
  studentName: string,
  timeStr: string = 'this time',
  lang: 'en' | 'te' = 'en',
  onStart?: () => void,
  onEnd?: () => void,
  onError?: (err: any) => void
): (() => void) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis is not supported');
    if (onError) onError('SpeechSynthesis not supported');
    return () => {};
  }

  window.speechSynthesis.cancel();

  const text = lang === 'te'
    ? `నమస్కారం అండి. MIC కాలేజ్ ఆఫ్ టెక్నాలజీ అలర్ట్. ఈ విద్యార్థి ${studentName} ఈరోజు సమయం ${timeStr} కి ఆబ్సెంట్ అయ్యారు.`
    : `Attendance Alert. This person, ${studentName}, was absent today at this time from MIC College of Technology, ${timeStr}.`;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;
  utterance.volume = 1.0;

  const voices = window.speechSynthesis.getVoices();
  if (lang === 'te') {
    const teluguVoice = voices.find(v => v.lang === 'te-IN' || v.lang.startsWith('te'));
    if (teluguVoice) utterance.voice = teluguVoice;
    utterance.lang = 'te-IN';
  } else {
    const enVoice = voices.find(v => v.lang === 'en-US' || v.lang === 'en-IN' || v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    utterance.lang = 'en-US';
  }

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  try {
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('TTS Speak error:', err);
    if (onError) onError(err);
  }

  return () => {
    window.speechSynthesis.cancel();
  };
};

// Audio Ring Sound Simulator via Web Audio API
export const playTelephoneSound = (type: 'ring' | 'dial' | 'end' | 'beep'): (() => void) => {
  if (typeof window === 'undefined' || !('AudioContext' in window || 'webkitAudioContext' in window)) {
    return () => {};
  }

  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioCtx();
    let isCancelled = false;

    if (type === 'ring') {
      const playTonePair = () => {
        if (isCancelled || ctx.state === 'closed') return;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'sine';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(440, ctx.currentTime);
        osc2.frequency.setValueAtTime(480, ctx.currentTime);

        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.8);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 1.8);
        osc2.stop(ctx.currentTime + 1.8);
      };

      playTonePair();
      const interval = setInterval(playTonePair, 3000);

      return () => {
        isCancelled = true;
        clearInterval(interval);
        try { ctx.close(); } catch (e) {}
      };
    }

    if (type === 'end') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(425, ctx.currentTime);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
      setTimeout(() => { try { ctx.close(); } catch (e) {} }, 700);
      return () => {};
    }

    return () => {
      try { ctx.close(); } catch (e) {}
    };
  } catch (err) {
    console.warn('AudioContext not available:', err);
    return () => {};
  }
};
