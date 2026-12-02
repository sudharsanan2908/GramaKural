import type { Language } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    appName: string;
    appTagline: string;
    alwaysLightBadge: string;
    switchRole: string;
    logout: string;
    selectVillage: string;
    notifications: string;
    markAllRead: string;
    noNotifications: string;

    // Login
    loginHeading: string;
    loginSubheading: string;
    chooseRole: string;
    roles: {
      villager: { title: string; desc: string };
      official: { title: string; desc: string };
      nodal: { title: string; desc: string };
      worker: { title: string; desc: string };
    };
    enterNameOrId: string;
    enterPin: string;
    signInBtn: string;
    quickDemoNote: string;
    tabSignIn: string;
    tabNewRegistration: string;
    fullNameLabel: string;
    mobileOrIdLabel: string;
    tradeOrRoleLabel: string;
    createPinLabel: string;
    confirmPinLabel: string;
    registerAndEnterBtn: string;
    fillAllFieldsMsg: string;
    pinMismatchMsg: string;
    duplicateIdMsg: string;
    invalidLoginMsg: string;
    demoFillBtn: string;
    newUserPrompt: string;
    authMethodLabel: string;
    methodPin: string;
    methodPassword: string;
    methodOtp: string;
    enterPasswordLabel: string;
    createPasswordLabel: string;
    sendOtpBtn: string;
    resendOtpBtn: string;
    enterOtpLabel: string;
    demoOtpBanner: string;
    invalidOtpMsg: string;
    wardLabel: string;
    habitationLabel: string;
    districtLabel: string;
    blockLabel: string;
    idProofLabel: string;
    villageLockedHint: string;
    backBtn: string;
    phoneNumberLabel: string;
    signupCategoryHeading: string;
    peoplesLoginTitle: string;
    officialsLoginTitle: string;
    optAsWorkerLabel: string;
    villaWorkerCombinedTitle: string;
    switchToWorkerView: string;
    switchToVillagerView: string;
    pendingPresidentTitle: string;
    pendingPresidentDesc: string;
    simulatePresidentApproveBtn: string;
    pendingApprovalLoginMsg: string;
    stateLabel: string;
    panchayatLevelLabel: string;
    zillaParishadLabel: string;
    blockPanchayatLabel: string;
    villagePanchayatLabel: string;

    // Common metrics & labels
    paiScore: string;
    paiOutOf100: string;
    villageFunds: string;
    allocated: string;
    spent: string;
    remaining: string;
    priority: string;
    stars: string;
    assignedWorker: string;
    unassignedLabel: string;
    sabhaSource: string;
    statusLabels: {
      unassigned: string;
      in_progress: string;
      awaiting_verification: string;
      verified_done: string;
      rework_required: string;
      rolled_over: string;
    };

    // Tabs & Sections - Villager
    tabOverview: string;
    tabResolutions: string;
    tabVoteWork: string;
    nextGramSabha: string;
    venue: string;
    dateAndTime: string;
    tomorrowPaiAlertTitle: string;
    lackingAreaLabel: string;
    upcomingSabhaWhereabouts: string;
    issuePlaceholder: string;
    selectPaiTheme: string;
    submitComplaintBtn: string;
    complaintSavedMsg: string;
    paiBreakdownTitle: string;
    lackingBadge: string;
    onTrackBadge: string;

    // Voting & Honest Rating
    voteSectionTitle: string;
    voteSectionDesc: string;
    yourRating: string;
    optionalNote: string;
    submitVoteBtn: string;
    alreadyVoted: string;
    peopleScore: string;
    aiScore: string;
    honestRating: string;
    passThresholdNote: string;
    verdictPass: string;
    verdictFail: string;
    viewPhotosBtn: string;

    // Photos
    geotagPhotosTitle: string;
    stageBefore: string;
    stageUnderWorking: string;
    stageAfter: string;
    geofenceVerified: string;
    geofenceOutside: string;
    photoMissing: string;

    // Official Portal
    tabFundsAndAssign: string;
    tabSabhaPush: string;
    tabWorkAudit: string;
    tabSabhaSaarImport: string;
    allocateFundTitle: string;
    allocateAmountLabel: string;
    assignWorkerLabel: string;
    saveAllocationBtn: string;
    pushSabhaTitle: string;
    sabhaDateLabel: string;
    sabhaTimeLabel: string;
    sabhaVenueLabel: string;
    lackingPaiFocusLabel: string;
    manualNoticeLabel: string;
    markTomorrowLabel: string;
    pushNoticeBtn: string;
    noticePushedMsg: string;
    rolloverPackTitle: string;
    rolloverLimitNote: string;
    addToRolloverBtn: string;
    removeFromRolloverBtn: string;
    markDoneBtn: string;
    sendReworkBtn: string;
    sabhaSaarTitle: string;
    sabhaSaarDesc: string;
    loadSampleMomBtn: string;
    extractResolutionsBtn: string;
    extractedSuccessMsg: string;

    // Nodal Officer Portal
    nodalHeading: string;
    nodalSubheading: string;
    totalVillages: string;
    avgPaiScore: string;
    totalFundsDisbursed: string;
    reworkAndRollovers: string;
    villageColumn: string;
    fundsUtilizedColumn: string;
    rolloverPackColumn: string;
    inspectVillageBtn: string;
    closeBtn: string;

    // Worker Portal
    workerHeading: string;
    workerSubheading: string;
    noAssignedTasks: string;
    uploadFromDevice: string;
    captureGeotagSample: string;
    submitWorkForReviewBtn: string;
    all3PhotosRequired: string;
    submittedForReviewMsg: string;

    // Official Portals Bar
    officialPortalsHeading: string;
    officialPortalsDesc: string;
  }
> = {
  en: {
    appName: 'Grama Kural',
    appTagline: 'Village Voice · Sabha Saar Resolution & PAI Tracker',
    alwaysLightBadge: 'Daylight View',
    switchRole: 'Switch Role',
    logout: 'Sign Out',
    selectVillage: 'Village',
    notifications: 'Alerts',
    markAllRead: 'Mark all read',
    noNotifications: 'No new alerts right now.',

    loginHeading: 'Welcome to Grama Kural',
    loginSubheading: 'Simple, transparent tracking of Gram Sabha resolutions, funds, and village works.',
    chooseRole: 'Tap your role to enter',
    roles: {
      villager: {
        title: 'Villager',
        desc: 'Check PAI score, village funds, Gram Sabha alerts & vote on completed works.',
      },
      official: {
        title: 'Panchayat Officer',
        desc: 'Allocate funds, push Gram Sabha notices, import Sabha Saar MoM & audit works.',
      },
      nodal: {
        title: 'Govt. Nodal Officer',
        desc: 'Oversee PAI scores, fund utilization & honest ratings across multiple villages.',
      },
      worker: {
        title: 'Field Worker',
        desc: 'View assigned resolutions and upload 3 geotagged photos (Before, Working, After).',
      },
    },
    enterNameOrId: 'Your Name or Mobile / Staff ID',
    enterPin: '4-Digit PIN (Demo: 1234)',
    signInBtn: 'Sign In to Portal',
    quickDemoNote: 'Sign in with a registered ID & PIN, or use New Registration to create an account.',
    tabSignIn: 'Sign In',
    tabNewRegistration: 'New Registration',
    fullNameLabel: 'Full Name',
    mobileOrIdLabel: 'Mobile Number or Staff ID',
    tradeOrRoleLabel: 'Work Trade / Designation',
    createPinLabel: 'Create 4-Digit PIN',
    confirmPinLabel: 'Confirm PIN',
    registerAndEnterBtn: 'Register & Enter Portal',
    fillAllFieldsMsg: 'Please fill in your name, mobile/ID, and a 4-digit PIN.',
    pinMismatchMsg: 'PIN and Confirm PIN do not match.',
    duplicateIdMsg: 'This mobile number or ID is already registered for this role. Please Sign In.',
    invalidLoginMsg: 'Invalid ID, PIN, or Password for the selected role.',
    demoFillBtn: 'Fill Demo Credentials',
    newUserPrompt: 'First time here? Switch to New Registration above.',
    authMethodLabel: 'Choose Sign-In Method',
    methodPin: 'PIN',
    methodPassword: 'Password',
    methodOtp: 'OTP',
    enterPasswordLabel: 'Password (Demo: grama@123)',
    createPasswordLabel: 'Password (Optional)',
    sendOtpBtn: 'Send Demo OTP',
    resendOtpBtn: 'Resend OTP',
    enterOtpLabel: 'Enter 6-Digit OTP',
    demoOtpBanner: 'Demo SMS OTP for your login:',
    invalidOtpMsg: 'Please send and enter the matching 6-digit Demo OTP.',
    wardLabel: 'Ward Number',
    habitationLabel: 'Street / Habitation Name',
    districtLabel: 'District',
    blockLabel: 'Block / Taluk',
    idProofLabel: 'Voter / Aadhaar Last 4 Digits',
    villageLockedHint: 'Your account can only view and vote for your registered Gram Panchayat.',
    backBtn: 'Back',
    phoneNumberLabel: 'Phone Number (Unique ID)',
    signupCategoryHeading: 'Choose Registration Type',
    peoplesLoginTitle: "People's Login (Villagers & Workers)",
    officialsLoginTitle: "Panchayat Officer's Registration",
    optAsWorkerLabel: 'Also opt in as a Village Field Worker (receive work assignments)',
    villaWorkerCombinedTitle: 'Villager & Field Worker',
    switchToWorkerView: 'Switch to Field Worker Tasks',
    switchToVillagerView: 'Switch to Villager Portal',
    pendingPresidentTitle: 'Awaiting Village President Acceptance',
    pendingPresidentDesc:
      "Your Panchayat Officer registration requires acceptance from the Village President of your Gram Panchayat before entering the next phase.",
    simulatePresidentApproveBtn: 'Demo: Village President Approve & Enter',
    pendingApprovalLoginMsg:
      'Your Panchayat Officer account is awaiting Village President acceptance.',
    stateLabel: 'State *',
    panchayatLevelLabel: 'Panchayat Level *',
    zillaParishadLabel: 'Zilla Parishad *',
    blockPanchayatLabel: 'Block Panchayat *',
    villagePanchayatLabel: 'Village Panchayat *',

    paiScore: 'Village PAI Score',
    paiOutOf100: 'out of 100',
    villageFunds: 'Village Funds Received',
    allocated: 'Allocated',
    spent: 'Spent',
    remaining: 'Remaining',
    priority: 'Priority',
    stars: 'Stars',
    assignedWorker: 'Assigned Worker',
    unassignedLabel: 'Open — Awaiting Worker Assignment',
    sabhaSource: 'Source',
    statusLabels: {
      unassigned: 'Unassigned',
      in_progress: 'Work in Progress',
      awaiting_verification: 'Ready for Villager Vote',
      verified_done: 'Verified Done',
      rework_required: 'Sent for Re-work',
      rolled_over: 'Rolled Over to Next Sabha',
    },

    tabOverview: 'Village Overview',
    tabResolutions: 'Resolutions & Funds',
    tabVoteWork: 'Vote on Works',
    nextGramSabha: 'Next Gram Sabha Meeting',
    venue: 'Where',
    dateAndTime: 'When',
    tomorrowPaiAlertTitle: 'Pre-Sabha Alert: Lacking PAI Area (Raise Complaints Here)',
    lackingAreaLabel: 'Lacking Indicator',
    upcomingSabhaWhereabouts: 'Upcoming Gram Sabha Whereabouts',
    issuePlaceholder: 'Describe the problem in simple words (e.g., Handpump broken near Ward 3)...',
    selectPaiTheme: 'Related PAI Area',
    submitComplaintBtn: 'Send to Gram Sabha List',
    complaintSavedMsg: 'Your issue has been recorded for the Gram Sabha agenda.',
    paiBreakdownTitle: 'Panchayat Advancement Index (PAI) Breakdown',
    lackingBadge: 'Needs Attention',
    onTrackBadge: 'On Track',

    voteSectionTitle: 'Rate Completed Village Works',
    voteSectionDesc:
      'Works scoring 50% or higher by villagers and verified by AI photo comparison are marked Done.',
    yourRating: 'Tap Stars to Rate',
    optionalNote: 'Short comment (optional)',
    submitVoteBtn: 'Submit My Vote',
    alreadyVoted: 'Thank you! Your vote is counted.',
    peopleScore: "People's Score",
    aiScore: 'AI Photo Score',
    honestRating: 'Honest Rating',
    passThresholdNote: 'Pass rule: ≥ 50% People + AI alignment',
    verdictPass: 'Honest Rating Passed (≥ 50%)',
    verdictFail: 'Needs Re-work / Alteration (< 50%)',
    viewPhotosBtn: 'Inspect 3 Geotagged Photos',

    geotagPhotosTitle: '3-Stage Geotagged Site Photos',
    stageBefore: '1. Before Work',
    stageUnderWorking: '2. Under Working',
    stageAfter: '3. After Completion',
    geofenceVerified: 'Village GPS Verified',
    geofenceOutside: 'GPS Outside Village',
    photoMissing: 'Photo not uploaded yet',

    tabFundsAndAssign: 'Funds & Assignments',
    tabSabhaPush: 'Push Sabha Notice',
    tabWorkAudit: 'Audit & Rollover Pack',
    tabSabhaSaarImport: 'Sabha Saar MoM',
    allocateFundTitle: 'Allocate Funds & Assign Worker',
    allocateAmountLabel: 'Allocated Amount (₹)',
    assignWorkerLabel: 'Assign Field Worker',
    saveAllocationBtn: 'Update Fund & Worker',
    pushSabhaTitle: 'Manual Push: Gram Sabha Whereabouts & PAI Alert',
    sabhaDateLabel: 'Meeting Date',
    sabhaTimeLabel: 'Meeting Time',
    sabhaVenueLabel: 'Meeting Place / Venue',
    lackingPaiFocusLabel: 'Lacking PAI Score Focus',
    manualNoticeLabel: 'Message to Villagers',
    markTomorrowLabel: 'Send as "1 Day Before" Urgent PAI Alert',
    pushNoticeBtn: 'Push Notification to All Villagers',
    noticePushedMsg: 'Gram Sabha notice pushed to all villagers.',
    rolloverPackTitle: 'Next Gram Sabha Rollover Pack',
    rolloverLimitNote: 'Maximum 5 high-priority unfinished resolutions can be carried forward.',
    addToRolloverBtn: 'Carry Forward (Rollover)',
    removeFromRolloverBtn: 'Remove from Rollover',
    markDoneBtn: 'Approve as Done',
    sendReworkBtn: 'Send Back for Re-work',
    sabhaSaarTitle: 'Extract Resolutions from Sabha Saar MoM',
    sabhaSaarDesc:
      'Paste Minutes of Meeting text from Sabha Saar portal. Grama Kural extracts resolutions and assigns priority stars.',
    loadSampleMomBtn: 'Load Sample Sabha Saar MoM',
    extractResolutionsBtn: 'Extract & Star-Classify',
    extractedSuccessMsg: 'New resolutions extracted and added to the tracker.',

    nodalHeading: 'Government Nodal Officer — Multi-Village Oversight',
    nodalSubheading: 'Monitor PAI scores, funds, geotagged audits & rollover packs across all Gram Panchayats.',
    totalVillages: 'Villages Monitored',
    avgPaiScore: 'Average PAI Score',
    totalFundsDisbursed: 'Total Funds Tracked',
    reworkAndRollovers: 'Re-work / Rollovers',
    villageColumn: 'Gram Panchayat',
    fundsUtilizedColumn: 'Funds Utilized',
    rolloverPackColumn: 'Rollover Pack',
    inspectVillageBtn: 'Inspect Village',
    closeBtn: 'Close',

    workerHeading: 'Field Worker — My Assigned Resolutions',
    workerSubheading: 'Upload 3 geotagged site photos (Before, Under Working, After) inside the village boundary.',
    noAssignedTasks: 'No resolutions are currently assigned to you.',
    uploadFromDevice: 'Upload Photo',
    captureGeotagSample: 'Capture GPS Site Photo',
    submitWorkForReviewBtn: 'Submit Completed Work to Villagers & AI',
    all3PhotosRequired: 'Upload all 3 geotagged photos before submitting for completion.',
    submittedForReviewMsg: 'Submitted! Villagers have been notified to vote.',

    officialPortalsHeading: 'Official Panchayat Portals & Links',
    officialPortalsDesc: 'Direct access to national and state Gram Panchayat platforms',
  },

  ta: {
    appName: 'கிராம குரல்',
    appTagline: 'கிராம சபை தீர்மானம் & PAI கண்காணிப்பு தளம்',
    alwaysLightBadge: 'பகல் வெளிச்ச தோற்றம்',
    switchRole: 'பங்கை மாற்று',
    logout: 'வெளியேறு',
    selectVillage: 'கிராமம்',
    notifications: 'அறிவிப்புகள்',
    markAllRead: 'அனைத்தும் படித்ததாக குறி',
    noNotifications: 'புதிய அறிவிப்புகள் இல்லை.',

    loginHeading: 'கிராம குரலுக்கு வரவேற்கிறோம்',
    loginSubheading: 'கிராம சபை தீர்மானங்கள், நிதி மற்றும் பணிகளை எளிதாகப் பின்தொடரலாம்.',
    chooseRole: 'உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்',
    roles: {
      villager: {
        title: 'கிராம மக்கள்',
        desc: 'PAI மதிப்பெண், கிராம நிதி, சபை அறிவிப்புகள் மற்றும் பணிகளுக்கு வாக்களிக்கவும்.',
      },
      official: {
        title: 'பஞ்சாயத்து அதிகாரி',
        desc: 'நிதி ஒதுக்கீடு, சபை அறிவிப்பு, சபா சார் அறிக்கை மற்றும் பணி ஆய்வு.',
      },
      nodal: {
        title: 'அரசு நோடல் அதிகாரி',
        desc: 'பல கிராமங்களின் PAI மதிப்பெண், நிதி மற்றும் நேர்மையான மதிப்பீட்டை கண்காணிக்கவும்.',
      },
      worker: {
        title: 'களப் பணியாளர்',
        desc: 'ஒதுக்கப்பட்ட பணிகளுக்கு 3 ஜியோடேக் புகைப்படங்களை (முன்பு, நடக்கும்போது, பின்பு) பதிவேற்றவும்.',
      },
    },
    enterNameOrId: 'உங்கள் பெயர் அல்லது கைபேசி / பணியாளர் எண்',
    enterPin: '4 இலக்க PIN (மாதிரி: 1234)',
    signInBtn: 'உள்நுழைக',
    quickDemoNote: 'பதிவு செய்த எண் & PIN கொண்டு உள்நுழையவும், அல்லது புதிய பதிவு செய்யவும்.',
    tabSignIn: 'உள்நுழைவு (Sign In)',
    tabNewRegistration: 'புதிய பதிவு (Register)',
    fullNameLabel: 'முழுப் பெயர்',
    mobileOrIdLabel: 'கைபேசி எண் அல்லது பணியாளர் எண்',
    tradeOrRoleLabel: 'பணி வகை / பதவி',
    createPinLabel: 'புதிய 4 இலக்க PIN',
    confirmPinLabel: 'PIN உறுதிப்படுத்தல்',
    registerAndEnterBtn: 'பதிவு செய்து உள்ளே செல்',
    fillAllFieldsMsg: 'பெயர், கைபேசி எண் மற்றும் 4 இலக்க PIN உள்ளிடவும்.',
    pinMismatchMsg: 'PIN இரண்டும் பொருந்தவில்லை.',
    duplicateIdMsg: 'இந்த எண் ஏற்கனவே பதிவு செய்யப்பட்டுள்ளது. உள்நுழையவும்.',
    invalidLoginMsg: 'தவறான எண், PIN அல்லது கடவுச்சொல்.',
    demoFillBtn: 'மாதிரி விவரம் நிரப்பு',
    newUserPrompt: 'புதிய பயனரா? மேலே "புதிய பதிவு" என்பதைத் தேர்ந்தெடுக்கவும்.',
    authMethodLabel: 'உள்நுழைவு முறையைத் தேர்ந்தெடுக்கவும்',
    methodPin: 'PIN',
    methodPassword: 'கடவுச்சொல்',
    methodOtp: 'OTP',
    enterPasswordLabel: 'கடவுச்சொல் (மாதிரி: grama@123)',
    createPasswordLabel: 'கடவுச்சொல் (விருப்பம்)',
    sendOtpBtn: 'மாதிரி OTP அனுப்பு',
    resendOtpBtn: 'மீண்டும் OTP அனுப்பு',
    enterOtpLabel: '6 இலக்க OTP உள்ளிடவும்',
    demoOtpBanner: 'உங்கள் மாதிரி SMS OTP:',
    invalidOtpMsg: 'சரியான 6 இலக்க மாதிரி OTP-ஐ உள்ளிடவும்.',
    wardLabel: 'வார்டு எண்',
    habitationLabel: 'தெரு / குடியிருப்பு பெயர்',
    districtLabel: 'மாவட்டம்',
    blockLabel: 'வட்டாரம்',
    idProofLabel: 'வாக்காளர் / ஆதார் கடைசி 4 இலக்கம்',
    villageLockedHint: 'நீங்கள் பதிவு செய்த கிராம பஞ்சாயத்து தகவல்களை மட்டுமே பார்க்க முடியும்.',
    backBtn: 'பின்செல்',
    phoneNumberLabel: 'கைபேசி எண் (தனிப்பட்ட அடையாள எண்)',
    signupCategoryHeading: 'பதிவு வகையைத் தேர்ந்தெடுக்கவும்',
    peoplesLoginTitle: 'மக்கள் உள்நுழைவு (கிராம மக்கள் & பணியாளர்கள்)',
    officialsLoginTitle: 'பஞ்சாயத்து அதிகாரி பதிவு',
    optAsWorkerLabel: 'கிராம களப் பணியாளராகவும் சேர விரும்புகிறேன் (பணிகள் ஒதுக்கப்பட)',
    villaWorkerCombinedTitle: 'கிராம மக்கள் & களப் பணியாளர்',
    switchToWorkerView: 'களப் பணியாளர் பணிகளுக்கு மாறு',
    switchToVillagerView: 'கிராம மக்கள் தளத்திற்கு மாறு',
    pendingPresidentTitle: 'கிராமத் தலைவர் ஒப்புதலுக்காகக் காத்திருக்கிறது',
    pendingPresidentDesc:
      'உங்கள் பஞ்சாயத்து அதிகாரி பதிவு அடுத்த கட்டத்திற்குச் செல்ல கிராம பஞ்சாயத்து தலைவரின் ஒப்புதல் தேவை.',
    simulatePresidentApproveBtn: 'மாதிரி: கிராமத் தலைவர் ஒப்புதல் அளித்து உள்ளே செல்',
    pendingApprovalLoginMsg:
      'உங்கள் பஞ்சாயத்து அதிகாரி கணக்கு இன்னும் கிராமத் தலைவர் ஒப்புதலுக்காகக் காத்திருக்கிறது.',
    stateLabel: 'மாநிலம் *',
    panchayatLevelLabel: 'பஞ்சாயத்து நிலை *',
    zillaParishadLabel: 'மாவட்ட பஞ்சாயத்து (Zilla Parishad) *',
    blockPanchayatLabel: 'ஒன்றிய பஞ்சாயத்து (Block Panchayat) *',
    villagePanchayatLabel: 'கிராம பஞ்சாயத்து (Village Panchayat) *',

    paiScore: 'கிராம PAI மதிப்பெண்',
    paiOutOf100: '100-க்கு',
    villageFunds: 'கிராமத்திற்கு வழங்கப்பட்ட நிதி',
    allocated: 'ஒதுக்கப்பட்டது',
    spent: 'செலவானது',
    remaining: 'மீதம்',
    priority: 'முன்னுரிமை',
    stars: 'நட்சத்திரம்',
    assignedWorker: 'நியமிக்கப்பட்ட பணியாளர்',
    unassignedLabel: 'பணியாளர் இன்னும் நியமிக்கப்படவில்லை',
    sabhaSource: 'ஆதாரம்',
    statusLabels: {
      unassigned: 'நியமிக்கப்படாதது',
      in_progress: 'பணி நடைபெறுகிறது',
      awaiting_verification: 'மக்கள் வாக்களிப்புக்கு தயார்',
      verified_done: 'சரிபார்க்கப்பட்டு முடிந்தது',
      rework_required: 'மறுபணிக்கு அனுப்பப்பட்டது',
      rolled_over: 'அடுத்த சபைக்கு மாற்றப்பட்டது',
    },

    tabOverview: 'கிராம விவரம்',
    tabResolutions: 'தீர்மானம் & நிதி',
    tabVoteWork: 'பணி வாக்களிப்பு',
    nextGramSabha: 'அடுத்த கிராம சபை கூட்டம்',
    venue: 'இடம்',
    dateAndTime: 'தேதி & நேரம்',
    tomorrowPaiAlertTitle: 'சபைக்கு முந்தைய எச்சரிக்கை: குறைந்த PAI துறை',
    lackingAreaLabel: 'குறைபாடு உள்ள துறை',
    upcomingSabhaWhereabouts: 'வரவிருக்கும் கிராம சபை விவரங்கள் & இடம்',
    issuePlaceholder: 'பிரச்சனையை எளிய தமிழில் எழுதுங்கள் (எ.கா: வார்டு 3 குடிநீர் குழாய் பழுது)...',
    selectPaiTheme: 'தொடர்புடைய PAI துறை',
    submitComplaintBtn: 'சபை பட்டியலில் சேர்க்கவும்',
    complaintSavedMsg: 'உங்கள் புகார் கிராம சபை நிகழ்ச்சி நிரலில் சேர்க்கப்பட்டது.',
    paiBreakdownTitle: 'பஞ்சாயத்து முன்னேற்றக் குறியீடு (PAI) விவரம்',
    lackingBadge: 'கவனம் தேவை',
    onTrackBadge: 'சிறப்பு',

    voteSectionTitle: 'முடிந்த கிராமப் பணிகளுக்கு மதிப்பீடு அளிக்கவும்',
    voteSectionDesc:
      'மக்களிடம் 50% அல்லது அதற்கு மேல் மதிப்பெண் பெற்று AI ஒப்பீட்டிலும் தேர்ச்சி பெற்ற பணிகள் முடிந்ததாகக் கருதப்படும்.',
    yourRating: 'நட்சத்திரங்களைத் தட்டி மதிப்பிடுங்கள்',
    optionalNote: 'சிறிய கருத்து (விருப்பம்)',
    submitVoteBtn: 'வாக்கை சமர்ப்பி',
    alreadyVoted: 'நன்றி! உங்கள் வாக்கு பதிவு செய்யப்பட்டது.',
    peopleScore: 'மக்கள் மதிப்பீடு',
    aiScore: 'AI புகைப்பட மதிப்பீடு',
    honestRating: 'நேர்மையான மதிப்பீடு',
    passThresholdNote: 'தேர்ச்சி விதி: ≥ 50% மக்கள் + AI ஒப்பீடு',
    verdictPass: 'தேர்ச்சி பெற்றது (≥ 50%)',
    verdictFail: 'மறுபணி / திருத்தம் தேவை (< 50%)',
    viewPhotosBtn: '3 ஜியோடேக் படங்களைப் பார்',

    geotagPhotosTitle: '3 நிலை ஜியோடேக் புகைப்படங்கள்',
    stageBefore: '1. பணிக்கு முன்பு',
    stageUnderWorking: '2. பணி நடக்கும்போது',
    stageAfter: '3. பணி முடிந்த பின்',
    geofenceVerified: 'கிராம GPS உறுதி செய்யப்பட்டது',
    geofenceOutside: 'கிராம எல்லைக்கு வெளியே',
    photoMissing: 'புகைப்படம் பதிவேற்றப்படவில்லை',

    tabFundsAndAssign: 'நிதி & பணியாளர்',
    tabSabhaPush: 'சபை அறிவிப்பு',
    tabWorkAudit: 'ஆய்வு & மாற்றுப் பட்டியல்',
    tabSabhaSaarImport: 'சபா சார் MoM',
    allocateFundTitle: 'நிதி ஒதுக்கீடு & பணியாளர் நியமனம்',
    allocateAmountLabel: 'ஒதுக்கும் தொகை (₹)',
    assignWorkerLabel: 'பணியாளரைத் தேர்ந்தெடுக்கவும்',
    saveAllocationBtn: 'நிதி & பணியாளரைச் சேமி',
    pushSabhaTitle: 'கிராம சபை இடம் & PAI எச்சரிக்கை அனுப்புக',
    sabhaDateLabel: 'கூட்ட தேதி',
    sabhaTimeLabel: 'நேரம்',
    sabhaVenueLabel: 'கூட்ட இடம்',
    lackingPaiFocusLabel: 'குறைந்த PAI துறை',
    manualNoticeLabel: 'கிராம மக்களுக்கு செய்தி',
    markTomorrowLabel: 'நாளைய சபைக்கான அவசர PAI அறிவிப்பாக அனுப்பு',
    pushNoticeBtn: 'அனைவருக்கும் அறிவிப்பை அனுப்பு',
    noticePushedMsg: 'கிராம சபை அறிவிப்பு அனைவருக்கும் அனுப்பப்பட்டது.',
    rolloverPackTitle: 'அடுத்த கிராம சபை மாற்றுப் பட்டியல் (Rollover Pack)',
    rolloverLimitNote: 'அதிகபட்சம் 5 முக்கியத் தீர்மானங்களை மட்டுமே அடுத்த சபைக்கு எடுத்துச் செல்ல முடியும்.',
    addToRolloverBtn: 'அடுத்த சபைக்கு மாற்று',
    removeFromRolloverBtn: 'பட்டியலிலிருந்து நீக்கு',
    markDoneBtn: 'முடிந்ததாக அங்கீகரி',
    sendReworkBtn: 'மறுபணிக்கு திருப்பி அனுப்பு',
    sabhaSaarTitle: 'சபா சார் கூட்ட அறிக்கையிலிருந்து தீர்மானங்களைப் பிரித்தெடு',
    sabhaSaarDesc:
      'சபா சார் இணையதள கூட்ட அறிக்கையை (MoM) ஒட்டவும். முக்கியத்துவத்தின் அடிப்படையில் நட்சத்திரங்கள் வழங்கப்படும்.',
    loadSampleMomBtn: 'மாதிரி சபா சார் அறிக்கை',
    extractResolutionsBtn: 'தீர்மானங்களைப் பிரித்தெடு',
    extractedSuccessMsg: 'புதிய தீர்மானங்கள் பட்டியலில் சேர்க்கப்பட்டன.',

    nodalHeading: 'அரசு நோடல் அதிகாரி — பல கிராமக் கண்காணிப்பு',
    nodalSubheading: 'அனைத்து கிராமங்களின் PAI மதிப்பெண், நிதி மற்றும் நேர்மையான மதிப்பீடுகளைப் பார்வையிடுங்கள்.',
    totalVillages: 'கண்காணிக்கப்படும் கிராமங்கள்',
    avgPaiScore: 'சராசரி PAI மதிப்பெண்',
    totalFundsDisbursed: 'மொத்த நிதி',
    reworkAndRollovers: 'மறுபணி / மாற்றம்',
    villageColumn: 'கிராம பஞ்சாயத்து',
    fundsUtilizedColumn: 'பயன்படுத்திய நிதி',
    rolloverPackColumn: 'மாற்றுப் பட்டியல்',
    inspectVillageBtn: 'ஆய்வு செய்',
    closeBtn: 'மூடு',

    workerHeading: 'களப் பணியாளர் — எனக்கு ஒதுக்கப்பட்ட பணிகள்',
    workerSubheading: 'கிராம எல்லையில் இருந்து 3 ஜியோடேக் புகைப்படங்களை (முன்பு, நடக்கும்போது, பின்பு) பதிவேற்றவும்.',
    noAssignedTasks: 'உங்களுக்கு தற்போது பணிகள் எதுவும் ஒதுக்கப்படவில்லை.',
    uploadFromDevice: 'படம் பதிவேற்று',
    captureGeotagSample: 'GPS தளப் படம் எடு',
    submitWorkForReviewBtn: 'மக்கள் & AI ஆய்வுக்கு சமர்ப்பி',
    all3PhotosRequired: 'சமர்ப்பிக்கும் முன் 3 ஜியோடேக் படங்களையும் பதிவேற்றவும்.',
    submittedForReviewMsg: 'சமர்ப்பிக்கப்பட்டது! மக்களுக்கு அறிவிப்பு அனுப்பப்பட்டுள்ளது.',

    officialPortalsHeading: 'அரசு பஞ்சாயத்து இணையதளங்கள்',
    officialPortalsDesc: 'முக்கிய தேசிய மற்றும் மாநில பஞ்சாயத்து தளங்களுக்கான இணைப்புகள்',
  },

  hi: {
    appName: 'ग्राम कुरल',
    appTagline: 'ग्राम सभा प्रस्ताव और PAI ट्रैकर',
    alwaysLightBadge: 'दिन का स्पष्ट दृश्य',
    switchRole: 'भूमिका बदलें',
    logout: 'लॉग आउट',
    selectVillage: 'ग्राम',
    notifications: 'सूचनाएं',
    markAllRead: 'सभी पढ़ा हुआ मानें',
    noNotifications: 'अभी कोई नई सूचना नहीं है।',

    loginHeading: 'ग्राम कुरल में आपका स्वागत है',
    loginSubheading: 'ग्राम सभा के प्रस्तावों, निधि और ग्राम कार्यों की सरल और पारदर्शी निगरानी।',
    chooseRole: 'अपनी भूमिका चुनें',
    roles: {
      villager: {
        title: 'ग्रामवासी',
        desc: 'PAI स्कोर, गांव की निधि, ग्राम सभा सूचना देखें और पूरे हुए कार्यों को रेट करें।',
      },
      official: {
        title: 'पंचायत अधिकारी',
        desc: 'निधि आवंटित करें, ग्राम सभा सूचना भेजें, सभा सार MoM जोड़ें और कार्यों की जांच करें।',
      },
      nodal: {
        title: 'सरकारी नोडल अधिकारी',
        desc: 'कई गांवों के PAI स्कोर, निधि उपयोग और ईमानदार रेटिंग की निगरानी करें।',
      },
      worker: {
        title: 'क्षेत्रीय कार्यकर्ता',
        desc: 'सौंपे गए कार्य देखें और 3 जियोटैग फोटो (पहले, कार्य के दौरान, बाद में) अपलोड करें।',
      },
    },
    enterNameOrId: 'आपका नाम या मोबाइल / कर्मचारी आईडी',
    enterPin: '4 अंकों का पिन (डेमो: 1234)',
    signInBtn: 'पोर्टल में प्रवेश करें',
    quickDemoNote: 'पंजीकृत आईडी और पिन से साइन इन करें, या नया पंजीकरण करें।',
    tabSignIn: 'साइन इन',
    tabNewRegistration: 'नया पंजीकरण',
    fullNameLabel: 'पूरा नाम',
    mobileOrIdLabel: 'मोबाइल नंबर या कर्मचारी आईडी',
    tradeOrRoleLabel: 'कार्य क्षेत्र / पद',
    createPinLabel: '4 अंकों का पिन बनाएं',
    confirmPinLabel: 'पिन की पुष्टि करें',
    registerAndEnterBtn: 'पंजीकरण करें और प्रवेश करें',
    fillAllFieldsMsg: 'कृपया नाम, मोबाइल/आईडी और 4 अंकों का पिन भरें।',
    pinMismatchMsg: 'पिन और पुष्टि पिन मेल नहीं खाते।',
    duplicateIdMsg: 'यह मोबाइल या आईडी इस भूमिका के लिए पहले से पंजीकृत है। कृपया साइन इन करें।',
    invalidLoginMsg: 'चयनित भूमिका के लिए आईडी, पिन या पासवर्ड गलत है।',
    demoFillBtn: 'डेमो विवरण भरें',
    newUserPrompt: 'नए उपयोगकर्ता हैं? ऊपर "नया पंजीकरण" चुनें।',
    authMethodLabel: 'साइन इन का तरीका चुनें',
    methodPin: 'पिन (PIN)',
    methodPassword: 'पासवर्ड',
    methodOtp: 'OTP',
    enterPasswordLabel: 'पासवर्ड (डेमो: grama@123)',
    createPasswordLabel: 'पासवर्ड (वैकल्पिक)',
    sendOtpBtn: 'डेमो OTP भेजें',
    resendOtpBtn: 'OTP पुनः भेजें',
    enterOtpLabel: '6 अंकों का OTP दर्ज करें',
    demoOtpBanner: 'आपके लॉगिन के लिए डेमो SMS OTP:',
    invalidOtpMsg: 'कृपया सही 6 अंकों का डेमो OTP भेजें और दर्ज करें।',
    wardLabel: 'वार्ड संख्या',
    habitationLabel: 'गली / बस्ती का नाम',
    districtLabel: 'जिला',
    blockLabel: 'ब्लॉक / तहसील',
    idProofLabel: 'मतदाता / आधार अंतिम 4 अंक',
    villageLockedHint: 'आपका खाता केवल आपकी पंजीकृत ग्राम पंचायत का डेटा देख सकता है।',
    backBtn: 'वापस',
    phoneNumberLabel: 'फ़ोन नंबर (अद्वितीय पहचान आईडी)',
    signupCategoryHeading: 'पंजीकरण प्रकार चुनें',
    peoplesLoginTitle: 'जनता लॉगिन (ग्रामीण और कार्यकर्ता)',
    officialsLoginTitle: 'पंचायत अधिकारी पंजीकरण',
    optAsWorkerLabel: 'ग्राम क्षेत्रीय कार्यकर्ता के रूप में भी जुड़ें (कार्य आवंटन हेतु)',
    villaWorkerCombinedTitle: 'ग्रामीण एवं क्षेत्रीय कार्यकर्ता',
    switchToWorkerView: 'कार्यकर्ता कार्यों पर जाएं',
    switchToVillagerView: 'ग्रामीण पोर्टल पर जाएं',
    pendingPresidentTitle: 'ग्राम प्रधान की स्वीकृति की प्रतीक्षा',
    pendingPresidentDesc:
      'अगले चरण में प्रवेश करने से पहले आपके पंचायत अधिकारी पंजीकरण को ग्राम पंचायत प्रधान की स्वीकृति आवश्यक है।',
    simulatePresidentApproveBtn: 'डेमो: ग्राम प्रधान स्वीकृति दें और प्रवेश करें',
    pendingApprovalLoginMsg:
      'आपका पंचायत अधिकारी खाता अभी भी ग्राम प्रधान की स्वीकृति की प्रतीक्षा में है।',
    stateLabel: 'राज्य *',
    panchayatLevelLabel: 'पंचायत स्तर *',
    zillaParishadLabel: 'जिला परिषद *',
    blockPanchayatLabel: 'ब्लॉक पंचायत *',
    villagePanchayatLabel: 'ग्राम पंचायत *',

    paiScore: 'गांव का PAI स्कोर',
    paiOutOf100: '100 में से',
    villageFunds: 'गांव को प्राप्त निधि',
    allocated: 'आवंटित',
    spent: 'खर्च',
    remaining: 'शेष',
    priority: 'प्राथमिकता',
    stars: 'सितारे',
    assignedWorker: 'नियुक्त कार्यकर्ता',
    unassignedLabel: 'खुला — कार्यकर्ता की नियुक्ति बाकी',
    sabhaSource: 'स्रोत',
    statusLabels: {
      unassigned: 'अनिर्दिष्ट',
      in_progress: 'कार्य प्रगति पर',
      awaiting_verification: 'ग्रामीण वोटिंग के लिए तैयार',
      verified_done: 'सत्यापित पूर्ण',
      rework_required: 'पुनः कार्य हेतु भेजा गया',
      rolled_over: 'अगली सभा में स्थानांतरित',
    },

    tabOverview: 'गांव का विवरण',
    tabResolutions: 'प्रस्ताव और निधि',
    tabVoteWork: 'कार्य रेटिंग',
    nextGramSabha: 'अगली ग्राम सभा बैठक',
    venue: 'स्थान',
    dateAndTime: 'तारीख और समय',
    tomorrowPaiAlertTitle: 'सभा पूर्व चेतावनी: कमजोर PAI क्षेत्र (यहाँ शिकायत दर्ज करें)',
    lackingAreaLabel: 'कमजोर सूचकांक',
    upcomingSabhaWhereabouts: 'आगामी ग्राम सभा का स्थान और विवरण',
    issuePlaceholder: 'समस्या को सरल शब्दों में लिखें (जैसे: वार्ड 3 का हैंडपंप खराब है)...',
    selectPaiTheme: 'संबंधित PAI क्षेत्र',
    submitComplaintBtn: 'ग्राम सभा सूची में भेजें',
    complaintSavedMsg: 'आपकी समस्या ग्राम सभा एजेंडा में दर्ज हो गई है।',
    paiBreakdownTitle: 'पंचायत उन्नति सूचकांक (PAI) विवरण',
    lackingBadge: 'ध्यान आवश्यक',
    onTrackBadge: 'संतोषजनक',

    voteSectionTitle: 'पूरे हुए ग्राम कार्यों को रेट करें',
    voteSectionDesc:
      'ग्रामीणों से 50% या अधिक अंक और AI फोटो तुलना में सफल कार्य पूर्ण माने जाएंगे।',
    yourRating: 'रेट करने के लिए सितारों पर टैप करें',
    optionalNote: 'संक्षिप्त टिप्पणी (वैकल्पिक)',
    submitVoteBtn: 'मेरा वोट जमा करें',
    alreadyVoted: 'धन्यवाद! आपका वोट दर्ज हो गया है।',
    peopleScore: 'ग्रामीणों का स्कोर',
    aiScore: 'AI फोटो स्कोर',
    honestRating: 'ईमानदार रेटिंग',
    passThresholdNote: 'पास नियम: ≥ 50% ग्रामीण + AI मिलान',
    verdictPass: 'ईमानदार रेटिंग सफल (≥ 50%)',
    verdictFail: 'पुनः कार्य / सुधार आवश्यक (< 50%)',
    viewPhotosBtn: '3 जियोटैग फोटो देखें',

    geotagPhotosTitle: '3-चरणीय जियोटैग साइट फोटो',
    stageBefore: '1. कार्य से पहले',
    stageUnderWorking: '2. कार्य के दौरान',
    stageAfter: '3. कार्य के बाद',
    geofenceVerified: 'गांव GPS सत्यापित',
    geofenceOutside: 'गांव सीमा से बाहर',
    photoMissing: 'फोटो अभी अपलोड नहीं हुई',

    tabFundsAndAssign: 'निधि और नियुक्ति',
    tabSabhaPush: 'सभा सूचना भेजें',
    tabWorkAudit: 'जांच और रोलओवर पैक',
    tabSabhaSaarImport: 'सभा सार MoM',
    allocateFundTitle: 'निधि आवंटन और कार्यकर्ता नियुक्ति',
    allocateAmountLabel: 'आवंटित राशि (₹)',
    assignWorkerLabel: 'कार्यकर्ता चुनें',
    saveAllocationBtn: 'निधि और कार्यकर्ता सहेजें',
    pushSabhaTitle: 'ग्राम सभा स्थान और PAI चेतावनी भेजें',
    sabhaDateLabel: 'बैठक की तारीख',
    sabhaTimeLabel: 'बैठक का समय',
    sabhaVenueLabel: 'बैठक का स्थान',
    lackingPaiFocusLabel: 'कमजोर PAI विषय',
    manualNoticeLabel: 'ग्रामीणों के लिए संदेश',
    markTomorrowLabel: 'कल की सभा के लिए तत्काल PAI चेतावनी के रूप में भेजें',
    pushNoticeBtn: 'सभी ग्रामीणों को सूचना भेजें',
    noticePushedMsg: 'ग्राम सभा सूचना सभी ग्रामीणों को भेज दी गई है।',
    rolloverPackTitle: 'अगली ग्राम सभा रोलओवर पैक',
    rolloverLimitNote: 'अधिकतम 5 मुख्य अपूर्ण प्रस्ताव अगली सभा में ले जाए जा सकते हैं।',
    addToRolloverBtn: 'अगली सभा में ले जाएं',
    removeFromRolloverBtn: 'रोलओवर से हटाएं',
    markDoneBtn: 'पूर्ण स्वीकृत करें',
    sendReworkBtn: 'पुनः कार्य के लिए भेजें',
    sabhaSaarTitle: 'सभा सार MoM से प्रस्ताव निकालें',
    sabhaSaarDesc:
      'सभा सार पोर्टल के कार्यवृत्त (MoM) को यहाँ पेस्ट करें। प्रस्तावों को प्राथमिकता सितारे दिए जाएंगे।',
    loadSampleMomBtn: 'नमूना सभा सार MoM लोड करें',
    extractResolutionsBtn: 'प्रस्ताव निकालें और वर्गीकृत करें',
    extractedSuccessMsg: 'नए प्रस्ताव सूची में जोड़ दिए गए हैं।',

    nodalHeading: 'सरकारी नोडल अधिकारी — बहु-ग्राम निगरानी',
    nodalSubheading: 'सभी ग्राम पंचायतों के PAI स्कोर, निधि, जियोटैग जांच और रोलओवर पैक देखें।',
    totalVillages: 'निगरानी वाले गांव',
    avgPaiScore: 'औसत PAI स्कोर',
    totalFundsDisbursed: 'कुल निधि',
    reworkAndRollovers: 'पुनः कार्य / रोलओवर',
    villageColumn: 'ग्राम पंचायत',
    fundsUtilizedColumn: 'उपयोग की गई निधि',
    rolloverPackColumn: 'रोलओवर पैक',
    inspectVillageBtn: 'गांव जांचें',
    closeBtn: 'बंद करें',

    workerHeading: 'क्षेत्रीय कार्यकर्ता — मेरे सौंपे गए प्रस्ताव',
    workerSubheading: 'गांव की सीमा के भीतर 3 जियोटैग फोटो (पहले, कार्य के दौरान, बाद में) अपलोड करें।',
    noAssignedTasks: 'वर्तमान में आपको कोई प्रस्ताव नहीं सौंपा गया है।',
    uploadFromDevice: 'फोटो अपलोड करें',
    captureGeotagSample: 'GPS साइट फोटो लें',
    submitWorkForReviewBtn: 'ग्रामीणों और AI समीक्षा के लिए भेजें',
    all3PhotosRequired: 'पूर्ण करने से पहले सभी 3 जियोटैग फोटो अपलोड करें।',
    submittedForReviewMsg: 'जमा किया गया! ग्रामीणों को वोट देने के लिए सूचित कर दिया गया है।',

    officialPortalsHeading: 'आधिकारिक पंचायत पोर्टल और लिंक',
    officialPortalsDesc: 'राष्ट्रीय और राज्य ग्राम पंचायत वेबसाइटों तक सीधी पहुंच',
  },
};
