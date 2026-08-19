import React, { forwardRef } from 'react';

export const IsharaGraphic = forwardRef((props, ref) => (
  <div ref={ref} {...props}>
    <svg  viewBox="0 0 1200 1200" width="100%" height="100%" fill="none" role="img" aria-labelledby="isharaHeroTitle isharaHeroDesc">
  <title id="isharaHeroTitle">ISHARA Human Sign Language Hero Illustration</title>
  <desc id="isharaHeroDesc">Editorial illustration of a character signing with detailed, anatomically proportioned hands, framed in warm accessibility tones.</desc>

  <defs>
    {/*  Skin Tone & Depth Gradients  */}
    <linearGradient id="skin-base" x1="20%" y1="0%" x2="80%" y2="100%">
      <stop offset="0%" stopColor="#F2C5A2"/>
      <stop offset="50%" stopColor="#E2A67E"/>
      <stop offset="100%" stopColor="#CA865C"/>
    </linearGradient>

    <linearGradient id="skin-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#B87348"/>
      <stop offset="100%" stopColor="#93532C"/>
    </linearGradient>

    <linearGradient id="skin-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#FFE3CD"/>
      <stop offset="100%" stopColor="#F2C5A2"/>
    </linearGradient>

    {/*  Attire Gradients (Deep Indigo with Terracotta & Saffron Accents)  */}
    <linearGradient id="tunic-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#3C3275"/>
      <stop offset="45%" stopColor="#30275E"/>
      <stop offset="100%" stopColor="#211A45"/>
    </linearGradient>

    <linearGradient id="tunic-lapel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#D97A5C"/>
      <stop offset="100%" stopColor="#B85D41"/>
    </linearGradient>

    <linearGradient id="hair-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#282220"/>
      <stop offset="60%" stopColor="#1A1716"/>
      <stop offset="100%" stopColor="#12100F"/>
    </linearGradient>

    <linearGradient id="ambient-soft-radial" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#FCFAF5" stopOpacity="0.8"/>
      <stop offset="60%" stopColor="#F7F3EA" stopOpacity="0.4"/>
      <stop offset="100%" stopColor="#F7F3EA" stopOpacity="0"/>
    </linearGradient>

    {/*  Common Stroke Profiles  */}
    <style dangerouslySetInnerHTML={{__html: `
      .skin-line { stroke: #93532C; strokeWidth: 1.5; strokeLinecap: round; strokeLinejoin: round; }
      .hair-line { stroke: #38302E; strokeWidth: 1.75; strokeLinecap: round; }
      .cloth-crease { stroke: #211A45; strokeWidth: 2; strokeLinecap: round; }
      .accent-line { strokeLinecap: round; strokeLinejoin: round; }
    `}} />
  </defs>

  {/*  ==========================================
       1. AMBIENT ATMOSPHERE & BACKDROP
       ==========================================  */}
  <g id="ambient">
    {/*  Gentle ambient aura centered behind the signing focal area  */}
    <circle id="ambient-glow" cx="820" cy="560" r="380" fill="url(#ambient-soft-radial)" />
    
    {/*  Architectural framing geometry  */}
    <g id="ambient-rings">
      <circle id="orbit-1" cx="800" cy="540" r="420" stroke="#E5DED2" strokeWidth="1.5" strokeDasharray="6 10" opacity="0.6" />
      <circle id="orbit-2" cx="800" cy="540" r="320" stroke="#E5DED2" strokeWidth="1.2" opacity="0.4" />
      <path id="accent-arc-teal" d="M 620 280 A 340 340 0 0 1 1060 480" stroke="#4D8B83" strokeWidth="2" strokeDasharray="10 14" opacity="0.5" />
    </g>

    {/*  Restrained Floating Resonance Accents  */}
    <g id="accent-1" transform="translate(1040, 320)">
      <path d="M 0 -14 L 3.5 -3.5 L 14 0 L 3.5 3.5 L 0 14 L -3.5 3.5 L -14 0 L -3.5 -3.5 Z" fill="#D99A28" />
    </g>
    <g id="accent-2" transform="translate(610, 260)">
      <circle cx="0" cy="0" r="6" fill="#C96F52" />
      <circle cx="0" cy="0" r="13" stroke="#C96F52" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6"/>
    </g>
    <g id="accent-3" transform="translate(1080, 740)">
      <circle cx="0" cy="0" r="5" fill="#4D8B83" opacity="0.7" />
    </g>
  </g>

  {/*  ==========================================
       2. CHARACTER ANATOMY & APPAREL
       ==========================================  */}
  <g id="character">

    {/*  TORSO & APPAREL  */}
    <g id="torso">
      {/*  Back of Collar / Underlayer  */}
      <path d="M 760 370 C 790 350, 850 350, 880 370 L 900 420 L 740 420 Z" fill="#211A45" />

      {/*  Main Torso / Contemporary Nehru-Collared Tunic  */}
      <path d="M 730 430 C 690 470, 640 560, 620 680 L 590 1200 L 1090 1200 L 1070 700 C 1040 560, 990 470, 950 430 Z" fill="url(#tunic-indigo)" />
      
      {/*  Right Chest / Shoulder Volume  */}
      <path d="M 910 430 C 970 470, 1040 560, 1060 700 L 980 1200 L 850 1200 L 870 560 Z" fill="#292050" opacity="0.5" />

      {/*  Terracotta Lapel & Center Placket  */}
      <path d="M 835 390 L 850 390 L 845 780 L 830 780 Z" fill="url(#tunic-lapel)" />
      <circle cx="838" cy="450" r="3" fill="#D99A28" />
      <circle cx="838" cy="510" r="3" fill="#D99A28" />
      <circle cx="838" cy="570" r="3" fill="#D99A28" />
      <circle cx="838" cy="630" r="3" fill="#D99A28" />

      {/*  Subtle Fabric Creases / Form Lines  */}
      <path d="M 720 540 C 750 570, 780 580, 825 590" className="cloth-crease" opacity="0.3" />
      <path d="M 940 550 C 910 580, 880 600, 850 610" className="cloth-crease" opacity="0.3" />
      <path d="M 680 730 C 710 750, 740 760, 780 760" className="cloth-crease" opacity="0.25" />
    </g>

    {/*  NECK  */}
    <g id="neck">
      <path d="M 780 320 L 780 410 C 780 430, 860 430, 860 410 L 860 320 Z" fill="url(#skin-base)" />
      {/*  Sternocleidomastoid & Throat Shadow  */}
      <path d="M 780 320 C 810 350, 825 380, 825 415 C 830 380, 845 350, 860 320 Z" fill="url(#skin-shadow)" opacity="0.45" />
      <path d="M 800 405 C 820 415, 840 415, 850 405" stroke="#93532C" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
    </g>

    {/*  HEAD & FACIAL STRUCTURE  */}
    <g id="head">
      {/*  Jaw & Head Base  */}
      <g id="face">
        {/*  Base Cranium & Cheeks  */}
        <path d="M 750 220 C 750 140, 880 140, 880 220 C 880 280, 860 340, 815 350 C 770 340, 750 280, 750 220 Z" fill="url(#skin-base)" />
        
        {/*  Subtle Cheekbone Shadow (Editorial 3/4 plane)  */}
        <path d="M 870 210 C 870 270, 850 320, 815 348 C 840 330, 865 280, 865 210 Z" fill="url(#skin-shadow)" opacity="0.3" />

        {/*  Ears  */}
        <path d="M 748 225 C 740 225, 735 245, 742 260 C 746 270, 752 270, 752 260 Z" fill="url(#skin-base)" />
        <path d="M 746 235 C 742 242, 744 252, 748 255" className="skin-line" opacity="0.6" />

        {/*  Editorial Facial Features (Serene, intentional, warm)  */}
        {/*  Eyebrows  */}
        <path d="M 768 205 C 780 198, 796 200, 804 205" stroke="#1A1716" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 826 205 C 834 200, 850 198, 862 205" stroke="#1A1716" strokeWidth="2.5" strokeLinecap="round" />

        {/*  Eyes (Attentive, softly closed/downward gaze of connection)  */}
        <path d="M 772 220 C 780 226, 794 226, 802 220" stroke="#1A1716" strokeWidth="2" strokeLinecap="round" />
        <path d="M 776 221 C 782 224, 792 224, 798 221" stroke="#93532C" strokeWidth="1.2" strokeLinecap="round" />

        <path d="M 828 220 C 836 226, 850 226, 858 220" stroke="#1A1716" strokeWidth="2" strokeLinecap="round" />
        <path d="M 832 221 C 838 224, 848 224, 854 221" stroke="#93532C" strokeWidth="1.2" strokeLinecap="round" />

        {/*  Nose Contour  */}
        <path d="M 815 208 L 812 248 C 810 254, 818 258, 824 254" stroke="#93532C" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

        {/*  Lips (Calm, empathetic expression)  */}
        <path d="M 798 288 C 808 284, 822 284, 832 288" stroke="#B85D41" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 804 292 C 812 296, 818 296, 826 292" stroke="#93532C" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      </g>

      {/*  Hair (Structured, modern, refined editorial silhouette)  */}
      <g id="hair">
        <path d="M 745 220 C 740 140, 790 90, 850 95 C 890 98, 900 135, 895 170 C 890 150, 875 130, 840 130 C 785 130, 760 170, 755 225 Z" fill="url(#hair-gradient)" />
        <path d="M 748 180 C 770 140, 820 120, 865 135" className="hair-line" opacity="0.3" />
        <path d="M 755 150 C 790 120, 840 115, 880 140" className="hair-line" opacity="0.3" />
      </g>
    </g>
  </g>

  {/*  ==========================================
       3. LEFT ARM & HAND (LOWER SIGNING PLANE)
       Position: Extended at lower-chest, palm receptive
       ==========================================  */}
  <g id="left-arm">
    {/*  Forearm Sleeve & Under-arm structure  */}
    <path d="M 640 680 C 600 720, 560 780, 530 840 L 590 890 C 630 830, 680 770, 715 720 Z" fill="url(#tunic-indigo)" />
    {/*  Tunic Cuff  */}
    <path d="M 525 835 L 595 885 L 585 905 L 515 855 Z" fill="#211A45" />

    {/*  Forearm / Wrist Flesh  */}
    <path d="M 545 830 L 510 880 C 500 895, 510 915, 530 920 L 570 870 Z" fill="url(#skin-base)" />
    {/*  Wrist Tendon Crease  */}
    <path d="M 525 875 C 535 885, 545 890, 560 885" className="skin-line" opacity="0.4" />
  </g>

  {/*  LEFT HAND (Independently Targetable Phalanges & Palm)  */}
  <g id="left-hand">
    {/*  Palm Matrix & Base Pad  */}
    <g id="left-palm">
      {/*  Thenar Eminence (Thumb muscle base)  */}
      <path d="M 490 890 C 470 910, 480 945, 510 955 C 535 960, 555 940, 550 915 C 545 895, 515 880, 490 890 Z" fill="url(#skin-base)" />
      {/*  Mid-Palm Hollow Shadow  */}
      <path d="M 485 895 C 460 920, 455 950, 475 970 C 495 990, 530 985, 540 965 C 520 955, 500 930, 485 895 Z" fill="url(#skin-shadow)" opacity="0.35" />
      {/*  Palm Creases (Life/Head/Heart line abstractions)  */}
      <path d="M 480 935 C 495 945, 515 945, 530 935" className="skin-line" opacity="0.45" />
      <path d="M 470 955 C 485 965, 505 965, 520 958" className="skin-line" opacity="0.4" />
    </g>

    {/*  Little Finger (Digit V)  */}
    <g id="left-little">
      {/*  Proximal & Intermediate Phalanges  */}
      <path d="M 440 980 L 390 1010 C 380 1016, 375 1030, 382 1040 C 390 1048, 402 1048, 412 1040 L 460 995 Z" fill="url(#skin-base)" />
      <path d="M 440 980 L 390 1010 C 380 1016, 375 1030, 382 1040 L 395 1025 L 445 990 Z" fill="url(#skin-shadow)" opacity="0.3" />
      {/*  Joint Crease  */}
      <path d="M 405 1018 C 410 1025, 418 1028, 424 1022" className="skin-line" opacity="0.5" />
    </g>

    {/*  Ring Finger (Digit IV)  */}
    <g id="left-ring">
      <path d="M 430 965 L 365 995 C 352 1001, 348 1016, 355 1027 C 363 1036, 378 1037, 388 1028 L 452 980 Z" fill="url(#skin-base)" />
      <path d="M 430 965 L 365 995 C 352 1001, 348 1016, 355 1027 L 370 1012 L 438 972 Z" fill="url(#skin-shadow)" opacity="0.25" />
      {/*  Joint Creases & Nail Outline  */}
      <path d="M 380 1002 C 386 1010, 395 1012, 402 1006" className="skin-line" opacity="0.5" />
      <path d="M 360 1020 C 365 1024, 372 1022, 374 1017" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.7" />
    </g>

    {/*  Middle Finger (Digit III - Spatial Pivot)  */}
    <g id="left-middle">
      <path d="M 425 940 L 340 965 C 326 970, 320 985, 326 997 C 334 1008, 349 1010, 361 1002 L 445 955 Z" fill="url(#skin-base)" />
      {/*  Upper Highlight Plane  */}
      <path d="M 425 940 L 340 965 C 326 970, 320 985, 326 997 L 342 978 L 430 948 Z" fill="url(#skin-highlight)" opacity="0.6" />
      {/*  Knuckle & Phalange Creases  */}
      <path d="M 360 972 C 366 980, 375 982, 382 976" className="skin-line" opacity="0.5" />
      <path d="M 395 960 C 401 968, 410 970, 418 964" className="skin-line" opacity="0.5" />
    </g>

    {/*  Index Finger (Digit II - Communicative Horizon)  */}
    <g id="left-index">
      <path d="M 435 915 L 345 930 C 330 932, 322 946, 327 958 C 333 969, 348 972, 362 966 L 455 930 Z" fill="url(#skin-base)" />
      {/*  Light Reflection Edge  */}
      <path d="M 435 915 L 345 930 C 330 932, 322 946, 327 958 L 345 940 L 442 920 Z" fill="url(#skin-highlight)" opacity="0.8" />
      {/*  Articular Creases  */}
      <path d="M 362 938 C 367 946, 376 948, 384 942" className="skin-line" opacity="0.6" />
      <path d="M 400 930 C 405 938, 414 940, 422 934" className="skin-line" opacity="0.6" />
      <path d="M 334 946 C 338 950, 345 948, 348 943" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.8" />
    </g>

    {/*  Thumb (Digit I - Anatomical Opposition)  */}
    <g id="left-thumb">
      {/*  Metacarpal to Distal Arch  */}
      <path d="M 495 880 C 480 850, 445 830, 425 840 C 410 848, 412 865, 428 878 L 475 910 Z" fill="url(#skin-base)" />
      {/*  Volar Pad Shadow  */}
      <path d="M 495 880 C 480 850, 445 830, 425 840 L 438 858 C 455 850, 475 870, 485 892 Z" fill="url(#skin-shadow)" opacity="0.3" />
      {/*  Thumb Joint Crease & Nail Highlight  */}
      <path d="M 442 850 C 448 858, 456 860, 462 854" className="skin-line" opacity="0.6" />
      <path d="M 420 846 C 423 852, 430 854, 434 849" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.8" />
    </g>
  </g>

  {/*  ==========================================
       4. RIGHT ARM & HAND (UPPER EXPRESSIVE SIGN)
       Position: Elevated at mid-chest/throat, active gesture
       ==========================================  */}
  <g id="right-arm">
    {/*  Upper Arm & Forearm Sleeve  */}
    <path d="M 980 620 C 950 680, 890 740, 800 760 L 760 690 C 820 675, 870 630, 910 570 Z" fill="url(#tunic-indigo)" />
    {/*  Tunic Cuff  */}
    <path d="M 795 765 L 755 695 L 740 705 L 775 780 Z" fill="#211A45" />

    {/*  Exposed Wrist / Pronator Anatomy  */}
    <path d="M 770 735 L 730 705 C 715 695, 695 705, 690 722 L 735 765 Z" fill="url(#skin-base)" />
    <path d="M 735 725 C 725 735, 720 745, 725 758" className="skin-line" opacity="0.4" />
  </g>

  {/*  RIGHT HAND (Primary Expressive Communicator)  */}
  <g id="right-hand">
    {/*  Dorsal / Palmar Matrix Base  */}
    <g id="right-palm">
      {/*  Main Palm Mass  */}
      <path d="M 725 690 C 700 660, 650 650, 615 675 L 590 720 C 570 755, 590 795, 630 805 C 670 815, 715 785, 735 745 Z" fill="url(#skin-base)" />
      {/*  Planar Shadow (Medial border)  */}
      <path d="M 725 690 C 700 660, 650 650, 615 675 L 635 700 C 660 680, 695 690, 715 720 Z" fill="url(#skin-shadow)" opacity="0.3" />
      {/*  Anatomical Knuckle Dimples  */}
      <circle cx="615" cy="690" r="3" fill="#93532C" opacity="0.4" />
      <circle cx="638" cy="680" r="3" fill="#93532C" opacity="0.4" />
      <circle cx="665" cy="675" r="3" fill="#93532C" opacity="0.4" />
      <circle cx="692" cy="678" r="3" fill="#93532C" opacity="0.4" />
    </g>

    {/*  Little Finger (Digit V)  */}
    <g id="right-little">
      <path d="M 700 675 L 730 595 C 736 580, 750 575, 762 582 C 772 590, 772 605, 764 618 L 728 695 Z" fill="url(#skin-base)" />
      <path d="M 700 675 L 730 595 C 736 580, 750 575, 762 582 L 750 600 L 720 685 Z" fill="url(#skin-shadow)" opacity="0.25" />
      <path d="M 734 615 C 742 618, 748 625, 744 632" className="skin-line" opacity="0.5" />
    </g>

    {/*  Ring Finger (Digit IV)  */}
    <g id="right-ring">
      <path d="M 670 665 L 685 570 C 688 555, 702 546, 716 550 C 728 555, 734 570, 728 585 L 698 675 Z" fill="url(#skin-base)" />
      <path d="M 670 665 L 685 570 C 688 555, 702 546, 716 550 L 706 572 L 688 670 Z" fill="url(#skin-shadow)" opacity="0.25" />
      <path d="M 692 585 C 700 588, 708 594, 704 602" className="skin-line" opacity="0.5" />
    </g>

    {/*  Middle Finger (Digit III - Ascending Vector)  */}
    <g id="right-middle">
      <path d="M 640 665 L 635 550 C 634 532, 648 522, 662 524 C 676 526, 684 540, 682 556 L 665 665 Z" fill="url(#skin-base)" />
      {/*  Highlighting on dorsal ridge  */}
      <path d="M 640 665 L 635 550 C 634 532, 648 522, 662 524 L 658 548 L 650 665 Z" fill="url(#skin-highlight)" opacity="0.75" />
      {/*  Interphalangeal Joints  */}
      <path d="M 642 570 C 650 572, 658 572, 664 568" className="skin-line" opacity="0.5" />
      <path d="M 644 610 C 652 612, 660 612, 666 608" className="skin-line" opacity="0.5" />
      <path d="M 650 534 C 655 532, 660 535, 661 540" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.8" />
    </g>

    {/*  Index Finger (Digit II - Primary Communicative Extension)  */}
    <g id="right-index">
      <path d="M 615 675 L 580 565 C 574 548, 586 535, 600 532 C 615 530, 628 542, 632 558 L 642 670 Z" fill="url(#skin-base)" />
      {/*  Light crest edge  */}
      <path d="M 615 675 L 580 565 C 574 548, 586 535, 600 532 L 602 554 L 628 668 Z" fill="url(#skin-highlight)" opacity="0.85" />
      {/*  Articulation lines & Nail Highlight  */}
      <path d="M 590 580 C 598 584, 606 584, 612 580" className="skin-line" opacity="0.6" />
      <path d="M 600 620 C 608 624, 616 624, 622 620" className="skin-line" opacity="0.6" />
      <path d="M 588 545 C 594 542, 600 546, 601 552" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.8" />
    </g>

    {/*  Thumb (Digit I - Gracefully Extended in Open Dialogue)  */}
    <g id="right-thumb">
      <path d="M 600 740 C 570 730, 520 700, 510 680 C 500 662, 515 650, 530 655 C 550 662, 580 700, 610 715 Z" fill="url(#skin-base)" />
      <path d="M 600 740 C 570 730, 520 700, 510 680 L 525 670 C 542 682, 570 712, 595 725 Z" fill="url(#skin-highlight)" opacity="0.7" />
      {/*  Thumb Knuckle Line  */}
      <path d="M 532 672 C 538 678, 545 680, 550 674" className="skin-line" opacity="0.6" />
      <path d="M 516 664 C 520 662, 526 665, 527 670" stroke="#FFE3CD" strokeWidth="1.2" opacity="0.8" />
    </g>
  </g>

  {/*  ==========================================
       5. GESTURAL MOTION TRAILS & RESONANCE
       ==========================================  */}
  <g id="gesture-motion">
    {/*  Motion Trail 1: Ascending Golden Arc from Right Hand  */}
    <path id="motion-trail-1" className="accent-line" d="M 560 520 C 530 460, 580 390, 650 370" stroke="#D99A28" strokeWidth="2.5" strokeDasharray="200" strokeDashoffset="0" opacity="0.85" />
    
    {/*  Motion Trail 2: Harmonizing Terracotta Bridge between Gestures  */}
    <path id="motion-trail-2" className="accent-line" d="M 480 820 C 440 760, 450 680, 500 620" stroke="#C96F52" strokeWidth="2.5" strokeDasharray="220" strokeDashoffset="0" opacity="0.8" />

    {/*  Motion Trail 3: Grounding Muted Teal Flow at Base  */}
    <path id="motion-trail-3" className="accent-line" d="M 330 980 C 290 940, 300 870, 360 840" stroke="#4D8B83" strokeWidth="2" strokeDasharray="180" strokeDashoffset="0" opacity="0.75" />

    {/*  Micro Energy Sparkles  */}
    <circle id="gesture-spark-1" cx="665" cy="365" r="3.5" fill="#D99A28" />
    <circle id="gesture-spark-2" cx="495" cy="610" r="3" fill="#C96F52" />
    <circle id="gesture-spark-3" cx="370" cy="835" r="3.5" fill="#4D8B83" />
  </g>
</svg>

  </div>
));
