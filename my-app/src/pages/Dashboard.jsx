import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, MicOff, Trash2, Settings, User, BookOpen, Award, 
  Sparkles, PenTool, Calculator, FlaskConical, TrendingUp, 
  Plus, RotateCcw, CheckCircle, Volume2, Play, VolumeX, 
  Briefcase, Clock, ArrowLeft, School, RefreshCw, Eye
} from 'lucide-react';

// GUJARATI CONSTANTS
const GUJARATI_ALPHABETS = [
  { char: 'ક', name: 'Kamal', meaning: 'કમળ (Lotus)', type: 'Consonant' },
  { char: 'ખ', name: 'Khal', meaning: 'ખલ (Mortar)', type: 'Consonant' },
  { char: 'ગ', name: 'Ganpati', meaning: 'ગણપતિ (Ganesha)', type: 'Consonant' },
  { char: 'ઘ', name: 'Ghar', meaning: 'ઘર (House)', type: 'Consonant' },
  { char: 'ચ', name: 'Chakli', meaning: 'ચકલી (Sparrow)', type: 'Consonant' },
  { char: 'છ', name: 'Chhatri', meaning: 'છત્રી (Umbrella)', type: 'Consonant' },
  { char: 'જ', name: 'Jamooth', meaning: 'જમરૂખ (Guava)', type: 'Consonant' },
  { char: 'અ', name: 'Ananas', meaning: 'અનાનસ (Pineapple)', type: 'Vowel' },
  { char: 'આ', name: 'Aag', meaning: 'આગ (Fire)', type: 'Vowel' },
  { char: 'ઇ', name: 'Imli', meaning: 'ઇમારત (Building)', type: 'Vowel' }
];

const GUJARATI_NUMBERS = [
  { char: '૧', name: 'Ek', value: 1, word: 'એક' },
  { char: '૨', name: 'Be', value: 2, word: 'બે' },
  { char: '૩', name: 'Tran', value: 3, word: 'ત્રણ' },
  { char: '૪', name: 'Char', value: 4, word: 'ચાર' },
  { char: '૫', name: 'Panch', value: 5, word: 'પાંચ' },
  { char: '૬', name: 'Chha', value: 6, word: 'છ' },
  { char: '૭', name: 'Sat', value: 7, word: 'સાત' },
  { char: '૮', name: 'Aath', value: 8, word: 'આઠ' },
  { char: '૯', name: 'Nau', value: 9, word: 'નવ' },
  { char: '૧૦', name: 'Das', value: 10, word: 'દસ' }
];

const PRESET_WORDS = [
  { word: 'Hello', guj: 'નમસ્તે', desc: 'Greeting with palms folded in respect.' },
  { word: 'Welcome', guj: 'સ્વાગત', desc: 'Both hands sweep open outwards.' },
  { word: 'Thank You', guj: 'આભાર', desc: 'Flat hand moves from chin down.' },
  { word: 'Namaste', guj: 'નમસ્તે', desc: 'Traditional Indian gesture.' },
  { word: 'Science', guj: 'વિજ્ઞાન', desc: 'Hands rotate in a circular molecular style.' },
  { word: 'Mathematics', guj: 'ગણિત', desc: 'Fingers trace a grid calculation outline.' },
  { word: 'Accessibility', guj: 'સુગમતા', desc: 'Open palms face outwards confidently.' },
  { word: 'Ishara', guj: 'ઇશારા', desc: 'Hands gesture fluidly representing gestures.' }
];

const AVATAR_SKINS = [
  { id: 'terracotta', name: 'Terracotta Red', hex: '#C96F52', light: '#E89C82', dark: '#96432A' },
  { id: 'teal', name: 'Teal Green', hex: '#4D8B83', light: '#78B8AF', dark: '#2C5E57' },
  { id: 'saffron', name: 'Saffron Gold', hex: '#D99A28', light: '#F5BE58', dark: '#A36F10' },
  { id: 'indigo', name: 'Deep Indigo', hex: '#30275E', light: '#574C8F', dark: '#1F1742' }
];

export default function Dashboard({ onBackToHome }) {
  // Navigation & Role states
  const [activeRole, setActiveRole] = useState('student'); // student | teacher | parent | hr
  const [activeTab, setActiveTab] = useState('learn'); // student: learn | practice | math | science | translation | report
                                                      // teacher: classes | assignments | reports
                                                      // parent: dictionary | home-exercises
                                                      // hr: interview-portal
  
  // Avatar configurations
  const [selectedSkin, setSelectedSkin] = useState(AVATAR_SKINS[0]);
  const [animationSpeed, setAnimationSpeed] = useState(0.15); // multiplier
  const [pauseDuration, setPauseDuration] = useState(800); // ms
  const [activeGesture, setActiveGesture] = useState('idle'); // idle | hello | namaste | welcome | thank_you | math | science
  const [gestureText, setGestureText] = useState('Idle');
  const [isAnimating, setIsAnimating] = useState(false);

  // Speech and Text translation inputs
  const [speechText, setSpeechText] = useState('');
  const [speechStatus, setSpeechStatus] = useState('off'); // off | listening
  const [textInputVal, setTextInputVal] = useState('');
  const [signToSpeechText, setSignToSpeechText] = useState('Welcome to Ishara.');
  
  // Tracing Practice Canvas states
  const [selectedTraceChar, setSelectedTraceChar] = useState(GUJARATI_ALPHABETS[0]);
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#30275E');
  const [brushSize, setBrushSize] = useState(8);

  // Math game states
  const [mathTableNum, setMathTableNum] = useState(2);
  const [mathQuestion, setMathQuestion] = useState({ q: '૫ + ૩', a: 8, gujQ: '૫ + ૩ = ?' });
  const [mathAnswerInput, setMathAnswerInput] = useState('');
  const [mathFeedback, setMathFeedback] = useState({ show: false, correct: false, msg: '' });
  const [mathScore, setMathScore] = useState(0);

  // Science Game states
  const [selectedScienceModule, setSelectedScienceModule] = useState('gravity'); // gravity | photosynthesis
  const [scienceQuizAnswered, setScienceQuizAnswered] = useState(false);
  const [scienceQuizFeedback, setScienceQuizFeedback] = useState(null);

  // Analytics score trackers (simulated student data)
  const [progressData, setProgressData] = useState({
    alphabets: 60,
    numbers: 40,
    mathematics: 50,
    science: 30,
    totalPractices: 18
  });

  // Teacher feedback builder states
  const [newAssignmentName, setNewAssignmentName] = useState('');
  const [assignmentsList, setAssignmentsList] = useState([
    { id: 1, title: 'Gujarati Multiplication Table of 3', due: '2026-08-25', status: 'Assigned', completions: '14/22' },
    { id: 2, title: 'Gravity Sign Vocabulary Practice', due: '2026-08-28', status: 'Assigned', completions: '8/22' }
  ]);

  // Speech Recognition API reference
  const recognitionRef = useRef(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = 'gu-IN'; // Default to Gujarati!

      rec.onresult = (event) => {
        const text = event.results[event.results.length - 1][0].transcript;
        setSpeechText((prev) => prev + ' ' + text);
      };

      rec.onerror = (err) => {
        console.error('Speech recognition error', err);
        setSpeechStatus('off');
      };

      rec.onend = () => {
        setSpeechStatus('off');
      };

      recognitionRef.current = rec;
    }
  }, []);

  const handleMicToggle = () => {
    if (!recognitionRef.current) {
      alert('Speech Recognition API is not supported in this browser. Try Chrome/Edge.');
      return;
    }

    if (speechStatus === 'off') {
      try {
        recognitionRef.current.start();
        setSpeechStatus('listening');
      } catch (e) {
        console.error(e);
      }
    } else {
      recognitionRef.current.stop();
      setSpeechStatus('off');
    }
  };

  const clearSpeech = () => {
    setSpeechText('');
  };

  // Run animations loop
  const triggerSignSequence = async (phrase) => {
    if (!phrase.trim()) return;
    setIsAnimating(true);
    
    // Split phrase into simple words
    const words = phrase.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "").split(/\s+/);
    
    for (let i = 0; i < words.length; i++) {
      const word = words[i];
      let gesture = 'idle';
      let displayName = word.toUpperCase();
      
      // Match words to sign gestures
      if (word.includes('hello') || word.includes('namaste') || word.includes('કેમ') || word.includes('નમસ્તે')) {
        gesture = 'namaste';
        displayName = 'નમસ્તે (Namaste)';
      } else if (word.includes('welcome') || word.includes('સ્વાગત')) {
        gesture = 'welcome';
        displayName = 'સ્વાગત (Welcome)';
      } else if (word.includes('thank') || word.includes('આભાર')) {
        gesture = 'thank_you';
        displayName = 'આભાર (Thank You)';
      } else if (word.includes('math') || word.includes('calculat') || word.includes('ગણિત')) {
        gesture = 'math';
        displayName = 'ગણિત (Mathematics)';
      } else if (word.includes('science') || word.includes('gravity') || word.includes('વિજ્ઞાન')) {
        gesture = 'science';
        displayName = 'વિજ્ઞાન (Science)';
      } else {
        // generic letters signing simulation
        const cycles = ['hello', 'welcome', 'thank_you', 'math', 'science'];
        gesture = cycles[i % cycles.length];
        displayName = `વર્ડ: ${word}`;
      }

      setActiveGesture(gesture);
      setGestureText(displayName);

      // Wait according to animationSpeed & pauseDuration
      const delayTime = (1.5 / animationSpeed) * 350;
      await new Promise(resolve => setTimeout(resolve, delayTime));
      
      setActiveGesture('idle');
      setGestureText('Pause...');
      await new Promise(resolve => setTimeout(resolve, pauseDuration));
    }
    
    setActiveGesture('idle');
    setGestureText('Idle');
    setIsAnimating(false);

    // Update analytics practice count
    setProgressData(prev => ({
      ...prev,
      totalPractices: prev.totalPractices + 1
    }));
  };

  // Canvas drawing handlers
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      // Set high-dpi support
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      ctx.scale(2, 2);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      clearCanvas();
    }
  }, [selectedTraceChar, activeTab]);

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // support touch
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw tracing helper guide text inside canvas
    ctx.fillStyle = '#E5DED2';
    ctx.font = 'bold 200px Sora, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(selectedTraceChar.char, canvas.width / 4, canvas.height / 4);
  };

  // Math quiz generator
  const generateMathQuestion = () => {
    const ops = ['+', '-'];
    const op = ops[Math.floor(Math.random() * ops.length)];
    let num1, num2, ans;
    
    if (op === '+') {
      num1 = Math.floor(Math.random() * 9) + 1;
      num2 = Math.floor(Math.random() * 9) + 1;
      ans = num1 + num2;
    } else {
      num1 = Math.floor(Math.random() * 9) + 5;
      num2 = Math.floor(Math.random() * num1) + 1;
      ans = num1 - num2;
    }

    const mapToGuj = (num) => {
      const gujNums = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
      return String(num).split('').map(digit => gujNums[Number(digit)] || digit).join('');
    };

    const opSymbol = op === '+' ? '+' : '-';
    setMathQuestion({
      q: `${num1} ${opSymbol} ${num2}`,
      a: ans,
      gujQ: `${mapToGuj(num1)} ${opSymbol === '+' ? '+' : '-'} ${mapToGuj(num2)} = ?`
    });
    setMathAnswerInput('');
    setMathFeedback({ show: false, correct: false, msg: '' });
  };

  const checkMathAnswer = () => {
    // parse input (convert gujarati digits to english if necessary)
    const normalizedInput = mathAnswerInput
      .replace(/૦/g, '0')
      .replace(/૧/g, '1')
      .replace(/૨/g, '2')
      .replace(/૩/g, '3')
      .replace(/૪/g, '4')
      .replace(/૫/g, '5')
      .replace(/૬/g, '6')
      .replace(/૭/g, '7')
      .replace(/૮/g, '8')
      .replace(/૯/g, '9');
    
    const ansNum = parseInt(normalizedInput, 10);
    
    if (ansNum === mathQuestion.a) {
      setMathFeedback({ show: true, correct: true, msg: 'અદ્ભુત! સાચો જવાબ છે. (Awesome! Correct.)' });
      setMathScore(prev => prev + 10);
      setProgressData(prev => ({ ...prev, mathematics: Math.min(prev.mathematics + 5, 100) }));
      triggerSignSequence('Thank you');
    } else {
      setMathFeedback({ show: true, correct: false, msg: 'ફરીથી પ્રયાસ કરો. (Try again.)' });
    }
  };

  // Science Quiz trigger
  const handleScienceQuiz = (option) => {
    setScienceQuizAnswered(true);
    if (selectedScienceModule === 'gravity') {
      if (option === 'down') {
        setScienceQuizFeedback({ correct: true, msg: 'બિલકુલ સાચું! પૃથ્વીનું ગુરુત્વાકર્ષણ સફરજનને નીચે ખેંચે છે. (Exactly! Earth gravity pulls apple down.)' });
        setProgressData(prev => ({ ...prev, science: Math.min(prev.science + 10, 100) }));
        triggerSignSequence('Science Namaste');
      } else {
        setScienceQuizFeedback({ correct: false, msg: 'અસત્ય! ગુરુત્વાકર્ષણ બળ વસ્તુઓને પૃથ્વી તરફ નીચે ખેંચે છે. (Gravity pulls objects down towards earth.)' });
      }
    } else {
      if (option === 'sun') {
        setScienceQuizFeedback({ correct: true, msg: 'ખૂબ સરસ! પ્રકાશસંશ્લેષણ માટે સૂર્યપ્રકાશ સૌથી મહત્વપૂર્ણ છે. (Excellent! Sunlight is vital for Photosynthesis.)' });
        setProgressData(prev => ({ ...prev, science: Math.min(prev.science + 10, 100) }));
        triggerSignSequence('Science Welcome');
      } else {
        setScienceQuizFeedback({ correct: false, msg: 'ખોટું! સૂર્યપ્રકાશ વિના વનસ્પતિ ખોરાક બનાવી શકતી નથી. (Sunlight is necessary for plant photosynthesis.)' });
      }
    }
  };

  // Add repeat exercise (Teacher)
  const addAssignment = () => {
    if (!newAssignmentName.trim()) return;
    const newAssign = {
      id: Date.now(),
      title: newAssignmentName,
      due: '2026-09-02',
      status: 'Assigned',
      completions: '0/22'
    };
    setAssignmentsList([newAssign, ...assignmentsList]);
    setNewAssignmentName('');
  };

  // Sign to Speech player voice simulation
  const speakSignTranslationText = () => {
    if ('speechSynthesis' in window) {
      const speech = new SpeechSynthesisUtterance(signToSpeechText);
      speech.lang = 'gu-IN'; // Gujarati accent
      window.speechSynthesis.speak(speech);
    } else {
      alert('Text to speech not supported in this browser.');
    }
  };

  return (
    <div className="pt-24 pb-16 px-4 md:px-8 w-full max-w-[1440px] mx-auto min-h-screen bg-ishara-bg text-ishara-ink">
      
      {/* Top dashboard control line */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-ishara-indigo font-semibold hover:text-ishara-terracotta transition-colors mb-2 text-sm cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Landing Page
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-ishara-indigo tracking-tight">
            ઇશારા શૈક્ષણિક પોર્ટલ <span className="text-ishara-terracotta text-2xl font-medium block md:inline md:ml-2">| Inclusivity Dashboard</span>
          </h1>
        </div>
        
        {/* Role Select Buttons */}
        <div className="bg-ishara-surface border border-ishara-border p-1.5 rounded-full flex gap-1 shadow-sm">
          {[
            { id: 'student', name: 'Student', icon: <User size={14} /> },
            { id: 'teacher', name: 'Teacher', icon: <School size={14} /> },
            { id: 'parent', name: 'Parent', icon: <BookOpen size={14} /> },
            { id: 'hr', name: 'HR (Interview)', icon: <Briefcase size={14} /> }
          ].map((role) => (
            <button
              key={role.id}
              onClick={() => {
                setActiveRole(role.id);
                // Set default tab for each role
                if (role.id === 'student') setActiveTab('learn');
                else if (role.id === 'teacher') setActiveTab('classes');
                else if (role.id === 'parent') setActiveTab('dictionary');
                else if (role.id === 'hr') setActiveTab('interview-portal');
              }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeRole === role.id 
                  ? 'bg-ishara-indigo text-white shadow-md'
                  : 'text-ishara-muted hover:text-ishara-indigo hover:bg-ishara-indigo/5'
              }`}
            >
              {role.icon}
              {role.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Layout containing Main controls on Left, Avatar in Center, Preset/Speed on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr_320px] gap-8 items-start">
        
        {/* ========================================================================= */}
        {/* LEFT COLUMN: CONTROL INTERFACES VARYING BY ROLE & TAB */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-6 w-full">
          
          {/* Sub Navigation Cards */}
          <div className="glass-card p-5 rounded-2xl">
            <h3 className="text-xs uppercase tracking-widest text-ishara-muted font-bold mb-3 flex items-center gap-1.5">
              <Settings size={12} /> Navigation Console
            </h3>
            
            {/* Student Tabs */}
            {activeRole === 'student' && (
              <div className="flex flex-col gap-1">
                {[
                  { id: 'learn', label: 'સ્વર-વ્યંજન (Gujarati Alphabets)', icon: <PenTool size={16} /> },
                  { id: 'math', label: 'ગણિત (Mathematics)', icon: <Calculator size={16} /> },
                  { id: 'science', label: 'વિજ્ઞાન (Science Tutorials)', icon: <FlaskConical size={16} /> },
                  { id: 'translation', label: 'દ્વિપક્ષીય ભાષાંતર (Translator)', icon: <Volume2 size={16} /> },
                  { id: 'report', label: 'રિપોર્ટ કાર્ડ (Analytics)', icon: <TrendingUp size={16} /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-all cursor-pointer ${
                      activeTab === tab.id 
                        ? 'bg-ishara-saffron/15 text-ishara-indigo border-l-4 border-ishara-saffron font-semibold' 
                        : 'text-ishara-muted hover:text-ishara-indigo hover:bg-ishara-indigo/5'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* Teacher Tabs */}
            {activeRole === 'teacher' && (
              <div className="flex flex-col gap-1">
                {[
                  { id: 'classes', label: 'Classroom Overview', icon: <School size={16} /> },
                  { id: 'assignments', label: 'Assign repeated exercises', icon: <Plus size={16} /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-all cursor-pointer ${
                      activeTab === tab.id 
                        ? 'bg-ishara-terracotta/15 text-ishara-indigo border-l-4 border-ishara-terracotta font-semibold' 
                        : 'text-ishara-muted hover:text-ishara-indigo hover:bg-ishara-indigo/5'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* Parent Tabs */}
            {activeRole === 'parent' && (
              <div className="flex flex-col gap-1">
                {[
                  { id: 'dictionary', label: 'ISL Sign Dictionary Helper', icon: <BookOpen size={16} /> },
                  { id: 'home-exercises', label: 'Home Interactive Guides', icon: <Award size={16} /> }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-all cursor-pointer ${
                      activeTab === tab.id 
                        ? 'bg-ishara-teal/15 text-ishara-indigo border-l-4 border-ishara-teal font-semibold' 
                        : 'text-ishara-muted hover:text-ishara-indigo hover:bg-ishara-indigo/5'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {/* HR Tabs */}
            {activeRole === 'hr' && (
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => setActiveTab('interview-portal')}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-left text-xs font-medium bg-ishara-indigo/10 text-ishara-indigo border-l-4 border-ishara-indigo font-semibold"
                >
                  <Briefcase size={16} /> Inclusive Interview Panel
                </button>
              </div>
            )}
          </div>

          {/* DYNAMIC CARD CONTENT */}
          <div className="flex flex-col gap-6">

            {/* 1. STUDENT - LEARN TAB: GUJARATI ALPHABETS & Canvas Writing Pad */}
            {activeRole === 'student' && activeTab === 'learn' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Gujarati Alphabet & Trace practice</h3>
                  <p className="text-xs text-ishara-muted">Trace the letters on the pad below to practice writing.</p>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {GUJARATI_ALPHABETS.map((letter) => (
                    <button
                      key={letter.char}
                      onClick={() => {
                        setSelectedTraceChar(letter);
                        triggerSignSequence(letter.name);
                      }}
                      className={`h-10 rounded-lg text-sm font-bold flex items-center justify-center border transition-all cursor-pointer ${
                        selectedTraceChar.char === letter.char
                          ? 'bg-ishara-indigo text-white border-ishara-indigo shadow-sm scale-105'
                          : 'bg-ishara-bg text-ishara-ink hover:bg-ishara-border/40 border-ishara-border'
                      }`}
                    >
                      {letter.char}
                    </button>
                  ))}
                </div>

                {/* Number selector */}
                <div className="border-t border-ishara-border pt-4">
                  <span className="text-xs font-semibold text-ishara-muted block mb-2">Gujarati Numbers (૧ - ૧૦)</span>
                  <div className="grid grid-cols-5 gap-2">
                    {GUJARATI_NUMBERS.map((num) => (
                      <button
                        key={num.char}
                        onClick={() => {
                          setSelectedTraceChar({ char: num.char, name: num.name, meaning: `${num.char} - ${num.word}` });
                          triggerSignSequence(num.name);
                        }}
                        className={`h-10 rounded-lg text-sm font-bold flex items-center justify-center border transition-all cursor-pointer ${
                          selectedTraceChar.char === num.char
                            ? 'bg-ishara-terracotta text-white border-ishara-terracotta shadow-sm scale-105'
                            : 'bg-ishara-bg text-ishara-ink hover:bg-ishara-border/40 border-ishara-border'
                        }`}
                      >
                        {num.char}
                      </button>
                    ))}
                  </div>
                </div>

                {/* WRITING CANVAS */}
                <div className="border-t border-ishara-border pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-ishara-indigo flex items-center gap-1">
                      <PenTool size={13} /> લેખન પાટી (Writing Pad)
                    </span>
                    <button 
                      onClick={clearCanvas}
                      className="text-xs text-ishara-terracotta hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw size={12} /> Clear Pad
                    </button>
                  </div>
                  
                  <div className="relative border border-ishara-border rounded-xl bg-white overflow-hidden shadow-inner cursor-crosshair">
                    <canvas
                      ref={canvasRef}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="w-full h-48 block"
                    />
                    <div className="absolute bottom-2 right-2 flex gap-1.5 z-10">
                      {['#30275E', '#C96F52', '#4D8B83'].map(col => (
                        <button
                          key={col}
                          onClick={() => setBrushColor(col)}
                          className="w-5 h-5 rounded-full border border-white cursor-pointer"
                          style={{ backgroundColor: col, transform: brushColor === col ? 'scale(1.2)' : 'none' }}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-ishara-muted block mt-1 text-center">Use your mouse or finger to trace the character.</span>
                </div>
              </div>
            )}

            {/* 2. STUDENT - MATHEMATICS TAB */}
            {activeRole === 'student' && activeTab === 'math' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">ગણિત કેન્દ્ર (Mathematics Lab)</h3>
                  <p className="text-xs text-ishara-muted">Learn multiplication tables or practice math calculations.</p>
                </div>

                {/* Table selector */}
                <div className="bg-ishara-bg p-3.5 rounded-xl border border-ishara-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-ishara-indigo">ઘડિયા (Multiplication Tables)</span>
                    <select
                      value={mathTableNum}
                      onChange={(e) => setMathTableNum(Number(e.target.value))}
                      className="text-xs bg-white border border-ishara-border rounded p-1 font-bold text-ishara-indigo"
                    >
                      {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>Table of {n}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1 max-h-36 overflow-y-auto pr-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(multiplier => {
                      const ans = mathTableNum * multiplier;
                      return (
                        <div 
                          key={multiplier}
                          onClick={() => triggerSignSequence(`${mathTableNum} times ${multiplier}`)}
                          className="flex justify-between items-center text-xs p-1.5 rounded hover:bg-white border-b border-ishara-border/30 cursor-pointer"
                        >
                          <span className="font-mono text-ishara-ink">{mathTableNum} x {multiplier} = {ans}</span>
                          <span className="text-[10px] text-ishara-teal font-semibold">Sign 🎥</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Arithmetic assessment quiz */}
                <div className="bg-white p-3.5 rounded-xl border border-ishara-border shadow-sm">
                  <span className="text-xs font-bold text-ishara-terracotta block mb-2">ગણિત કસોટી (Math Quiz)</span>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold text-ishara-indigo font-mono bg-ishara-bg px-3 py-1 rounded">
                      {mathQuestion.gujQ}
                    </span>
                    <button
                      onClick={generateMathQuestion}
                      className="text-[10px] bg-ishara-indigo/5 text-ishara-indigo px-2 py-1 rounded hover:bg-ishara-indigo/15 font-semibold cursor-pointer"
                    >
                      Skip Q
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="જવાબ..."
                      value={mathAnswerInput}
                      onChange={(e) => setMathAnswerInput(e.target.value)}
                      className="flex-1 text-xs border border-ishara-border rounded-lg px-3 py-2 focus:ring-1 focus:ring-ishara-indigo outline-none"
                    />
                    <button
                      onClick={checkMathAnswer}
                      className="bg-ishara-teal text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-ishara-teal/90 transition-all cursor-pointer"
                    >
                      Check
                    </button>
                  </div>

                  {mathFeedback.show && (
                    <div className={`mt-2.5 text-[11px] p-2 rounded font-semibold ${
                      mathFeedback.correct ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                    }`}>
                      {mathFeedback.msg}
                    </div>
                  )}

                  <div className="mt-3 flex justify-between items-center border-t border-ishara-border/50 pt-2.5">
                    <span className="text-xs text-ishara-muted">Total Score:</span>
                    <span className="text-sm font-bold text-ishara-indigo flex items-center gap-1">
                      <Award size={14} className="text-ishara-saffron" /> {mathScore} pts
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* 3. STUDENT - SCIENCE TAB */}
            {activeRole === 'student' && activeTab === 'science' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">વિજ્ઞાન પ્રયોગ શાળા (Science Academy)</h3>
                  <p className="text-xs text-ishara-muted">Interactive tutorials of scientific principles in sign language.</p>
                </div>

                {/* Module switcher */}
                <div className="flex gap-2 border-b border-ishara-border pb-2">
                  <button
                    onClick={() => {
                      setSelectedScienceModule('gravity');
                      setScienceQuizAnswered(false);
                      setScienceQuizFeedback(null);
                    }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedScienceModule === 'gravity'
                        ? 'bg-ishara-indigo text-white shadow-sm'
                        : 'bg-ishara-bg text-ishara-muted hover:bg-ishara-border/50'
                    }`}
                  >
                    Gravity
                  </button>
                  <button
                    onClick={() => {
                      setSelectedScienceModule('photosynthesis');
                      setScienceQuizAnswered(false);
                      setScienceQuizFeedback(null);
                    }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedScienceModule === 'photosynthesis'
                        ? 'bg-ishara-indigo text-white shadow-sm'
                        : 'bg-ishara-bg text-ishara-muted hover:bg-ishara-border/50'
                    }`}
                  >
                    Photosynthesis
                  </button>
                </div>

                {/* Selected science principle details */}
                {selectedScienceModule === 'gravity' ? (
                  <div className="flex flex-col gap-3">
                    <div className="bg-ishara-saffron/10 border border-ishara-saffron/20 p-3.5 rounded-xl text-xs">
                      <span className="font-bold text-ishara-indigo block mb-1">ગુરુત્વાકર્ષણ બળ (Force of Gravity)</span>
                      <p className="text-ishara-ink leading-relaxed">
                        પૃથ્વી દરેક વસ્તુને પોતાના કેન્દ્ર તરફ ખેંચે છે. આ બળને ગુરુત્વાકર્ષણ કહે છે. (Earth pulls all objects towards its center. This is gravity.)
                      </p>
                      <button
                        onClick={() => triggerSignSequence('science gravity hello')}
                        className="mt-3.5 bg-ishara-indigo text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-ishara-indigo/90 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play size={10} fill="white" /> Sign Explanation
                      </button>
                    </div>

                    <div className="bg-white p-3.5 border border-ishara-border rounded-xl shadow-inner text-xs">
                      <span className="font-bold text-ishara-terracotta block mb-2">ઝડપી પ્રશ્નોત્તરી (Quiz)</span>
                      <p className="mb-2.5 font-medium">જો તમે દડો હવામાં ફેંકશો તો શું થશે? (What happens if you throw a ball in the air?)</p>
                      
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleScienceQuiz('up')}
                          className="bg-ishara-bg hover:bg-ishara-border/40 p-2 rounded text-left font-medium transition-colors cursor-pointer"
                        >
                          a) ઉપર જ જશે (Keep going up)
                        </button>
                        <button
                          onClick={() => handleScienceQuiz('down')}
                          className="bg-ishara-bg hover:bg-ishara-border/40 p-2 rounded text-left font-medium transition-colors cursor-pointer"
                        >
                          b) નીચે આવશે (Will fall down)
                        </button>
                      </div>

                      {scienceQuizAnswered && scienceQuizFeedback && (
                        <div className={`mt-2.5 text-[10px] p-2 rounded font-semibold ${
                          scienceQuizFeedback.correct ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                        }`}>
                          {scienceQuizFeedback.msg}
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="bg-ishara-teal/10 border border-ishara-teal/20 p-3.5 rounded-xl text-xs">
                      <span className="font-bold text-ishara-indigo block mb-1">પ્રકાશસંશ્લેષણ (Photosynthesis)</span>
                      <p className="text-ishara-ink leading-relaxed">
                        વનસ્પતિ સૂર્યપ્રકાશ, પાણી અને કાર્બન ડાયોક્સાઇડ દ્વારા પોતાનો ખોરાક જાતે બનાવે છે. (Plants make food using sunlight, water, carbon dioxide.)
                      </p>
                      <button
                        onClick={() => triggerSignSequence('science welcome photosynthesis')}
                        className="mt-3.5 bg-ishara-indigo text-white px-3 py-1.5 rounded-lg text-[10px] font-bold hover:bg-ishara-indigo/90 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play size={10} fill="white" /> Sign Explanation
                      </button>
                    </div>

                    <div className="bg-white p-3.5 border border-ishara-border rounded-xl shadow-inner text-xs">
                      <span className="font-bold text-ishara-terracotta block mb-2">ઝડપી પ્રશ્નોત્તરી (Quiz)</span>
                      <p className="mb-2.5 font-medium">વનસ્પતિને ખોરાક બનાવવા શાની જરૂર છે? (What does a plant need to make food?)</p>
                      
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => handleScienceQuiz('sun')}
                          className="bg-ishara-bg hover:bg-ishara-border/40 p-2 rounded text-left font-medium transition-colors cursor-pointer"
                        >
                          a) સૂર્યપ્રકાશ (Sunlight)
                        </button>
                        <button
                          onClick={() => handleScienceQuiz('dark')}
                          className="bg-ishara-bg hover:bg-ishara-border/40 p-2 rounded text-left font-medium transition-colors cursor-pointer"
                        >
                          b) અંધારું (Darkness)
                        </button>
                      </div>

                      {scienceQuizAnswered && scienceQuizFeedback && (
                        <div className={`mt-2.5 text-[10px] p-2 rounded font-semibold ${
                          scienceQuizFeedback.correct ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                        }`}>
                          {scienceQuizFeedback.msg}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. STUDENT - DUAL TRANSLATOR TAB */}
            {activeRole === 'student' && activeTab === 'translation' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">ભાષાંતર કેન્દ્ર (Gujarati Translation Deck)</h3>
                  <p className="text-xs text-ishara-muted">Convert speech/text to sign language animations.</p>
                </div>

                {/* Speech to Sign box */}
                <div className="bg-ishara-bg p-4 rounded-xl border border-ishara-border">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-ishara-indigo flex items-center gap-1">
                      <Mic size={13} className={speechStatus === 'listening' ? 'text-red-500 animate-pulse' : ''} />
                      Speech to Sign Language
                    </span>
                    <span className="text-[10px] text-ishara-muted">Lang: Gujarati (gu-IN)</span>
                  </div>

                  <div className="flex gap-2 mb-3">
                    <button
                      onClick={handleMicToggle}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                        speechStatus === 'listening'
                          ? 'bg-red-500 text-white shadow-md'
                          : 'bg-ishara-indigo text-white hover:bg-ishara-indigo/90'
                      }`}
                    >
                      {speechStatus === 'listening' ? <MicOff size={13} /> : <Mic size={13} />}
                      {speechStatus === 'listening' ? 'Mic Off' : 'Mic On'}
                    </button>
                    <button
                      onClick={clearSpeech}
                      className="bg-white border border-ishara-border text-ishara-ink p-2 rounded-lg hover:bg-ishara-border/30 cursor-pointer"
                      title="Clear text"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <textarea
                    readOnly
                    placeholder="Speak something in Gujarati..."
                    value={speechText}
                    className="w-full h-16 text-xs bg-white border border-ishara-border rounded-lg p-2 resize-none outline-none text-ishara-ink shadow-inner font-sans"
                  />

                  <button
                    onClick={() => triggerSignSequence(speechText)}
                    disabled={!speechText.trim()}
                    className={`mt-2 w-full py-2.5 rounded-lg text-xs font-bold text-white transition-all cursor-pointer ${
                      speechText.trim() ? 'bg-ishara-teal hover:bg-ishara-teal/90 shadow' : 'bg-ishara-muted/30 cursor-not-allowed'
                    }`}
                  >
                    Start Sign Animations 🎬
                  </button>
                </div>

                {/* Text to Sign box */}
                <div className="bg-white p-4 rounded-xl border border-ishara-border shadow-sm">
                  <span className="text-xs font-bold text-ishara-terracotta block mb-2">Gujarati Text to Sign</span>
                  <textarea
                    placeholder="આમંત્રિત સમાચાર પત્ર અથવા ટેક્સ્ટ લખો... (Type news or articles in Gujarati...)"
                    value={textInputVal}
                    onChange={(e) => setTextInputVal(e.target.value)}
                    className="w-full h-20 text-xs border border-ishara-border rounded-lg p-2.5 resize-none outline-none focus:ring-1 focus:ring-ishara-indigo text-ishara-ink font-sans"
                  />

                  <button
                    onClick={() => triggerSignSequence(textInputVal)}
                    disabled={!textInputVal.trim()}
                    className={`mt-2 w-full py-2.5 rounded-lg text-xs font-bold text-white transition-all cursor-pointer ${
                      textInputVal.trim() ? 'bg-ishara-teal hover:bg-ishara-teal/90 shadow' : 'bg-ishara-muted/30 cursor-not-allowed'
                    }`}
                  >
                    Start Sign Animations 🎬
                  </button>
                </div>
              </div>
            )}

            {/* 5. STUDENT - REPORT CARD TAB */}
            {activeRole === 'student' && activeTab === 'report' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">પ્રગતિ પત્રક (Report Card)</h3>
                  <p className="text-xs text-ishara-muted font-sans">Detailed breakdown of sign learning assessments.</p>
                </div>

                <div className="flex flex-col gap-3.5">
                  {[
                    { label: 'Gujarati Alphabets (સ્વર-વ્યંજન)', val: progressData.alphabets, color: 'bg-ishara-indigo' },
                    { label: 'Numbers (૧-૧૦ સંખ્યા)', val: progressData.numbers, color: 'bg-ishara-saffron' },
                    { label: 'Mathematics Exercises', val: progressData.mathematics, color: 'bg-ishara-terracotta' },
                    { label: 'Science Quizzes', val: progressData.science, color: 'bg-ishara-teal' }
                  ].map((item, idx) => (
                    <div key={idx} className="text-xs">
                      <div className="flex justify-between items-center mb-1 text-[11px] font-semibold text-ishara-ink">
                        <span>{item.label}</span>
                        <span>{item.val}% Completed</span>
                      </div>
                      <div className="w-full h-2 bg-ishara-border rounded-full overflow-hidden">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-3.5 border border-ishara-border rounded-xl shadow-inner mt-2 text-center text-xs">
                  <span className="font-bold text-ishara-indigo block mb-1">કુલ સરાસરી (Total Average Score)</span>
                  <span className="text-3xl font-extrabold text-ishara-terracotta">
                    {Math.round((progressData.alphabets + progressData.numbers + progressData.mathematics + progressData.science) / 4)}%
                  </span>
                  <p className="text-[10px] text-ishara-muted mt-2">
                    Total completed signing practices: <span className="font-bold text-ishara-indigo">{progressData.totalPractices} sessions</span>
                  </p>
                </div>
              </div>
            )}

            {/* 6. TEACHER - CLASSROOM OVERVIEW */}
            {activeRole === 'teacher' && activeTab === 'classes' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Classroom Performance</h3>
                  <p className="text-xs text-ishara-muted">View progress of Gujarati-first deaf & mute students.</p>
                </div>

                <div className="flex flex-col gap-3">
                  {[
                    { name: 'Aarav Patel', progress: 85, rank: 'A+' },
                    { name: 'Kavya Vyas', progress: 70, rank: 'B' },
                    { name: 'Dhruv Solanki', progress: 92, rank: 'A++' },
                    { name: 'Heena Shah', progress: 48, rank: 'C' }
                  ].map((stu, i) => (
                    <div key={i} className="flex justify-between items-center p-2.5 bg-white border border-ishara-border rounded-xl shadow-sm text-xs">
                      <div>
                        <span className="font-bold block text-ishara-ink">{stu.name}</span>
                        <span className="text-[10px] text-ishara-muted">Signing score: {stu.progress}%</span>
                      </div>
                      <span className="px-2.5 py-1 bg-ishara-saffron/25 text-ishara-indigo rounded-full font-extrabold text-[10px]">
                        Grade: {stu.rank}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. TEACHER - ASSIGNMENT BUILDER */}
            {activeRole === 'teacher' && activeTab === 'assignments' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Assign Exercises</h3>
                  <p className="text-xs text-ishara-muted">Send customized sign learning assignments to students.</p>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-ishara-ink">Assignment Title / Concept</span>
                  <input
                    type="text"
                    placeholder="e.g. Science Photosynthesis quiz..."
                    value={newAssignmentName}
                    onChange={(e) => setNewAssignmentName(e.target.value)}
                    className="text-xs border border-ishara-border rounded-lg p-2 outline-none focus:ring-1 focus:ring-ishara-indigo"
                  />
                  <button
                    onClick={addAssignment}
                    className="bg-ishara-terracotta text-white py-2 rounded-lg text-xs font-bold hover:bg-ishara-terracotta/90 transition-all cursor-pointer"
                  >
                    Assign to Class
                  </button>
                </div>

                <div className="mt-4 border-t border-ishara-border pt-4">
                  <span className="text-xs font-bold text-ishara-indigo block mb-2.5">Active Assignments</span>
                  <div className="flex flex-col gap-2">
                    {assignmentsList.map((asgn) => (
                      <div key={asgn.id} className="p-3 bg-white border border-ishara-border rounded-xl text-xs">
                        <span className="font-bold text-ishara-ink block mb-0.5">{asgn.title}</span>
                        <div className="flex justify-between items-center text-[10px] text-ishara-muted">
                          <span>Due: {asgn.due}</span>
                          <span className="text-ishara-teal font-semibold">Done: {asgn.completions}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 8. PARENT - DICTIONARY HELPER */}
            {activeRole === 'parent' && activeTab === 'dictionary' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Sign Dictionary for Parents</h3>
                  <p className="text-xs text-ishara-muted font-sans">Helps parents understand sign vocabulary used by children.</p>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-ishara-border shadow-sm text-xs">
                  <span className="font-bold text-ishara-indigo block mb-2">Search sign guides:</span>
                  <div className="flex flex-col gap-2">
                    {PRESET_WORDS.slice(0, 4).map((w, idx) => (
                      <div 
                        key={idx}
                        onClick={() => triggerSignSequence(w.word)}
                        className="p-2.5 bg-ishara-bg hover:bg-ishara-border/30 rounded-lg cursor-pointer border border-ishara-border/50 text-left transition-colors"
                      >
                        <div className="flex justify-between font-bold text-ishara-indigo mb-1">
                          <span>{w.word} ({w.guj})</span>
                          <span className="text-[10px] text-ishara-terracotta">Demo Sign 🎥</span>
                        </div>
                        <p className="text-[10px] text-ishara-muted">{w.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 9. PARENT - HOME Interactive Guides */}
            {activeRole === 'parent' && activeTab === 'home-exercises' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Parent-Child Home Activities</h3>
                  <p className="text-xs text-ishara-muted">Interactive exercises to practice sign vocabulary together at home.</p>
                </div>

                <div className="p-4 bg-ishara-saffron/10 border border-ishara-saffron/20 rounded-xl text-xs flex flex-col gap-2">
                  <span className="font-bold text-ishara-indigo">Today's Goal: Daily Conversation</span>
                  <p className="text-ishara-ink leading-relaxed">
                    Practice the sentence: "તમે હોમવર્ક કર્યું? (Did you do homework?)" using standard Gujarati signs.
                  </p>
                  <button
                    onClick={() => triggerSignSequence('hello thank you math')}
                    className="bg-ishara-indigo text-white px-3 py-2 rounded-lg text-[10px] font-bold hover:bg-ishara-indigo/90 transition-all cursor-pointer"
                  >
                    Animate sentence sign
                  </button>
                </div>
              </div>
            )}

            {/* 10. HR - INTERVIEW ASSISTANT */}
            {activeRole === 'hr' && activeTab === 'interview-portal' && (
              <div className="glass-card p-5 rounded-2xl flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-bold text-ishara-indigo">Inclusive Candidate Interview</h3>
                  <p className="text-xs text-ishara-muted">Speech-to-Text and Text-to-Speech tool for recruiters interviewing deaf candidates.</p>
                </div>

                {/* Bidirectional Translation tool */}
                <div className="bg-white p-3.5 border border-ishara-border rounded-xl shadow-sm text-xs flex flex-col gap-3">
                  <div>
                    <span className="font-bold text-ishara-indigo block mb-1">Recruiter: Speech to Candidate</span>
                    <button
                      onClick={handleMicToggle}
                      className={`w-full py-2 rounded-lg font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                        speechStatus === 'listening'
                          ? 'bg-red-500 text-white'
                          : 'bg-ishara-indigo text-white hover:bg-ishara-indigo/90'
                      }`}
                    >
                      {speechStatus === 'listening' ? <MicOff size={13} /> : <Mic size={13} />}
                      {speechStatus === 'listening' ? 'Speech translation active' : 'Click to Speak (Gujarati)'}
                    </button>
                    {speechText && (
                      <div className="mt-2 p-2 bg-ishara-bg rounded text-[11px] border border-ishara-border text-ishara-ink font-sans">
                        {speechText}
                      </div>
                    )}
                  </div>

                  <div className="border-t border-ishara-border pt-3">
                    <span className="font-bold text-ishara-terracotta block mb-1">Candidate Sign to TTS Voice</span>
                    <textarea
                      placeholder="Candidate's translated text gets spoken aloud..."
                      value={signToSpeechText}
                      onChange={(e) => setSignToSpeechText(e.target.value)}
                      className="w-full h-16 text-xs border border-ishara-border rounded p-2 resize-none outline-none font-sans mb-1.5 text-ishara-ink"
                    />
                    <button
                      onClick={speakSignTranslationText}
                      className="w-full bg-ishara-teal text-white py-2 rounded-lg text-xs font-bold hover:bg-ishara-teal/90 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 size={13} /> Voice Playback (Text to Speech)
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* ========================================================================= */}
        {/* CENTER + RIGHT: AVATAR VISUALIZER & SETTINGS COMBINED */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-6 w-full lg:col-span-2">
          
          {/* Main Visualizer Panel - Full width spanning center + right */}
          <div className="glass-card w-full rounded-3xl p-6 md:p-8 relative overflow-hidden bg-ishara-surface shadow-lg border border-ishara-border">
            
            {/* Visualizer Status Bar */}
            <div className="w-full flex justify-between items-center border-b border-ishara-border pb-4 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isAnimating ? 'bg-ishara-terracotta' : 'bg-ishara-teal'
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${
                    isAnimating ? 'bg-ishara-terracotta' : 'bg-ishara-teal'
                  }`}></span>
                </span>
                <span className="text-sm font-bold text-ishara-indigo tracking-wide">
                  {isAnimating ? `Signing: "${gestureText}"` : 'Ready — Select a gesture'}
                </span>
              </div>
              <span className="text-[10px] bg-ishara-indigo/8 text-ishara-indigo px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider border border-ishara-indigo/10">
                ISL Avatar Engine
              </span>
            </div>

            {/* Two-Panel: Character Left + Controls Right */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-start">
              
              {/* Character Illustration Panel */}
              <div className="relative w-full flex flex-col items-center">
                <div className="relative w-full max-w-[520px] aspect-[4/5] flex items-center justify-center bg-gradient-to-b from-[#F7F3EA] via-[#F2EDE4] to-[#EDE7DA] rounded-3xl shadow-[inset_0_2px_20px_rgba(0,0,0,0.04)] border border-ishara-border/40 overflow-hidden">
                  
                  {/* Subtle background grid pattern */}
                  <div className="absolute inset-0 opacity-[0.04]">
                    <svg className="w-full h-full">
                      <defs>
                        <pattern id="dash-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                          <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#30275E" strokeWidth="0.5" strokeDasharray="2 4"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#dash-grid)" />
                    </svg>
                  </div>

                  {/* Ambient glow behind character */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-3xl opacity-20" style={{ backgroundColor: selectedSkin.hex }} />

                  {/* HIGH FIDELITY HUMAN CHARACTER SVG */}
                  <svg viewBox="0 0 500 620" className="w-full h-full relative z-10 drop-shadow-[0_20px_40px_rgba(48,39,94,0.12)]" fill="none">
                    <defs>
                      {/* Skin gradients */}
                      <linearGradient id="skin-main" x1="20%" y1="0%" x2="80%" y2="100%">
                        <stop offset="0%" stopColor="#F2C5A2"/>
                        <stop offset="50%" stopColor="#E2A67E"/>
                        <stop offset="100%" stopColor="#CA865C"/>
                      </linearGradient>
                      <linearGradient id="skin-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#B87348"/>
                        <stop offset="100%" stopColor="#93532C"/>
                      </linearGradient>
                      <linearGradient id="skin-light" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#FFE3CD"/>
                        <stop offset="100%" stopColor="#F2C5A2"/>
                      </linearGradient>
                      {/* Attire - Dynamic color from selected skin */}
                      <linearGradient id="attire-main" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={selectedSkin.light}/>
                        <stop offset="45%" stopColor={selectedSkin.hex}/>
                        <stop offset="100%" stopColor={selectedSkin.dark}/>
                      </linearGradient>
                      <linearGradient id="attire-deep" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor={selectedSkin.dark}/>
                        <stop offset="100%" stopColor={selectedSkin.dark + '99'}/>
                      </linearGradient>
                      {/* Hair */}
                      <linearGradient id="hair-fill" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#282220"/>
                        <stop offset="60%" stopColor="#1A1716"/>
                        <stop offset="100%" stopColor="#12100F"/>
                      </linearGradient>
                    </defs>

                    {/* Decorative accent arcs */}
                    <g opacity="0.15">
                      <circle cx="250" cy="280" r="220" stroke={selectedSkin.hex} strokeWidth="1" strokeDasharray="4 8" fill="none"/>
                      <circle cx="250" cy="280" r="180" stroke="#E5DED2" strokeWidth="1" fill="none"/>
                      <path d="M 100 120 A 200 200 0 0 1 400 200" stroke="#D99A28" strokeWidth="1.5" strokeDasharray="6 10" fill="none"/>
                    </g>

                    {/* Accent sparkles */}
                    <g opacity="0.6">
                      <path d="M 420 100 L 423 107 L 430 110 L 423 113 L 420 120 L 417 113 L 410 110 L 417 107 Z" fill="#D99A28"/>
                      <circle cx="80" cy="160" r="4" fill="#C96F52"/>
                      <circle cx="80" cy="160" r="9" stroke="#C96F52" strokeWidth="1" strokeDasharray="2 2" fill="none"/>
                      <circle cx="430" cy="400" r="3" fill="#4D8B83" opacity="0.7"/>
                    </g>

                    {/* TORSO & ATTIRE */}
                    <motion.g
                      animate={isAnimating ? {
                        y: [0, -3, 0],
                        scaleY: [1, 1.01, 1]
                      } : {
                        y: [0, -1.5, 0]
                      }}
                      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Main torso - contemporary Nehru collar tunic */}
                      <path d="M 195 280 C 165 310, 130 390, 115 500 L 110 620 L 390 620 L 385 510 C 370 390, 335 310, 305 280 Z" fill="url(#attire-main)"/>
                      {/* Depth shadow right side */}
                      <path d="M 290 280 C 340 310, 370 390, 380 510 L 340 620 L 300 620 L 310 400 Z" fill={selectedSkin.dark} opacity="0.3"/>
                      {/* Center placket line */}
                      <path d="M 248 260 L 250 260 L 248 520 L 246 520 Z" fill={selectedSkin.light} opacity="0.6"/>
                      {/* Saffron button accents */}
                      <circle cx="247" cy="310" r="2.5" fill="#D99A28"/>
                      <circle cx="247" cy="360" r="2.5" fill="#D99A28"/>
                      <circle cx="247" cy="410" r="2.5" fill="#D99A28"/>
                      {/* Fabric crease lines */}
                      <path d="M 170 380 C 190 400, 220 410, 245 415" stroke={selectedSkin.dark} strokeWidth="1.5" strokeLinecap="round" opacity="0.2" fill="none"/>
                      <path d="M 330 390 C 310 410, 280 420, 250 425" stroke={selectedSkin.dark} strokeWidth="1.5" strokeLinecap="round" opacity="0.2" fill="none"/>

                      {/* NECK */}
                      <path d="M 220 210 L 220 280 C 220 295, 280 295, 280 280 L 280 210 Z" fill="url(#skin-main)"/>
                      <path d="M 220 210 C 240 240, 255 260, 255 285 C 258 260, 270 240, 280 210 Z" fill="url(#skin-shadow)" opacity="0.35"/>
                    </motion.g>

                    {/* HEAD & FACE */}
                    <motion.g
                      animate={isAnimating ? {
                        y: [0, -4, 0],
                        rotate: activeGesture === 'namaste' ? [0, 3, 0] : [0, -1.5, 1.5, 0]
                      } : {
                        y: [0, -2, 0]
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {/* Head base/cranium */}
                      <path d="M 195 110 C 195 45, 305 45, 305 110 C 305 160, 290 210, 250 220 C 210 210, 195 160, 195 110 Z" fill="url(#skin-main)"/>
                      {/* Cheekbone shadow */}
                      <path d="M 295 105 C 295 155, 280 195, 250 218 C 270 200, 290 160, 290 105 Z" fill="url(#skin-shadow)" opacity="0.25"/>
                      {/* Ear */}
                      <path d="M 193 115 C 186 115, 182 130, 188 145 C 192 152, 196 152, 196 145 Z" fill="url(#skin-main)"/>
                      <path d="M 191 125 C 188 130, 190 140, 193 143" stroke="#93532C" strokeWidth="1" strokeLinecap="round" opacity="0.5" fill="none"/>

                      {/* Eyebrows */}
                      <path d="M 210 98 C 220 92, 234 93, 242 98" stroke="#1A1716" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                      <path d="M 258 98 C 266 93, 280 92, 290 98" stroke="#1A1716" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                      {/* Eyes - gentle, warm expression */}
                      <path d="M 214 112 C 221 118, 234 118, 241 112" stroke="#1A1716" strokeWidth="2" strokeLinecap="round" fill="none"/>
                      <path d="M 218 113 C 224 116, 233 116, 238 113" stroke="#93532C" strokeWidth="1" strokeLinecap="round" fill="none"/>
                      <path d="M 259 112 C 266 118, 279 118, 286 112" stroke="#1A1716" strokeWidth="2" strokeLinecap="round" fill="none"/>
                      <path d="M 263 113 C 269 116, 278 116, 283 113" stroke="#93532C" strokeWidth="1" strokeLinecap="round" fill="none"/>
                      {/* Nose */}
                      <path d="M 248 100 L 245 138 C 243 143, 250 147, 255 143" stroke="#93532C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                      {/* Lips */}
                      <path d="M 235 170 C 243 166, 255 166, 263 170" stroke="#B85D41" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                      <path d="M 240 174 C 247 177, 253 177, 260 174" stroke="#93532C" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" fill="none"/>

                      {/* Hair - modern editorial style */}
                      <path d="M 190 110 C 186 45, 230 5, 280 8 C 315 11, 320 45, 318 75 C 314 58, 300 42, 270 42 C 225 42, 202 75, 198 115 Z" fill="url(#hair-fill)"/>
                      <path d="M 196 80 C 215 50, 260 35, 300 50" stroke="#38302E" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" fill="none"/>
                    </motion.g>

                    {/* LEFT ARM & HAND */}
                    <motion.g
                      style={{ transformOrigin: '165px 290px' }}
                      animate={
                        activeGesture === 'namaste' ? { rotate: [-5, 30, 35] } :
                        activeGesture === 'welcome' ? { rotate: [-5, -40, -35] } :
                        activeGesture === 'thank_you' ? { rotate: [-5, 15, 10] } :
                        activeGesture === 'math' ? { rotate: [-10, 25, 0] } :
                        activeGesture === 'science' ? { rotate: [-5, -25, 20] } :
                        { rotate: [-5, -2, -5] }
                      }
                      transition={{ duration: 1.2 / animationSpeed, ease: "easeInOut" }}
                    >
                      {/* Sleeve */}
                      <path d="M 160 310 C 130 340, 100 410, 80 470 L 120 505 C 150 450, 180 380, 195 340 Z" fill="url(#attire-main)"/>
                      {/* Cuff */}
                      <path d="M 75 465 L 125 500 L 118 515 L 68 480 Z" fill="url(#attire-deep)"/>
                      {/* Forearm skin */}
                      <path d="M 90 460 L 62 505 C 55 516, 63 530, 78 535 L 110 490 Z" fill="url(#skin-main)"/>

                      {/* Left Hand with fingers */}
                      <motion.g
                        style={{ transformOrigin: '75px 520px' }}
                        animate={
                          activeGesture === 'namaste' ? { rotate: [5, 55, 60] } :
                          activeGesture === 'welcome' ? { rotate: [5, 25, 15] } :
                          activeGesture === 'thank_you' ? { rotate: [8, 5, 8] } :
                          activeGesture === 'math' ? { rotate: [10, 40, 5] } :
                          activeGesture === 'science' ? { rotate: [5, 35, 15] } :
                          { rotate: [6, 3, 6] }
                        }
                        transition={{ duration: 1.4 / animationSpeed, ease: "easeInOut" }}
                      >
                        {/* Palm */}
                        <path d="M 50 510 C 35 525, 40 555, 65 565 C 85 570, 100 552, 95 530 Z" fill="url(#skin-main)"/>
                        <path d="M 50 510 C 30 530, 28 555, 45 575 C 60 585, 80 580, 88 565 C 72 560, 55 540, 50 510 Z" fill="url(#skin-shadow)" opacity="0.25"/>
                        {/* Palm creases */}
                        <path d="M 45 545 C 58 553, 72 553, 82 545" stroke="#93532C" strokeWidth="1" strokeLinecap="round" opacity="0.35" fill="none"/>
                        {/* Index finger */}
                        <path d="M 55 518 L 20 530 C 10 533, 5 543, 10 552 C 16 560, 28 560, 36 554 L 68 530 Z" fill="url(#skin-main)"/>
                        <path d="M 25 540 C 30 546, 38 548, 44 543" stroke="#93532C" strokeWidth="0.8" strokeLinecap="round" opacity="0.4" fill="none"/>
                        {/* Middle finger */}
                        <path d="M 48 535 L 8 555 C -4 560, -8 572, -2 582 C 5 590, 18 590, 28 583 L 60 548 Z" fill="url(#skin-main)"/>
                        {/* Ring finger */}
                        <path d="M 46 550 L 15 575 C 5 582, 2 594, 8 603 C 15 610, 28 610, 38 602 L 62 563 Z" fill="url(#skin-main)"/>
                        {/* Thumb */}
                        <path d="M 58 505 C 45 480, 20 468, 10 478 C 2 486, 8 498, 22 508 L 50 530 Z" fill="url(#skin-main)"/>
                        <path d="M 58 505 C 45 480, 20 468, 10 478 L 22 492 C 35 485, 48 498, 55 518 Z" fill="url(#skin-shadow)" opacity="0.2"/>
                      </motion.g>
                    </motion.g>

                    {/* RIGHT ARM & HAND */}
                    <motion.g
                      style={{ transformOrigin: '335px 290px' }}
                      animate={
                        activeGesture === 'namaste' ? { rotate: [5, -30, -35] } :
                        activeGesture === 'welcome' ? { rotate: [5, 40, 35] } :
                        activeGesture === 'thank_you' ? { rotate: [5, -45, -35] } :
                        activeGesture === 'math' ? { rotate: [10, -30, -5] } :
                        activeGesture === 'science' ? { rotate: [5, 20, -15] } :
                        { rotate: [5, 2, 5] }
                      }
                      transition={{ duration: 1.2 / animationSpeed, ease: "easeInOut" }}
                    >
                      {/* Sleeve */}
                      <path d="M 340 310 C 370 340, 400 410, 420 470 L 380 505 C 350 450, 320 380, 305 340 Z" fill="url(#attire-main)"/>
                      {/* Cuff */}
                      <path d="M 425 465 L 375 500 L 382 515 L 432 480 Z" fill="url(#attire-deep)"/>
                      {/* Forearm skin */}
                      <path d="M 410 460 L 438 505 C 445 516, 437 530, 422 535 L 390 490 Z" fill="url(#skin-main)"/>

                      {/* Right Hand with fingers */}
                      <motion.g
                        style={{ transformOrigin: '425px 520px' }}
                        animate={
                          activeGesture === 'namaste' ? { rotate: [-5, -55, -60] } :
                          activeGesture === 'welcome' ? { rotate: [-5, -25, -15] } :
                          activeGesture === 'thank_you' ? { rotate: [-8, -60, -45] } :
                          activeGesture === 'math' ? { rotate: [-10, -35, -5] } :
                          activeGesture === 'science' ? { rotate: [-5, -40, -15] } :
                          { rotate: [-6, -3, -6] }
                        }
                        transition={{ duration: 1.4 / animationSpeed, ease: "easeInOut" }}
                      >
                        {/* Palm */}
                        <path d="M 450 510 C 465 525, 460 555, 435 565 C 415 570, 400 552, 405 530 Z" fill="url(#skin-main)"/>
                        <path d="M 450 510 C 470 530, 472 555, 455 575 C 440 585, 420 580, 412 565 C 428 560, 445 540, 450 510 Z" fill="url(#skin-shadow)" opacity="0.25"/>
                        {/* Index finger */}
                        <path d="M 445 518 L 480 530 C 490 533, 495 543, 490 552 C 484 560, 472 560, 464 554 L 432 530 Z" fill="url(#skin-main)"/>
                        {/* Middle finger */}
                        <path d="M 452 535 L 492 555 C 504 560, 508 572, 502 582 C 495 590, 482 590, 472 583 L 440 548 Z" fill="url(#skin-main)"/>
                        {/* Ring finger */}
                        <path d="M 454 550 L 485 575 C 495 582, 498 594, 492 603 C 485 610, 472 610, 462 602 L 438 563 Z" fill="url(#skin-main)"/>
                        {/* Thumb */}
                        <path d="M 442 505 C 455 480, 480 468, 490 478 C 498 486, 492 498, 478 508 L 450 530 Z" fill="url(#skin-main)"/>
                        <path d="M 442 505 C 455 480, 480 468, 490 478 L 478 492 C 465 485, 452 498, 445 518 Z" fill="url(#skin-light)" opacity="0.5"/>
                      </motion.g>
                    </motion.g>

                    {/* Motion trail accents */}
                    <g opacity="0.5">
                      <motion.path
                        d="M 60 470 C 40 420, 55 360, 110 340"
                        stroke="#D99A28" strokeWidth="2" strokeDasharray="6 8" fill="none"
                        animate={{ strokeDashoffset: [200, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      />
                      <motion.path
                        d="M 440 470 C 460 420, 445 360, 390 340"
                        stroke="#C96F52" strokeWidth="2" strokeDasharray="6 8" fill="none"
                        animate={{ strokeDashoffset: [0, 200] }}
                        transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                      />
                    </g>
                  </svg>

                  {/* Floating decorative elements */}
                  <div className="absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-ishara-saffron/50 animate-pulse" />
                  <div className="absolute bottom-[20%] right-[8%] w-3 h-3 rounded-full bg-ishara-terracotta/30 animate-ping" />
                  <div className="absolute top-[60%] left-[5%] w-1.5 h-1.5 rounded-full bg-ishara-teal/50 animate-pulse" />
                </div>

                {/* Gesture Feedback Bar */}
                <div className="w-full max-w-[520px] mt-5 bg-gradient-to-r from-[#FAF7F0] to-[#F5F0E6] border border-ishara-border px-5 py-4 rounded-2xl text-center shadow-sm">
                  <span className="text-[9px] text-ishara-muted block uppercase tracking-[0.2em] font-bold mb-1">Active Gesture Sequence</span>
                  <span className="text-2xl font-extrabold text-ishara-indigo tracking-tight">
                    {gestureText}
                  </span>
                </div>
              </div>

              {/* Right Settings Sidebar */}
              <div className="flex flex-col gap-5">
                
                {/* Avatar Skin Customizer */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-ishara-border/60">
                  <h3 className="text-[10px] uppercase tracking-[0.15em] text-ishara-muted font-bold mb-4 flex items-center gap-1.5">
                    <Settings size={11} /> Attire Color Theme
                  </h3>
                  <div className="grid grid-cols-4 gap-2.5 mb-5">
                    {AVATAR_SKINS.map((skin) => (
                      <button
                        key={skin.id}
                        onClick={() => setSelectedSkin(skin)}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all cursor-pointer ${
                          selectedSkin.id === skin.id
                            ? 'border-ishara-indigo bg-ishara-indigo/5 ring-2 ring-ishara-indigo/20 scale-105 shadow-sm'
                            : 'border-ishara-border/50 hover:bg-ishara-border/20 bg-white'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-full shadow-sm border-2 border-white" style={{ backgroundColor: skin.hex }} />
                        <span className="text-[9px] font-bold text-ishara-ink leading-tight text-center">{skin.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Speed slider */}
                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-semibold text-ishara-ink">Speed</span>
                      <span className="font-mono text-ishara-indigo font-bold text-[10px] bg-ishara-indigo/5 px-2 py-0.5 rounded">{animationSpeed.toFixed(2)}x</span>
                    </div>
                    <input
                      type="range" min="0.05" max="0.5" step="0.05"
                      value={animationSpeed}
                      onChange={(e) => setAnimationSpeed(Number(e.target.value))}
                      className="w-full h-1 bg-ishara-border rounded-lg appearance-none cursor-pointer accent-ishara-indigo"
                    />
                  </div>

                  {/* Pause duration slider */}
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-semibold text-ishara-ink">Pause</span>
                      <span className="font-mono text-ishara-indigo font-bold text-[10px] bg-ishara-indigo/5 px-2 py-0.5 rounded">{pauseDuration}ms</span>
                    </div>
                    <input
                      type="range" min="200" max="2000" step="100"
                      value={pauseDuration}
                      onChange={(e) => setPauseDuration(Number(e.target.value))}
                      className="w-full h-1 bg-ishara-border rounded-lg appearance-none cursor-pointer accent-ishara-indigo"
                    />
                  </div>
                </div>

                {/* ISL Gesture Presets */}
                <div className="bg-white/60 backdrop-blur-sm p-5 rounded-2xl border border-ishara-border/60">
                  <h3 className="text-[10px] uppercase tracking-[0.15em] text-ishara-muted font-bold mb-3 flex items-center gap-1.5">
                    <Sparkles size={11} /> ISL Quick Gestures
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {PRESET_WORDS.map((w, idx) => (
                      <button
                        key={idx}
                        onClick={() => triggerSignSequence(w.word)}
                        disabled={isAnimating}
                        className="flex flex-col items-start p-2.5 rounded-xl border border-ishara-border/50 hover:border-ishara-indigo/40 bg-white text-left font-semibold hover:bg-ishara-indigo/5 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer group"
                      >
                        <span className="text-[11px] font-bold text-ishara-indigo group-hover:text-ishara-terracotta transition-colors">{w.word}</span>
                        <span className="text-[9px] text-ishara-muted font-normal">{w.guj}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}



            
            {/* Visualizer Status Bar */}
            <div className="w-full flex justify-between items-center border-b border-ishara-border pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isAnimating ? 'bg-ishara-terracotta' : 'bg-ishara-teal'
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${
                    isAnimating ? 'bg-ishara-terracotta' : 'bg-ishara-teal'
                  }`}></span>
                </span>
                <span className="text-xs font-bold text-ishara-indigo tracking-wide uppercase">
                  Status: {isAnimating ? `Signing "${gestureText}"` : 'Idle'}
                </span>
              </div>
              <span className="text-[10px] bg-ishara-indigo/5 text-ishara-indigo px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                3D Avatar Simulator
              </span>
            </div>

            {/* Vector Robot representation */}
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center py-4 bg-[#F2EDE2]/60 rounded-2xl shadow-inner border border-ishara-border/50">
              <svg 
                viewBox="0 0 400 400" 
                className="w-full h-full drop-shadow-[0_15px_30px_rgba(48,39,94,0.1)] transition-transform duration-300"
              >
                <defs>
                  {/* Robot metallic specular highlights */}
                  <linearGradient id="body-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={selectedSkin.light} />
                    <stop offset="40%" stopColor={selectedSkin.hex} />
                    <stop offset="100%" stopColor={selectedSkin.dark} />
                  </linearGradient>
                  
                  <linearGradient id="joint-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#4A4540" />
                    <stop offset="100%" stopColor="#252321" />
                  </linearGradient>

                  <linearGradient id="screen-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#30275E" />
                    <stop offset="100%" stopColor="#1B153D" />
                  </linearGradient>
                </defs>

                {/* Grid backdrop helper */}
                <g opacity="0.06">
                  <path d="M 0 100 L 400 100 M 0 200 L 400 200 M 0 300 L 400 300 M 100 0 L 100 400 M 200 0 L 200 400 M 300 0 L 300 400" stroke="#171513" strokeWidth="1"/>
                </g>

                {/* 1. ROBOT LOWER WAIST */}
                <g transform="translate(0, 0)">
                  <path 
                    d="M 160 320 Q 200 350, 240 320 C 240 340, 220 370, 200 370 C 180 370, 160 340, 160 320 Z" 
                    fill="url(#body-gradient)" 
                  />
                </g>

                {/* 2. ABDOMEN spherical connection joint */}
                <circle cx="200" cy="300" r="28" fill="url(#joint-gradient)" />
                <path d="M 185 285 Q 200 305, 215 285" stroke="#171513" strokeWidth="1.5" opacity="0.3" fill="none" />

                {/* 3. CHEST PLATE (torso) */}
                <motion.path 
                  d="M 130 140 C 120 180, 125 250, 150 270 L 250 270 C 275 250, 280 180, 270 140 Z" 
                  fill="url(#body-gradient)"
                  animate={isAnimating ? {
                    scaleY: [1, 1.03, 1],
                    y: [0, -2, 0]
                  } : {
                    scaleY: [1, 1.015, 1],
                    y: [0, -1, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                
                {/* Visual Chest emblem highlights */}
                <path d="M 170 170 C 180 200, 220 200, 230 170 L 200 235 Z" fill="#ffffff" opacity="0.12" />

                {/* 4. NECK segment */}
                <rect x="190" y="105" width="20" height="30" rx="6" fill="url(#joint-gradient)" />

                {/* 5. ROBOT HEAD */}
                {/* Eggs-shaped capsule Visor face */}
                <motion.g 
                  animate={isAnimating ? {
                    y: [0, -3, 0],
                    rotate: activeGesture === 'namaste' ? [0, 4, 0] : [0, -2, 2, 0]
                  } : {
                    y: [0, -1.5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Head chassis */}
                  <path d="M 160 70 C 160 30, 240 30, 240 70 C 240 100, 225 118, 200 118 C 175 118, 160 100, 160 70 Z" fill="url(#body-gradient)" />
                  
                  {/* Visor face */}
                  <path d="M 175 60 C 175 45, 225 45, 225 60 C 225 78, 215 90, 200 90 C 185 90, 175 78, 175 60 Z" fill="url(#screen-gradient)" />
                  <line x1="200" y1="50" x2="200" y2="85" stroke="#C96F52" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                  
                  {/* Head shiny specular light highlight */}
                  <path d="M 180 50 C 190 40, 210 40, 220 50" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" fill="none" />
                </motion.g>

                {/* 6. LEFT ARM SEGMENTS */}
                <g id="avatar-left-arm">
                  {/* Shoulder joint */}
                  <circle cx="120" cy="155" r="16" fill="url(#joint-gradient)" />
                  
                  {/* Upper Arm and Elbow and Forearm */}
                  <motion.g
                    transform-origin="120px 155px"
                    animate={
                      activeGesture === 'namaste' ? { rotate: [-10, 42, 45] } :
                      activeGesture === 'welcome' ? { rotate: [-10, -35, -30] } :
                      activeGesture === 'thank_you' ? { rotate: [-10, 12, 10] } :
                      activeGesture === 'math' ? { rotate: [-15, 30, -5] } :
                      activeGesture === 'science' ? { rotate: [-10, -20, 25] } :
                      { rotate: [-10, -7, -10] } // idle breathing
                    }
                    transition={{ duration: 1 / animationSpeed, ease: "easeInOut" }}
                  >
                    {/* Bicep */}
                    <rect x="94" y="155" width="22" height="60" rx="10" fill="url(#body-gradient)" />
                    
                    {/* Elbow joint */}
                    <circle cx="105" cy="225" r="11" fill="url(#joint-gradient)" />

                    {/* Forearm and Hand */}
                    <motion.g
                      transform-origin="105px 225px"
                      animate={
                        activeGesture === 'namaste' ? { rotate: [10, 75, 80] } :
                        activeGesture === 'welcome' ? { rotate: [10, 30, 20] } :
                        activeGesture === 'thank_you' ? { rotate: [15, 10, 15] } :
                        activeGesture === 'math' ? { rotate: [20, 60, 10] } :
                        activeGesture === 'science' ? { rotate: [10, 50, 20] } :
                        { rotate: [12, 8, 12] }
                      }
                      transition={{ duration: 1.2 / animationSpeed, ease: "easeInOut" }}
                    >
                      {/* Forearm */}
                      <rect x="95" y="225" width="20" height="65" rx="8" fill="url(#body-gradient)" />
                      {/* Hand wrist connector */}
                      <rect x="100" y="290" width="10" height="12" fill="url(#joint-gradient)" />
                      {/* Palm and Fingers */}
                      <path d="M 90 300 Q 105 295, 120 300 L 125 325 Q 105 320, 85 325 Z" fill="url(#body-gradient)" />
                      <line x1="94" y1="322" x2="94" y2="335" stroke="#171513" strokeWidth="1.5" />
                      <line x1="101" y1="322" x2="101" y2="338" stroke="#171513" strokeWidth="1.5" />
                      <line x1="108" y1="322" x2="108" y2="338" stroke="#171513" strokeWidth="1.5" />
                      <line x1="115" y1="322" x2="115" y2="334" stroke="#171513" strokeWidth="1.5" />
                    </motion.g>
                  </motion.g>
                </g>

                {/* 7. RIGHT ARM SEGMENTS */}
                <g id="avatar-right-arm">
                  {/* Shoulder joint */}
                  <circle cx="280" cy="155" r="16" fill="url(#joint-gradient)" />
                  
                  {/* Upper Arm and Elbow and Forearm */}
                  <motion.g
                    transform-origin="280px 155px"
                    animate={
                      activeGesture === 'namaste' ? { rotate: [10, -42, -45] } :
                      activeGesture === 'welcome' ? { rotate: [10, 35, 30] } :
                      activeGesture === 'thank_you' ? { rotate: [10, -50, -40] } :
                      activeGesture === 'math' ? { rotate: [15, -40, -10] } :
                      activeGesture === 'science' ? { rotate: [10, 25, -20] } :
                      { rotate: [10, 7, 10] }
                    }
                    transition={{ duration: 1 / animationSpeed, ease: "easeInOut" }}
                  >
                    {/* Bicep */}
                    <rect x="284" y="155" width="22" height="60" rx="10" fill="url(#body-gradient)" />
                    
                    {/* Elbow joint */}
                    <circle cx="295" cy="225" r="11" fill="url(#joint-gradient)" />

                    {/* Forearm and Hand */}
                    <motion.g
                      transform-origin="295px 225px"
                      animate={
                        activeGesture === 'namaste' ? { rotate: [-10, -75, -80] } :
                        activeGesture === 'welcome' ? { rotate: [-10, -30, -20] } :
                        activeGesture === 'thank_you' ? { rotate: [-15, -85, -60] } :
                        activeGesture === 'math' ? { rotate: [-20, -50, -15] } :
                        activeGesture === 'science' ? { rotate: [-10, -55, -25] } :
                        { rotate: [-12, -8, -12] }
                      }
                      transition={{ duration: 1.2 / animationSpeed, ease: "easeInOut" }}
                    >
                      {/* Forearm */}
                      <rect x="285" y="225" width="20" height="65" rx="8" fill="url(#body-gradient)" />
                      {/* Hand wrist connector */}
                      <rect x="290" y="290" width="10" height="12" fill="url(#joint-gradient)" />
                      {/* Palm and Fingers */}
                      <path d="M 280 300 Q 295 295, 310 300 L 315 325 Q 295 320, 275 325 Z" fill="url(#body-gradient)" />
                      <line x1="284" y1="322" x2="284" y2="334" stroke="#171513" strokeWidth="1.5" />
                      <line x1="291" y1="322" x2="291" y2="338" stroke="#171513" strokeWidth="1.5" />
                      <line x1="298" y1="322" x2="298" y2="338" stroke="#171513" strokeWidth="1.5" />
                      <line x1="305" y1="322" x2="305" y2="334" stroke="#171513" strokeWidth="1.5" />
                    </motion.g>
                  </motion.g>
                </g>
              </svg>

              {/* Glowing decorative floating dots */}
              <div className="absolute top-1/4 left-8 w-2 h-2 rounded-full bg-ishara-terracotta/40 animate-ping" />
              <div className="absolute bottom-1/4 right-8 w-3.5 h-3.5 rounded-full bg-ishara-saffron/30 animate-pulse" />
            </div>

            {/* Gesture text feedback */}
            <div className="w-full bg-[#FAF7F0] border border-ishara-border px-4 py-3 rounded-2xl text-center shadow-inner mt-4">
              <span className="text-[10px] text-ishara-muted block uppercase tracking-widest font-bold">Active Gesture Sequence</span>
              <span className="text-xl font-extrabold text-ishara-indigo tracking-tight">
                {gestureText}
              </span>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* RIGHT COLUMN: PRESETS, AVATAR CONFIGS, SLIDERS */}
        {/* ========================================================================= */}
        <div className="flex flex-col gap-6 w-full">
          
          {/* Avatar settings selector */}
          <div className="glass-card p-5 rounded-2xl">
            <h3 className="text-xs uppercase tracking-widest text-ishara-muted font-bold mb-4 flex items-center gap-1.5">
              <Settings size={12} /> Avatar Skin Customizer
            </h3>

            {/* Thumbnail selectors */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {AVATAR_SKINS.map((skin) => (
                <button
                  key={skin.id}
                  onClick={() => setSelectedSkin(skin)}
                  className={`p-2.5 rounded-xl border flex flex-col items-center gap-2 transition-all cursor-pointer ${
                    selectedSkin.id === skin.id
                      ? 'border-ishara-indigo bg-ishara-indigo/5 ring-1 ring-ishara-indigo scale-105'
                      : 'border-ishara-border hover:bg-ishara-border/20 bg-white'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full shadow-inner border border-white" style={{ backgroundColor: skin.hex }} />
                  <span className="text-[10px] font-bold text-ishara-ink">{skin.name}</span>
                </button>
              ))}
            </div>

            {/* Speed slider */}
            <div className="flex flex-col gap-2 mb-4">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-ishara-ink">Animation Speed:</span>
                <span className="font-mono text-ishara-indigo font-bold">{animationSpeed.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="0.05"
                max="0.5"
                step="0.05"
                value={animationSpeed}
                onChange={(e) => setAnimationSpeed(Number(e.target.value))}
                className="w-full h-1.5 bg-ishara-border rounded-lg appearance-none cursor-pointer accent-ishara-indigo"
              />
            </div>

            {/* Pause duration slider */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-ishara-ink">Word Pause Time:</span>
                <span className="font-mono text-ishara-indigo font-bold">{pauseDuration} ms</span>
              </div>
              <input
                type="range"
                min="200"
                max="2000"
                step="100"
                value={pauseDuration}
                onChange={(e) => setPauseDuration(Number(e.target.value))}
                className="w-full h-1.5 bg-ishara-border rounded-lg appearance-none cursor-pointer accent-ishara-indigo"
              />
            </div>
          </div>

          {/* Quick Preset Words Deck */}
          <div className="glass-card p-5 rounded-2xl">
            <h3 className="text-xs uppercase tracking-widest text-ishara-muted font-bold mb-3 flex items-center gap-1.5">
              <Sparkles size={12} /> ISL Gesture Presets
            </h3>
            
            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1">
              {PRESET_WORDS.map((w, idx) => (
                <button
                  key={idx}
                  onClick={() => triggerSignSequence(w.word)}
                  disabled={isAnimating}
                  className="w-full flex justify-between items-center p-2.5 rounded-xl border border-ishara-border/70 hover:border-ishara-indigo bg-white text-xs font-semibold hover:bg-ishara-indigo/5 text-ishara-ink transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-left"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-ishara-indigo">{w.word}</span>
                    <span className="text-[10px] text-ishara-muted font-normal">{w.guj}</span>
                  </div>
                  <span className="text-[10px] text-ishara-terracotta font-extrabold bg-ishara-terracotta/10 px-2.5 py-1 rounded-full">
                    Play Gesture
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
