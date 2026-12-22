import type { BuyerType, Language } from './constants';

export interface Translations {
  appName: string;
  tagline: string;
  welcomeLine: string;
  welcomePhotoCaption: string;
  heroPart1: string;
  heroHighlight: string;
  heroPart2: string;
  heroSubtitle: string;
  whatBeeBefore: string;
  whatBeeAfter: string;
  featScanTitle: string;
  featScanDesc: string;
  featMixTitle: string;
  featMixDesc: string;
  featSellTitle: string;
  featSellDesc: string;
  whyTitle: string;
  whyPoint1: string;
  whyPoint2: string;
  whyPoint3: string;
  howTitle: string;
  step1Label: string;
  step2Label: string;
  step3Label: string;
  footerSafetyNote: string;
  // Home page
  brandSubtitle: string;
  greetMorning: string;
  greetAfternoon: string;
  greetEvening: string;
  greetNight: string;
  greetQuestion: string;
  homeMotto: string;
  featureHeadingBefore: string;
  featureHeadingHighlight: string;
  featureHeadingAfter: string;
  editShortcuts: string;
  shortcutsHint: string;
  shortcutsTitle: string;
  shortcutsSubtitle: string;
  shortcutsSaved: string;
  shortcutsReset: string;
  proLabel: string;
  proPreviewNote: string;
  comingSoonTitle: string;
  comingSoonBody: string;
  backToHome: string;
  menuTitle: string;
  menuLanguage: string;
  menuTextSize: string;
  navScan: string;
  navSell: string;
  navMore: string;
  quickStatusTitle: string;
  scansLeftLabel: string;
  scansLeftValue: string;
  scansResetNote: string;
  cropsRecordedLabel: string;
  openBuyRequestsLabel: string;
  ordersInProgressLabel: string;
  recentScansTitle: string;
  noScansYet: string;
  howStep1Desc: string;
  howStep2Desc: string;
  howStep3Desc: string;
  cropsKnowTitle: string;
  swipeHint: string;
  photoPlaceholderLabel: string;
  scrollLeftLabel: string;
  scrollRightLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  // Farmer feature cards
  featHistoryTitle: string;
  featHistoryDesc: string;
  featCropRecTitle: string;
  featCropRecDesc: string;
  featFarmRecTitle: string;
  featFarmRecDesc: string;
  featVoiceTitle: string;
  featVoiceDesc: string;
  featCodexTitle: string;
  featCodexDesc: string;
  featMapTitle: string;
  featMapDesc: string;
  // Buyer feature cards
  buyerBrowseTitle: string;
  buyerBrowseDesc: string;
  buyerPostTitle: string;
  buyerPostDesc: string;
  buyerRequestsTitle: string;
  buyerRequestsDesc: string;
  buyerOrdersTitle: string;
  buyerOrdersDesc: string;
  buyerProfileDesc: string;
  // Crops
  cropMaize: string;
  cropCassava: string;
  cropTomato: string;
  cropPepper: string;
  cropYam: string;
  cropRice: string;
  // Scan My Crop page
  scanPageBefore: string;
  scanPageHighlight: string;
  scanCounterText: string;
  scanLowReminder: string;
  scanCriticalReminder: string;
  scanLimitTitle: string;
  scanLimitBody: string;
  learnAboutPro: string;
  scanCropLabel: string;
  scanCropAuto: string;
  scanCropCocoa: string;
  scanCropPlantain: string;
  scanCropOther: string;
  scanSectorLabel: string;
  scanPhotoPlaceholder: string;
  btnLiveCamera: string;
  btnUploadPhoto: string;
  btnTestScan: string;
  btnScanThisPhoto: string;
  btnChooseAnother: string;
  tipsTitle: string;
  tip1: string;
  tip2: string;
  tip3: string;
  trySampleTitle: string;
  demoSampleLabel: string;
  sampleMaizeTitle: string;
  sampleMaizeSub: string;
  sampleTomatoTitle: string;
  sampleTomatoSub: string;
  sampleCocoaTitle: string;
  sampleCocoaSub: string;
  loadingMsg1: string;
  loadingMsg2: string;
  loadingMsg3: string;
  scanTimeoutMsg: string;
  cameraModalTitle: string;
  cameraCaptureBtn: string;
  cameraAskPerm: string;
  errCameraDenied: string;
  errNoNetwork: string;
  errPhotoTooLarge: string;
  errPhotoDecode: string;
  errMissingApiKey: string;
  errBadResponse: string;
  errServerError: string;
  errRateLimit: string;
  errPreviewNoApi: string;
  resultStatusHealthy: string;
  resultStatusCheck: string;
  resultStatusProblem: string;
  resultStatusUnclear: string;
  resultConfidenceLabel: string;
  confidenceLow: string;
  confidenceMedium: string;
  confidenceHigh: string;
  resultWhatISee: string;
  resultLikelyCause: string;
  resultWhatToDo: string;
  resultGrowthStage: string;
  resultSectorLabel: string;
  resultUnclearTitle: string;
  resultUnclearBody: string;
  btnScanAnother: string;
  btnListen: string;
  btnStopListening: string;
  speechNotSupported: string;
  btnPauseListening: string;
  btnResumeListening: string;
  btnReplayListening: string;
  resMissingDetails: string;
  resHowSureTitle: string;
  resOtherCausesTitle: string;
  resSoilTestNote: string;
  resGeneralAdviceTitle: string;
  resTreatmentTitle: string;
  remedyTypeFertilizer: string;
  remedyTypeFungicide: string;
  remedyTypeInsecticide: string;
  remedyTypeOrganic: string;
  remedyTypeCultural: string;
  applyBroadcast: string;
  applySideDress: string;
  applyRing: string;
  applyFoliar: string;
  applySpray: string;
  applyOther: string;
  resExampleProducts: string;
  resHowToApply: string;
  resWhenToApply: string;
  resTypicalAmount: string;
  resCheckLabelExact: string;
  resEstimatedCost: string;
  resCostEstimateNote: string;
  resOrganicOption: string;
  resWhereToGet: string;
  resNafdacConfirm: string;
  resHowMuchBtn: string;
  resSafetyTitle: string;
  resSafetyWaitingPeriod: string;
  resHelpfulTitle: string;
  resHelpfulYes: string;
  resHelpfulNo: string;
  resHelpfulThanks: string;
  resFeedbackReasonLabel: string;
  resReasonWrongCrop: string;
  resReasonWrongProblem: string;
  resReasonUnsafeAdvice: string;
  resReasonOther: string;
  resFeedbackNoteLabel: string;
  resFeedbackSubmit: string;
  resFeedbackSaved: string;
  resReportBadTranslation: string;
  resTranslationReported: string;
  resActionsTitle: string;
  resRescanBtn: string;
  resRescanTitle: string;
  resRescanDateLabel: string;
  resRescanSave: string;
  resRescanSaved: string;
  resRescanBadge: string;
  resMarkTreatedBtn: string;
  resTreatedTitle: string;
  resTreatedDateLabel: string;
  resTreatedNotesLabel: string;
  resTreatedSave: string;
  resTreatedSaved: string;
  resTreatedBadge: string;
  resSaveCropRecordBtn: string;
  resShareBtn: string;
  resShareCopied: string;
  resShareFailed: string;
  resHealthyTitle: string;
  resHealthyBody: string;
  resPreventionTipsTitle: string;
  resUnclearTipDaylight: string;
  resUnclearTipOneLeaf: string;
  resUnclearTipNoShadow: string;
  resUnclearTipSteady: string;
  resAttachedScanTitle: string;
  resLinkedFromLabel: string;
  resDateLabel: string;
  resSpeechSafetyPrefix: string;
  resSpeechAmountPrefix: string;
  mixTitleBefore: string;
  mixTitleHighlight: string;
  mixSubtitle: string;
  mixNoActiveScanTitle: string;
  mixNoActiveScanBody: string;
  mixOpenCodexBtn: string;
  mixOrPickByHand: string;
  mixCategoryLabel: string;
  mixFertilizerBtn: string;
  mixSprayBtn: string;
  mixSelectRemedyLabel: string;
  mixProductNameLabel: string;
  mixProductNamePlaceholder: string;
  mixFarmSizeLabel: string;
  mixFarmUnitLabel: string;
  mixUnitPlants: string;
  mixUnitSqm: string;
  mixUnitHectares: string;
  mixPlantsPerHaLabel: string;
  mixGrowthStageLabel: string;
  mixLabelRateLabel: string;
  mixRateUnitLabel: string;
  mixRateGPerPlant: string;
  mixRateKgPerHa: string;
  mixRateMlPer15L: string;
  mixRateGPer15L: string;
  mixRateMlPerL: string;
  mixRateGPerL: string;
  mixRateLPerHa: string;
  mixScanRangeHint: string;
  mixUseLowBtn: string;
  mixUseMidBtn: string;
  mixUseHighBtn: string;
  mixKnapsackLabel: string;
  mixSprayModeLabel: string;
  mixModeLitresHa: string;
  mixModeTanksPlot: string;
  mixSprayLHaLabel: string;
  mixTanksPlotLabel: string;
  mixShopPriceLabel: string;
  mixShopPackFertLabel: string;
  mixShopPackSprayLabel: string;
  mixOptionalPriceHint: string;
  mixWaitingDaysLabel: string;
  mixWaitingDaysHint: string;
  mixCalculateBtn: string;
  mixCalculateAgainBtn: string;
  mixResultTitle: string;
  mixAmountPerPlant: string;
  mixAmountPerHa: string;
  mixTotalForFarm: string;
  mixBags50kg: string;
  mixProductPerTank: string;
  mixTanksNeeded: string;
  mixTotalSprayVol: string;
  mixTotalProduct: string;
  mixLocalMeasuresTitle: string;
  mixBottleCapLabel: string;
  mixMilkTinLabel: string;
  mixProperMeasureNote: string;
  mixExactCostLabel: string;
  mixEstCostLabel: string;
  mixWaitHarvestLine: string;
  mixShowWorkingBtn: string;
  mixHideWorkingBtn: string;
  mixWorkingTitle: string;
  mixSaveCalcBtn: string;
  mixSavedToast: string;
  mixLargeWarnTitle: string;
  mixLargeWarnBody: string;
  mixErrRequired: string;
  mixErrPositive: string;
  mixErrTooLarge: string;
  mixErrMissingRate: string;
  mixSpeechRepeatHint: string;
  histTitleBefore: string;
  histTitleHighlight: string;
  histSubtitle: string;
  histTotalScans: string;
  histActiveProblems: string;
  histRecovered: string;
  histRecoveryRateTitle: string;
  histRecoveryRateDesc: string;
  histNoTreatedYet: string;
  histEmptyTitle: string;
  histNoMatches: string;
  histSearchLabel: string;
  histSearchPlaceholder: string;
  histFilterCrop: string;
  histFilterSector: string;
  histFilterStatus: string;
  histFilterFrom: string;
  histFilterTo: string;
  histAllCrops: string;
  histAllSectors: string;
  histAllStatuses: string;
  histClearFilters: string;
  histStatusProblem: string;
  histStatusTreated: string;
  histStatusImproving: string;
  histStatusNotImproving: string;
  histStatusRecovered: string;
  histStatusHealthy: string;
  histStatusUnclear: string;
  histViewList: string;
  histViewSector: string;
  histSectorCountScans: string;
  histRescanToCheck: string;
  histOpenResult: string;
  histTreatedProductLabel: string;
  histTreatedAmountLabel: string;
  histBeforeAfterTitle: string;
  histBeforeLabel: string;
  histAfterLabel: string;
  histChooseOutcome: string;
  histOutcomeSaved: string;
  histExportBtn: string;
  histExportDone: string;
  histDeleteBtn: string;
  histDeleteTitle: string;
  histDeleteBody: string;
  histDeletedToast: string;
  histFreeNote: string;
  btnCreateAccount: string;
  btnSignIn: string;
  btnContinueGuest: string;
  back: string;
  cancel: string;
  save: string;
  close: string;
  done: string;
  deleteLabel: string;
  edit: string;
  show: string;
  hide: string;
  optional: string;
  yes: string;
  no: string;
  or: string;
  filterAll: string;
  navHome: string;
  navRecords: string;
  navProfile: string;

  // Create account
  createTitle: string;
  createSubtitle: string;
  rolePrompt: string;
  roleFarmer: string;
  roleBuyer: string;
  fieldFullName: string;
  fieldFullNamePlaceholder: string;
  fieldPhone: string;
  fieldPhonePlaceholder: string;
  fieldPin: string;
  fieldPinHint: string;
  fieldConfirmPin: string;
  fieldLanguage: string;
  fieldState: string;
  selectStatePlaceholder: string;
  farmerExtrasTitle: string;
  fieldFarmLocation: string;
  fieldFarmLocationPlaceholder: string;
  fieldFamilyFarm: string;
  fieldFamilyFarmHelp: string;
  buyerExtrasTitle: string;
  fieldBusinessName: string;
  fieldBusinessNamePlaceholder: string;
  fieldBuyerType: string;
  selectBuyerTypePlaceholder: string;
  fieldAreasServed: string;
  fieldAreasServedPlaceholder: string;
  fieldCropsWanted: string;
  fieldCustomCropPlaceholder: string;
  btnAddCrop: string;
  termsAgreeLabel: string;
  privacyNoticeTitle: string;
  privacyNoticeBody: string;
  moveGuestTitle: string;
  moveGuestBody: string;
  moveGuestCheckbox: string;

  // Buyer types
  buyerTypes: Record<BuyerType, string>;

  // Errors
  errFullName: string;
  errPhone: string;
  errPhoneInvalid: string;
  errPhoneExists: string;
  errPinLength: string;
  errPinMismatch: string;
  errState: string;
  errTerms: string;
  errBusinessName: string;
  errBuyerType: string;
  errSignInWrong: string;
  errNoAccountFound: string;
  errResetMismatch: string;
  errLockout: string;
  errCropRequired: string;
  errQtyRequired: string;

  // Sign in
  signInTitle: string;
  signInSubtitle: string;
  btnTryAgain: string;
  btnForgotPin: string;
  forgotTitle: string;
  forgotExplain: string;
  btnVerifyIdentity: string;
  btnSetNewPin: string;
  forgotVerifiedMessage: string;
  forgotSuccessMessage: string;
  newPinLabel: string;
  confirmNewPinLabel: string;
  attemptsLeftLabel: string;
  signInWaitButton: string;

  // Guest banner
  guestNote: string;
  guestBadge: string;
  guestCreateAccountCta: string;

  // Home screens
  farmerHomeTitle: string;
  farmerHomeSub: string;
  farmerAddRecord: string;
  farmerRecordsTitle: string;
  farmerEmptyTitle: string;
  farmerEmptyBody: string;
  farmerSummaryPlots: string;
  farmerSummaryTotal: string;
  farmerSummaryReady: string;
  fieldCropName: string;
  fieldCropPlaceholder: string;
  fieldQuantity: string;
  fieldQuantityPlaceholder: string;
  fieldUnit: string;
  fieldExpectedPrice: string;
  fieldExpectedPricePlaceholder: string;
  fieldStatus: string;
  fieldNotes: string;
  fieldNotesPlaceholder: string;
  statusGrowing: string;
  statusHarvested: string;
  statusReady: string;
  statusSold: string;

  buyerHomeTitle: string;
  buyerHomeSub: string;
  buyerAddRequest: string;
  buyerRecordsTitle: string;
  buyerEmptyTitle: string;
  buyerEmptyBody: string;
  buyerSummaryOpen: string;
  buyerSummaryVolume: string;
  buyerSummaryCrops: string;
  fieldTargetPrice: string;
  fieldTargetPricePlaceholder: string;
  fieldDeliveryArea: string;
  fieldDeliveryAreaPlaceholder: string;
  statusOpen: string;
  statusNegotiating: string;
  statusFulfilled: string;

  unitBags: string;
  unitKg: string;
  unitTonnes: string;
  unitCrates: string;
  unitBaskets: string;
  unitTubers: string;

  // Profile
  profileTitle: string;
  profileSubtitle: string;
  profileNameLabel: string;
  profilePhoneLabel: string;
  profileLanguageLabel: string;
  profileStateLabel: string;
  profileRoleLabel: string;
  profileLocationLabel: string;
  profileFamilyLabel: string;
  profileBusinessLabel: string;
  profileBuyerTypeLabel: string;
  profileAreasLabel: string;
  profileCropsLabel: string;
  notSet: string;
  cloudNote: string;
  switchToBuyer: string;
  switchToFarmer: string;
  switchRoleSuccessFarmer: string;
  switchRoleSuccessBuyer: string;
  exportData: string;
  importData: string;
  exportSuccess: string;
  importSuccess: string;
  importError: string;
  importConfirmTitle: string;
  importConfirmBody: string;
  importConfirmBtn: string;
  signOut: string;
  signOutConfirmTitle: string;
  signOutConfirmBody: string;
  deleteAccount: string;
  deleteConfirmTitle: string;
  deleteConfirmBody: string;
  deleteConfirmBtn: string;
  profileSaved: string;
  recordSaved: string;
  recordDeleted: string;
  deleteRecordTitle: string;
  deleteRecordBody: string;
  accountCreatedToast: string;
  guestMovedNote: string;
  backupSectionTitle: string;
  accountSectionTitle: string;
  onThisPhoneNote: string;
  familyFarmYes: string;
  familyFarmNo: string;
  crTitle: string;
  crTitleAccent: string;
  crSubtitle: string;
  crLimitCounter: string;
  crLimitGentleReminder: string;
  crLimitUrgentReminder: string;
  crLimitReachedTitle: string;
  crLimitReachedBody: string;
  crTabActive: string;
  crTabPast: string;
  crStartNewBtn: string;
  crStartLikeThisBtn: string;
  crExportCsvBtn: string;
  crExportedNote: string;
  crEmptyActiveTitle: string;
  crEmptyActiveBody: string;
  crEmptyPastTitle: string;
  crEmptyPastBody: string;
  crDayCount: string;
  crStatusActive: string;
  crStatusPast: string;
  crFormCreateTitle: string;
  crFormEditTitle: string;
  crCropLabel: string;
  crCropPlaceholder: string;
  crVarietyLabel: string;
  crVarietyPlaceholder: string;
  crFarmLabel: string;
  crFarmPlaceholder: string;
  crSectorLabel: string;
  crPlantingDateLabel: string;
  crAreaLabel: string;
  crAreaPlaceholder: string;
  crSeedSourceLabel: string;
  crSeedSourcePlaceholder: string;
  crSoilTypeLabel: string;
  crWaterSourceLabel: string;
  crStageLabel: string;
  crCoverPhotoLabel: string;
  crUploadPhotoBtn: string;
  crSaveRecordBtn: string;
  crRequiredError: string;
  crWaterRain: string;
  crWaterWell: string;
  crWaterBorehole: string;
  crWaterRiver: string;
  crSoilLoam: string;
  crSoilClay: string;
  crSoilSandy: string;
  crSoilSilt: string;
  crSoilMixed: string;
  crSoilUnknown: string;
  crStageLandPrep: string;
  crStagePlanted: string;
  crStageSeedling: string;
  crStageVegetative: string;
  crStageFlowering: string;
  crStageFruiting: string;
  crStageReady: string;
  crStageHarvested: string;
  crBackToList: string;
  crEditDetailsBtn: string;
  crCloseCropBtn: string;
  crReopenCropBtn: string;
  crDeleteCropBtn: string;
  crDeleteCropTitle: string;
  crDeleteCropBody: string;
  crDeleteEntryTitle: string;
  crDeleteEntryBody: string;
  crCreateReportBtn: string;
  crSellHarvestBtn: string;
  crClosedBanner: string;
  crWaitingCardTitle: string;
  crDoNotHarvestBefore: string;
  crSafeToHarvestAfter: string;
  crUnknownWaitingWarn: string;
  crWaitingDaysLabel: string;
  crWaitingDaysHint: string;
  crSectionTimeline: string;
  crAddActivityBtn: string;
  crNoActivities: string;
  crActivityTypeLabel: string;
  crActivityDateLabel: string;
  crActivityNotesLabel: string;
  crActivityLandPrep: string;
  crActivityPlanting: string;
  crActivityWeeding: string;
  crActivityWatering: string;
  crActivityFertilizer: string;
  crActivityPruning: string;
  crActivityOther: string;
  crSectionCheckIns: string;
  crAddCheckInBtn: string;
  crNoCheckIns: string;
  crCheckInDateLabel: string;
  crCheckInNoteLabel: string;
  crCheckInNotePlaceholder: string;
  crSpeakNoteBtn: string;
  crStopSpeakBtn: string;
  crSpeakOfflineNote: string;
  crSpeakUnsupportedNote: string;
  crGalleryTitle: string;
  crNoGalleryPhotos: string;
  crSectionScans: string;
  crNoLinkedScans: string;
  crLinkedScansHint: string;
  crOpenScanBtn: string;
  crSectionTreatments: string;
  crAddTreatmentBtn: string;
  crUseLastScanBtn: string;
  crNoLastScanNote: string;
  crPrefilledFromScan: string;
  crNoTreatments: string;
  crActiveIngredientLabel: string;
  crBrandLabel: string;
  crAmountLabel: string;
  crUnitLabel: string;
  crMethodLabel: string;
  crAreaTreatedLabel: string;
  crTreatmentDateLabel: string;
  crCostNairaLabel: string;
  crResultLabel: string;
  crResultNotYet: string;
  crResultRecovered: string;
  crResultImproving: string;
  crResultNotImproving: string;
  crMethodSpray: string;
  crMethodBroadcast: string;
  crMethodSideDress: string;
  crMethodRing: string;
  crMethodFoliar: string;
  crMethodDrench: string;
  crMethodOther: string;
  crSectionHarvest: string;
  crAddHarvestBtn: string;
  crNoHarvests: string;
  crHarvestDateLabel: string;
  crQuantityLabel: string;
  crQualityGradeLabel: string;
  crLossesLabel: string;
  crLossesPlaceholder: string;
  crGradeA: string;
  crGradeB: string;
  crGradeC: string;
  crGradeMixed: string;
  crCloseAfterHarvestHint: string;
  crReportTitle: string;
  crReportGenerated: string;
  crReportPrintBtn: string;
  crReportCloseBtn: string;
  crReportCropDetails: string;
  crReportProblems: string;
  crReportChemicals: string;
  crReportTotalCost: string;
  crReportNoEntries: string;
  crSaveEntryBtn: string;
  crEditBtn: string;
  crSavedToast: string;
  crAttachedScanBanner: string;
  crAttachToThisCropBtn: string;
  crUnknownValue: string;
  frTitle: string;
  frTitleAccent: string;
  frSubtitle: string;
  frLimitCounter: string;
  frLimitGentleReminder: string;
  frLimitUrgentReminder: string;
  frLimitReachedTitle: string;
  frLimitReachedBody: string;
  frExportCsvBtn: string;
  frExportedNote: string;
  frPrintSummaryBtn: string;
  frPrintCloseBtn: string;
  frPrintTitle: string;
  frSummaryTitle: string;
  frSumActiveCrops: string;
  frSumMoneyIn: string;
  frSumMoneyOut: string;
  frSumLowStock: string;
  frSumTasksDue: string;
  frSumLockedHint: string;
  frSearchPlaceholder: string;
  frSearchClear: string;
  frSearchEmpty: string;
  frFastTemplatesTitle: string;
  frTplBoughtFertilizer: string;
  frTplPaidWorker: string;
  frTplSoldCrop: string;
  frEstimateLabel: string;
  frEstimateBadge: string;
  frSavedToast: string;
  frStockDeductedToast: string;
  frSecProfile: string;
  frFarmNameLabel: string;
  frStateLabel: string;
  frLgaLabel: string;
  frCommunityLabel: string;
  frTotalAreaHaLabel: string;
  frLandTypeLabel: string;
  frLandOwned: string;
  frLandRented: string;
  frLandFamily: string;
  frLandShared: string;
  frSoilLabel: string;
  frWaterLabel: string;
  frSaveProfileBtn: string;
  frEditProfileBtn: string;
  frSecPlots: string;
  frAddPlotBtn: string;
  frPlotSectorLabel: string;
  frPlotSizeLabel: string;
  frPlotCurrentCropLabel: string;
  frPlotLastCropLabel: string;
  frPlotSeasonsLabel: string;
  frNoPlots: string;
  frSuggestionTag: string;
  frSuggestLegume: string;
  frSuggestRotate: string;
  frSecInputs: string;
  frAddInputBtn: string;
  frInputCategoryLabel: string;
  frInputNameLabel: string;
  frSupplierLabel: string;
  frQtyBoughtLabel: string;
  frQtyLeftLabel: string;
  frPriceNairaLabel: string;
  frExpiryDateLabel: string;
  frNoInputs: string;
  frLowStockWarn: string;
  frExpirySoonWarn: string;
  frExpiredWarn: string;
  frCatSeed: string;
  frCatFertilizer: string;
  frCatChemical: string;
  frCatTool: string;
  frCatFuel: string;
  frCatOther: string;
  frSecMoney: string;
  frAddMoneyBtn: string;
  frMoneyPinTitle: string;
  frMoneyPinBody: string;
  frMoneyPinLabel: string;
  frMoneyUnlockBtn: string;
  frMoneyLockBtn: string;
  frMoneyPinWrong: string;
  frMoneyGuestNote: string;
  frMoneyGuestUnlockBtn: string;
  frMoneyKindIn: string;
  frMoneyKindOut: string;
  frMoneyCategoryLabel: string;
  frMoneyCropLabel: string;
  frMoneyAmountLabel: string;
  frReceiptPhotoLabel: string;
  frNoMoney: string;
  frSeasonTotalsTitle: string;
  frProfitLabel: string;
  frLossLabel: string;
  frCostPerHaLabel: string;
  frMcCropSale: string;
  frMcOtherIncome: string;
  frMcLabour: string;
  frMcFuelTransport: string;
  frMcRentFees: string;
  frMcEquipment: string;
  frMcOtherExpense: string;
  frSecWorkers: string;
  frAddWorkerBtn: string;
  frWorkerNameLabel: string;
  frWorkerTasksLabel: string;
  frDaysWorkedLabel: string;
  frWagesPaidLabel: string;
  frWagesOwedLabel: string;
  frNoWorkers: string;
  frSecEquipment: string;
  frAddEquipmentBtn: string;
  frEqNameLabel: string;
  frDateBoughtLabel: string;
  frConditionLabel: string;
  frCondGood: string;
  frCondFair: string;
  frCondNeedsRepair: string;
  frNextServiceLabel: string;
  frServiceDueWarn: string;
  frNoEquipment: string;
  frSecEvents: string;
  frAddEventBtn: string;
  frEventTypeLabel: string;
  frEvtRainfall: string;
  frEvtDrought: string;
  frEvtFlood: string;
  frEvtPests: string;
  frEvtOther: string;
  frAffectedPlotsLabel: string;
  frNoEvents: string;
  frDeleteEntryTitle: string;
  frDeleteEntryBody: string;
  frSaveBtn: string;
  frEditBtn: string;
  frPhotoBtn: string;
  frDateLabel: string;
  frNotesLabel: string;

  // Team Access
  tmTitle: string;
  tmTitleAccent: string;
  tmSubtitle: string;
  tmOpenBtn: string;
  tmProNote: string;
  tmDeviceNote: string;
  tmFarmCodeLabel: string;
  tmFarmCodeHelp: string;
  tmCopyCodeBtn: string;
  tmCodeCopied: string;
  tmMemberCount: string;
  tmAddMemberBtn: string;
  tmFormTitle: string;
  tmFullNameLabel: string;
  tmPhoneLabel: string;
  tmRoleLabel: string;
  tmPinLabel: string;
  tmRoleOwner: string;
  tmRoleManager: string;
  tmRoleWorker: string;
  tmRoleViewer: string;
  tmPermissionsTitle: string;
  tmPermNone: string;
  tmPermView: string;
  tmPermAdd: string;
  tmSecCropsScans: string;
  tmSecPlots: string;
  tmSecInputs: string;
  tmSecMoney: string;
  tmSecWorkers: string;
  tmSecEquipment: string;
  tmSecEvents: string;
  tmMoneyWarning: string;
  tmEditAccessBtn: string;
  tmResetPinBtn: string;
  tmPauseBtn: string;
  tmResumeBtn: string;
  tmPausedBadge: string;
  tmRemoveBtn: string;
  tmRemoveConfirmTitle: string;
  tmRemoveConfirmBody: string;
  tmResetPinTitle: string;
  tmNewPinLabel: string;
  tmSaveAccessBtn: string;
  tmSaveMemberBtn: string;
  tmAddedOnLabel: string;
  tmNoMembers: string;
  tmActivityTitle: string;
  tmNoActivity: string;
  tmGuestNotice: string;
  tmSignInBtn: string;
  tmSignInTitle: string;
  tmSignInSubtitle: string;
  tmFarmCodePlaceholder: string;
  tmErrInvalidCode: string;
  tmErrInvalidCreds: string;
  tmErrPaused: string;
  tmErrLimit: string;
  tmErrName: string;
  tmErrPhone: string;
  tmErrDupPhone: string;
  tmErrPin: string;
  tmBannerSignedIn: string;
  tmNoAccessTitle: string;
  tmNoAccessBody: string;
  tmAddedByLabel: string;
  tmFilterByPersonLabel: string;
  tmFilterAllPeople: string;
  tmMemberSaved: string;
  tmAccessSaved: string;
  tmPinResetDone: string;
  tmMemberPausedToast: string;
  tmMemberResumedToast: string;
  tmMemberRemovedToast: string;
  tmMemberHomeSubtitle: string;
  // Ask BEE by voice
  avTitleBefore: string;
  avTitleHighlight: string;
  avSubtitle: string;
  avCheckedTitle: string;
  avScanLabel: string;
  avNoScanLabel: string;
  avLowConfNote: string;
  avCropRecLabel: string;
  avFarmSizeLabel: string;
  avSizeMissing: string;
  avSectorLabel: string;
  avSavedMixLabel: string;
  avDaysSinceScan: string;
  avDaysSinceTreat: string;
  avCodexMissing: string;
  avPriceMissing: string;
  avPidginToggle: string;
  avPidginOn: string;
  avQuickTitle: string;
  avQuick1: string;
  avQuick2: string;
  avQuick3: string;
  avQuick4: string;
  avQuick5: string;
  avInputLabel: string;
  avInputPlaceholder: string;
  avSpeakBtn: string;
  avStopSpeakBtn: string;
  avAskBtn: string;
  avThinking: string;
  avEmptyTitle: string;
  avEmptyBody: string;
  avReadAloudBtn: string;
  avPauseReadBtn: string;
  avStopReadBtn: string;
  avSimplifyBtn: string;
  avSourcesLabel: string;
  avNotNaturalBtn: string;
  avNotNaturalTitle: string;
  avNotNaturalPlaceholder: string;
  avNotNaturalSave: string;
  avNotNaturalSaved: string;
  avSavedNotesToggle: string;
  avDraftNotice: string;
  avMicUnsupported: string;
  avOfflineError: string;
  avPreviewNoApi: string;
  avGenericError: string;
  avMissingQuestion: string;
  avFollowUpHint: string;
  avYouLabel: string;
  avBeeLabel: string;
  // Sell my harvest / My Shop
  shTitleBefore: string;
  shTitleHighlight: string;
  shBack: string;
  shProductsForSale: string;
  shNewOrders: string;
  shSoldThisSeason: string;
  shAddProduct: string;
  shEditProduct: string;
  shTabProducts: string;
  shTabOrders: string;
  shTabShop: string;
  shTabPrices: string;
  shTabStorage: string;
  shSampleBadge: string;
  shSampleBanner: string;
  shRemoveSample: string;
  shAddSample: string;
  shSampleRemovedToast: string;
  shPaymentNote: string;
  shListen: string;
  shNoProducts: string;
  shNoOrders: string;
  shGradeLabel: string;
  shGradeA: string;
  shGradeB: string;
  shGradeC: string;
  shGradeADesc: string;
  shGradeBDesc: string;
  shGradeCDesc: string;
  shAvailAvailable: string;
  shAvailSoldOut: string;
  shAvailComingSoon: string;
  shCatGrains: string;
  shCatTubers: string;
  shCatVegetables: string;
  shCatFruits: string;
  shCatCashCrops: string;
  shCatLegumes: string;
  shCatSpicesHerbs: string;
  shCatOther: string;
  shUnitKg: string;
  shUnitBag100: string;
  shUnitTonne: string;
  shUnitBasket: string;
  shUnitPiece: string;
  shGrowRainFed: string;
  shGrowIrrigated: string;
  shGrowOrganic: string;
  shOrganicConfirm: string;
  shDelPickup: string;
  shDelMarket: string;
  shDelDeliver: string;
  shFieldName: string;
  shFieldCategory: string;
  shFieldQty: string;
  shFieldUnit: string;
  shFieldPrice: string;
  shFieldMinOrder: string;
  shFieldHarvestDate: string;
  shFieldGrade: string;
  shFieldPhotos: string;
  shFieldPhotosHint: string;
  shPhotoTooBig: string;
  shAddPhoto: string;
  shRemovePhoto: string;
  shFieldGrowing: string;
  shFieldStorage: string;
  shFieldDelivery: string;
  shFieldDelAreas: string;
  shFieldDelFee: string;
  shSaveProduct: string;
  shCancel: string;
  shPriceRequired: string;
  shNameRequired: string;
  shGradeRequired: string;
  shProductSaved: string;
  shProductDeleted: string;
  shDeleteConfirmTitle: string;
  shDeleteConfirmBody: string;
  shDelete: string;
  shEdit: string;
  shHarvestDateLabel: string;
  shMinOrderLabel: string;
  shHealthBoxTitle: string;
  shHealthNoIssues: string;
  shHealthLastScan: string;
  shHealthTreated: string;
  shHealthShowTick: string;
  shHealthHonestNote: string;
  shWaitingOk: string;
  shWaitingWarn: string;
  shWaitingUnknown: string;
  shStatusNew: string;
  shStatusAccepted: string;
  shStatusReady: string;
  shStatusDelivered: string;
  shStatusCompleted: string;
  shStatusDeclined: string;
  shStatusCancelled: string;
  shAccept: string;
  shDecline: string;
  shCounterOffer: string;
  shCounterSave: string;
  shCounterQty: string;
  shCounterPrice: string;
  shCounterNote: string;
  shMarkReady: string;
  shMarkDelivered: string;
  shMarkCompleted: string;
  shOrderTotal: string;
  shDeliveryLabel: string;
  shPhoneHidden: string;
  shCallBuyer: string;
  shWhatsAppBuyer: string;
  shRateBuyerTitle: string;
  shRateSave: string;
  shRateNotePlaceholder: string;
  shRatedLabel: string;
  shIncomeSavedNote: string;
  shSafetyTitle: string;
  shSafetyBody: string;
  shReportBuyer: string;
  shBlockBuyer: string;
  shReportReasonLabel: string;
  shReportSubmit: string;
  shReportedToast: string;
  shBlockedBadge: string;
  shBlockedToast: string;
  shOrderUpdated: string;
  shStockSoldOutNote: string;
  shShopName: string;
  shFirstName: string;
  shState: string;
  shLga: string;
  shShowLocation: string;
  shLocationHiddenNote: string;
  shAboutFarm: string;
  shShopPhoto: string;
  shCropsGrown: string;
  shCropsGrownHint: string;
  shSaveShop: string;
  shShopSaved: string;
  shPreviewShop: string;
  shClosePreview: string;
  shPreviewBanner: string;
  shBadgePhoneConfirmed: string;
  shBadgeVerifiedFarm: string;
  shReviewsLabel: string;
  shNoReviewsYet: string;
  shNoLocationPublic: string;
  shPriceGuideTitle: string;
  shPriceGuideNotice: string;
  shPriceGuideUpdated: string;
  shPriceNoData: string;
  shLogMarketPrice: string;
  shMarketName: string;
  shSaveMarketPrice: string;
  shYourPricesTitle: string;
  shPriceSaved: string;
  shStorageTitle: string;
  shStorageDraftNotice: string;
  shStorageShelfLife: string;
  shHandoverNote: string;
  shOrderCountNote: string;
  // Farm Map (PRO preview)
  fmTitleBefore: string;
  fmTitleHighlight: string;
  fmSubtitle: string;
  fmProBadge: string;
  fmBack: string;
  fmPreviewBanner: string;
  fmWhatProGives: string;
  fmProModalTitle: string;
  fmProModalBullets1: string;
  fmProModalBullets2: string;
  fmProModalBullets3: string;
  fmProHonestNote: string;
  fmFreeLimitsNote: string;
  fmUpgradeBtn: string;
  fmClose: string;
  fmTabMap: string;
  fmTabSectors: string;
  fmTabCrops: string;
  fmTabSummary: string;
  fmSampleBadge: string;
  fmSampleBanner: string;
  fmRemoveSample: string;
  fmLoadSample: string;
  fmSampleRemovedToast: string;
  fmStatusHealthy: string;
  fmStatusAttention: string;
  fmStatusProblem: string;
  fmStatusHarvestSoon: string;
  fmStatusResting: string;
  fmStageResting: string;
  fmStageUnknown: string;
  fmStageLandPrep: string;
  fmStageSeedling: string;
  fmStageVegetative: string;
  fmStageFlowering: string;
  fmStageHarvestReady: string;
  fmZoomIn: string;
  fmZoomOut: string;
  fmListViewToggle: string;
  fmMapViewToggle: string;
  fmLegendTitle: string;
  fmMarkGps: string;
  fmGpsSaved: string;
  fmGpsCopy: string;
  fmGpsCopied: string;
  fmGpsDenied: string;
  fmGpsUnavailable: string;
  fmSectorCrop: string;
  fmSectorPlanting: string;
  fmSectorHarvest: string;
  fmSectorStage: string;
  fmSectorArea: string;
  fmSectorWater: string;
  fmSectorSoil: string;
  fmSectorLastScan: string;
  fmSectorLastTreatment: string;
  fmSectorNone: string;
  fmBtnScanSector: string;
  fmBtnOpenCropRecord: string;
  fmBtnAddFarmRecord: string;
  fmListen: string;
  fmSafetyLine: string;
  fmAddSector: string;
  fmEditSector: string;
  fmSectorName: string;
  fmAreaValue: string;
  fmAreaUnit: string;
  fmUnitSqm: string;
  fmUnitPlots: string;
  fmUnitAcres: string;
  fmUnitHectares: string;
  fmShapeLabel: string;
  fmShapeRect: string;
  fmShapeSquare: string;
  fmShapeWide: string;
  fmShapeTall: string;
  fmShapeL: string;
  fmSurveyDisclaimer: string;
  fmWaterRainFed: string;
  fmWaterIrrigated: string;
  fmAssignWorkers: string;
  fmNoWorkersYet: string;
  fmSaveSector: string;
  fmSectorSaved: string;
  fmSectorDeleted: string;
  fmDeleteSectorTitle: string;
  fmDeleteSectorBody: string;
  fmOwnLimitReached: string;
  fmWorkerOnlyAssigned: string;
  fmNoAssignedSectors: string;
  fmNoSectorsYet: string;
  fmEstimateNotice: string;
  fmNoYieldData: string;
  fmExpectedYield: string;
  fmHarvestWindow: string;
  fmAreaChartTitle: string;
  fmSumTotalArea: string;
  fmSumSectors: string;
  fmSumCrops: string;
  fmSumAttention: string;
  fmSumNextHarvest: string;
  fmSumTreatments: string;
  fmSumSpent: string;
  fmSumEarned: string;
  fmShareSummary: string;
  fmCopySummary: string;
  fmSummaryCopied: string;
  fmOwnSectorsUsed: string;
  fmRestingCropHint: string;
  // My Profile, Settings, PWA, Backup, Help, About, Privacy
  prBack: string;
  prTitleBefore: string;
  prTitleHighlight: string;
  prRoleTeamMember: string;
  prLgaLabel: string;
  prEditBtn: string;
  prRowLanguage: string;
  prRowTextSize: string;
  prRowVoice: string;
  prRowPlan: string;
  prRowLimits: string;
  prRowTeam: string;
  prRowInstall: string;
  prRowBackup: string;
  prRowHelp: string;
  prRowAbout: string;
  prRowSignOut: string;
  prLangHint: string;
  prTextNormal: string;
  prTextLarge: string;
  prTextXLarge: string;
  prHighContrast: string;
  prHighContrastHint: string;
  prReduceMotion: string;
  prReduceMotionHint: string;
  prVoiceLabel: string;
  prVoiceAuto: string;
  prVoiceSpeed: string;
  prSpeedSlow: string;
  prSpeedNormal: string;
  prSpeedFast: string;
  prVoiceTestBtn: string;
  prVoiceTestSentence: string;
  prVoiceNoMatch: string;
  prVoiceUnsupported: string;
  prPlanFreeTitle: string;
  prPlanFreeDesc: string;
  prPlanProTitle: string;
  prPlanProB1: string;
  prPlanProB2: string;
  prPlanProB3: string;
  prPlanProB4: string;
  prProNotifyBtn: string;
  prProNotifySaved: string;
  prLimitsScansTitle: string;
  prLimitsScansReset: string;
  prLimitsCropTitle: string;
  prLimitsFarmTitle: string;
  prLimitsUsedOf: string;
  prLimitsFreeNote: string;
  prTestSwitchLabel: string;
  prTestOnlyBadge: string;
  prResetTestLimitsBtn: string;
  prResetTestLimitsDone: string;
  prTeamOwnerHint: string;
  prTeamOpenBtn: string;
  prTeamGuestHint: string;
  prTeamMemberHint: string;
  prStatusOnline: string;
  prStatusOffline: string;
  prOfflineNotice: string;
  prLastUpdated: string;
  prUpdateAvailable: string;
  prRefreshBtn: string;
  prInstallBtn: string;
  prInstalledText: string;
  prInstallIosTitle: string;
  prInstallIosStep1: string;
  prInstallIosStep2: string;
  prInstallUnsupported: string;
  prBackupWarn: string;
  prBackupBtn: string;
  prBackupDone: string;
  prRestoreBtn: string;
  prRestoreSummaryTitle: string;
  prRestoreSummaryBody: string;
  prRestoreConfirmBtn: string;
  prRestoreDone: string;
  prRestoreError: string;
  prDeleteDataTitle: string;
  prDeleteDataBtn: string;
  prDeleteStep1Body: string;
  prDeleteStep2Prompt: string;
  prDeleteWord: string;
  prDeleteConfirmFinal: string;
  prHelpTitle: string;
  prHelpListen: string;
  prHelpScanTitle: string;
  prHelpScanBody: string;
  prHelpMixTitle: string;
  prHelpMixBody: string;
  prHelpRecordsTitle: string;
  prHelpRecordsBody: string;
  prHelpMarketTitle: string;
  prHelpMarketBody: string;
  prSafetyTitle: string;
  prSafetyBody: string;
  prAboutVersion: string;
  prAboutTagline: string;
  prAboutDraftNote: string;
  prAboutPrivacySummary: string;
  prAboutPrivacyLink: string;
  prAboutContactLabel: string;
  prAboutContactValue: string;
  prPrivacyTitleBefore: string;
  prPrivacyTitleHighlight: string;
  prPrivacyDraftBadge: string;
  prPrivacyCollectTitle: string;
  prPrivacyCollectBody: string;
  prPrivacyWhyTitle: string;
  prPrivacyWhyBody: string;
  prPrivacyWhereTitle: string;
  prPrivacyWhereBody: string;
  prPrivacyDeleteTitle: string;
  prPrivacyDeleteBody: string;
  prPrivacyNdpaTitle: string;
  prPrivacyNdpaBody: string;
  prSignOutTitle: string;
  prSignOutBody: string;
  prDone: string;
  imgHeroFarmer: string;
  imgScanCrop: string;
  imgMixQuantity: string;
  imgMarketProduce: string;
  imgFarmField: string;
  imgCropRecord: string;
  imgCropMaize: string;
  imgCropTubers: string;
  imgSampleMaize: string;
  imgSampleTomato: string;
  imgSampleCocoa: string;
  imgStepPhoto: string;
  imgStepAnswer: string;
  imgStepSell: string;
  shCategoriesTitle: string;
  shAllCategories: string;
}

const en: Translations = {
  appName: 'BEE',
  tagline: 'Simple farm and market records for Nigeria',
  welcomeLine: 'Sign in or create an account to keep your records safe on this phone',
  welcomePhotoCaption: 'Built for everyday use at the farm and market — works right on this phone.',
  heroPart1: 'Point. ',
  heroHighlight: 'Scan.',
  heroPart2: ' Treat. Sell.',
  heroSubtitle: "The crop doctor in every Nigerian farmer's pocket.",
  whatBeeBefore: 'What ',
  whatBeeAfter: ' does',
  featScanTitle: 'Scan my crop',
  featScanDesc: 'Take a leaf photo to find disease, pests, or lack of food.',
  featMixTitle: 'Mix and quantity',
  featMixDesc: 'Find out how much medicine or fertilizer to mix safely.',
  featSellTitle: 'Sell my harvest',
  featSellDesc: 'List your crop and find buyers.',
  whyTitle: 'Why farmers use it',
  whyPoint1: 'Free for small farmers',
  whyPoint2: 'English, Yoruba, Igbo and Hausa',
  whyPoint3: 'Your records stay on your phone',
  howTitle: 'How it works',
  step1Label: 'Scan',
  step2Label: 'Treat',
  step3Label: 'Sell',
  footerSafetyNote:
    'AI estimate. Follow the product label, wear protective gear, keep children and animals away, and confirm serious cases with an extension officer.',
  brandSubtitle: 'Botanical Edge Engine',
  greetMorning: 'Good morning',
  greetAfternoon: 'Good afternoon',
  greetEvening: 'Good evening',
  greetNight: 'Hello',
  greetQuestion: 'What do you want to do today?',
  homeMotto: 'Point. Scan. Treat. Sell.',
  featureHeadingBefore: 'What do you want to ',
  featureHeadingHighlight: 'do',
  featureHeadingAfter: '?',
  editShortcuts: 'Edit my shortcuts',
  shortcutsHint: 'Tap a card to start. You can change your shortcuts any time.',
  shortcutsTitle: 'Edit my shortcuts',
  shortcutsSubtitle: 'Tick the cards you want to see on your Home page. Un-ticked cards stay in the menu and More.',
  shortcutsSaved: 'Shortcuts saved on this phone.',
  shortcutsReset: 'Show all',
  proLabel: 'PRO',
  proPreviewNote: 'Farm map preview — PRO feature coming soon. See your farms, sectors, and workers in one simple view.',
  comingSoonTitle: 'Coming soon',
  comingSoonBody: 'This page is coming soon',
  backToHome: 'Back to Home',
  menuTitle: 'Menu',
  menuLanguage: 'Language',
  menuTextSize: 'Text size',
  navScan: 'Scan',
  navSell: 'Sell',
  navMore: 'More',
  quickStatusTitle: 'Quick status',
  scansLeftLabel: 'Scans left this week',
  scansLeftValue: '150 of 150',
  scansResetNote: 'Resets on Monday',
  cropsRecordedLabel: 'Crops recorded',
  openBuyRequestsLabel: 'Open buy requests',
  ordersInProgressLabel: 'Orders in progress',
  recentScansTitle: 'Recent scans',
  noScansYet: 'No scans yet. Scan your first leaf.',
  howStep1Desc: 'Take a clear photo of an affected leaf.',
  howStep2Desc: 'Follow simple, safe mixing and care steps.',
  howStep3Desc: 'List your harvest and connect with buyers.',
  cropsKnowTitle: 'Crops BEE knows',
  swipeHint: 'Swipe to see more',
  photoPlaceholderLabel: 'Photo placeholder',
  scrollLeftLabel: 'Scroll left',
  scrollRightLabel: 'Scroll right',
  openMenuLabel: 'Open menu',
  closeMenuLabel: 'Close menu',
  featHistoryTitle: 'Scan history and Bio-Log',
  featHistoryDesc: 'See past leaf checks, recovery notes, and farm history.',
  featCropRecTitle: 'Crop record',
  featCropRecDesc: 'Keep a record of how each crop was grown and what was used on it.',
  featFarmRecTitle: 'Farm records',
  featFarmRecDesc: 'Keep the history of your whole farm in one place.',
  featVoiceTitle: 'Ask BEE by voice',
  featVoiceDesc: 'Speak your question and listen to the answer.',
  featCodexTitle: 'Crop Problem Codex',
  featCodexDesc: 'Look up crop problems. Works offline.',
  featMapTitle: 'Farm map',
  featMapDesc: 'See your farms, sectors, and workers in one simple view.',
  buyerBrowseTitle: 'Browse harvests',
  buyerBrowseDesc: 'See crops for sale near you.',
  buyerPostTitle: 'Post a buy request',
  buyerPostDesc: 'Tell farmers the crops and quantities you need.',
  buyerRequestsTitle: 'My buy requests',
  buyerRequestsDesc: 'Check and update your open buy requests.',
  buyerOrdersTitle: 'My orders',
  buyerOrdersDesc: 'Follow active orders and delivery notes.',
  buyerProfileDesc: 'View your details, role, and backups.',
  cropMaize: 'Maize',
  cropCassava: 'Cassava',
  cropTomato: 'Tomato',
  cropPepper: 'Pepper',
  cropYam: 'Yam',
  cropRice: 'Rice',
  scanPageBefore: 'Scan my ',
  scanPageHighlight: 'crop',
  scanCounterText: '{remaining} of {limit} free scans left this week',
  scanLowReminder: 'You have {remaining} free scans left this week. They reset on Monday.',
  scanCriticalReminder: 'Only {remaining} free scan(s) left this week before Monday reset.',
  scanLimitTitle: 'Weekly free scans used',
  scanLimitBody: 'You have used your free scans for this week. They return on Monday.',
  learnAboutPro: 'Learn about PRO',
  scanCropLabel: 'Crop',
  scanCropAuto: 'Auto (find the crop for me)',
  scanCropCocoa: 'Cocoa',
  scanCropPlantain: 'Plantain',
  scanCropOther: 'Other',
  scanSectorLabel: 'Sector ID',
  scanPhotoPlaceholder: 'Your photo will show here',
  btnLiveCamera: 'Live Camera Scan',
  btnUploadPhoto: 'Upload Photo',
  btnTestScan: 'Test scan (sample leaf)',
  btnScanThisPhoto: 'Scan this photo',
  btnChooseAnother: 'Choose another photo',
  tipsTitle: 'For a clear photo',
  tip1: 'Hold the phone steady in bright daylight',
  tip2: 'Fill the screen with one leaf',
  tip3: 'Avoid shadows and shaking',
  trySampleTitle: 'Try a sample',
  demoSampleLabel: 'DEMO SAMPLE',
  sampleMaizeTitle: 'Maize',
  sampleMaizeSub: 'Nitrogen deficiency',
  sampleTomatoTitle: 'Tomato',
  sampleTomatoSub: 'Early blight',
  sampleCocoaTitle: 'Cocoa',
  sampleCocoaSub: 'Healthy canopy',
  loadingMsg1: 'Looking at your leaf...',
  loadingMsg2: 'Checking for problems...',
  loadingMsg3: 'Preparing your answer...',
  scanTimeoutMsg: 'This is taking long. Check your network and try again.',
  cameraModalTitle: 'Camera',
  cameraCaptureBtn: 'Take photo',
  cameraAskPerm: 'Allow camera access to photograph one leaf in bright daylight.',
  errCameraDenied: 'BEE needs your camera. Allow it in your browser settings, or tap Upload Photo.',
  errNoNetwork: 'No network. Your photo is not lost. Try again when you are online.',
  errPhotoTooLarge: 'This photo is too large even after shrinking. Try a smaller photo.',
  errPhotoDecode: 'Could not read that photo. Please pick a JPEG or PNG image.',
  errMissingApiKey: 'The scan service is not configured yet (missing GEMINI_API_KEY on the server).',
  errBadResponse: 'Could not read the answer from the scan service. Please try again.',
  errServerError: 'The scan server had a problem analysing this photo. Please try again.',
  errRateLimit: 'Too many scans right now. Please wait a moment and try again.',
  errPreviewNoApi: 'This preview cannot run the /api/scan server function. Deploy to Vercel with GEMINI_API_KEY set, or use Test scan and the sample leaves below.',
  resultStatusHealthy: 'Healthy',
  resultStatusCheck: 'Check this',
  resultStatusProblem: 'Problem',
  resultStatusUnclear: 'Unclear',
  resultConfidenceLabel: 'Confidence',
  confidenceLow: 'Low',
  confidenceMedium: 'Medium',
  confidenceHigh: 'High',
  resultWhatISee: 'What I see',
  resultLikelyCause: 'Likely cause',
  resultWhatToDo: 'What to do',
  resultGrowthStage: 'Growth stage',
  resultSectorLabel: 'Sector',
  resultUnclearTitle: 'Please take a clearer photo',
  resultUnclearBody: 'We could not clearly see a plant leaf in this photo. Follow the tips below and try again.',
  btnScanAnother: 'Scan another',
  btnListen: 'Listen',
  btnStopListening: 'Stop',
  speechNotSupported: 'Reading aloud is not supported on this browser.',
  btnPauseListening: 'Pause',
  btnResumeListening: 'Resume',
  btnReplayListening: 'Replay',
  resMissingDetails: 'Some details are missing. Try scanning again.',
  resHowSureTitle: 'How sure is BEE',
  resOtherCausesTitle: 'Other possible causes',
  resSoilTestNote: 'Get a soil test or ask an extension officer.',
  resGeneralAdviceTitle: 'Extra care',
  resTreatmentTitle: 'Treatment',
  remedyTypeFertilizer: 'Fertilizer',
  remedyTypeFungicide: 'Fungicide',
  remedyTypeInsecticide: 'Insecticide',
  remedyTypeOrganic: 'Organic',
  remedyTypeCultural: 'Cultural practice',
  applyBroadcast: 'Broadcast',
  applySideDress: 'Side-dress',
  applyRing: 'Ring around base',
  applyFoliar: 'Foliar feed',
  applySpray: 'Spray',
  applyOther: 'Other method',
  resExampleProducts: 'Example products',
  resHowToApply: 'How to apply',
  resWhenToApply: 'When',
  resTypicalAmount: 'Typical amount',
  resCheckLabelExact: 'Check the product label for the exact amount.',
  resEstimatedCost: 'Estimated cost',
  resCostEstimateNote: 'estimate, prices vary by market',
  resOrganicOption: 'Cheaper or organic option',
  resWhereToGet: 'Where to get it: licensed agro-dealer or ADP extension office',
  resNafdacConfirm: 'Confirm NAFDAC registration before buying.',
  resHowMuchBtn: 'How much should I use?',
  resSafetyTitle: 'Safety note',
  resSafetyWaitingPeriod: 'Do not harvest until the waiting period on the product label has passed.',
  resHelpfulTitle: 'Was this helpful?',
  resHelpfulYes: 'Yes, looks right',
  resHelpfulNo: 'No, something is wrong',
  resHelpfulThanks: 'Thank you. Your feedback is saved on this phone.',
  resFeedbackReasonLabel: 'What went wrong?',
  resReasonWrongCrop: 'Wrong crop',
  resReasonWrongProblem: 'Wrong problem',
  resReasonUnsafeAdvice: 'Unsafe advice',
  resReasonOther: 'Other',
  resFeedbackNoteLabel: 'Tell us more (optional)',
  resFeedbackSubmit: 'Save report',
  resFeedbackSaved: 'Report saved on this phone.',
  resReportBadTranslation: 'Report bad translation',
  resTranslationReported: 'Translation report saved on this phone.',
  resActionsTitle: 'More actions',
  resRescanBtn: 'Rescan this plot later',
  resRescanTitle: 'Set a rescan reminder',
  resRescanDateLabel: 'Reminder date',
  resRescanSave: 'Save reminder',
  resRescanSaved: 'Reminder saved. Your next scan can link to this result.',
  resRescanBadge: 'Rescan reminder',
  resMarkTreatedBtn: 'Mark as treated',
  resTreatedTitle: 'Mark this plot as treated',
  resTreatedDateLabel: 'Treatment date',
  resTreatedNotesLabel: 'Notes (optional)',
  resTreatedSave: 'Save treatment',
  resTreatedSaved: 'Saved as treated.',
  resTreatedBadge: 'Treated',
  resSaveCropRecordBtn: 'Save to a crop record',
  resShareBtn: 'Share',
  resShareCopied: 'Summary copied so you can paste and share it.',
  resShareFailed: 'Could not share on this device.',
  resHealthyTitle: 'Your crop looks healthy',
  resHealthyBody: 'No disease, pest, or nutrient stress was seen in this photo. Keep checking your farm regularly.',
  resPreventionTipsTitle: 'Prevention tips',
  resUnclearTipDaylight: 'Bright daylight',
  resUnclearTipOneLeaf: 'One leaf filling the screen',
  resUnclearTipNoShadow: 'No shadows',
  resUnclearTipSteady: 'Hold the phone steady',
  resAttachedScanTitle: 'Attached scan',
  resLinkedFromLabel: 'Linked to earlier scan',
  resDateLabel: 'Date',
  resSpeechSafetyPrefix: 'Safety warning first.',
  resSpeechAmountPrefix: 'Typical amount range.',
  mixTitleBefore: 'Mix and ',
  mixTitleHighlight: 'quantity',
  mixSubtitle: 'Find out how much medicine or fertilizer to mix safely.',
  mixNoActiveScanTitle: 'No active scan yet',
  mixNoActiveScanBody: 'Scan a leaf first to load its treatment, or type a product and label rate below.',
  mixOpenCodexBtn: 'Open Crop Problem Codex',
  mixOrPickByHand: 'Or pick a remedy by hand',
  mixCategoryLabel: 'What are you mixing?',
  mixFertilizerBtn: 'Fertilizer',
  mixSprayBtn: 'Spray',
  mixSelectRemedyLabel: 'Choose a treatment from your scan',
  mixProductNameLabel: 'Product name',
  mixProductNamePlaceholder: 'For example: Urea, NPK 20-10-10, Mancozeb',
  mixFarmSizeLabel: 'Farm size',
  mixFarmUnitLabel: 'Unit',
  mixUnitPlants: 'Plants',
  mixUnitSqm: 'Square metres (m²)',
  mixUnitHectares: 'Hectares (ha)',
  mixPlantsPerHaLabel: 'Plants per hectare (for converting)',
  mixGrowthStageLabel: 'Growth stage',
  mixLabelRateLabel: 'Product label rate',
  mixRateUnitLabel: 'Rate unit',
  mixRateGPerPlant: 'Grams per plant',
  mixRateKgPerHa: 'Kilograms per hectare',
  mixRateMlPer15L: 'Millilitres per 15 L tank',
  mixRateGPer15L: 'Grams per 15 L tank',
  mixRateMlPerL: 'Millilitres per litre',
  mixRateGPerL: 'Grams per litre',
  mixRateLPerHa: 'Litres per hectare',
  mixScanRangeHint: 'Scan typical range',
  mixUseLowBtn: 'Use low',
  mixUseMidBtn: 'Use middle',
  mixUseHighBtn: 'Use high',
  mixKnapsackLabel: 'Knapsack tank size (litres)',
  mixSprayModeLabel: 'How do you know your spray volume?',
  mixModeLitresHa: 'Litres per hectare',
  mixModeTanksPlot: 'Tanks per plot',
  mixSprayLHaLabel: 'Litres of spray per hectare',
  mixTanksPlotLabel: 'Number of tanks for this plot',
  mixShopPriceLabel: 'Shop price in Naira (optional)',
  mixShopPackFertLabel: 'Bag or pack size (kg)',
  mixShopPackSprayLabel: 'Bottle or pack size (ml or g)',
  mixOptionalPriceHint: 'Type the price at your agro-dealer to see the exact cost.',
  mixWaitingDaysLabel: 'Pre-harvest waiting period (days from label)',
  mixWaitingDaysHint: 'Leave blank if the label does not list it. We will never guess.',
  mixCalculateBtn: 'Calculate safely',
  mixCalculateAgainBtn: 'Calculate again',
  mixResultTitle: 'Your mixing amounts',
  mixAmountPerPlant: 'Amount per plant',
  mixAmountPerHa: 'Amount per hectare',
  mixTotalForFarm: 'Total for this farm',
  mixBags50kg: '50 kg bags',
  mixProductPerTank: 'Product per tank',
  mixTanksNeeded: 'Number of tanks needed',
  mixTotalSprayVol: 'Total spray water',
  mixTotalProduct: 'Total product needed',
  mixLocalMeasuresTitle: 'Helpful measuring guides',
  mixBottleCapLabel: 'Bottle caps (approx.)',
  mixMilkTinLabel: 'Milk tins (approx.)',
  mixProperMeasureNote: 'Use a proper measure for chemicals.',
  mixExactCostLabel: 'Exact cost (from shop price)',
  mixEstCostLabel: 'Estimated cost',
  mixWaitHarvestLine: 'Do not harvest before {date}.',
  mixShowWorkingBtn: 'Show the working',
  mixHideWorkingBtn: 'Hide the working',
  mixWorkingTitle: 'Step-by-step calculation',
  mixSaveCalcBtn: 'Save this calculation',
  mixSavedToast: 'Calculation saved on this phone.',
  mixLargeWarnTitle: 'These numbers look unusually large',
  mixLargeWarnBody: 'Double-check your farm size, unit, and product label rate before mixing anything.',
  mixErrRequired: 'Enter a number.',
  mixErrPositive: 'Number must be greater than zero.',
  mixErrTooLarge: 'Number is too large. Check the unit.',
  mixErrMissingRate: 'Type the label rate from the product pack.',
  mixSpeechRepeatHint: 'Repeating the amounts.',
  histTitleBefore: 'Scan history and ',
  histTitleHighlight: 'Bio-Log',
  histSubtitle: 'See past leaf checks, recovery notes, and farm history.',
  histTotalScans: 'Total scans',
  histActiveProblems: 'Active problems',
  histRecovered: 'Recovered',
  histRecoveryRateTitle: 'Recovery rate',
  histRecoveryRateDesc: '{recovered} of {treated} treated problems marked recovered',
  histNoTreatedYet: 'No treated problems yet.',
  histEmptyTitle: 'No scans yet. Scan your first leaf.',
  histNoMatches: 'No scans match your search or filters.',
  histSearchLabel: 'Search by crop or problem',
  histSearchPlaceholder: 'Example: maize, blight, urea',
  histFilterCrop: 'Crop',
  histFilterSector: 'Sector',
  histFilterStatus: 'Status',
  histFilterFrom: 'From date',
  histFilterTo: 'To date',
  histAllCrops: 'All crops',
  histAllSectors: 'All sectors',
  histAllStatuses: 'All statuses',
  histClearFilters: 'Clear filters',
  histStatusProblem: 'Problem',
  histStatusTreated: 'Treated',
  histStatusImproving: 'Improving',
  histStatusNotImproving: 'Not improving',
  histStatusRecovered: 'Recovered',
  histStatusHealthy: 'Healthy',
  histStatusUnclear: 'Unclear',
  histViewList: 'All scans',
  histViewSector: 'By sector',
  histSectorCountScans: '{count} scans',
  histRescanToCheck: 'Rescan to check',
  histOpenResult: 'Open result',
  histTreatedProductLabel: 'Product used',
  histTreatedAmountLabel: 'Amount used',
  histBeforeAfterTitle: 'Before and after',
  histBeforeLabel: 'Before',
  histAfterLabel: 'After',
  histChooseOutcome: 'How does the crop look now?',
  histOutcomeSaved: 'Recovery status updated.',
  histExportBtn: 'Export my history',
  histExportDone: 'History spreadsheet (CSV) downloaded.',
  histDeleteBtn: 'Delete scan',
  histDeleteTitle: 'Delete this scan?',
  histDeleteBody: 'This removes the scan and its saved photo from this phone.',
  histDeletedToast: 'Scan deleted.',
  histFreeNote: 'No limit on history. Viewing, searching, and exporting are always free.',
  btnCreateAccount: 'Create account',
  btnSignIn: 'Sign in',
  btnContinueGuest: 'Continue without an account',
  back: 'Back',
  cancel: 'Cancel',
  save: 'Save changes',
  close: 'Close',
  done: 'Done',
  deleteLabel: 'Delete',
  edit: 'Edit',
  show: 'Show',
  hide: 'Hide',
  optional: 'Optional',
  yes: 'Yes',
  no: 'No',
  or: 'or',
  filterAll: 'All',
  navHome: 'Home',
  navRecords: 'Records',
  navProfile: 'Profile',

  createTitle: 'Create account',
  createSubtitle: 'Set up your profile on this phone in under a minute.',
  rolePrompt: 'Who are you?',
  roleFarmer: 'I am a Farmer',
  roleBuyer: 'I am a Buyer',
  fieldFullName: 'Full name',
  fieldFullNamePlaceholder: 'e.g. Amina Bello',
  fieldPhone: 'Phone number',
  fieldPhonePlaceholder: 'e.g. 0803 123 4567',
  fieldPin: '4-digit PIN',
  fieldPinHint: 'Choose 4 numbers you can remember easily.',
  fieldConfirmPin: 'Confirm PIN',
  fieldLanguage: 'Language',
  fieldState: 'State',
  selectStatePlaceholder: 'Select your state',
  farmerExtrasTitle: 'Farm details',
  fieldFarmLocation: 'Farm location',
  fieldFarmLocationPlaceholder: 'Village, town, or LGA',
  fieldFamilyFarm: 'I farm for my family',
  fieldFamilyFarmHelp: 'Tick this if you mostly grow food for your household.',
  buyerExtrasTitle: 'Buying details',
  fieldBusinessName: 'Business name',
  fieldBusinessNamePlaceholder: 'e.g. Kano Grain Traders',
  fieldBuyerType: 'Buyer type',
  selectBuyerTypePlaceholder: 'Select buyer type',
  fieldAreasServed: 'Areas served',
  fieldAreasServedPlaceholder: 'e.g. Ibadan, Ogbomoso, Lagos',
  fieldCropsWanted: 'Crops wanted',
  fieldCustomCropPlaceholder: 'Add another crop',
  btnAddCrop: 'Add',
  termsAgreeLabel: 'I agree to the terms and privacy notice',
  privacyNoticeTitle: 'Plain-language privacy notice',
  privacyNoticeBody:
    'Your account details, farm records, and buying requests stay on this phone only. Nothing is sent to another server or shared with anyone. Your PIN is turned into a scrambled code (hash) before saving. If you clear this browser or lose this phone, export a backup first so you can bring your records back.',
  moveGuestTitle: 'Move your guest records',
  moveGuestBody: 'You have {count} record(s) saved under your guest profile on this phone.',
  moveGuestCheckbox: 'Move my guest records into this new account',

  buyerTypes: {
    market_trader: 'Market trader',
    aggregator: 'Aggregator',
    processor: 'Processor',
    cooperative: 'Cooperative',
    feed_mill: 'Feed mill',
    exporter: 'Exporter',
    warehouse: 'Warehouse',
    institution: 'Institution',
  },

  errFullName: 'Enter your full name',
  errPhone: 'Enter a phone number',
  errPhoneInvalid: 'Enter a valid phone number (7 to 15 digits)',
  errPhoneExists: 'An account with this phone number already exists on this phone. Try signing in instead.',
  errPinLength: 'PIN must be 4 digits',
  errPinMismatch: 'PINs do not match',
  errState: 'Select your state',
  errTerms: 'Please tick the box to agree to the terms and privacy notice',
  errBusinessName: 'Enter your business name',
  errBuyerType: 'Select your buyer type',
  errSignInWrong: 'Phone number or PIN is not correct',
  errNoAccountFound: 'No account with that phone number was found on this phone',
  errResetMismatch: 'The name and phone number do not match any account on this phone',
  errLockout: 'Too many wrong tries. Wait {seconds}s before trying again.',
  errCropRequired: 'Enter a crop name',
  errQtyRequired: 'Enter a quantity greater than 0',

  signInTitle: 'Sign in',
  signInSubtitle: 'Use the phone number and 4-digit PIN saved on this phone.',
  btnTryAgain: 'Try again',
  btnForgotPin: 'Forgot PIN',
  forgotTitle: 'Reset your PIN',
  forgotExplain:
    'Your account is saved on this phone only. You can reset the PIN after confirming your name and phone number.',
  btnVerifyIdentity: 'Confirm details',
  btnSetNewPin: 'Save new PIN',
  forgotVerifiedMessage: 'We found your account ({name}). Choose a new 4-digit PIN below.',
  forgotSuccessMessage: 'Your PIN has been updated. You can sign in now.',
  newPinLabel: 'New 4-digit PIN',
  confirmNewPinLabel: 'Confirm new PIN',
  attemptsLeftLabel: '{count} attempt(s) left before a 1-minute pause.',
  signInWaitButton: 'Wait {seconds}s',

  guestNote: 'Your records are saved on this phone only. Create an account to keep them under your name.',
  guestBadge: 'Guest profile',
  guestCreateAccountCta: 'Create account',

  farmerHomeTitle: 'Farmer workspace',
  farmerHomeSub: 'Track what you grow, harvest, and have ready to sell.',
  farmerAddRecord: 'Add harvest record',
  farmerRecordsTitle: 'Your farm records',
  farmerEmptyTitle: 'No farm records yet',
  farmerEmptyBody: 'Add your first crop or harvest record to keep track of quantities and expected prices on this phone.',
  farmerSummaryPlots: 'Total records',
  farmerSummaryTotal: 'Estimated value',
  farmerSummaryReady: 'Ready to sell',
  fieldCropName: 'Crop',
  fieldCropPlaceholder: 'e.g. Maize, Cassava, Rice',
  fieldQuantity: 'Quantity',
  fieldQuantityPlaceholder: 'e.g. 20',
  fieldUnit: 'Unit',
  fieldExpectedPrice: 'Expected price per unit (₦)',
  fieldExpectedPricePlaceholder: 'e.g. 45000',
  fieldStatus: 'Status',
  fieldNotes: 'Notes',
  fieldNotesPlaceholder: 'Grade, moisture, harvest date, or plot note',
  statusGrowing: 'Growing',
  statusHarvested: 'Harvested',
  statusReady: 'Ready to sell',
  statusSold: 'Sold',

  buyerHomeTitle: 'Buyer workspace',
  buyerHomeSub: 'Keep your crop buying requests and market notes in one place.',
  buyerAddRequest: 'Add buying request',
  buyerRecordsTitle: 'Your buying requests',
  buyerEmptyTitle: 'No buying requests yet',
  buyerEmptyBody: 'Add the crops you want to buy, quantities, and target prices to keep your orders organized.',
  buyerSummaryOpen: 'Open requests',
  buyerSummaryVolume: 'Estimated budget',
  buyerSummaryCrops: 'Crops tracked',
  fieldTargetPrice: 'Target price per unit (₦)',
  fieldTargetPricePlaceholder: 'e.g. 42000',
  fieldDeliveryArea: 'Delivery or pickup area',
  fieldDeliveryAreaPlaceholder: 'e.g. Bodija Market, Ibadan',
  statusOpen: 'Open',
  statusNegotiating: 'Negotiating',
  statusFulfilled: 'Fulfilled',

  unitBags: 'Bags',
  unitKg: 'Kg',
  unitTonnes: 'Tonnes',
  unitCrates: 'Crates',
  unitBaskets: 'Baskets',
  unitTubers: 'Tubers',

  profileTitle: 'Profile',
  profileSubtitle: 'Manage your details, role, and backups on this phone.',
  profileNameLabel: 'Full name',
  profilePhoneLabel: 'Phone number',
  profileLanguageLabel: 'Language',
  profileStateLabel: 'State',
  profileRoleLabel: 'Account type',
  profileLocationLabel: 'Farm location',
  profileFamilyLabel: 'Farming for family',
  profileBusinessLabel: 'Business name',
  profileBuyerTypeLabel: 'Buyer type',
  profileAreasLabel: 'Areas served',
  profileCropsLabel: 'Crops wanted',
  notSet: 'Not set',
  cloudNote: 'Cloud accounts that work on every phone are coming soon.',
  switchToBuyer: 'Switch to Buyer',
  switchToFarmer: 'Switch to Farmer',
  switchRoleSuccessFarmer: 'Switched to Farmer view. All your records were kept.',
  switchRoleSuccessBuyer: 'Switched to Buyer view. All your records were kept.',
  exportData: 'Export my data',
  importData: 'Import my data',
  exportSuccess: 'Backup file downloaded to this device.',
  importSuccess: 'Data imported successfully ({count} record(s)).',
  importError: 'Could not read that backup file. Please choose a valid BEE backup JSON file.',
  importConfirmTitle: 'Import backup data?',
  importConfirmBody: 'This will restore {count} record(s) from the backup file into your current profile on this phone.',
  importConfirmBtn: 'Import data',
  signOut: 'Sign out',
  signOutConfirmTitle: 'Sign out of BEE?',
  signOutConfirmBody: 'Your account and records stay safely saved on this phone. You can sign back in anytime with your phone number and PIN.',
  deleteAccount: 'Delete my account and data',
  deleteConfirmTitle: 'Delete your account and data?',
  deleteConfirmBody: 'This permanently removes your account and all saved records from this phone. Export a backup first if you want to keep a copy.',
  deleteConfirmBtn: 'Delete permanently',
  profileSaved: 'Profile details updated.',
  recordSaved: 'Record saved on this phone.',
  recordDeleted: 'Record deleted.',
  deleteRecordTitle: 'Delete this record?',
  deleteRecordBody: 'This removes "{crop}" from this phone.',
  accountCreatedToast: 'Account created and saved on this phone.',
  guestMovedNote: 'Your guest records were moved into your new account.',
  backupSectionTitle: 'Manual backup',
  accountSectionTitle: 'Account actions',
  onThisPhoneNote: 'Saved on this phone only',
  familyFarmYes: 'Yes, I farm for my family',
  familyFarmNo: 'Commercial farming',
  crTitle: 'Crop record',
  crTitleAccent: 'record',
  crSubtitle: 'Keep a record of how each crop was grown and what was used on it.',
  crLimitCounter: '{left} of {limit} free records left',
  crLimitGentleReminder: 'You have {left} free record additions left. Viewing, editing, exporting and PDF reports stay free.',
  crLimitUrgentReminder: 'Only {left} free record additions left. You can still view, edit, export and print reports anytime.',
  crLimitReachedTitle: 'Free record limit reached',
  crLimitReachedBody: 'You have used all {limit} free record additions. Your existing crops are safe — viewing, editing, exporting and PDF reports remain free.',
  crTabActive: 'Active crops',
  crTabPast: 'Past crops',
  crStartNewBtn: 'Start a new crop record',
  crStartLikeThisBtn: 'Start a new crop like this one',
  crExportCsvBtn: 'Export CSV',
  crExportedNote: 'Crop records downloaded as CSV.',
  crEmptyActiveTitle: 'No active crops yet',
  crEmptyActiveBody: 'Start a crop record to track planting, activities, check-ins, scans, treatments and harvest.',
  crEmptyPastTitle: 'No past crops yet',
  crEmptyPastBody: 'When you close a harvested crop record, it moves here for future reference.',
  crDayCount: 'Day {days}',
  crStatusActive: 'Active',
  crStatusPast: 'Past crop',
  crFormCreateTitle: 'Start a new crop record',
  crFormEditTitle: 'Edit crop details',
  crCropLabel: 'Crop',
  crCropPlaceholder: 'e.g. Maize, Tomato, Cassava',
  crVarietyLabel: 'Variety (optional)',
  crVarietyPlaceholder: 'e.g. SAMMAZ 15, Roma',
  crFarmLabel: 'Farm name or location',
  crFarmPlaceholder: 'e.g. Main farm, Behind house',
  crSectorLabel: 'Sector ID',
  crPlantingDateLabel: 'Planting date',
  crAreaLabel: 'Area or number of plants',
  crAreaPlaceholder: 'e.g. 2 plots, 0.5 ha, 400 plants',
  crSeedSourceLabel: 'Seed source',
  crSeedSourcePlaceholder: 'e.g. Agro-dealer, saved seed, ADP',
  crSoilTypeLabel: 'Soil type',
  crWaterSourceLabel: 'Water source',
  crStageLabel: 'Current stage',
  crCoverPhotoLabel: 'Crop photo (optional)',
  crUploadPhotoBtn: 'Choose photo',
  crSaveRecordBtn: 'Save crop record',
  crRequiredError: 'Enter crop name, farm, Sector ID and planting date.',
  crWaterRain: 'Rain',
  crWaterWell: 'Well',
  crWaterBorehole: 'Borehole',
  crWaterRiver: 'River',
  crSoilLoam: 'Loam',
  crSoilClay: 'Clay',
  crSoilSandy: 'Sandy',
  crSoilSilt: 'Silt',
  crSoilMixed: 'Mixed',
  crSoilUnknown: 'Not sure',
  crStageLandPrep: 'Land prep',
  crStagePlanted: 'Planted',
  crStageSeedling: 'Seedling',
  crStageVegetative: 'Growing',
  crStageFlowering: 'Flowering',
  crStageFruiting: 'Fruiting',
  crStageReady: 'Ready to harvest',
  crStageHarvested: 'Harvested',
  crBackToList: 'All crop records',
  crEditDetailsBtn: 'Edit details',
  crCloseCropBtn: 'Close record',
  crReopenCropBtn: 'Move back to active',
  crDeleteCropBtn: 'Delete crop',
  crDeleteCropTitle: 'Delete this crop record?',
  crDeleteCropBody: 'This removes "{crop}" and its entries from this phone. Deleting does not add free records back.',
  crDeleteEntryTitle: 'Delete this entry?',
  crDeleteEntryBody: 'This entry will be removed. Deleting does not add free records back.',
  crCreateReportBtn: 'Create report',
  crSellHarvestBtn: 'Sell this harvest',
  crClosedBanner: 'Closed crop moved to Past crops.',
  crWaitingCardTitle: 'Pre-harvest waiting period',
  crDoNotHarvestBefore: 'Do not harvest before {date}',
  crSafeToHarvestAfter: 'Waiting period ended on {date}',
  crUnknownWaitingWarn: 'One or more treatments have no waiting period entered. Check the product label and add the days below. BEE never guesses waiting periods.',
  crWaitingDaysLabel: 'Waiting days from label',
  crWaitingDaysHint: 'Leave empty if unknown — never guess.',
  crSectionTimeline: 'Timeline of activities',
  crAddActivityBtn: 'Add activity',
  crNoActivities: 'No activities logged yet.',
  crActivityTypeLabel: 'Activity',
  crActivityDateLabel: 'Date',
  crActivityNotesLabel: 'Notes',
  crActivityLandPrep: 'Land preparation',
  crActivityPlanting: 'Planting',
  crActivityWeeding: 'Weeding',
  crActivityWatering: 'Watering',
  crActivityFertilizer: 'Fertilizer',
  crActivityPruning: 'Pruning',
  crActivityOther: 'Other',
  crSectionCheckIns: 'Weekly check-ins',
  crAddCheckInBtn: 'Add check-in',
  crNoCheckIns: 'No weekly check-ins yet.',
  crCheckInDateLabel: 'Date',
  crCheckInNoteLabel: 'Short note',
  crCheckInNotePlaceholder: 'How does the crop look this week?',
  crSpeakNoteBtn: 'Speak note',
  crStopSpeakBtn: 'Stop listening',
  crSpeakOfflineNote: 'Voice typing needs internet. You can type your note now.',
  crSpeakUnsupportedNote: 'Voice typing is not available in this browser.',
  crGalleryTitle: 'Growth photo gallery',
  crNoGalleryPhotos: 'Add check-in photos to see growth over time.',
  crSectionScans: 'Linked scans',
  crNoLinkedScans: 'No scans linked to this crop yet.',
  crLinkedScansHint: 'Scans with matching crop and Sector ID appear here automatically.',
  crOpenScanBtn: 'Open scan',
  crSectionTreatments: 'Treatments',
  crAddTreatmentBtn: 'Add treatment',
  crUseLastScanBtn: 'Use the treatment from my last scan',
  crNoLastScanNote: 'No linked scan with a treatment found yet.',
  crPrefilledFromScan: 'Filled from your last scan. Confirm the dose and label waiting days.',
  crNoTreatments: 'No treatments recorded yet.',
  crActiveIngredientLabel: 'Active ingredient',
  crBrandLabel: 'Brand name',
  crAmountLabel: 'Amount used',
  crUnitLabel: 'Unit',
  crMethodLabel: 'Method',
  crAreaTreatedLabel: 'Area treated',
  crTreatmentDateLabel: 'Date',
  crCostNairaLabel: 'Cost in Naira (₦)',
  crResultLabel: 'Result',
  crResultNotYet: 'Not checked yet',
  crResultRecovered: 'Recovered',
  crResultImproving: 'Improving',
  crResultNotImproving: 'Not improving',
  crMethodSpray: 'Spray',
  crMethodBroadcast: 'Broadcast',
  crMethodSideDress: 'Side-dress',
  crMethodRing: 'Ring',
  crMethodFoliar: 'Foliar',
  crMethodDrench: 'Drench',
  crMethodOther: 'Other',
  crSectionHarvest: 'Harvest',
  crAddHarvestBtn: 'Add harvest',
  crNoHarvests: 'No harvest recorded yet.',
  crHarvestDateLabel: 'Harvest date',
  crQuantityLabel: 'Quantity',
  crQualityGradeLabel: 'Quality grade',
  crLossesLabel: 'Losses',
  crLossesPlaceholder: 'e.g. 2 crates bruised, none',
  crGradeA: 'Grade A',
  crGradeB: 'Grade B',
  crGradeC: 'Grade C',
  crGradeMixed: 'Mixed',
  crCloseAfterHarvestHint: 'Finished harvesting? Close the record to move it to Past crops.',
  crReportTitle: 'Crop record report',
  crReportGenerated: 'Created on {date}',
  crReportPrintBtn: 'Print or save as PDF',
  crReportCloseBtn: 'Back to record',
  crReportCropDetails: 'Crop details',
  crReportProblems: 'Problems and scans',
  crReportChemicals: 'Treatments and chemicals used',
  crReportTotalCost: 'Total treatment cost',
  crReportNoEntries: 'None recorded',
  crSaveEntryBtn: 'Save entry',
  crEditBtn: 'Edit',
  crSavedToast: 'Saved on this phone.',
  crAttachedScanBanner: 'Scan ready to link: {crop} — {problem}',
  crAttachToThisCropBtn: 'Link scan to this crop',
  crUnknownValue: 'Not specified',
  frTitle: 'Farm records',
  frTitleAccent: 'records',
  frSubtitle: 'Keep the history of your whole farm in one place.',
  frLimitCounter: '{left} of {limit} free records left',
  frLimitGentleReminder: 'You have {left} free farm record additions left. Viewing, editing, exporting and backup stay free.',
  frLimitUrgentReminder: 'Only {left} free farm record additions left. Viewing, editing, exporting and backup remain free.',
  frLimitReachedTitle: 'Free farm record limit reached',
  frLimitReachedBody: 'You have used all {limit} free farm record additions. Everything saved is safe — viewing, editing, exporting and printing stay free.',
  frExportCsvBtn: 'Export my farm records',
  frExportedNote: 'Farm records downloaded as CSV.',
  frPrintSummaryBtn: 'Printable summary',
  frPrintCloseBtn: 'Back to farm records',
  frPrintTitle: 'Farm records summary',
  frSummaryTitle: 'Farm summary',
  frSumActiveCrops: 'Active crops',
  frSumMoneyIn: 'Money in (month)',
  frSumMoneyOut: 'Money out (month)',
  frSumLowStock: 'Low stock',
  frSumTasksDue: 'Tasks due',
  frSumLockedHint: 'Unlock Money with PIN',
  frSearchPlaceholder: 'Search all farm records...',
  frSearchClear: 'Clear',
  frSearchEmpty: 'No matching farm records found.',
  frFastTemplatesTitle: 'Quick add templates',
  frTplBoughtFertilizer: 'Bought fertilizer',
  frTplPaidWorker: 'Paid worker',
  frTplSoldCrop: 'Sold crop',
  frEstimateLabel: 'This amount is an estimate',
  frEstimateBadge: 'Estimate',
  frSavedToast: 'Saved on this phone.',
  frStockDeductedToast: 'Stock reduced: {name} ({left} {unit} left).',
  frSecProfile: 'Farm profile',
  frFarmNameLabel: 'Farm name',
  frStateLabel: 'State',
  frLgaLabel: 'LGA',
  frCommunityLabel: 'Community / town',
  frTotalAreaHaLabel: 'Total area (hectares)',
  frLandTypeLabel: 'Land type',
  frLandOwned: 'Owned',
  frLandRented: 'Rented',
  frLandFamily: 'Family land',
  frLandShared: 'Shared',
  frSoilLabel: 'Soil type',
  frWaterLabel: 'Water source',
  frSaveProfileBtn: 'Save farm profile',
  frEditProfileBtn: 'Edit profile',
  frSecPlots: 'Plots',
  frAddPlotBtn: 'Add plot',
  frPlotSectorLabel: 'Sector ID',
  frPlotSizeLabel: 'Plot size',
  frPlotCurrentCropLabel: 'Current crop',
  frPlotLastCropLabel: 'Last crop',
  frPlotSeasonsLabel: 'Seasons of current crop',
  frNoPlots: 'No plots added yet.',
  frSuggestionTag: 'Suggestion',
  frSuggestLegume: '{crop} was grown here for {seasons} seasons. Consider a legume next.',
  frSuggestRotate: '{crop} was grown here for {seasons} seasons. Consider rotating to another crop family.',
  frSecInputs: 'Inputs and stock',
  frAddInputBtn: 'Add input',
  frInputCategoryLabel: 'Type',
  frInputNameLabel: 'Item name',
  frSupplierLabel: 'Supplier',
  frQtyBoughtLabel: 'Quantity bought',
  frQtyLeftLabel: 'Quantity left',
  frPriceNairaLabel: 'Price (₦)',
  frExpiryDateLabel: 'Expiry date',
  frNoInputs: 'No inputs or stock recorded yet.',
  frLowStockWarn: 'Low stock',
  frExpirySoonWarn: 'Expiry near',
  frExpiredWarn: 'Expired',
  frCatSeed: 'Seed',
  frCatFertilizer: 'Fertilizer',
  frCatChemical: 'Chemicals',
  frCatTool: 'Tools',
  frCatFuel: 'Fuel',
  frCatOther: 'Other',
  frSecMoney: 'Money',
  frAddMoneyBtn: 'Add money entry',
  frMoneyPinTitle: 'Enter your account PIN',
  frMoneyPinBody: 'Your money entries are protected. Enter your 4-digit account PIN to view or add income and expenses.',
  frMoneyPinLabel: '4-digit PIN',
  frMoneyUnlockBtn: 'Unlock Money',
  frMoneyLockBtn: 'Lock Money',
  frMoneyPinWrong: 'That PIN is not correct. Try again.',
  frMoneyGuestNote: 'Guest mode has no PIN set. Create an account later to lock your money records with a PIN.',
  frMoneyGuestUnlockBtn: 'Show Money section',
  frMoneyKindIn: 'Money in',
  frMoneyKindOut: 'Money out',
  frMoneyCategoryLabel: 'Category',
  frMoneyCropLabel: 'Crop (optional)',
  frMoneyAmountLabel: 'Amount (₦)',
  frReceiptPhotoLabel: 'Receipt photo (optional)',
  frNoMoney: 'No money entries recorded yet.',
  frSeasonTotalsTitle: 'Totals per season',
  frProfitLabel: 'Profit',
  frLossLabel: 'Loss',
  frCostPerHaLabel: 'Cost per hectare',
  frMcCropSale: 'Crop sale',
  frMcOtherIncome: 'Other income',
  frMcLabour: 'Labour',
  frMcFuelTransport: 'Fuel and transport',
  frMcRentFees: 'Rent and fees',
  frMcEquipment: 'Equipment',
  frMcOtherExpense: 'Other expense',
  frSecWorkers: 'Workers',
  frAddWorkerBtn: 'Add worker',
  frWorkerNameLabel: 'Worker name',
  frWorkerTasksLabel: 'Tasks',
  frDaysWorkedLabel: 'Days worked',
  frWagesPaidLabel: 'Wages paid (₦)',
  frWagesOwedLabel: 'Wages owed (₦)',
  frNoWorkers: 'No worker entries yet.',
  frSecEquipment: 'Equipment',
  frAddEquipmentBtn: 'Add equipment',
  frEqNameLabel: 'Item name',
  frDateBoughtLabel: 'Date bought',
  frConditionLabel: 'Condition',
  frCondGood: 'Good',
  frCondFair: 'Fair',
  frCondNeedsRepair: 'Needs repair',
  frNextServiceLabel: 'Next service date',
  frServiceDueWarn: 'Service due',
  frNoEquipment: 'No equipment recorded yet.',
  frSecEvents: 'Events',
  frAddEventBtn: 'Add event',
  frEventTypeLabel: 'Event type',
  frEvtRainfall: 'Rainfall',
  frEvtDrought: 'Drought',
  frEvtFlood: 'Flood',
  frEvtPests: 'Pests',
  frEvtOther: 'Other',
  frAffectedPlotsLabel: 'Plots affected (comma-separated)',
  frNoEvents: 'No events recorded yet.',
  frDeleteEntryTitle: 'Delete this record?',
  frDeleteEntryBody: 'This removes the entry from this phone. Deleting does not give a free record back.',
  frSaveBtn: 'Save',
  frEditBtn: 'Edit',
  frPhotoBtn: 'Choose photo',
  frDateLabel: 'Date',
  frNotesLabel: 'Notes',

  // Team Access
  tmTitle: 'My team',
  tmTitleAccent: 'team',
  tmSubtitle: 'Let managers, workers, or viewers help on this farm.',
  tmOpenBtn: 'My team',
  tmProNote: 'More team members will be a PRO feature.',
  tmDeviceNote: 'Team access works on this device for now. Cloud accounts that let each person use their own phone are coming soon.',
  tmFarmCodeLabel: 'Farm code',
  tmFarmCodeHelp: 'Share this code with your team so they can sign in on this device.',
  tmCopyCodeBtn: 'Copy code',
  tmCodeCopied: 'Farm code copied.',
  tmMemberCount: '{count} of {limit} team members',
  tmAddMemberBtn: 'Add team member',
  tmFormTitle: 'New team member',
  tmFullNameLabel: 'Full name',
  tmPhoneLabel: 'Phone number',
  tmRoleLabel: 'Role',
  tmPinLabel: '4-digit PIN',
  tmRoleOwner: 'Owner',
  tmRoleManager: 'Manager',
  tmRoleWorker: 'Worker',
  tmRoleViewer: 'Viewer',
  tmPermissionsTitle: 'What they can use',
  tmPermNone: 'No access',
  tmPermView: 'View only',
  tmPermAdd: 'Can add entries',
  tmSecCropsScans: 'Crops and scans',
  tmSecPlots: 'Plots',
  tmSecInputs: 'Inputs and stock',
  tmSecMoney: 'Money',
  tmSecWorkers: 'Workers and wages',
  tmSecEquipment: 'Equipment',
  tmSecEvents: 'Events',
  tmMoneyWarning: 'This person will see your income and expenses.',
  tmEditAccessBtn: 'Edit access',
  tmResetPinBtn: 'Reset PIN',
  tmPauseBtn: 'Pause access',
  tmResumeBtn: 'Resume access',
  tmPausedBadge: 'Paused',
  tmRemoveBtn: 'Remove member',
  tmRemoveConfirmTitle: 'Remove team member?',
  tmRemoveConfirmBody: 'This stops {name} from signing in. Past records they added stay safe.',
  tmResetPinTitle: 'Reset PIN for {name}',
  tmNewPinLabel: 'New 4-digit PIN',
  tmSaveAccessBtn: 'Save access',
  tmSaveMemberBtn: 'Add member',
  tmAddedOnLabel: 'Added',
  tmNoMembers: 'No team members yet. Tap "Add team member" to get started.',
  tmActivityTitle: 'Team activity',
  tmNoActivity: 'No team activity yet.',
  tmGuestNotice: 'Create an owner account to use Team access.',
  tmSignInBtn: 'Team member sign in',
  tmSignInTitle: 'Team member sign in',
  tmSignInSubtitle: 'Enter the farm code, your phone number, and your PIN.',
  tmFarmCodePlaceholder: 'e.g. K7M4P2',
  tmErrInvalidCode: 'We could not find a farm with that code on this device.',
  tmErrInvalidCreds: 'Phone number or PIN is wrong.',
  tmErrPaused: 'Your access is paused. Ask the farm owner.',
  tmErrLimit: 'You can add up to {limit} team members in preview.',
  tmErrName: 'Enter a full name.',
  tmErrPhone: 'Enter a valid phone number.',
  tmErrDupPhone: 'A team member already uses this phone number.',
  tmErrPin: 'Enter a 4-digit PIN.',
  tmBannerSignedIn: 'You are signed in as {name}, {role} on {farm}.',
  tmNoAccessTitle: 'Access blocked',
  tmNoAccessBody: 'You do not have access to this section. Ask the farm owner.',
  tmAddedByLabel: 'Added by {name}',
  tmFilterByPersonLabel: 'Filter by person',
  tmFilterAllPeople: 'Everyone',
  tmMemberSaved: 'Team member added.',
  tmAccessSaved: 'Access updated.',
  tmPinResetDone: 'PIN updated.',
  tmMemberPausedToast: 'Access paused.',
  tmMemberResumedToast: 'Access resumed.',
  tmMemberRemovedToast: 'Team member removed.',
  tmMemberHomeSubtitle: 'Only sections allowed for your role are shown.',
  avTitleBefore: 'Ask BEE by ',
  avTitleHighlight: 'voice',
  avSubtitle: 'Ask short farming questions and hear plain spoken answers from your own farm records.',
  avCheckedTitle: 'What BEE checked first',
  avScanLabel: 'Active scan',
  avNoScanLabel: 'No scan saved yet',
  avLowConfNote: 'Low confidence or unclear photo. Please confirm with an extension officer.',
  avCropRecLabel: 'Crop record',
  avFarmSizeLabel: 'Farm size',
  avSizeMissing: 'Not set yet (BEE will ask before giving amounts)',
  avSectorLabel: 'Sector',
  avSavedMixLabel: 'Saved mix',
  avDaysSinceScan: '{days} day(s) since last scan',
  avDaysSinceTreat: '{days} day(s) since last treatment',
  avCodexMissing: 'Crop Problem Codex is not added yet.',
  avPriceMissing: 'Price guide is not added yet.',
  avPidginToggle: 'Speak in Nigerian Pidgin',
  avPidginOn: 'Pidgin on',
  avQuickTitle: 'Quick questions',
  avQuick1: 'What should I use?',
  avQuick2: 'How much do I mix?',
  avQuick3: 'When do I spray?',
  avQuick4: 'Is it safe near my children?',
  avQuick5: 'What if it does not work?',
  avInputLabel: 'Your question',
  avInputPlaceholder: 'Type or speak a short question about your crop...',
  avSpeakBtn: 'Speak question',
  avStopSpeakBtn: 'Stop listening',
  avAskBtn: 'Ask BEE',
  avThinking: 'Checking your farm facts...',
  avEmptyTitle: 'Ready when you are',
  avEmptyBody: 'Tap a quick question or speak into the mic. BEE checks your scans and records before answering.',
  avReadAloudBtn: 'Read aloud',
  avPauseReadBtn: 'Pause',
  avStopReadBtn: 'Stop',
  avSimplifyBtn: 'Explain more simply',
  avSourcesLabel: 'Source',
  avNotNaturalBtn: 'This does not sound natural',
  avNotNaturalTitle: 'Save a quick note so native speakers can improve this answer',
  avNotNaturalPlaceholder: 'What wording sounds more natural? (optional)',
  avNotNaturalSave: 'Save note',
  avNotNaturalSaved: 'Saved on this phone for review.',
  avSavedNotesToggle: 'Saved language notes ({count})',
  avDraftNotice: 'Draft: native speakers must check and correct these.',
  avMicUnsupported: 'Voice typing is not supported on this browser. You can type your question instead.',
  avOfflineError: 'No internet right now. Connect and try again.',
  avPreviewNoApi: 'This preview cannot run /api/ask. Deploy with GEMINI_API_KEY set to get live answers.',
  avGenericError: 'BEE could not answer right now. Please try again.',
  avMissingQuestion: 'Please type or speak a question first.',
  avFollowUpHint: 'Ask a follow-up question below',
  avYouLabel: 'You',
  avBeeLabel: 'BEE',
  // Sell my harvest / My Shop
  shTitleBefore: 'Sell my ',
  shTitleHighlight: 'harvest',
  shBack: 'Back',
  shProductsForSale: 'Products for sale',
  shNewOrders: 'New orders',
  shSoldThisSeason: 'Sold this season',
  shAddProduct: 'Add a product',
  shEditProduct: 'Edit product',
  shTabProducts: 'Products',
  shTabOrders: 'Orders',
  shTabShop: 'My shop',
  shTabPrices: 'Prices',
  shTabStorage: 'Storage',
  shSampleBadge: 'SAMPLE DATA',
  shSampleBanner: 'You are seeing clearly labelled sample products and orders. They are not real sales.',
  shRemoveSample: 'Remove sample data',
  shAddSample: 'Load sample data',
  shSampleRemovedToast: 'Sample products and orders removed.',
  shPaymentNote: 'Pay when you receive the goods or agree directly. Online payment is coming soon.',
  shListen: 'Listen',
  shNoProducts: 'No products yet. Tap "Add a product" to list your harvest.',
  shNoOrders: 'No orders yet. Orders from buyers will appear here.',
  shGradeLabel: 'Grade',
  shGradeA: 'Grade A',
  shGradeB: 'Grade B',
  shGradeC: 'Grade C',
  shGradeADesc: 'Clean, even size, fresh, almost no damage.',
  shGradeBDesc: 'Good everyday quality with small marks or mixed sizes.',
  shGradeCDesc: 'Processing or budget lot with visible marks or bruises.',
  shAvailAvailable: 'Available',
  shAvailSoldOut: 'Sold out',
  shAvailComingSoon: 'Coming soon',
  shCatGrains: 'Grains',
  shCatTubers: 'Tubers',
  shCatVegetables: 'Vegetables',
  shCatFruits: 'Fruits',
  shCatCashCrops: 'Cash crops',
  shCatLegumes: 'Legumes',
  shCatSpicesHerbs: 'Spices & herbs',
  shCatOther: 'Other',
  shUnitKg: 'kg',
  shUnitBag100: 'bag (~100 kg)',
  shUnitTonne: 'tonne',
  shUnitBasket: 'basket',
  shUnitPiece: 'piece',
  shGrowRainFed: 'Rain-fed',
  shGrowIrrigated: 'Irrigated',
  shGrowOrganic: 'Organic practices',
  shOrganicConfirm: 'I confirm I followed organic practices without synthetic chemicals on this lot.',
  shDelPickup: 'Pickup at the farm',
  shDelMarket: 'Meet at a market',
  shDelDeliver: 'I can deliver',
  shFieldName: 'Product name',
  shFieldCategory: 'Category',
  shFieldQty: 'Quantity available',
  shFieldUnit: 'Unit',
  shFieldPrice: 'Price per unit (₦)',
  shFieldMinOrder: 'Minimum order quantity',
  shFieldHarvestDate: 'Harvest or expected date',
  shFieldGrade: 'Quality grade (pick one)',
  shFieldPhotos: 'Photos (up to 4)',
  shFieldPhotosHint: 'Each photo is compressed to under 1 MB automatically.',
  shPhotoTooBig: 'That photo is still over 1 MB after compression. Try another photo.',
  shAddPhoto: 'Add photo',
  shRemovePhoto: 'Remove',
  shFieldGrowing: 'How it was grown',
  shFieldStorage: 'Storage and shelf-life note',
  shFieldDelivery: 'Delivery options',
  shFieldDelAreas: 'Areas I can deliver to',
  shFieldDelFee: 'Delivery fee in ₦ (optional)',
  shSaveProduct: 'Save product',
  shCancel: 'Cancel',
  shPriceRequired: 'Please enter a price per unit in Naira.',
  shNameRequired: 'Please enter a product name.',
  shGradeRequired: 'Please pick Grade A, B, or C.',
  shProductSaved: 'Product saved to My Shop.',
  shProductDeleted: 'Product removed.',
  shDeleteConfirmTitle: 'Delete this product?',
  shDeleteConfirmBody: 'This will remove the product from your shop on this device.',
  shDelete: 'Delete',
  shEdit: 'Edit',
  shHarvestDateLabel: 'Harvest',
  shMinOrderLabel: 'Min order',
  shHealthBoxTitle: 'Crop health and waiting period',
  shHealthNoIssues: 'No treated problem or scan found for this crop yet.',
  shHealthLastScan: 'Last scan',
  shHealthTreated: 'Treated problem',
  shHealthShowTick: 'Show on my product page',
  shHealthHonestNote: 'Never hide a known problem if a buyer asks.',
  shWaitingOk: 'Harvest date is after the waiting period',
  shWaitingWarn: 'Warning: Harvest date is BEFORE the safe waiting date',
  shWaitingUnknown: 'Waiting period unknown — check the product label.',
  shStatusNew: 'New',
  shStatusAccepted: 'Accepted',
  shStatusReady: 'Ready',
  shStatusDelivered: 'Delivered',
  shStatusCompleted: 'Completed',
  shStatusDeclined: 'Declined',
  shStatusCancelled: 'Cancelled',
  shAccept: 'Accept',
  shDecline: 'Decline',
  shCounterOffer: 'Suggest another quantity or price',
  shCounterSave: 'Send offer',
  shCounterQty: 'New quantity',
  shCounterPrice: 'New price per unit (₦)',
  shCounterNote: 'Short note',
  shMarkReady: 'Mark ready',
  shMarkDelivered: 'Mark delivered',
  shMarkCompleted: 'Mark completed',
  shOrderTotal: 'Total',
  shDeliveryLabel: 'Delivery',
  shPhoneHidden: 'Phone number stays hidden until you accept this order.',
  shCallBuyer: 'Call',
  shWhatsAppBuyer: 'WhatsApp',
  shRateBuyerTitle: 'Rate this buyer',
  shRateSave: 'Save rating',
  shRateNotePlaceholder: 'Short note about payment or pickup',
  shRatedLabel: 'Buyer rated',
  shIncomeSavedNote: 'Saved as income in Farm records.',
  shSafetyTitle: 'Stay safe before first contact',
  shSafetyBody: 'Meet in public places or markets, check the buyer before sending goods, never pay money to receive money, and report suspicious people.',
  shReportBuyer: 'Report',
  shBlockBuyer: 'Block',
  shReportReasonLabel: 'Why are you reporting this buyer?',
  shReportSubmit: 'Save report',
  shReportedToast: 'Report saved on this device.',
  shBlockedBadge: 'Blocked',
  shBlockedToast: 'Buyer blocked on this device.',
  shOrderUpdated: 'Order updated.',
  shStockSoldOutNote: 'Stock updated. Item marked Sold out at zero.',
  shShopName: 'Shop name',
  shFirstName: 'Your first name',
  shState: 'State',
  shLga: 'LGA',
  shShowLocation: 'Show my location (state and LGA) to buyers',
  shLocationHiddenNote: 'Your state and LGA are hidden from buyers.',
  shAboutFarm: 'About my farm',
  shShopPhoto: 'Shop photo',
  shCropsGrown: 'Crops grown',
  shCropsGrownHint: 'Separate with commas (for example: Maize, Tomato, Pepper)',
  shSaveShop: 'Save shop page',
  shShopSaved: 'My shop page saved.',
  shPreviewShop: 'Preview my shop',
  shClosePreview: 'Close preview',
  shPreviewBanner: 'Buyer view preview',
  shBadgePhoneConfirmed: 'Phone number confirmed',
  shBadgeVerifiedFarm: 'Verified farm',
  shReviewsLabel: 'reviews',
  shNoReviewsYet: 'No reviews yet',
  shNoLocationPublic: 'Location hidden by farmer',
  shPriceGuideTitle: 'Price guide',
  shPriceGuideNotice: 'Estimate. Prices vary by market and season.',
  shPriceGuideUpdated: 'Updated',
  shPriceNoData: 'No estimate yet',
  shLogMarketPrice: 'Add a recent market price',
  shMarketName: 'Market name',
  shSaveMarketPrice: 'Save price',
  shYourPricesTitle: 'Prices you saved on this device',
  shPriceSaved: 'Market price saved.',
  shStorageTitle: 'Storage tips',
  shStorageDraftNotice: 'Draft: check with an expert.',
  shStorageShelfLife: 'Shelf life',
  shHandoverNote: 'Pre-filled from your crop record. Please set your price and pick a quality grade.',
  shOrderCountNote: 'No limit on products or orders.',
  // Farm Map (PRO preview)
  fmTitleBefore: 'Farm ',
  fmTitleHighlight: 'map',
  fmSubtitle: 'See your farm, sectors and crops in one simple view.',
  fmProBadge: 'PRO',
  fmBack: 'Back',
  fmPreviewBanner: 'You are viewing a preview with sample data. Farm map is part of PRO.',
  fmWhatProGives: 'What PRO gives me',
  fmProModalTitle: 'Farm map in PRO',
  fmProModalBullets1: 'Multiple farms in one place',
  fmProModalBullets2: 'Unlimited sectors and layouts',
  fmProModalBullets3: 'Team access with assigned sectors for workers',
  fmProHonestNote: 'PRO is not available yet. Your free scans, crop records and farm records are not affected.',
  fmFreeLimitsNote: 'Your free limits stay unchanged: 150 scans per week, 150 crop-record additions, and 150 farm-record additions.',
  fmUpgradeBtn: 'Upgrade to PRO (coming soon)',
  fmClose: 'Close',
  fmTabMap: 'Map',
  fmTabSectors: 'Sectors',
  fmTabCrops: 'Crops',
  fmTabSummary: 'Summary',
  fmSampleBadge: 'SAMPLE DATA',
  fmSampleBanner: 'Showing a sample farm with 5 sectors. You can remove it in one tap.',
  fmRemoveSample: 'Remove sample data',
  fmLoadSample: 'Load sample farm',
  fmSampleRemovedToast: 'Sample farm removed.',
  fmStatusHealthy: 'Healthy',
  fmStatusAttention: 'Needs attention',
  fmStatusProblem: 'Problem found',
  fmStatusHarvestSoon: 'Harvest soon',
  fmStatusResting: 'Resting',
  fmStageResting: 'Resting plot',
  fmStageUnknown: 'Stage unknown (estimate)',
  fmStageLandPrep: 'Land preparation (estimate)',
  fmStageSeedling: 'Seedling (estimate)',
  fmStageVegetative: 'Growing leaves (estimate)',
  fmStageFlowering: 'Flowering / fruiting (estimate)',
  fmStageHarvestReady: 'Near harvest (estimate)',
  fmZoomIn: 'Zoom in',
  fmZoomOut: 'Zoom out',
  fmListViewToggle: 'List view',
  fmMapViewToggle: 'Map view',
  fmLegendTitle: 'Status legend',
  fmMarkGps: 'Mark my farm location',
  fmGpsSaved: 'Farm location saved on this device',
  fmGpsCopy: 'Copy',
  fmGpsCopied: 'Location copied.',
  fmGpsDenied: 'Location permission was refused. You can still use the farm map without GPS.',
  fmGpsUnavailable: 'GPS is not available on this device. You can still use the farm map.',
  fmSectorCrop: 'Crop',
  fmSectorPlanting: 'Planting date',
  fmSectorHarvest: 'Expected harvest',
  fmSectorStage: 'Growth stage',
  fmSectorArea: 'Area',
  fmSectorWater: 'Water source',
  fmSectorSoil: 'Soil note',
  fmSectorLastScan: 'Last scan result',
  fmSectorLastTreatment: 'Last treatment',
  fmSectorNone: 'None recorded yet',
  fmBtnScanSector: 'Scan this sector',
  fmBtnOpenCropRecord: 'Open crop record',
  fmBtnAddFarmRecord: 'Add farm record',
  fmListen: 'Listen',
  fmSafetyLine: 'AI estimate. Follow the product label, wear protective gear, keep children and animals away, and confirm serious cases with an extension officer.',
  fmAddSector: 'Add sector',
  fmEditSector: 'Edit sector',
  fmSectorName: 'Sector name',
  fmAreaValue: 'Area size',
  fmAreaUnit: 'Area unit',
  fmUnitSqm: 'Square metres',
  fmUnitPlots: 'Plots',
  fmUnitAcres: 'Acres',
  fmUnitHectares: 'Hectares',
  fmShapeLabel: 'Simple shape',
  fmShapeRect: 'Rectangle',
  fmShapeSquare: 'Square',
  fmShapeWide: 'Wide strip',
  fmShapeTall: 'Tall strip',
  fmShapeL: 'L-shape',
  fmSurveyDisclaimer: 'Simple drawing only — not a land survey.',
  fmWaterRainFed: 'Rain-fed',
  fmWaterIrrigated: 'Irrigated',
  fmAssignWorkers: 'Assign workers (they see only assigned sectors)',
  fmNoWorkersYet: 'No workers added in Team access yet.',
  fmSaveSector: 'Save sector',
  fmSectorSaved: 'Sector saved.',
  fmSectorDeleted: 'Sector removed.',
  fmDeleteSectorTitle: 'Delete this sector?',
  fmDeleteSectorBody: 'This removes the sector from your farm map on this device.',
  fmOwnLimitReached: 'Free preview allows 1 sector of your own. Unlimited sectors are part of PRO (coming soon).',
  fmWorkerOnlyAssigned: 'Worker view: showing only the sectors assigned to you.',
  fmNoAssignedSectors: 'No sectors are assigned to you yet. Ask the farm owner to assign one.',
  fmNoSectorsYet: 'No sectors on this map yet.',
  fmEstimateNotice: 'Estimate. Yield depends on weather, seed, soil and care.',
  fmNoYieldData: 'No yield estimate entered yet for this crop.',
  fmExpectedYield: 'Expected yield range',
  fmHarvestWindow: 'Harvest window',
  fmAreaChartTitle: 'Planted area by crop (hectares)',
  fmSumTotalArea: 'Total area',
  fmSumSectors: 'Sectors',
  fmSumCrops: 'Crops planted',
  fmSumAttention: 'Need attention',
  fmSumNextHarvest: 'Next harvest',
  fmSumTreatments: 'Treatments this season',
  fmSumSpent: 'Money spent this season',
  fmSumEarned: 'Money earned this season',
  fmShareSummary: 'Share summary on WhatsApp',
  fmCopySummary: 'Copy summary',
  fmSummaryCopied: 'Summary copied.',
  fmOwnSectorsUsed: 'Free trial: {used} of 1 own sector used',
  fmRestingCropHint: 'Leave crop empty if resting',
  // My Profile, Settings, PWA, Backup, Help, About, Privacy
  prBack: 'Back',
  prTitleBefore: 'My ',
  prTitleHighlight: 'profile',
  prRoleTeamMember: 'Team member',
  prLgaLabel: 'LGA',
  prEditBtn: 'Edit',
  prRowLanguage: 'Language',
  prRowTextSize: 'Text size',
  prRowVoice: 'Listen and voice',
  prRowPlan: 'My plan',
  prRowLimits: 'My limits',
  prRowTeam: 'Team access',
  prRowInstall: 'Install BEE',
  prRowBackup: 'Backup and restore',
  prRowHelp: 'Help and safety',
  prRowAbout: 'About BEE',
  prRowSignOut: 'Sign out',
  prLangHint: 'Changes the whole app right away and remembers your choice.',
  prTextNormal: 'Normal',
  prTextLarge: 'Large',
  prTextXLarge: 'Extra large',
  prHighContrast: 'High contrast',
  prHighContrastHint: 'Makes text darker and borders clearer.',
  prReduceMotion: 'Reduce motion',
  prReduceMotionHint: 'Stops moving effects and transitions.',
  prVoiceLabel: 'Voice',
  prVoiceAuto: 'Phone default voice',
  prVoiceSpeed: 'Speed',
  prSpeedSlow: 'Slow',
  prSpeedNormal: 'Normal',
  prSpeedFast: 'Fast',
  prVoiceTestBtn: 'Voice test',
  prVoiceTestSentence: 'Hello. Your farm helper BEE is ready to read aloud for you.',
  prVoiceNoMatch: 'Your phone does not have a voice for this language yet. Default phone voice was used.',
  prVoiceUnsupported: 'This browser cannot read aloud on this phone.',
  prPlanFreeTitle: 'Free plan',
  prPlanFreeDesc: 'Your scans, records and marketplace tools work on this phone.',
  prPlanProTitle: 'PRO (coming soon)',
  prPlanProB1: 'Unlimited scans and records',
  prPlanProB2: 'Farm map',
  prPlanProB3: 'More than one farm',
  prPlanProB4: 'Team access',
  prProNotifyBtn: 'Tell me when PRO is ready',
  prProNotifySaved: 'Saved on this phone. We noted your interest in PRO ({date}).',
  prLimitsScansTitle: 'Scans this week',
  prLimitsScansReset: 'Resets Monday 12:00 am WAT',
  prLimitsCropTitle: 'Crop records added',
  prLimitsFarmTitle: 'Farm records added',
  prLimitsUsedOf: '{used} of {limit} used',
  prLimitsFreeNote: 'Voice, marketplace, exports, codex and history are free.',
  prTestSwitchLabel: 'Show test limit reset',
  prTestOnlyBadge: 'Testing only',
  prResetTestLimitsBtn: 'Reset test limits',
  prResetTestLimitsDone: 'Test limits reset to 0 on this device.',
  prTeamOwnerHint: 'Add managers, workers or viewers and pick what each person can see.',
  prTeamOpenBtn: 'Open My team',
  prTeamGuestHint: 'Create a free Farmer account to add team members.',
  prTeamMemberHint: 'You are signed in as a team member. Only the farm owner can manage the team.',
  prStatusOnline: 'Online',
  prStatusOffline: 'Offline',
  prOfflineNotice: 'You are offline. Scanning and voice need network. Your records, codex and history still work.',
  prLastUpdated: 'Last updated',
  prUpdateAvailable: 'Update available. Refresh',
  prRefreshBtn: 'Refresh',
  prInstallBtn: 'Install BEE',
  prInstalledText: 'BEE is installed',
  prInstallIosTitle: 'Install on iPhone or iPad',
  prInstallIosStep1: 'Tap Share at the bottom of Safari.',
  prInstallIosStep2: 'Tap Add to Home Screen.',
  prInstallUnsupported: 'This browser cannot install BEE automatically. Open this page in Chrome on Android or Safari on iPhone.',
  prBackupWarn: 'Your data is stored on this phone. If you lose the phone or clear the browser, it can be lost. Back up often.',
  prBackupBtn: 'Back up my data',
  prBackupDone: 'Backup file downloaded. Keep it somewhere safe.',
  prRestoreBtn: 'Restore from backup',
  prRestoreSummaryTitle: 'Replace data with this backup?',
  prRestoreSummaryBody: 'Saved on {date}. Farm entries: {farm}, Buyer entries: {buyer}, Scans: {scans}, Crop records: {crops}, Map sectors: {sectors}. Your PIN is not in this file.',
  prRestoreConfirmBtn: 'Yes, restore backup',
  prRestoreDone: 'Backup restored on this phone.',
  prRestoreError: 'Could not read that backup file. Pick a valid BEE backup file.',
  prDeleteDataTitle: 'Delete my data',
  prDeleteDataBtn: 'Delete my data',
  prDeleteStep1Body: 'This permanently deletes your account, scans, crop records, farm records, map sectors, and shop items from this phone. It cannot be undone.',
  prDeleteStep2Prompt: 'Type DELETE to confirm removing all your data.',
  prDeleteWord: 'DELETE',
  prDeleteConfirmFinal: 'Delete everything',
  prHelpTitle: 'How to use BEE',
  prHelpListen: 'Listen',
  prHelpScanTitle: 'Scanning a crop',
  prHelpScanBody: 'Open Scan, take a clear photo of one leaf in daylight, and wait for the result. Needs internet.',
  prHelpMixTitle: 'Mixing safely',
  prHelpMixBody: 'Open Mix and quantity, enter your farm size and product label rate, and wear protective gear.',
  prHelpRecordsTitle: 'Keeping records',
  prHelpRecordsBody: 'Save crop activities, treatments, costs, and sales in Crop record and Farm records. Works offline.',
  prHelpMarketTitle: 'Selling harvests',
  prHelpMarketBody: 'Add your harvest in Sell my harvest, check price guides and storage tips, and manage buyer orders.',
  prSafetyTitle: 'Safety reminder',
  prSafetyBody: 'AI estimate. Follow the product label, wear protective gear, keep children and animals away, and confirm serious cases with an extension officer.',
  prAboutVersion: 'Version',
  prAboutTagline: 'Point. Scan. Treat. Sell.',
  prAboutDraftNote: 'Remedies and Crop Problem Codex content are drafts to be reviewed by agricultural experts before launch.',
  prAboutPrivacySummary: 'Your profile and farm records stay on this phone. Nothing leaves your device except scan photos and voice questions sent to get an answer.',
  prAboutPrivacyLink: 'Read Privacy page',
  prAboutContactLabel: 'Support contact',
  prAboutContactValue: 'Contact placeholder — support email will be added before launch.',
  prPrivacyTitleBefore: 'Privacy ',
  prPrivacyTitleHighlight: 'page',
  prPrivacyDraftBadge: 'Draft: have it checked before launch.',
  prPrivacyCollectTitle: 'What we collect',
  prPrivacyCollectBody: 'Your name, phone number, state, LGA, farm and crop records, shop items, and leaf photos you choose to scan.',
  prPrivacyWhyTitle: 'Why we use it',
  prPrivacyWhyBody: 'To keep your farm history organised, show your mixing and harvest guides, and return crop scan or voice answers when you ask.',
  prPrivacyWhereTitle: 'Where it is kept',
  prPrivacyWhereBody: 'Your account, records, and settings are stored on this phone inside your browser storage. Scan photos and voice questions are sent briefly over the internet only to produce your answer.',
  prPrivacyDeleteTitle: 'How to delete it',
  prPrivacyDeleteBody: 'Go to My profile, open Backup and restore, and tap Delete my data. This clears your records and account from this phone.',
  prPrivacyNdpaTitle: 'Nigeria Data Protection Act (NDPA)',
  prPrivacyNdpaBody: 'This app is designed to follow the principles of Nigeria’s Data Protection Act (NDPA): minimal data, clear purpose, local control, and easy deletion.',
  prSignOutTitle: 'Sign out?',
  prSignOutBody: 'Your data stays safe on this phone. You can sign back in with your phone number and PIN.',
  prDone: 'Done',
  imgHeroFarmer: 'Smiling farmer working rows of maize and cassava at sunrise',
  imgScanCrop: 'Farmer holding a phone to photograph a green crop leaf',
  imgMixQuantity: 'Watering can, measuring cup, gloves and scoop on a wooden table',
  imgMarketProduce: 'Woven baskets of tomatoes, maize, yams, beans and green peppers',
  imgFarmField: 'Neat green rows of cassava and maize farm plots in morning light',
  imgCropRecord: 'Farmer writing in a notebook beside tomato and pepper plants',
  imgCropMaize: 'Fresh golden maize cobs in a woven basket',
  imgCropTubers: 'Fresh whole yams and cassava tubers on a woven mat',
  imgSampleMaize: 'Close-up photo of a maize leaf',
  imgSampleTomato: 'Close-up photo of a tomato leaf',
  imgSampleCocoa: 'Glossy green cocoa leaves on a tree',
  imgStepPhoto: 'Taking a photo of a crop leaf with a phone',
  imgStepAnswer: 'Measuring safe water and input amounts on a table',
  imgStepSell: 'Fresh harvested crops ready for the market',
  shCategoriesTitle: 'Shop categories',
  shAllCategories: 'All',
};

const yo: Translations = {
  appName: 'BEE',
  tagline: 'Àkọsílẹ̀ oko àti ọjà tó rọrùn fún Nàìjíríà',
  welcomeLine: 'Wọlé tàbí ṣẹ̀dá àkọ́ọ̀lẹ̀ láti pa àwọn àkọsílẹ̀ rẹ mọ́ lórí fóònù yìí',
  welcomePhotoCaption: 'A ṣe é fún lílo ojoojúmọ́ lórí oko àti lọ́jà — ó ń ṣiṣẹ́ lórí fóònù yìí.',
  heroPart1: 'Tọ́ka. ',
  heroHighlight: 'Ṣàyẹ̀wò.',
  heroPart2: ' Tọ́jú. Tà.',
  heroSubtitle: 'Dókítà ohun ọ̀gbìn nínú àpò gbogbo àgbẹ̀ Nàìjíríà.',
  whatBeeBefore: 'Ohun tí ',
  whatBeeAfter: ' ń ṣe',
  featScanTitle: 'Ṣàyẹ̀wò irè mi',
  featScanDesc: 'Ya fọ́tò ewé láti mọ àrùn, kòkòrò, tàbí àìní oúnjẹ.',
  featMixTitle: 'Àdàpọ̀ àti iye',
  featMixDesc: 'Mọ iye oògùn tàbí ajílẹ̀ láti dàpọ̀ láìléwu.',
  featSellTitle: 'Ta ìkórè mi',
  featSellDesc: 'Fi irè rẹ sílẹ̀ kí o sì rí olùrà.',
  whyTitle: 'Ìdí tí àwọn àgbẹ̀ fi ń lò ó',
  whyPoint1: 'Ọ̀fẹ́ fún àwọn àgbẹ̀ kéékèèké',
  whyPoint2: 'Gẹ̀ẹ́sì, Yorùbá, Igbo àti Hausa',
  whyPoint3: 'Àkọsílẹ̀ rẹ wà lórí fóònù rẹ',
  howTitle: 'Bí ó ṣe ń ṣiṣẹ́',
  step1Label: 'Ṣàyẹ̀wò',
  step2Label: 'Tọ́jú',
  step3Label: 'Tà',
  footerSafetyNote:
    'Ìṣírò AI. Tẹ̀lé àmì orí ọjà, wọ aṣọ ààbò, pa ọmọdé àti ẹranko mọ́ kúrò, kí o sì bá òṣìṣẹ́ agbẹ̀ sọ̀rọ̀ fún àwọn ọ̀ràn tó le.',
  brandSubtitle: 'Botanical Edge Engine',
  greetMorning: 'Ẹ kú àárọ̀',
  greetAfternoon: 'Ẹ kú ọ̀sán',
  greetEvening: 'Ẹ kú alẹ́',
  greetNight: 'Báwo ni',
  greetQuestion: 'Kí ni o fẹ́ ṣe lónìí?',
  homeMotto: 'Tọ́ka. Ṣàyẹ̀wò. Tọ́jú. Tà.',
  featureHeadingBefore: 'Kí ni o fẹ́ ',
  featureHeadingHighlight: 'ṣe',
  featureHeadingAfter: '?',
  editShortcuts: 'Ṣàtúnṣe àwọn ọ̀nà àbújá mi',
  shortcutsHint: 'Tẹ káàdì kan láti bẹ̀rẹ̀. O lè yí àwọn ọ̀nà àbújá rẹ padà nígbàkúgbà.',
  shortcutsTitle: 'Ṣàtúnṣe àwọn ọ̀nà àbújá mi',
  shortcutsSubtitle: 'Yan àwọn káàdì tí o fẹ́ rí lórí ojú-ewé ilé. Àwọn èyí tí o kò yan yóò ṣì wà nínú àkójọ.',
  shortcutsSaved: 'A ti fipamọ́ ọ̀nà àbújá rẹ lórí fóònù yìí.',
  shortcutsReset: 'Fi gbogbo rẹ̀ hàn',
  proLabel: 'PRO',
  proPreviewNote: 'Àwòrán máàpù oko — ohun èlò PRO ń bọ̀ láìpẹ́. Wo àwọn oko, apá, àti òṣìṣẹ́ rẹ ní ojú kan.',
  comingSoonTitle: 'Ń bọ̀ láìpẹ́',
  comingSoonBody: 'Ojú-ewé yìí ń bọ̀ láìpẹ́',
  backToHome: 'Padà sí Ilé',
  menuTitle: 'Àkójọ',
  menuLanguage: 'Èdè',
  menuTextSize: 'Ìwọ̀n ìkọ̀wé',
  navScan: 'Ṣàyẹ̀wò',
  navSell: 'Tà',
  navMore: 'Mìíràn',
  quickStatusTitle: 'Ìpò kíákíá',
  scansLeftLabel: 'Àyẹ̀wò tó kù lọ́sẹ̀ yìí',
  scansLeftValue: '150 nínú 150',
  scansResetNote: 'Yóò bẹ̀rẹ̀ tuntun lọ́jọ́ Ajé',
  cropsRecordedLabel: 'Àwọn irè tí a kọ sílẹ̀',
  openBuyRequestsLabel: 'Ìbéèrè rírà tó ṣí',
  ordersInProgressLabel: 'Àṣẹ tó ń lọ lọ́wọ́',
  recentScansTitle: 'Àyẹ̀wò àìpẹ́',
  noScansYet: 'Kò sí àyẹ̀wò síbẹ̀. Ṣàyẹ̀wò ewé àkọ́kọ́ rẹ.',
  howStep1Desc: 'Ya fọ́tò ewé tí àrùn kọ́ mọ́ kedere.',
  howStep2Desc: 'Tẹ̀lé ìlànà àdàpọ̀ àti ìtọ́jú tó rọrùn.',
  howStep3Desc: 'Fi ìkórè rẹ sílẹ̀ kí o sì rí olùrà.',
  cropsKnowTitle: 'Àwọn irè tí BEE mọ̀',
  swipeHint: 'Rá ọwọ́ láti rí sí i',
  photoPlaceholderLabel: 'Ààyè fọ́tò',
  scrollLeftLabel: 'Lọ sí òsì',
  scrollRightLabel: 'Lọ sí ọ̀tún',
  openMenuLabel: 'Ṣí àkójọ',
  closeMenuLabel: 'Tì àkójọ',
  featHistoryTitle: 'Ìtàn àyẹ̀wò àti Bio-Log',
  featHistoryDesc: 'Wo àwọn àyẹ̀wò ewé àtẹ̀yìnwá, ìtọ́jú, àti ìtàn oko.',
  featCropRecTitle: 'Àkọsílẹ̀ irè',
  featCropRecDesc: 'Pa bí a ṣe gbin irè kọ̀ọ̀kan àti ohun tí a lò fún un mọ́.',
  featFarmRecTitle: 'Àkọsílẹ̀ oko',
  featFarmRecDesc: 'Pa ìtàn gbogbo oko rẹ mọ́ ní ibi kan.',
  featVoiceTitle: 'Bi BEE ní ohùn',
  featVoiceDesc: 'Sọ ìbéèrè rẹ kí o sì gbọ́ ìdáhùn.',
  featCodexTitle: 'Ìwé ìṣòro irè',
  featCodexDesc: 'Ṣàyẹ̀wò àwọn ìṣòro irè. Ó ń ṣiṣẹ́ láìsí íntánẹ́ẹ̀tì.',
  featMapTitle: 'Máàpù oko',
  featMapDesc: 'Wo àwọn oko, apá, àti òṣìṣẹ́ rẹ ní ojú kan.',
  buyerBrowseTitle: 'Wo àwọn ìkórè',
  buyerBrowseDesc: 'Wo àwọn irè tí wọ́n ń tà nítòsí rẹ.',
  buyerPostTitle: 'Fi ìbéèrè rírà sílẹ̀',
  buyerPostDesc: 'Sọ fún àwọn àgbẹ̀ irè àti iye tí o nílò.',
  buyerRequestsTitle: 'Àwọn ìbéèrè rírà mi',
  buyerRequestsDesc: 'Ṣàyẹ̀wò kí o sì ṣàtúnṣe ìbéèrè rírà rẹ.',
  buyerOrdersTitle: 'Àwọn àṣẹ mi',
  buyerOrdersDesc: 'Tọ́pinpin àwọn àṣẹ àti ìfijiṣẹ́ rẹ.',
  buyerProfileDesc: 'Wo àlàyé, ipò, àti ààbò rẹ.',
  cropMaize: 'Àgbàdo',
  cropCassava: 'Gbágùúdá',
  cropTomato: 'Tòmátì',
  cropPepper: 'Ata',
  cropYam: 'Iṣu',
  cropRice: 'Ìrẹsì',
  scanPageBefore: 'Ṣàyẹ̀wò ',
  scanPageHighlight: 'irè mi',
  scanCounterText: 'Àyẹ̀wò ọ̀fẹ́ {remaining} nínú {limit} ló kù lọ́sẹ̀ yìí',
  scanLowReminder: 'Àyẹ̀wò ọ̀fẹ́ {remaining} ló kù lọ́sẹ̀ yìí. Yóò bẹ̀rẹ̀ tuntun lọ́jọ́ Ajé.',
  scanCriticalReminder: 'Àyẹ̀wò ọ̀fẹ́ {remaining} nìkan ló kù kí ọjọ́ Ajé tó dé.',
  scanLimitTitle: 'Àyẹ̀wò ọ̀fẹ́ ọ̀sẹ̀ yìí ti tán',
  scanLimitBody: 'O ti lo àwọn àyẹ̀wò ọ̀fẹ́ rẹ fún ọ̀sẹ̀ yìí. Wọn yóò padà ní ọjọ́ Ajé.',
  learnAboutPro: 'Kọ́ nípa PRO',
  scanCropLabel: 'Irè',
  scanCropAuto: 'Auto (wá orúkọ irè fún mi)',
  scanCropCocoa: 'Kòkó',
  scanCropPlantain: 'Ọ̀gẹ̀dẹ̀ àgbagbà',
  scanCropOther: 'Mìíràn',
  scanSectorLabel: 'Nọ́mbà Apá (Sector ID)',
  scanPhotoPlaceholder: 'Fọ́tò rẹ yóò hàn níbí',
  btnLiveCamera: 'Ya fọ́tò lójú-ẹsẹ̀',
  btnUploadPhoto: 'Gbe fọ́tò wọlé',
  btnTestScan: 'Àyẹ̀wò ìdánwò (ewé àpẹẹrẹ)',
  btnScanThisPhoto: 'Ṣàyẹ̀wò fọ́tò yìí',
  btnChooseAnother: 'Yan fọ́tò mìíràn',
  tipsTitle: 'Fún fọ́tò tó mọ́ kedere',
  tip1: 'Di fóònù rẹ dúró ní ìmọ́lẹ̀ ọ̀sán tó dára',
  tip2: 'Jẹ́ kí ewé kan kún ojú ìbòjú',
  tip3: 'Yẹra fún òjìji àti rírọ̀',
  trySampleTitle: 'Gbìyànjú àpẹẹrẹ',
  demoSampleLabel: 'ÀPẸẸRẸ ÌDÁNWÒ',
  sampleMaizeTitle: 'Àgbàdo',
  sampleMaizeSub: 'Àìní nitrogen',
  sampleTomatoTitle: 'Tòmátì',
  sampleTomatoSub: 'Early blight',
  sampleCocoaTitle: 'Kòkó',
  sampleCocoaSub: 'Ewé tó ní ìlera',
  loadingMsg1: 'Mo ń wo ewé rẹ...',
  loadingMsg2: 'Mo ń ṣàyẹ̀wò fún ìṣòro...',
  loadingMsg3: 'Mo ń mú ìdáhùn rẹ sílẹ̀...',
  scanTimeoutMsg: 'Èyí ń pẹ́ jù. Ṣàyẹ̀wò nẹ́tíwọ́ọ̀kì rẹ kí o sì gbìyànjú lẹ́ẹ̀kan sí i.',
  cameraModalTitle: 'Kámẹ́rà',
  cameraCaptureBtn: 'Ya fọ́tò',
  cameraAskPerm: 'Gba kámẹ́rà láyè láti ya ewé kan ní ìmọ́lẹ̀ ọ̀sán.',
  errCameraDenied: 'BEE nílò kámẹ́rà rẹ. Gba á láyè nínú ètò browser rẹ, tàbí tẹ Gbe fọ́tò wọlé.',
  errNoNetwork: 'Kò sí nẹ́tíwọ́ọ̀kì. Fọ́tò rẹ kò sọnù. Gbìyànjú nígbà tí o bá padà sí ori ayélujára.',
  errPhotoTooLarge: 'Fọ́tò yìí tóbi jù. Gbìyànjú fọ́tò kékeré.',
  errPhotoDecode: 'A kò lè ka fọ́tò yìí. Yan fọ́tò JPEG tàbí PNG.',
  errMissingApiKey: 'A kò tíì ṣètò GEMINI_API_KEY lórí sáfà.',
  errBadResponse: 'A kò lè ka ìdáhùn láti sáfà. Jọ̀wọ́ gbìyànjú lẹ́ẹ̀kan sí i.',
  errServerError: 'Sáfà ní ìṣòro nígbà tí ó ń ṣàyẹ̀wò fọ́tò yìí. Gbìyànjú lẹ́ẹ̀kan sí i.',
  errRateLimit: 'Àyẹ̀wò pọ̀ jù lọ́wọ́lọ́wọ́. Dúró díẹ̀ kí o sì gbìyànjú lẹ́ẹ̀kan sí i.',
  errPreviewNoApi: 'Àyẹ̀wò /api/scan kò sí nínú àyíká ìwòyí. Lo Vercel pẹ̀lú GEMINI_API_KEY, tàbí lo Àyẹ̀wò ìdánwò nísàlẹ̀.',
  resultStatusHealthy: 'Ó ní ìlera',
  resultStatusCheck: 'Ṣàyẹ̀wò èyí',
  resultStatusProblem: 'Ìṣòro',
  resultStatusUnclear: 'Kò ṣe kedere',
  resultConfidenceLabel: 'Ìgbẹ́kẹ̀lé',
  confidenceLow: 'Kéré',
  confidenceMedium: 'Àárín',
  confidenceHigh: 'Gíga',
  resultWhatISee: 'Ohun tí mo rí',
  resultLikelyCause: 'Ohun tó lè fa á',
  resultWhatToDo: 'Ohun tí o yẹ kí o ṣe',
  resultGrowthStage: 'Ìpele ìdàgbàsókè',
  resultSectorLabel: 'Apá',
  resultUnclearTitle: 'Jọ̀wọ́ ya fọ́tò tó mọ́ kedere',
  resultUnclearBody: 'A kò rí ewé ọ̀gbìn kedere nínú fọ́tò yìí. Tẹ̀lé àmọ̀ràn nísàlẹ̀ kí o sì gbìyànjú lẹ́ẹ̀kan sí i.',
  btnScanAnother: 'Ṣàyẹ̀wò mìíràn',
  btnListen: 'Gbọ́',
  btnStopListening: 'Dúró',
  speechNotSupported: 'Kíka sókè kò sí lórí browser yìí.',
  btnPauseListening: 'Sinmi',
  btnResumeListening: 'Tẹ̀síwájú',
  btnReplayListening: 'Tún gbọ́',
  resMissingDetails: 'Àlàyé kan kò pé. Gbìyànjú láti tún yà á.',
  resHowSureTitle: 'Báwo ni BEE ṣe ní ìdánilójú',
  resOtherCausesTitle: 'Àwọn ohun mìíràn tó lè fà á',
  resSoilTestNote: 'Ṣe àyẹ̀wò ilẹ̀ tàbí béèrè lọ́wọ́ òṣìṣẹ́ agbẹ̀.',
  resGeneralAdviceTitle: 'Ìtọ́jú míì',
  resTreatmentTitle: 'Ìtọ́jú',
  remedyTypeFertilizer: 'Ajílẹ̀',
  remedyTypeFungicide: 'Oògùn fọngasi',
  remedyTypeInsecticide: 'Oògùn kòkòrò',
  remedyTypeOrganic: 'Ohun àdánidá',
  remedyTypeCultural: 'Ìlànà àkóso oko',
  applyBroadcast: 'Fọ́n káàkiri',
  applySideDress: 'Fi sí ẹ̀gbẹ́ igi',
  applyRing: 'Yí igi ká',
  applyFoliar: 'Fọ́n sórí ewé',
  applySpray: 'Fọ́n pẹ̀lú sprayer',
  applyOther: 'Ọ̀nà mìíràn',
  resExampleProducts: 'Àpẹẹrẹ ọjà',
  resHowToApply: 'Báwo la ṣe ń lò ó',
  resWhenToApply: 'Ìgbà wo',
  resTypicalAmount: 'Iye tó wọ́pọ̀',
  resCheckLabelExact: 'Wo àmì orí ọjà fún iye gan-an.',
  resEstimatedCost: 'Ìṣírò owó',
  resCostEstimateNote: 'ìṣírò lásán, iye owó ń yàtọ̀ láti ọjà sí ọjà',
  resOrganicOption: 'Àṣàyàn tó rọrùn tàbí àdánidá',
  resWhereToGet: 'Níbo lo ti lè rà á: oníṣòwò agro-dealer oníwé-àṣẹ tàbí ọ́fíìsì ADP',
  resNafdacConfirm: 'Rí i dájú pé ó ní ìforúkọsílẹ̀ NAFDAC kí o tó rà á.',
  resHowMuchBtn: 'Èló ni kí n lò?',
  resSafetyTitle: 'Ìkìlọ̀ ààbò',
  resSafetyWaitingPeriod: 'Má ṣe kórè títí àkókò ìdúró tó wà lórí àmì ọjà yóò fi parí.',
  resHelpfulTitle: 'Ṣé èyí wúlò?',
  resHelpfulYes: 'Bẹ́ẹ̀ni, ó tọ́',
  resHelpfulNo: 'Rárá, ohun kan kò tọ́',
  resHelpfulThanks: 'O ṣé. A ti fi èsì rẹ pamọ́ sórí fóònù yìí.',
  resFeedbackReasonLabel: 'Kí ni kò tọ́?',
  resReasonWrongCrop: 'Irúgbìn kò tọ́',
  resReasonWrongProblem: 'Ìṣòro kò tọ́',
  resReasonUnsafeAdvice: 'Ìmọ̀ràn tí kò ní ààbò',
  resReasonOther: 'Ìmíìràn',
  resFeedbackNoteLabel: 'Ṣàlàyé sí i (àṣàyàn)',
  resFeedbackSubmit: 'Fi ìròyìn pamọ́',
  resFeedbackSaved: 'A ti fi ìròyìn pamọ́ sórí fóònù yìí.',
  resReportBadTranslation: 'Ròyìn ìtumọ̀ tí kò dára',
  resTranslationReported: 'A ti fi ìròyìn ìtumọ̀ pamọ́ sórí fóònù yìí.',
  resActionsTitle: 'Àwọn ìgbésẹ̀ mìíràn',
  resRescanBtn: 'Tún ṣàyẹ̀wò ilẹ̀ yìí lọ́jọ́ iwájú',
  resRescanTitle: 'Ṣètò ìránnilétí àyẹ̀wò',
  resRescanDateLabel: 'Ọjọ́ ìránnilétí',
  resRescanSave: 'Fi ìránnilétí pamọ́',
  resRescanSaved: 'A ti fi ìránnilétí pamọ́. Àyẹ̀wò tó ń bọ̀ yóò sopọ̀ mọ́ èyí.',
  resRescanBadge: 'Ìránnilétí àyẹ̀wò',
  resMarkTreatedBtn: 'Sàmì pé a ti tọ́jú rẹ̀',
  resTreatedTitle: 'Sàmì pé ilẹ̀ yìí ti gba ìtọ́jú',
  resTreatedDateLabel: 'Ọjọ́ ìtọ́jú',
  resTreatedNotesLabel: 'Àkọsílẹ̀ (àṣàyàn)',
  resTreatedSave: 'Fi ìtọ́jú pamọ́',
  resTreatedSaved: 'A ti sàmì pé a ti tọ́jú rẹ̀.',
  resTreatedBadge: 'A ti tọ́jú rẹ̀',
  resSaveCropRecordBtn: 'Fi pamọ́ sí àkọsílẹ̀ irúgbìn',
  resShareBtn: 'Pín',
  resShareCopied: 'A ti da àkópọ̀ ọ̀rọ̀ náà kọ láti pín.',
  resShareFailed: 'Kò ṣeé pín lórí fóònù yìí.',
  resHealthyTitle: 'Irúgbìn rẹ ní ìlera',
  resHealthyBody: 'Kò sí àrùn, kòkòrò, tàbí àìní oúnjẹ nínú fọ́tò yìí. Máa ṣàyẹ̀wò oko rẹ déédéé.',
  resPreventionTipsTitle: 'Àwọn ìmọ̀ràn ìdènà',
  resUnclearTipDaylight: 'Ìmọ́lẹ̀ ọ̀sán tó mọ́lẹ̀',
  resUnclearTipOneLeaf: 'Ewé kan tí ó kún ojú ìbòjú',
  resUnclearTipNoShadow: 'Kò sí òjìji',
  resUnclearTipSteady: 'Mú fóònù dúró gbọn-in',
  resAttachedScanTitle: 'Àyẹ̀wò tó so mọ́',
  resLinkedFromLabel: 'Sopọ̀ mọ́ àyẹ̀wò àkọ́kọ́',
  resDateLabel: 'Ọjọ́',
  resSpeechSafetyPrefix: 'Ìkìlọ̀ ààbò lákọ̀ọ́kọ́.',
  resSpeechAmountPrefix: 'Iye tó wọ́pọ̀.',
  mixTitleBefore: 'Àdàpọ̀ àti ',
  mixTitleHighlight: 'iye',
  mixSubtitle: 'Mọ iye oògùn tàbí ajílẹ̀ tí o yẹ kí o dà láìléwu.',
  mixNoActiveScanTitle: 'Kò sí àyẹ̀wò lọ́wọ́lọ́wọ́',
  mixNoActiveScanBody: 'Ṣàyẹ̀wò ewé lákọ̀ọ́kọ́ láti gba ìtọ́jú rẹ̀, tàbí tẹ orúkọ ọjà àti iye lórí àmì rẹ̀ nísàlẹ̀.',
  mixOpenCodexBtn: 'Ṣí Ìwé Ìṣòro Irúgbìn',
  mixOrPickByHand: 'Tàbí yan ìtọ́jú fúnra rẹ',
  mixCategoryLabel: 'Kí lo ń dà pọ̀?',
  mixFertilizerBtn: 'Ajílẹ̀',
  mixSprayBtn: 'Oògùn ìfọ́n',
  mixSelectRemedyLabel: 'Yan ìtọ́jú láti àyẹ̀wò rẹ',
  mixProductNameLabel: 'Orúkọ ọjà',
  mixProductNamePlaceholder: 'Àpẹẹrẹ: Urea, NPK 20-10-10, Mancozeb',
  mixFarmSizeLabel: 'Ìwọ̀n oko',
  mixFarmUnitLabel: 'Ìpín',
  mixUnitPlants: 'Igi/Irúgbìn',
  mixUnitSqm: 'Mítà onígun (m²)',
  mixUnitHectares: 'Hektà (ha)',
  mixPlantsPerHaLabel: 'Igi fún hektà kan',
  mixGrowthStageLabel: 'Ìpele ìdàgbàsókè',
  mixLabelRateLabel: 'Iye lórí àmì ọjà',
  mixRateUnitLabel: 'Ìpín iye',
  mixRateGPerPlant: 'Grámù fún igi kan',
  mixRateKgPerHa: 'Kílógírámù fún hektà',
  mixRateMlPer15L: 'Mililítà fún àpò 15 L',
  mixRateGPer15L: 'Grámù fún àpò 15 L',
  mixRateMlPerL: 'Mililítà fún lítà kan',
  mixRateGPerL: 'Grámù fún lítà kan',
  mixRateLPerHa: 'Lítà fún hektà',
  mixScanRangeHint: 'Ìwọ̀n láti àyẹ̀wò',
  mixUseLowBtn: 'Lo kékeré',
  mixUseMidBtn: 'Lo àárín',
  mixUseHighBtn: 'Lo gíga',
  mixKnapsackLabel: 'Ìwọ̀n àpò ìfọ́n (lítà)',
  mixSprayModeLabel: 'Báwo lo ṣe mọ iye omi ìfọ́n?',
  mixModeLitresHa: 'Lítà fún hektà',
  mixModeTanksPlot: 'Àpò fún ilẹ̀ yìí',
  mixSprayLHaLabel: 'Lítà omi ìfọ́n fún hektà',
  mixTanksPlotLabel: 'Iye àpò fún ilẹ̀ yìí',
  mixShopPriceLabel: 'Iye owó ní ṣọ́ọ̀bù (₦, àṣàyàn)',
  mixShopPackFertLabel: 'Ìwọ̀n àpò (kg)',
  mixShopPackSprayLabel: 'Ìwọ̀n ìgo tàbí páàkì (ml tàbí g)',
  mixOptionalPriceHint: 'Tẹ iye owó ní ṣọ́ọ̀bù láti rí iye owó gan-an.',
  mixWaitingDaysLabel: 'Ọjọ́ ìdúró kí o tó kórè (láti àmì ọjà)',
  mixWaitingDaysHint: 'Fi sílẹ̀ ní òfo tí kò bá sí lórí àmì. A kò ní ṣàròyé.',
  mixCalculateBtn: 'Ṣírò láìléwu',
  mixCalculateAgainBtn: 'Tún ṣírò',
  mixResultTitle: 'Iye àdàpọ̀ rẹ',
  mixAmountPerPlant: 'Iye fún igi kan',
  mixAmountPerHa: 'Iye fún hektà kan',
  mixTotalForFarm: 'Àpapọ̀ fún oko yìí',
  mixBags50kg: 'Àpò 50 kg',
  mixProductPerTank: 'Ọjà fún àpò ìfọ́n kan',
  mixTanksNeeded: 'Iye àpò ìfọ́n',
  mixTotalSprayVol: 'Àpapọ̀ omi ìfọ́n',
  mixTotalProduct: 'Àpapọ̀ ọjà tí o nílò',
  mixLocalMeasuresTitle: 'Ìtọ́sọ́nà ìwọ̀n àdúgbò',
  mixBottleCapLabel: 'Ìdè ìgo (ní àpẹẹrẹ)',
  mixMilkTinLabel: 'Agolo mílíkì (ní àpẹẹrẹ)',
  mixProperMeasureNote: 'Lo ohun ìwọ̀n tó yẹ fún kẹ́míkà.',
  mixExactCostLabel: 'Iye owó gan-an',
  mixEstCostLabel: 'Ìṣírò owó',
  mixWaitHarvestLine: 'Má ṣe kórè kí {date} tó dé.',
  mixShowWorkingBtn: 'Fi ìṣírò náà hàn',
  mixHideWorkingBtn: 'Fi ìṣírò pamọ́',
  mixWorkingTitle: 'Ìṣírò ní ìpele-ìpele',
  mixSaveCalcBtn: 'Fi ìṣírò yìí pamọ́',
  mixSavedToast: 'A ti fi ìṣírò pamọ́ sórí fóònù yìí.',
  mixLargeWarnTitle: 'Àwọn nọ́mbà wọ̀nyí dà bí èyí tó pọ̀ jù',
  mixLargeWarnBody: 'Tún ṣàyẹ̀wò ìwọ̀n oko, ìpín, àti iye lórí àmì ọjà kí o tó dà á.',
  mixErrRequired: 'Tẹ nọ́mbà kan.',
  mixErrPositive: 'Nọ́mbà gbọ́dọ̀ ju òdo lọ.',
  mixErrTooLarge: 'Nọ́mbà pọ̀ jù. Ṣàyẹ̀wò ìpín.',
  mixErrMissingRate: 'Tẹ iye láti orí àmì ọjà.',
  mixSpeechRepeatHint: 'Mo ń tún àwọn iye náà sọ.',
  histTitleBefore: 'Ìtàn àyẹ̀wò àti ',
  histTitleHighlight: 'Bio-Log',
  histSubtitle: 'Wo àwọn àyẹ̀wò ewé àtijọ́, àkọsílẹ̀ ìwòsàn, àti ìtàn oko.',
  histTotalScans: 'Àpapọ̀ àyẹ̀wò',
  histActiveProblems: 'Ìṣòro tó ṣì wà',
  histRecovered: 'Ti sàn',
  histRecoveryRateTitle: 'Ìwọ̀n ìwòsàn',
  histRecoveryRateDesc: '{recovered} nínú {treated} ìṣòro tí a tọ́jú ti sàn',
  histNoTreatedYet: 'Kò sí ìṣòro tí a ti tọ́jú síbẹ̀.',
  histEmptyTitle: 'Kò sí àyẹ̀wò síbẹ̀. Ṣàyẹ̀wò ewé àkọ́kọ́ rẹ.',
  histNoMatches: 'Kò sí àyẹ̀wò tó bá àwárí rẹ mu.',
  histSearchLabel: 'Wá nípa irúgbìn tàbí ìṣòro',
  histSearchPlaceholder: 'Àpẹẹrẹ: àgbàdo, blight',
  histFilterCrop: 'Irúgbìn',
  histFilterSector: 'Abala (Sector)',
  histFilterStatus: 'Ipò',
  histFilterFrom: 'Láti ọjọ́',
  histFilterTo: 'Títí di ọjọ́',
  histAllCrops: 'Gbogbo irúgbìn',
  histAllSectors: 'Gbogbo abala',
  histAllStatuses: 'Gbogbo ipò',
  histClearFilters: 'Pa àṣàyàn rẹ́',
  histStatusProblem: 'Ìṣòro',
  histStatusTreated: 'A ti tọ́jú rẹ̀',
  histStatusImproving: 'Ń dára sí i',
  histStatusNotImproving: 'Kò dára sí i',
  histStatusRecovered: 'Ti sàn',
  histStatusHealthy: 'Ó ní ìlera',
  histStatusUnclear: 'Kò ṣe kedere',
  histViewList: 'Gbogbo àyẹ̀wò',
  histViewSector: 'Ní abala (sector)',
  histSectorCountScans: 'Àyẹ̀wò {count}',
  histRescanToCheck: 'Tún yà láti ṣàyẹ̀wò',
  histOpenResult: 'Ṣí èsì',
  histTreatedProductLabel: 'Ọjà tí a lò',
  histTreatedAmountLabel: 'Iye tí a lò',
  histBeforeAfterTitle: 'Ṣáájú àti lẹ́yìn',
  histBeforeLabel: 'Ṣáájú',
  histAfterLabel: 'Lẹ́yìn',
  histChooseOutcome: 'Báwo ni irúgbìn náà ṣe rí báyìí?',
  histOutcomeSaved: 'A ti ṣe àtúnṣe ipò ìwòsàn.',
  histExportBtn: 'Ṣe àkójọpọ̀ ìtàn mi',
  histExportDone: 'A ti gba fáìlì CSV ìtàn rẹ sílẹ̀.',
  histDeleteBtn: 'Pa àyẹ̀wò rẹ́',
  histDeleteTitle: 'Pa àyẹ̀wò yìí rẹ́?',
  histDeleteBody: 'Èyí yóò yọ àyẹ̀wò àti fọ́tò rẹ̀ kúrò lórí fóònù yìí.',
  histDeletedToast: 'A ti pa àyẹ̀wò rẹ́.',
  histFreeNote: 'Kò sí ààlà fún ìtàn. Wíwò, wíwá, àti gbígba jáde jẹ́ ọ̀fẹ́ nígbà gbogbo.',
  btnCreateAccount: 'Ṣẹ̀dá àkọ́ọ̀lẹ̀',
  btnSignIn: 'Wọlé',
  btnContinueGuest: 'Tẹ̀síwájú láìní àkọ́ọ̀lẹ̀',
  back: 'Padà',
  cancel: 'Fagilé',
  save: 'Fipamọ́ àyípadà',
  close: 'Tì',
  done: 'Ó tán',
  deleteLabel: 'Pa rẹ́',
  edit: 'Ṣàtúnṣe',
  show: 'Fi hàn',
  hide: 'Fi pamọ́',
  optional: 'Àṣàyàn',
  yes: 'Bẹ́ẹ̀ ni',
  no: 'Rárá',
  or: 'tàbí',
  filterAll: 'Gbogbo',
  navHome: 'Ilé',
  navRecords: 'Àkọsílẹ̀',
  navProfile: 'Àkóónú',

  createTitle: 'Ṣẹ̀dá àkọ́ọ̀lẹ̀',
  createSubtitle: 'Ṣètò àkọ́ọ̀lẹ̀ rẹ lórí fóònù yìí láàárín ìṣẹ́jú kan.',
  rolePrompt: 'Ta ni ọ́?',
  roleFarmer: 'Àgbẹ̀ ni mí',
  roleBuyer: 'Olùrà ni mí',
  fieldFullName: 'Orúkọ ní kíkún',
  fieldFullNamePlaceholder: 'bíi Amina Bello',
  fieldPhone: 'Nọ́mbà fóònù',
  fieldPhonePlaceholder: 'bíi 0803 123 4567',
  fieldPin: 'PIN oní-nọ́mbà mẹ́rin',
  fieldPinHint: 'Yan nọ́mbà mẹ́rin tó rọrùn láti rántí.',
  fieldConfirmPin: 'Tún PIN tẹ̀ láti jẹ́rìísí',
  fieldLanguage: 'Èdè',
  fieldState: 'Ìpínlẹ̀',
  selectStatePlaceholder: 'Yan ìpínlẹ̀ rẹ',
  farmerExtrasTitle: 'Àlàyé oko',
  fieldFarmLocation: 'Ibùdó oko',
  fieldFarmLocationPlaceholder: 'Abúlé, ìlú, tàbí LGA',
  fieldFamilyFarm: 'Mo ń dáko fún ẹbí mi',
  fieldFamilyFarmHelp: 'Tẹ ibí bí o bá ń gbin oúnjẹ fún ilé rẹ jùlọ.',
  buyerExtrasTitle: 'Àlàyé rírà',
  fieldBusinessName: 'Orúkọ òwò',
  fieldBusinessNamePlaceholder: 'bíi Kano Grain Traders',
  fieldBuyerType: 'Irú olùrà',
  selectBuyerTypePlaceholder: 'Yan irú olùrà',
  fieldAreasServed: 'Àwọn agbègbè tí o ń ṣiṣẹ́',
  fieldAreasServedPlaceholder: 'bíi Ìbàdàn, Ògbómọ̀ṣọ́, Èkó',
  fieldCropsWanted: 'Àwọn irè tí o fẹ́ rà',
  fieldCustomCropPlaceholder: 'Fi irè mìíràn kún un',
  btnAddCrop: 'Fi kún',
  termsAgreeLabel: 'Mo gbà pẹ̀lú òfin àti àkíyèsí àṣírí',
  privacyNoticeTitle: 'Àkíyèsí àṣírí ní èdè tó yéni',
  privacyNoticeBody:
    'Àlàyé àkọ́ọ̀lẹ̀ rẹ, àkọsílẹ̀ oko, àti ìbéèrè rírà wà lórí fóònù yìí nìkan. A kò fi ránṣẹ́ sí sáfà mìíràn. A yí PIN rẹ sí kóòdù àṣírí (hash) kí a tó fipamọ́. Export àkọsílẹ̀ rẹ nígbàkúgbà láti ní ẹ̀dà ààbò.',
  moveGuestTitle: 'Gbe àkọsílẹ̀ àlejò rẹ wọlé',
  moveGuestBody: 'O ní àkọsílẹ̀ {count} lórí àkọ́ọ̀lẹ̀ àlejò lórí fóònù yìí.',
  moveGuestCheckbox: 'Gbe àkọsílẹ̀ àlejò mi sí àkọ́ọ̀lẹ̀ tuntun yìí',

  buyerTypes: {
    market_trader: 'Olùtà ọjà',
    aggregator: 'Alákójọpọ̀',
    processor: 'Olùṣiṣẹ́-ohun ọ̀gbìn',
    cooperative: 'Ẹgbẹ́ àjọṣepọ̀',
    feed_mill: 'Ilé-iṣẹ́ oúnjẹ ẹranko',
    exporter: 'Olùkójáde',
    warehouse: 'Ilé-ìkópamọ́',
    institution: 'Ilé-ẹ̀kọ́ / Ilé-iṣẹ́',
  },

  errFullName: 'Tẹ orúkọ rẹ ní kíkún',
  errPhone: 'Tẹ nọ́mbà fóònù',
  errPhoneInvalid: 'Tẹ nọ́mbà fóònù tó pé (nọ́mbà 7 sí 15)',
  errPhoneExists: 'Àkọ́ọ̀lẹ̀ pẹ̀lú nọ́mbà yìí ti wà lórí fóònù yìí. Gbìyànjú láti wọlé.',
  errPinLength: 'PIN gbọ́dọ̀ jẹ́ nọ́mbà 4',
  errPinMismatch: 'PIN méjèèjì kò dọ́gba',
  errState: 'Yan ìpínlẹ̀ rẹ',
  errTerms: 'Jọ̀wọ́ tẹ àpótí láti gbà pẹ̀lú òfin àti àkíyèsí àṣírí',
  errBusinessName: 'Tẹ orúkọ òwò rẹ',
  errBuyerType: 'Yan irú olùrà rẹ',
  errSignInWrong: 'Nọ́mbà fóònù tàbí PIN kò tọ́',
  errNoAccountFound: 'A kò rí àkọ́ọ̀lẹ̀ pẹ̀lú nọ́mbà fóònù yìí lórí fóònù yìí',
  errResetMismatch: 'Orúkọ àti nọ́mbà fóònù kò bá àkọ́ọ̀lẹ̀ kankan mu lórí fóònù yìí',
  errLockout: 'Ìgbìyànjú àṣìṣe pọ̀ jù. Dúró fún ìṣẹ́jú-àáyá {seconds} kí o tó gbìyànjú lẹ́ẹ̀kan sí i.',
  errCropRequired: 'Tẹ orúkọ irè',
  errQtyRequired: 'Tẹ iye tó ju 0 lọ',

  signInTitle: 'Wọlé',
  signInSubtitle: 'Lo nọ́mbà fóònù àti PIN nọ́mbà 4 tí o fipamọ́ lórí fóònù yìí.',
  btnTryAgain: 'Gbìyànjú lẹ́ẹ̀kan sí i',
  btnForgotPin: 'Mo gbàgbé PIN',
  forgotTitle: 'Tún PIN rẹ ṣe',
  forgotExplain:
    'Àkọ́ọ̀lẹ̀ rẹ wà lórí fóònù yìí nìkan. O lè tún PIN ṣe lẹ́yìn tí o bá fìdí orúkọ àti nọ́mbà fóònù rẹ múlẹ̀.',
  btnVerifyIdentity: 'Jẹ́rìísí àlàyé',
  btnSetNewPin: 'Fipamọ́ PIN tuntun',
  forgotVerifiedMessage: 'A rí àkọ́ọ̀lẹ̀ rẹ ({name}). Yan PIN tuntun nọ́mbà 4 nísàlẹ̀.',
  forgotSuccessMessage: 'A ti yí PIN rẹ padà. O lè wọlé báyìí.',
  newPinLabel: 'PIN tuntun nọ́mbà 4',
  confirmNewPinLabel: 'Tún PIN tuntun tẹ̀',
  attemptsLeftLabel: 'Ìgbìyànjú {count} ló kù kí ìdúró ìṣẹ́jú 1 tó bẹ̀rẹ̀.',
  signInWaitButton: 'Dúró {seconds}s',

  guestNote: 'Àkọsílẹ̀ rẹ wà lórí fóònù yìí nìkan. Ṣẹ̀dá àkọ́ọ̀lẹ̀ láti pa wọ́n mọ́ lábẹ́ orúkọ rẹ.',
  guestBadge: 'Àkọ́ọ̀lẹ̀ àlejò',
  guestCreateAccountCta: 'Ṣẹ̀dá àkọ́ọ̀lẹ̀',

  farmerHomeTitle: 'Ibùdó iṣẹ́ àgbẹ̀',
  farmerHomeSub: 'Ṣe àkọsílẹ̀ ohun tí o gbìn, ìkórè, àti èyí tó ti ṣetán láti tà.',
  farmerAddRecord: 'Fi àkọsílẹ̀ ìkórè kún',
  farmerRecordsTitle: 'Àwọn àkọsílẹ̀ oko rẹ',
  farmerEmptyTitle: 'Kò sí àkọsílẹ̀ oko síbẹ̀',
  farmerEmptyBody: 'Fi irè tàbí ìkórè àkọ́kọ́ rẹ kún láti pa iye àti owó mọ́ lórí fóònù yìí.',
  farmerSummaryPlots: 'Àpapọ̀ àkọsílẹ̀',
  farmerSummaryTotal: 'Ìyìn iye owó',
  farmerSummaryReady: 'Ṣetán láti tà',
  fieldCropName: 'Irè',
  fieldCropPlaceholder: 'bíi Àgbàdo, Gbágùúdá, Ìrẹsì',
  fieldQuantity: 'Iye',
  fieldQuantityPlaceholder: 'bíi 20',
  fieldUnit: 'Ìwọ̀n',
  fieldExpectedPrice: 'Iye owó lórí ẹyọ kan (₦)',
  fieldExpectedPricePlaceholder: 'bíi 45000',
  fieldStatus: 'Ipò',
  fieldNotes: 'Àkíyèsí',
  fieldNotesPlaceholder: 'Didara, ọjọ́ ìkórè, tàbí àlàyé oko',
  statusGrowing: 'Ń dàgbà',
  statusHarvested: 'Ti kórè',
  statusReady: 'Ṣetán láti tà',
  statusSold: 'Ti tà',

  buyerHomeTitle: 'Ibùdó iṣẹ́ olùrà',
  buyerHomeSub: 'Pa ìbéèrè rírà irè àti àkíyèsí ọjà rẹ mọ́ ní ibi kan.',
  buyerAddRequest: 'Fi ìbéèrè rírà kún',
  buyerRecordsTitle: 'Àwọn ìbéèrè rírà rẹ',
  buyerEmptyTitle: 'Kò sí ìbéèrè rírà síbẹ̀',
  buyerEmptyBody: 'Fi àwọn irè tí o fẹ́ rà, iye, àti owó tí o fẹ́ kún un.',
  buyerSummaryOpen: 'Ìbéèrè tó ṣí sílẹ̀',
  buyerSummaryVolume: 'Ìṣírò owó rírà',
  buyerSummaryCrops: 'Irè tí a ń tọ́pinpin',
  fieldTargetPrice: 'Iye owó tí o fẹ́ (₦)',
  fieldTargetPricePlaceholder: 'bíi 42000',
  fieldDeliveryArea: 'Ibùdó ìfijiṣẹ́',
  fieldDeliveryAreaPlaceholder: 'bíi Ọjà Bodija, Ìbàdàn',
  statusOpen: 'Ṣí sílẹ̀',
  statusNegotiating: 'Ń dúnàádúrà',
  statusFulfilled: 'Ti pé',

  unitBags: 'Àpò',
  unitKg: 'Kg',
  unitTonnes: 'Tọ́ọ̀nù',
  unitCrates: 'Àpótí',
  unitBaskets: 'Agbọ̀n',
  unitTubers: 'Iṣu',

  profileTitle: 'Àkóónú',
  profileSubtitle: 'Ṣàkóso àlàyé, ipò, àti ààbò àkọsílẹ̀ rẹ lórí fóònù yìí.',
  profileNameLabel: 'Orúkọ ní kíkún',
  profilePhoneLabel: 'Nọ́mbà fóònù',
  profileLanguageLabel: 'Èdè',
  profileStateLabel: 'Ìpínlẹ̀',
  profileRoleLabel: 'Irú àkọ́ọ̀lẹ̀',
  profileLocationLabel: 'Ibùdó oko',
  profileFamilyLabel: 'Dídáko fún ẹbí',
  profileBusinessLabel: 'Orúkọ òwò',
  profileBuyerTypeLabel: 'Irú olùrà',
  profileAreasLabel: 'Agbègbè tí o ń ṣiṣẹ́',
  profileCropsLabel: 'Àwọn irè tí o fẹ́',
  notSet: 'Kò tíì ṣètò',
  cloudNote: 'Àwọn àkọ́ọ̀lẹ̀ ìkùukùu (cloud) tó ń ṣiṣẹ́ lórí gbogbo fóònù ń bọ̀ láìpẹ́.',
  switchToBuyer: 'Yí sí Olùrà',
  switchToFarmer: 'Yí sí Àgbẹ̀',
  switchRoleSuccessFarmer: 'O ti yí sí ipò Àgbẹ̀. Gbogbo àkọsílẹ̀ rẹ ṣì wà.',
  switchRoleSuccessBuyer: 'O ti yí sí ipò Olùrà. Gbogbo àkọsílẹ̀ rẹ ṣì wà.',
  exportData: 'Ṣe ẹ̀dà àkọsílẹ̀ (Export)',
  importData: 'Gbe àkọsílẹ̀ wọlé (Import)',
  exportSuccess: 'A ti gba fáìlì ààbò sí orí ẹ̀rọ yìí.',
  importSuccess: 'A ti gbe àkọsílẹ̀ {count} wọlé láyọ̀.',
  importError: 'A kò lè ka fáìlì yìí. Yan fáìlì ààbò BEE JSON tó tọ́.',
  importConfirmTitle: 'Gbe àkọsílẹ̀ ààbò wọlé?',
  importConfirmBody: 'Èyí yóò dá àkọsílẹ̀ {count} padà sí orí fóònù yìí.',
  importConfirmBtn: 'Gbe wọlé',
  signOut: 'Jáde',
  signOutConfirmTitle: 'Ṣé o fẹ́ jáde kúrò ní BEE?',
  signOutConfirmBody: 'Àkọ́ọ̀lẹ̀ àti àkọsílẹ̀ rẹ wà láàbò lórí fóònù yìí. O lè padà wọlé nígbàkúgbà.',
  deleteAccount: 'Pa àkọ́ọ̀lẹ̀ àti àkọsílẹ̀ mi rẹ́',
  deleteConfirmTitle: 'Pa àkọ́ọ̀lẹ̀ àti àkọsílẹ̀ rẹ rẹ́?',
  deleteConfirmBody: 'Èyí yóò pa àkọ́ọ̀lẹ̀ rẹ àti gbogbo àkọsílẹ̀ rẹ rẹ́ lórí fóònù yìí títí láé. Ṣe Export kó o tó pa á rẹ́.',
  deleteConfirmBtn: 'Pa rẹ́ títí láé',
  profileSaved: 'A ti ṣàtúnṣe àlàyé rẹ.',
  recordSaved: 'A ti fipamọ́ àkọsílẹ̀ lórí fóònù yìí.',
  recordDeleted: 'A ti pa àkọsílẹ̀ rẹ́.',
  deleteRecordTitle: 'Pa àkọsílẹ̀ yìí rẹ́?',
  deleteRecordBody: 'Èyí yóò pa "{crop}" rẹ́ lórí fóònù yìí.',
  accountCreatedToast: 'A ti ṣẹ̀dá àkọ́ọ̀lẹ̀ rẹ lórí fóònù yìí.',
  guestMovedNote: 'A ti gbe àkọsílẹ̀ àlejò rẹ sí àkọ́ọ̀lẹ̀ tuntun rẹ.',
  backupSectionTitle: 'Ààbò ọwọ́',
  accountSectionTitle: 'Àwọn ìṣe àkọ́ọ̀lẹ̀',
  onThisPhoneNote: 'A fipamọ́ lórí fóònù yìí nìkan',
  familyFarmYes: 'Bẹ́ẹ̀ ni, mo ń dáko fún ẹbí mi',
  familyFarmNo: 'Ọ̀gbìn òwò',
  crTitle: 'Àkọsílẹ̀ ọ̀gbìn',
  crTitleAccent: 'ọ̀gbìn',
  crSubtitle: 'Pa àkọsílẹ̀ bí o ṣe gbin ọ̀gbìn kọ̀ọ̀kan àti ohun tí o lò fún un.',
  crLimitCounter: '{left} nínú {limit} àkọsílẹ̀ ọ̀fẹ́ ló kù',
  crLimitGentleReminder: 'O ní {left} àfikún àkọsílẹ̀ ọ̀fẹ́ tó kù. Wíwò, àtúnṣe, export àti ìròyìn PDF wà ní ọ̀fẹ́.',
  crLimitUrgentReminder: '{left} àfikún àkọsílẹ̀ ọ̀fẹ́ nìkan ló kù. O ṣì lè wò, ṣàtúnṣe, export kí o sì tẹ ìròyìn.',
  crLimitReachedTitle: 'Àkọsílẹ̀ ọ̀fẹ́ ti tán',
  crLimitReachedBody: 'O ti lo gbogbo {limit} àfikún àkọsílẹ̀ ọ̀fẹ́. Àkọsílẹ̀ rẹ wà ní ààbò — wíwò, àtúnṣe, export àti PDF ṣì jẹ́ ọ̀fẹ́.',
  crTabActive: 'Ọ̀gbìn lọ́wọ́lọ́wọ́',
  crTabPast: 'Ọ̀gbìn àtijọ́',
  crStartNewBtn: 'Bẹ̀rẹ̀ àkọsílẹ̀ ọ̀gbìn tuntun',
  crStartLikeThisBtn: 'Bẹ̀rẹ̀ ọ̀gbìn tuntun bí èyí',
  crExportCsvBtn: 'Ṣe Export CSV',
  crExportedNote: 'A ti gba àkọsílẹ̀ ọ̀gbìn gẹ́gẹ́ bí CSV.',
  crEmptyActiveTitle: 'Kò sí àkọsílẹ̀ ọ̀gbìn lọ́wọ́',
  crEmptyActiveBody: 'Bẹ̀rẹ̀ àkọsílẹ̀ ọ̀gbìn láti tọ́pinpin gbígbin, iṣẹ́ oko, àyẹ̀wò, oògùn àti ìkórè.',
  crEmptyPastTitle: 'Kò sí ọ̀gbìn àtijọ́ síbẹ̀',
  crEmptyPastBody: 'Tí o bá ti àkọsílẹ̀ ọ̀gbìn tí o ti kórè pa, yóò wá síbí.',
  crDayCount: 'Ọjọ́ {days}',
  crStatusActive: 'Ń lọ lọ́wọ́',
  crStatusPast: 'Ọ̀gbìn àtijọ́',
  crFormCreateTitle: 'Bẹ̀rẹ̀ àkọsílẹ̀ ọ̀gbìn tuntun',
  crFormEditTitle: 'Ṣàtúnṣe àlàyé ọ̀gbìn',
  crCropLabel: 'Ọ̀gbìn',
  crCropPlaceholder: 'àp. Àgbàdo, Tòmátò, Gbágùdá',
  crVarietyLabel: 'Oríṣi (tí o bá fẹ́)',
  crVarietyPlaceholder: 'àp. SAMMAZ 15, Roma',
  crFarmLabel: 'Orúkọ oko tàbí ibi',
  crFarmPlaceholder: 'àp. Oko àkọ́kọ́, ẹ̀yìn ilé',
  crSectorLabel: 'Nọ́mbà abala (Sector ID)',
  crPlantingDateLabel: 'Ọjọ́ ìgbìn',
  crAreaLabel: 'Ìwọ̀n ilẹ̀ tàbí iye irúgbìn',
  crAreaPlaceholder: 'àp. Ilẹ̀ 2, 0.5 ha, igi 400',
  crSeedSourceLabel: 'Ibi tí o ti rí irúgbìn',
  crSeedSourcePlaceholder: 'àp. Ilé ìtajà oko, irúgbìn àpamọ́',
  crSoilTypeLabel: 'Oríṣi ilẹ̀',
  crWaterSourceLabel: 'Orísun omi',
  crStageLabel: 'Ìpele lọ́wọ́lọ́wọ́',
  crCoverPhotoLabel: 'Fọ́tò ọ̀gbìn (tí o bá fẹ́)',
  crUploadPhotoBtn: 'Yan fọ́tò',
  crSaveRecordBtn: 'Fipamọ́ àkọsílẹ̀ ọ̀gbìn',
  crRequiredError: 'Kọ orúkọ ọ̀gbìn, oko, Sector ID àti ọjọ́ ìgbìn.',
  crWaterRain: 'Òjò',
  crWaterWell: 'Kànga',
  crWaterBorehole: 'Bọ́hóòlù',
  crWaterRiver: 'Odò',
  crSoilLoam: 'Ilẹ̀ dúdú (Loam)',
  crSoilClay: 'Ilẹ̀ amọ̀',
  crSoilSandy: 'Ilẹ̀ yanrìn',
  crSoilSilt: 'Ilẹ̀ ẹrẹ̀ (Silt)',
  crSoilMixed: 'Àdàlú',
  crSoilUnknown: 'Mi ò dá mi lójú',
  crStageLandPrep: 'Ìpèsè ilẹ̀',
  crStagePlanted: 'A ti gbìn',
  crStageSeedling: 'Irúgbìn kékeré',
  crStageVegetative: 'Ń dàgbà',
  crStageFlowering: 'Ń tanná',
  crStageFruiting: 'Ń so èso',
  crStageReady: 'Ó ṣetán fún ìkórè',
  crStageHarvested: 'A ti kórè',
  crBackToList: 'Gbogbo àkọsílẹ̀ ọ̀gbìn',
  crEditDetailsBtn: 'Ṣàtúnṣe àlàyé',
  crCloseCropBtn: 'Pa àkọsílẹ̀ dé',
  crReopenCropBtn: 'Dá padà sí àkọsílẹ̀ lọ́wọ́',
  crDeleteCropBtn: 'Pa ọ̀gbìn rẹ́',
  crDeleteCropTitle: 'Pa àkọsílẹ̀ ọ̀gbìn yìí rẹ́?',
  crDeleteCropBody: 'Èyí yóò pa "{crop}" rẹ́ lórí fóònù yìí. Pípa rẹ́ kò ní dá àkọsílẹ̀ ọ̀fẹ́ padà.',
  crDeleteEntryTitle: 'Pa àkọsílẹ̀ kékeré yìí rẹ́?',
  crDeleteEntryBody: 'A ó yọ àkọsílẹ̀ yìí kúrò. Pípa rẹ́ kò ní dá àkọsílẹ̀ ọ̀fẹ́ padà.',
  crCreateReportBtn: 'Ṣẹ̀dá ìròyìn',
  crSellHarvestBtn: 'Ta ìkórè yìí',
  crClosedBanner: 'A ti gbe ọ̀gbìn tí a tì pa sí Ọ̀gbìn àtijọ́.',
  crWaitingCardTitle: 'Àkókò ìdúró kí a tó kórè',
  crDoNotHarvestBefore: 'Má ṣe kórè ṣáájú {date}',
  crSafeToHarvestAfter: 'Àkókò ìdúró parí ní {date}',
  crUnknownWaitingWarn: 'Ọ̀kan tàbí jù bẹ́ẹ̀ lọ oògùn kò ní ọjọ́ ìdúró. Wo ìwé àlàyé oògùn kí o fi iye ọjọ́ síbẹ̀. BEE kì í mọ̀wọ̀n àkókò ìdúró.',
  crWaitingDaysLabel: 'Ọjọ́ ìdúró láti ìwé oògùn',
  crWaitingDaysHint: 'Fi sí òfo tí o kò bá mọ̀ — má ṣe fọpọ̀.',
  crSectionTimeline: 'Àtòjọ àwọn iṣẹ́ oko',
  crAddActivityBtn: 'Fi iṣẹ́ kún un',
  crNoActivities: 'Kò sí iṣẹ́ tí a kọ síbẹ̀.',
  crActivityTypeLabel: 'Iṣẹ́',
  crActivityDateLabel: 'Ọjọ́',
  crActivityNotesLabel: 'Àkọsílẹ̀',
  crActivityLandPrep: 'Ìpèsè ilẹ̀',
  crActivityPlanting: 'Gbígbin',
  crActivityWeeding: 'Ìroko / ìgbọ́wọ́',
  crActivityWatering: 'Fífomi sọ́gbìn',
  crActivityFertilizer: 'Àjílẹ̀',
  crActivityPruning: 'Gígé ẹ̀ka',
  crActivityOther: 'Òmíràn',
  crSectionCheckIns: 'Àyẹ̀wò ọ̀sẹ̀-ọ̀sẹ̀',
  crAddCheckInBtn: 'Fi àyẹ̀wò kún un',
  crNoCheckIns: 'Kò sí àyẹ̀wò ọ̀sẹ̀-ọ̀sẹ̀ síbẹ̀.',
  crCheckInDateLabel: 'Ọjọ́',
  crCheckInNoteLabel: 'Àkọsílẹ̀ kúkúrú',
  crCheckInNotePlaceholder: 'Báwo ni ọ̀gbìn ṣe rí ní ọ̀sẹ̀ yìí?',
  crSpeakNoteBtn: 'Sọ àkọsílẹ̀',
  crStopSpeakBtn: 'Dáwọ́ gbígbọ́ dúró',
  crSpeakOfflineNote: 'Sísọ̀rọ̀ nílò íńtánẹ́ẹ̀tì. O lè tẹ̀ ẹ́ báyìí.',
  crSpeakUnsupportedNote: 'Fífọ̀rọ̀ tẹ̀wé kò ṣiṣẹ́ lórí browser yìí.',
  crGalleryTitle: 'Àwọn fọ́tò ìdàgbàsókè',
  crNoGalleryPhotos: 'Fi fọ́tò àyẹ̀wò kún un láti rí bí ọ̀gbìn ṣe ń dàgbà.',
  crSectionScans: 'Àwọn àyẹ̀wò fọ́tò (Scans)',
  crNoLinkedScans: 'Kò sí scan tó so mọ́ ọ̀gbìn yìí síbẹ̀.',
  crLinkedScansHint: 'Àwọn scan tó ní ọ̀gbìn àti Sector ID kan náà yóò hàn níbí fúnra wọn.',
  crOpenScanBtn: 'Ṣí scan',
  crSectionTreatments: 'Àwọn ìtọ́jú / oògùn',
  crAddTreatmentBtn: 'Fi ìtọ́jú kún un',
  crUseLastScanBtn: 'Lo ìtọ́jú láti scan mi tó kẹ́yìn',
  crNoLastScanNote: 'Kò sí scan tó ní ìtọ́jú síbẹ̀.',
  crPrefilledFromScan: 'A kọ ọ́ láti scan tó kẹ́yìn. Ṣàyẹ̀wò ìwọ̀n àti ọjọ́ ìdúró.',
  crNoTreatments: 'Kò sí ìtọ́jú tí a kọ síbẹ̀.',
  crActiveIngredientLabel: 'Èròjà pàtàkì',
  crBrandLabel: 'Orúkọ oògùn',
  crAmountLabel: 'Ìwọ̀n tí a lò',
  crUnitLabel: 'Ìwọ̀n (Unit)',
  crMethodLabel: 'Ọ̀nà ìlò',
  crAreaTreatedLabel: 'Agbègbè tí a tọ́jú',
  crTreatmentDateLabel: 'Ọjọ́',
  crCostNairaLabel: 'Iye owó ní Naira (₦)',
  crResultLabel: 'Èsì',
  crResultNotYet: 'A kò tíì yẹ̀ ẹ́ wò',
  crResultRecovered: 'Ó ti sàn',
  crResultImproving: 'Ó ń dára sí i',
  crResultNotImproving: 'Kò tíì dára',
  crMethodSpray: 'Fífọ́n (Spray)',
  crMethodBroadcast: 'Fífọ́n sílẹ̀',
  crMethodSideDress: 'Fífi sí ẹ̀gbẹ́',
  crMethodRing: 'Yípo igi',
  crMethodFoliar: 'Lórí ewé',
  crMethodDrench: 'Sílẹ̀ gbòǹgbò',
  crMethodOther: 'Òmíràn',
  crSectionHarvest: 'Ìkórè',
  crAddHarvestBtn: 'Fi ìkórè kún un',
  crNoHarvests: 'Kò sí ìkórè síbẹ̀.',
  crHarvestDateLabel: 'Ọjọ́ ìkórè',
  crQuantityLabel: 'Iye',
  crQualityGradeLabel: 'Ìpò dídára',
  crLossesLabel: 'Àdánù',
  crLossesPlaceholder: 'àp. Àpò 2 bàjẹ́, kò sí',
  crGradeA: 'Ìpò A',
  crGradeB: 'Ìpò B',
  crGradeC: 'Ìpò C',
  crGradeMixed: 'Àdàlú',
  crCloseAfterHarvestHint: 'O ti parí ìkórè? Pa àkọsílẹ̀ dé kó lọ sí Ọ̀gbìn àtijọ́.',
  crReportTitle: 'Ìròyìn àkọsílẹ̀ ọ̀gbìn',
  crReportGenerated: 'A ṣẹ̀dá rẹ̀ ní {date}',
  crReportPrintBtn: 'Tẹ̀ ẹ́ tàbí fipamọ́ bí PDF',
  crReportCloseBtn: 'Padà sí àkọsílẹ̀',
  crReportCropDetails: 'Àlàyé ọ̀gbìn',
  crReportProblems: 'Ìṣòro àti scans',
  crReportChemicals: 'Oògùn àti ìtọ́jú tí a lò',
  crReportTotalCost: 'Àpapọ̀ owó ìtọ́jú',
  crReportNoEntries: 'Kò sí àkọsílẹ̀',
  crSaveEntryBtn: 'Fipamọ́',
  crEditBtn: 'Ṣàtúnṣe',
  crSavedToast: 'A ti fipamọ́ lórí fóònù yìí.',
  crAttachedScanBanner: 'Scan tó ṣetán láti so pọ̀: {crop} — {problem}',
  crAttachToThisCropBtn: 'So scan mọ́ ọ̀gbìn yìí',
  crUnknownValue: 'Kò ṣàlàyé',
  frTitle: 'Àkọsílẹ̀ oko',
  frTitleAccent: 'oko',
  frSubtitle: 'Pa gbogbo ìtàn oko rẹ mọ́ sí ibi kan.',
  frLimitCounter: '{left} nínú {limit} àkọsílẹ̀ ọ̀fẹ́ ló kù',
  frLimitGentleReminder: 'O ní {left} àfikún àkọsílẹ̀ oko ọ̀fẹ́ tó kù. Wíwò, àtúnṣe, export àti ààbò wà ní ọ̀fẹ́.',
  frLimitUrgentReminder: '{left} àfikún àkọsílẹ̀ oko ọ̀fẹ́ nìkan ló kù. Wíwò, àtúnṣe, export àti ààbò ṣì jẹ́ ọ̀fẹ́.',
  frLimitReachedTitle: 'Àkọsílẹ̀ oko ọ̀fẹ́ ti tán',
  frLimitReachedBody: 'O ti lo gbogbo {limit} àfikún àkọsílẹ̀ oko ọ̀fẹ́. Ohun gbogbo wà ní ààbò — wíwò, àtúnṣe àti export ṣì jẹ́ ọ̀fẹ́.',
  frExportCsvBtn: 'Ṣe Export àkọsílẹ̀ oko mi',
  frExportedNote: 'A ti gba àkọsílẹ̀ oko gẹ́gẹ́ bí CSV.',
  frPrintSummaryBtn: 'Àkópọ̀ títẹ̀ jáde',
  frPrintCloseBtn: 'Padà sí àkọsílẹ̀ oko',
  frPrintTitle: 'Àkópọ̀ àkọsílẹ̀ oko',
  frSummaryTitle: 'Àkópọ̀ oko',
  frSumActiveCrops: 'Ọ̀gbìn lọ́wọ́',
  frSumMoneyIn: 'Owó wọlé (oṣù)',
  frSumMoneyOut: 'Owó jáde (oṣù)',
  frSumLowStock: 'Ọjà tó kéré',
  frSumTasksDue: 'Iṣẹ́ tó kàn',
  frSumLockedHint: 'Fi PIN ṣí Owó',
  frSearchPlaceholder: 'Wá nínú gbogbo àkọsílẹ̀ oko...',
  frSearchClear: 'Pa',
  frSearchEmpty: 'Kò sí àkọsílẹ̀ tó bá a mu.',
  frFastTemplatesTitle: 'Àwòkọ kíákíá',
  frTplBoughtFertilizer: 'Ra àjílẹ̀',
  frTplPaidWorker: 'San òṣìṣẹ́',
  frTplSoldCrop: 'Ta ọ̀gbìn',
  frEstimateLabel: 'Iye yìí jẹ́ àbá / ìṣirò',
  frEstimateBadge: 'Àbá',
  frSavedToast: 'A ti fipamọ́ lórí fóònù yìí.',
  frStockDeductedToast: 'A yọ nínú ọjà: {name} ({left} {unit} ló kù).',
  frSecProfile: 'Àlàyé oko',
  frFarmNameLabel: 'Orúkọ oko',
  frStateLabel: 'Ìpínlẹ̀',
  frLgaLabel: 'Ìjọba ìbílẹ̀ (LGA)',
  frCommunityLabel: 'Àgbègbè / ìlú',
  frTotalAreaHaLabel: 'Àpapọ̀ ilẹ̀ (hectares)',
  frLandTypeLabel: 'Oríṣi ilẹ̀',
  frLandOwned: 'Ti ara ẹni',
  frLandRented: 'Àyá',
  frLandFamily: 'Ti ẹbí',
  frLandShared: 'Àjọpín',
  frSoilLabel: 'Oríṣi ilẹ̀',
  frWaterLabel: 'Orísun omi',
  frSaveProfileBtn: 'Fipamọ́ àlàyé oko',
  frEditProfileBtn: 'Ṣàtúnṣe',
  frSecPlots: 'Àwọn abala ilẹ̀',
  frAddPlotBtn: 'Fi abala kún un',
  frPlotSectorLabel: 'Sector ID',
  frPlotSizeLabel: 'Ìwọ̀n abala',
  frPlotCurrentCropLabel: 'Ọ̀gbìn lọ́wọ́',
  frPlotLastCropLabel: 'Ọ̀gbìn tó kọjá',
  frPlotSeasonsLabel: 'Iye àsìkò ọ̀gbìn yìí',
  frNoPlots: 'Kò sí abala ilẹ̀ síbẹ̀.',
  frSuggestionTag: 'Àbá',
  frSuggestLegume: 'A gbin {crop} síbí fún àsìkò {seasons}. Ronú láti gbin ẹ̀wà tàbí ẹ̀pà lẹ́yìn èyí.',
  frSuggestRotate: 'A gbin {crop} síbí fún àsìkò {seasons}. Ronú láti yí oríṣi ọ̀gbìn padà.',
  frSecInputs: 'Àwọn ohun èlò àti ọjà',
  frAddInputBtn: 'Fi ọjà kún un',
  frInputCategoryLabel: 'Oríṣi',
  frInputNameLabel: 'Orúkọ nǹkan',
  frSupplierLabel: 'Olùpèsè',
  frQtyBoughtLabel: 'Iye tí a rà',
  frQtyLeftLabel: 'Iye tó kù',
  frPriceNairaLabel: 'Iye owó (₦)',
  frExpiryDateLabel: 'Ọjọ́ ìparí',
  frNoInputs: 'Kò sí ọjà tí a kọ síbẹ̀.',
  frLowStockWarn: 'Ọjà ti ń tán',
  frExpirySoonWarn: 'Ó fẹ́ bàjẹ́',
  frExpiredWarn: 'Ó ti bàjẹ́',
  frCatSeed: 'Irúgbìn',
  frCatFertilizer: 'Àjílẹ̀',
  frCatChemical: 'Oògùn',
  frCatTool: 'Irinṣẹ́',
  frCatFuel: 'Epo',
  frCatOther: 'Òmíràn',
  frSecMoney: 'Owó',
  frAddMoneyBtn: 'Fi owó kún un',
  frMoneyPinTitle: 'Tẹ PIN àkọ́ọ̀lẹ̀ rẹ',
  frMoneyPinBody: 'A dáàbò bo àkọsílẹ̀ owó rẹ. Tẹ PIN nọ́mbà 4 rẹ láti rí tàbí fi owó wọlé/jáde kún un.',
  frMoneyPinLabel: 'PIN nọ́mbà 4',
  frMoneyUnlockBtn: 'Ṣí Owó',
  frMoneyLockBtn: 'Ti Owó',
  frMoneyPinWrong: 'PIN náà kò tọ́. Gbìyànjú lẹ́ẹ̀kan sí i.',
  frMoneyGuestNote: 'Àlejò kò ní PIN. Ṣẹ̀dá àkọ́ọ̀lẹ̀ nígbà míì láti ti owó rẹ pẹ̀lú PIN.',
  frMoneyGuestUnlockBtn: 'Fi abala Owó hàn',
  frMoneyKindIn: 'Owó wọlé',
  frMoneyKindOut: 'Owó jáde',
  frMoneyCategoryLabel: 'Ẹ̀ka',
  frMoneyCropLabel: 'Ọ̀gbìn (tí o bá fẹ́)',
  frMoneyAmountLabel: 'Iye owó (₦)',
  frReceiptPhotoLabel: 'Fọ́tò rìsítì (tí o bá fẹ́)',
  frNoMoney: 'Kò sí àkọsílẹ̀ owó síbẹ̀.',
  frSeasonTotalsTitle: 'Àpapọ̀ ní àsìkò kọ̀ọ̀kan',
  frProfitLabel: 'Èrè',
  frLossLabel: 'Àdánù',
  frCostPerHaLabel: 'Ìnáwó fún hectare kan',
  frMcCropSale: 'Títà ọ̀gbìn',
  frMcOtherIncome: 'Owó wọlé míì',
  frMcLabour: 'Owó iṣẹ́',
  frMcFuelTransport: 'Epo àti ọkọ̀',
  frMcRentFees: 'Ìyá àti owó míì',
  frMcEquipment: 'Ohun èlò',
  frMcOtherExpense: 'Ìnáwó míì',
  frSecWorkers: 'Àwọn òṣìṣẹ́',
  frAddWorkerBtn: 'Fi òṣìṣẹ́ kún un',
  frWorkerNameLabel: 'Orúkọ òṣìṣẹ́',
  frWorkerTasksLabel: 'Iṣẹ́',
  frDaysWorkedLabel: 'Ọjọ́ iṣẹ́',
  frWagesPaidLabel: 'Owó tí a san (₦)',
  frWagesOwedLabel: 'Owó tó kù (₦)',
  frNoWorkers: 'Kò sí àkọsílẹ̀ òṣìṣẹ́ síbẹ̀.',
  frSecEquipment: 'Ohun èlò oko',
  frAddEquipmentBtn: 'Fi ohun èlò kún un',
  frEqNameLabel: 'Orúkọ irinṣẹ́',
  frDateBoughtLabel: 'Ọjọ́ tí a rà á',
  frConditionLabel: 'Ipò rẹ̀',
  frCondGood: 'Dáadáa',
  frCondFair: 'Ó dára díẹ̀',
  frCondNeedsRepair: 'Ó nílò àtúnṣe',
  frNextServiceLabel: 'Ọjọ́ àtúnṣe tó kàn',
  frServiceDueWarn: 'Àkókò àtúnṣe',
  frNoEquipment: 'Kò sí ohun èlò síbẹ̀.',
  frSecEvents: 'Àwọn ìṣẹ̀lẹ̀',
  frAddEventBtn: 'Fi ìṣẹ̀lẹ̀ kún un',
  frEventTypeLabel: 'Oríṣi ìṣẹ̀lẹ̀',
  frEvtRainfall: 'Òjò',
  frEvtDrought: 'Ọ̀dá',
  frEvtFlood: 'Ìkún omi',
  frEvtPests: 'Kòkòrò',
  frEvtOther: 'Òmíràn',
  frAffectedPlotsLabel: 'Abala tó kan (pín pẹ̀lú comma)',
  frNoEvents: 'Kò sí ìṣẹ̀lẹ̀ síbẹ̀.',
  frDeleteEntryTitle: 'Pa àkọsílẹ̀ yìí rẹ́?',
  frDeleteEntryBody: 'Èyí yóò yọ àkọsílẹ̀ yìí kúrò. Pípa rẹ́ kò ní dá àkọsílẹ̀ ọ̀fẹ́ padà.',
  frSaveBtn: 'Fipamọ́',
  frEditBtn: 'Ṣàtúnṣe',
  frPhotoBtn: 'Yan fọ́tò',
  frDateLabel: 'Ọjọ́',
  frNotesLabel: 'Àkọsílẹ̀',

  // Team Access
  tmTitle: 'Ẹgbẹ́ oko mi',
  tmTitleAccent: 'Ẹgbẹ́',
  tmSubtitle: 'Jẹ́ kí alábòójútó, òṣìṣẹ́, tàbí olùwòran ràn ọ́ lọ́wọ́.',
  tmOpenBtn: 'Ẹgbẹ́ oko mi',
  tmProNote: 'Àwọn ọmọ ẹgbẹ́ púpọ̀ sí i yóò jẹ́ PRO.',
  tmDeviceNote: 'Ìwọlé ẹgbẹ́ ń ṣiṣẹ́ lórí fóònù yìí nìkan lọ́wọ́lọ́wọ́. Àkọọ́lẹ̀ orí afẹ́fẹ́ ń bọ̀ láìpẹ́.',
  tmFarmCodeLabel: 'Kóòdù oko',
  tmFarmCodeHelp: 'Pín kóòdù yìí fún ẹgbẹ́ rẹ kí wọ́n lè wọlé lórí fóònù yìí.',
  tmCopyCodeBtn: 'Daakọ kóòdù',
  tmCodeCopied: 'A ti daakọ kóòdù oko.',
  tmMemberCount: '{count} nínú {limit} ọmọ ẹgbẹ́',
  tmAddMemberBtn: 'Fi ọmọ ẹgbẹ́ kún',
  tmFormTitle: 'Ọmọ ẹgbẹ́ tuntun',
  tmFullNameLabel: 'Orúkọ kíkún',
  tmPhoneLabel: 'Nọ́mbà fóònù',
  tmRoleLabel: 'Ipò iṣẹ́',
  tmPinLabel: 'PIN onínọ́mbà mẹ́rin',
  tmRoleOwner: 'Oní oko',
  tmRoleManager: 'Alábòójútó',
  tmRoleWorker: 'Òṣìṣẹ́',
  tmRoleViewer: 'Olùwòran',
  tmPermissionsTitle: 'Ohun tí wọ́n lè lò',
  tmPermNone: 'Kò sí àyè',
  tmPermView: 'Wò nìkan',
  tmPermAdd: 'Lè fi àkọsílẹ̀ kún',
  tmSecCropsScans: 'Ọ̀gbìn àti àyẹ̀wò',
  tmSecPlots: 'Ilẹ̀ oko',
  tmSecInputs: 'Ohun èlò àti ìpamọ́',
  tmSecMoney: 'Owó',
  tmSecWorkers: 'Òṣìṣẹ́ àti owó iṣẹ́',
  tmSecEquipment: 'Irinsẹ́',
  tmSecEvents: 'Ìṣẹ̀lẹ̀',
  tmMoneyWarning: 'Ẹni yìí yóò rí owó tí ó wọlé àti èyí tí ó jáde.',
  tmEditAccessBtn: 'Ṣàtúnṣe àyè',
  tmResetPinBtn: 'Tún PIN ṣe',
  tmPauseBtn: 'Dá àyè dúró',
  tmResumeBtn: 'Tún àyè bẹ̀rẹ̀',
  tmPausedBadge: 'Ti dá dúró',
  tmRemoveBtn: 'Yọ ọmọ ẹgbẹ́ kúrò',
  tmRemoveConfirmTitle: 'Yọ ọmọ ẹgbẹ́ kúrò?',
  tmRemoveConfirmBody: 'Èyí yóò dá {name} dúró láti wọlé. Àkọsílẹ̀ tí ó fi kún yóò wà níbẹ̀.',
  tmResetPinTitle: 'Tún PIN ṣe fún {name}',
  tmNewPinLabel: 'PIN tuntun onínọ́mbà mẹ́rin',
  tmSaveAccessBtn: 'Fipamọ́ àyè',
  tmSaveMemberBtn: 'Fi ọmọ ẹgbẹ́ kún',
  tmAddedOnLabel: 'Ọjọ́ ìforúkọsílẹ̀',
  tmNoMembers: 'Kò sí ọmọ ẹgbẹ́ síbẹ̀. Tẹ "Fi ọmọ ẹgbẹ́ kún" láti bẹ̀rẹ̀.',
  tmActivityTitle: 'Iṣẹ́ ẹgbẹ́',
  tmNoActivity: 'Kò sí iṣẹ́ ẹgbẹ́ síbẹ̀.',
  tmGuestNotice: 'Ṣẹ̀dá àkọọ́lẹ̀ oní oko láti lo Ìwọlé ẹgbẹ́.',
  tmSignInBtn: 'Ìwọlé ọmọ ẹgbẹ́',
  tmSignInTitle: 'Ìwọlé ọmọ ẹgbẹ́',
  tmSignInSubtitle: 'Tẹ kóòdù oko, nọ́mbà fóònù, àti PIN rẹ.',
  tmFarmCodePlaceholder: 'bí i K7M4P2',
  tmErrInvalidCode: 'A kò rí oko pẹ̀lú kóòdù yẹn lórí fóònù yìí.',
  tmErrInvalidCreds: 'Nọ́mbà fóònù tàbí PIN kò tọ́.',
  tmErrPaused: 'Wọ́n ti dá àyè rẹ dúró. Béèrè lọ́wọ́ oní oko.',
  tmErrLimit: 'O lè fi tó ọmọ ẹgbẹ́ {limit} kún ní àkókò yìí.',
  tmErrName: 'Tẹ orúkọ kíkún.',
  tmErrPhone: 'Tẹ nọ́mbà fóònù tó tọ́.',
  tmErrDupPhone: 'Ọmọ ẹgbẹ́ mìíràn ti ń lo nọ́mbà fóònù yìí.',
  tmErrPin: 'Tẹ PIN onínọ́mbà mẹ́rin.',
  tmBannerSignedIn: 'O wọlé gẹ́gẹ́ bí {name}, {role} lórí {farm}.',
  tmNoAccessTitle: 'A dí àyè yìí',
  tmNoAccessBody: 'O kò ní àyè sí abala yìí. Béèrè lọ́wọ́ oní oko.',
  tmAddedByLabel: '{name} ló fi kún',
  tmFilterByPersonLabel: 'Ṣàyẹ̀wò nípa ẹni',
  tmFilterAllPeople: 'Gbogbo ènìyàn',
  tmMemberSaved: 'A ti fi ọmọ ẹgbẹ́ kún.',
  tmAccessSaved: 'A ti ṣàtúnṣe àyè.',
  tmPinResetDone: 'A ti tún PIN ṣe.',
  tmMemberPausedToast: 'A ti dá àyè dúró.',
  tmMemberResumedToast: 'A ti tún àyè bẹ̀rẹ̀.',
  tmMemberRemovedToast: 'A ti yọ ọmọ ẹgbẹ́ kúrò.',
  tmMemberHomeSubtitle: 'Àwọn abala tí a fún ọ ní àṣẹ nìkan ló hàn.',
  avTitleBefore: 'Béèrè lọ́wọ́ BEE ní ',
  avTitleHighlight: 'ohùn',
  avSubtitle: 'Ẹ béèrè ìbéèrè kúkúrú nípa oko yín, kí ẹ sì gbọ́ ìdáhùn tí ó ṣe kedere láti inú àkọsílẹ̀ yín.',
  avCheckedTitle: 'Ohun tí BEE kọ́kọ́ yẹ̀ wò',
  avScanLabel: 'Àyẹ̀wò lọ́wọ́lọ́wọ́',
  avNoScanLabel: 'Kò tíì sí àyẹ̀wò kankan',
  avLowConfNote: 'Àyẹ̀wò kò ṣe kedere dáadáa. Ẹ jọ̀wọ́ ẹ fi han òṣìṣẹ́ agbẹ̀ ìjọba.',
  avCropRecLabel: 'Àkọsílẹ̀ irúgbìn',
  avFarmSizeLabel: 'Ìwọ̀n oko',
  avSizeMissing: 'Kò tíì sí (BEE yóò béèrè kí ó tó sọ ìwọ̀n)',
  avSectorLabel: 'Apá oko',
  avSavedMixLabel: 'Ìṣirò tí a fipamọ́',
  avDaysSinceScan: 'Ọjọ́ {days} láti àyẹ̀wò tó kọjá',
  avDaysSinceTreat: 'Ọjọ́ {days} láti ìtọ́jú tó kọjá',
  avCodexMissing: 'Àtòjọ àrùn irúgbìn kò tíì wà nínú ohun èlò yìí.',
  avPriceMissing: 'Àtọ́nà owó ọjà kò tíì wà nínú ohun èlò yìí.',
  avPidginToggle: 'Sọ̀rọ̀ ní Pidgin Nàìjíríà',
  avPidginOn: 'Pidgin ń ṣiṣẹ́',
  avQuickTitle: 'Àwọn ìbéèrè kíákíá',
  avQuick1: 'Kí ni kí n lò fún un?',
  avQuick2: 'Èló ni kí n dà pọ̀?',
  avQuick3: 'Ìgbà wo ni kí n fín in?',
  avQuick4: 'Ṣé kò léwu lẹ́gbẹ̀ẹ́ àwọn ọmọ mi?',
  avQuick5: 'Kí ni kí n ṣe tí kò bá ṣiṣẹ́?',
  avInputLabel: 'Ìbéèrè yín',
  avInputPlaceholder: 'Ẹ kọ tàbí kí ẹ sọ ìbéèrè kúkúrú nípa irúgbìn yín...',
  avSpeakBtn: 'Sọ ìbéèrè',
  avStopSpeakBtn: 'Dáwọ́ gbígba ohùn dúró',
  avAskBtn: 'Béèrè lọ́wọ́ BEE',
  avThinking: 'Ó ń yẹ àwọn àkọsílẹ̀ oko yín wò...',
  avEmptyTitle: 'A ṣetán fún yín',
  avEmptyBody: 'Ẹ tẹ ìbéèrè kíákíá tàbí kí ẹ sọ̀rọ̀ sínú máìkì. BEE yóò wo àyẹ̀wò àti àkọsílẹ̀ yín kí ó tó dáhùn.',
  avReadAloudBtn: 'Ka sókè',
  avPauseReadBtn: 'Dúró díẹ̀',
  avStopReadBtn: 'Dáwọ́ dúró',
  avSimplifyBtn: 'Ṣàlàyé rẹ̀ ní irọ̀rùn sí i',
  avSourcesLabel: 'Orísun',
  avNotNaturalBtn: 'Èyí kò dún bí ọ̀rọ̀ gidi',
  avNotNaturalTitle: 'Ẹ fi àkíyèsí kúkúrú pamọ́ kí a lè ṣàtúnṣe àpẹẹrẹ èdè yìí',
  avNotNaturalPlaceholder: 'Ọ̀rọ̀ wo ló máa dún dáadáa sí i? (tí ẹ bá fẹ́)',
  avNotNaturalSave: 'Fipamọ́',
  avNotNaturalSaved: 'A ti fipamọ́ sórí fóònù yìí fún àyẹ̀wò.',
  avSavedNotesToggle: 'Àkíyèsí èdè tí a fipamọ́ ({count})',
  avDraftNotice: 'Àdàkọ: àwọn oní-èdè gbọ́dọ̀ yẹ̀ wọ́n wò kí wọ́n sì ṣàtúnṣe.',
  avMicUnsupported: 'Fóònù tàbí aṣàwákiri yìí kò ṣe àtìlẹ́yìn ohùn. Ẹ lè kọ ìbéèrè yín.',
  avOfflineError: 'Kò sí ìkànnì lọ́wọ́lọ́wọ́. Ẹ so pọ̀ kí ẹ sì gbìyànjú lẹ́ẹ̀kan sí i.',
  avPreviewNoApi: 'Àyẹ̀wò yìí kò lè ṣiṣẹ́ /api/ask. Ẹ gbé e sórí Vercel pẹ̀lú GEMINI_API_KEY.',
  avGenericError: 'BEE kò lè dáhùn báyìí. Ẹ jọ̀wọ́ ẹ gbìyànjú lẹ́ẹ̀kan sí i.',
  avMissingQuestion: 'Ẹ jọ̀wọ́ ẹ kọ tàbí kí ẹ sọ ìbéèrè kan lákọ̀ọ́kọ́.',
  avFollowUpHint: 'Ẹ béèrè ìbéèrè mìíràn nísàlẹ̀',
  avYouLabel: 'Ẹ̀yin',
  avBeeLabel: 'BEE',
  // Sell my harvest / My Shop
  shTitleBefore: 'Ta ',
  shTitleHighlight: 'ìkórè mi',
  shBack: 'Padà',
  shProductsForSale: 'Ọjà fún títà',
  shNewOrders: 'Àṣẹ tuntun',
  shSoldThisSeason: 'Èyí tí a tà lọ́dún yìí',
  shAddProduct: 'Fi ọjà kún un',
  shEditProduct: 'Ṣàtúnṣe ọjà',
  shTabProducts: 'Ọjà mi',
  shTabOrders: 'Àṣẹ',
  shTabShop: 'Ilé ìtajà',
  shTabPrices: 'Iye owó',
  shTabStorage: 'Ìpamọ́',
  shSampleBadge: 'ÀPẸẸRẸ',
  shSampleBanner: 'Ọjà àti àṣẹ àpẹẹrẹ ni ẹ ń rí yìí. Wọn kì í ṣe títà gidi.',
  shRemoveSample: 'Yọ àpẹẹrẹ kúrò',
  shAddSample: 'Gba àpẹẹrẹ',
  shSampleRemovedToast: 'A ti yọ àwọn ọjà àti àṣẹ àpẹẹrẹ kúrò.',
  shPaymentNote: 'Ẹ san owó nígbà tí ẹ bá gba ọjà tàbí kí ẹ ṣàdéhùn tààrà. Sísanwó lórí ayélujára ń bọ̀.',
  shListen: 'Gbọ́',
  shNoProducts: 'Kò sí ọjà síbẹ̀. Ẹ tẹ "Fi ọjà kún un" láti fi ìkórè yín sílẹ̀.',
  shNoOrders: 'Kò sí àṣẹ síbẹ̀. Àṣẹ láti ọ̀dọ̀ olùrà yóò hàn níbí.',
  shGradeLabel: 'Ìpele',
  shGradeA: 'Ìpele A',
  shGradeB: 'Ìpele B',
  shGradeC: 'Ìpele C',
  shGradeADesc: 'Ó mọ́, ó dọ́gba, ó sì tutù láìní àbàwọ́n.',
  shGradeBDesc: 'Ó dára fún lílò ojoojúmọ́ pẹ̀lú àmì díẹ̀.',
  shGradeCDesc: 'Fún ṣíṣe oúnjẹ tàbí owó rírẹlẹ̀ pẹ̀lú àmì tó hàn.',
  shAvailAvailable: 'Wà lọ́wọ́',
  shAvailSoldOut: 'Ti tán',
  shAvailComingSoon: 'Ń bọ̀ láìpẹ́',
  shCatGrains: 'Àwọn ọkà',
  shCatTubers: 'Èso ilẹ̀',
  shCatVegetables: 'Ẹ̀fọ́',
  shCatFruits: 'Èso igi',
  shCatCashCrops: 'Irúgbìn owó',
  shCatLegumes: 'Ẹ̀wà àti irú rẹ̀',
  shCatSpicesHerbs: 'Àwọn ata àti ewé',
  shCatOther: 'Mìíràn',
  shUnitKg: 'kg',
  shUnitBag100: 'àpò (~100 kg)',
  shUnitTonne: 'tọ́nù',
  shUnitBasket: 'apẹ̀rẹ̀',
  shUnitPiece: 'ẹyọ',
  shGrowRainFed: 'Omi òjò',
  shGrowIrrigated: 'Omi ìrìn',
  shGrowOrganic: 'Ìtọ́jú àdánidá',
  shOrganicConfirm: 'Mo jẹ́rìí pé mi ò lo oògùn kẹ́míkà fún ìkórè yìí.',
  shDelPickup: 'Gbígbà ní oko',
  shDelMarket: 'Ìpàdé ní ọjà',
  shDelDeliver: 'Mo lè gbé e wá',
  shFieldName: 'Orúkọ ọjà',
  shFieldCategory: 'Ẹ̀ka ọjà',
  shFieldQty: 'Ìwọ̀n tó wà',
  shFieldUnit: 'Òṣùwọ̀n',
  shFieldPrice: 'Iye owó fún ẹyọ kan (₦)',
  shFieldMinOrder: 'Ìwọ̀n àṣẹ tó kéré jù',
  shFieldHarvestDate: 'Ọjọ́ ìkórè tàbí ìgbà tó máa dé',
  shFieldGrade: 'Ìpele ìdánilójú (ẹ yan kan)',
  shFieldPhotos: 'Àwòrán (títí dé mẹ́rin)',
  shFieldPhotosHint: 'A máa dín ìwọ̀n àwòrán kù sí lábẹ́ 1 MB.',
  shPhotoTooBig: 'Àwòrán yìí ṣì ju 1 MB lọ. Ẹ gbìyànjú òmíràn.',
  shAddPhoto: 'Fi àwòrán kún un',
  shRemovePhoto: 'Yọ kúrò',
  shFieldGrowing: 'Bí a ṣe gbìn ín',
  shFieldStorage: 'Àkọsílẹ̀ ìpamọ́ àti bí ó ṣe máa pẹ́',
  shFieldDelivery: 'Àṣàyàn ìgbéjàde',
  shFieldDelAreas: 'Àwọn agbègbè tí mo lè dé',
  shFieldDelFee: 'Owó ìgbéjàde ní ₦ (àṣàyàn)',
  shSaveProduct: 'Fipamọ́ ọjà',
  shCancel: 'Fagilé',
  shPriceRequired: 'Ẹ jọ̀wọ́ ẹ tẹ iye owó fún ẹyọ kan.',
  shNameRequired: 'Ẹ jọ̀wọ́ ẹ kọ orúkọ ọjà.',
  shGradeRequired: 'Ẹ jọ̀wọ́ ẹ yan Ìpele A, B, tàbí C.',
  shProductSaved: 'A ti fi ọjà pamọ́ sí Ilé ìtajà mi.',
  shProductDeleted: 'A ti yọ ọjà kúrò.',
  shDeleteConfirmTitle: 'Ṣé kí a pa ọjà yìí rẹ́?',
  shDeleteConfirmBody: 'Èyí yóò yọ ọjà kúrò lórí ẹ̀rọ yìí.',
  shDelete: 'Parẹ́',
  shEdit: 'Ṣàtúnṣe',
  shHarvestDateLabel: 'Ìkórè',
  shMinOrderLabel: 'Kéré jù',
  shHealthBoxTitle: 'Ìlera irúgbìn àti ọjọ́ ìdúró',
  shHealthNoIssues: 'Kò sí àyẹ̀wò tàbí ìtọ́jú fún irúgbìn yìí síbẹ̀.',
  shHealthLastScan: 'Àyẹ̀wò ìkẹyìn',
  shHealthTreated: 'Ìṣòro tí a tọ́jú',
  shHealthShowTick: 'Fi hàn lórí ojú ìwé ọjà mi',
  shHealthHonestNote: 'Ẹ má ṣe fi ìṣòro tí ẹ mọ̀ pamọ́ tí olùrà bá béèrè.',
  shWaitingOk: 'Ọjọ́ ìkórè wà lẹ́yìn ọjọ́ ìdúró',
  shWaitingWarn: 'Ìkìlọ̀: Ọjọ́ ìkórè wà ṣáájú ọjọ́ tó bójú mu',
  shWaitingUnknown: 'A kò mọ ọjọ́ ìdúró — ẹ wo ìwé ìtọ́ni orí ìgò.',
  shStatusNew: 'Tuntun',
  shStatusAccepted: 'Ti gba',
  shStatusReady: 'Ti ṣetán',
  shStatusDelivered: 'Ti fi ránṣẹ́',
  shStatusCompleted: 'Ti parí',
  shStatusDeclined: 'Kò gbà',
  shStatusCancelled: 'Ti fagilé',
  shAccept: 'Gbà á',
  shDecline: 'Kọ̀ ọ́',
  shCounterOffer: 'Dábàá ìwọ̀n tàbí owó mìíràn',
  shCounterSave: 'Fi àbá ránṣẹ́',
  shCounterQty: 'Ìwọ̀n tuntun',
  shCounterPrice: 'Iye owó tuntun (₦)',
  shCounterNote: 'Àkọsílẹ̀ kúkúrú',
  shMarkReady: 'Ti ṣetán',
  shMarkDelivered: 'Ti fi ránṣẹ́',
  shMarkCompleted: 'Ti parí',
  shOrderTotal: 'Àpapọ̀',
  shDeliveryLabel: 'Ìgbéjàde',
  shPhoneHidden: 'Nọ́mbà fóònù wà ní ìpamọ́ títí ẹ ó fi gba àṣẹ yìí.',
  shCallBuyer: 'Pe olùrà',
  shWhatsAppBuyer: 'WhatsApp',
  shRateBuyerTitle: 'Díwọ̀n olùrà yìí',
  shRateSave: 'Fipamọ́',
  shRateNotePlaceholder: 'Àkọsílẹ̀ kúkúrú nípa sísanwó tàbí gbígbà ọjà',
  shRatedLabel: 'Ìdíwọ̀n olùrà',
  shIncomeSavedNote: 'A ti fi owó yìí pamọ́ sí Àkọsílẹ̀ oko.',
  shSafetyTitle: 'Ẹ ṣọ́ra kí ẹ tó pàdé',
  shSafetyBody: 'Ẹ pàdé ní ibi gbangba tàbí ọjà, ẹ yẹ olùrà wò kí ẹ tó fi ọjà ránṣẹ́, ẹ má san owó láti gba owó, kí ẹ sì fi àwọn afurasí sùn.',
  shReportBuyer: 'Fi sùn',
  shBlockBuyer: 'Dì í',
  shReportReasonLabel: 'Kí ló dé tí ẹ fi olùrà yìí sùn?',
  shReportSubmit: 'Fipamọ́ ìsùn',
  shReportedToast: 'A ti fi ìsùn pamọ́ sí ẹ̀rọ yìí.',
  shBlockedBadge: 'Ti dì',
  shBlockedToast: 'A ti dì olùrà yìí.',
  shOrderUpdated: 'A ti ṣe àtúnṣe àṣẹ.',
  shStockSoldOutNote: 'Ọjà ti dín kù, ó sì ti di "Ti tán".',
  shShopName: 'Orúkọ ilé ìtajà',
  shFirstName: 'Orúkọ àkọ́kọ́ yín',
  shState: 'Ìpínlẹ̀',
  shLga: 'Ìjọba ìbílẹ̀ (LGA)',
  shShowLocation: 'Fi ibi tí mo wà (ìpínlẹ̀ àti LGA) han olùrà',
  shLocationHiddenNote: 'A fi ìpínlẹ̀ àti LGA yín pamọ́.',
  shAboutFarm: 'Nípa oko mi',
  shShopPhoto: 'Àwòrán ilé ìtajà',
  shCropsGrown: 'Àwọn irúgbìn tí mo ń gbìn',
  shCropsGrownHint: 'Ẹ fi àmì kọ́mà yà wọ́n (bíi: Àgbàdo, Tòmátì, Ata)',
  shSaveShop: 'Fipamọ́ ilé ìtajà',
  shShopSaved: 'A ti fi ojú ìwé ilé ìtajà pamọ́.',
  shPreviewShop: 'Wo ilé ìtajà bí olùrà',
  shClosePreview: 'Pa àyẹ̀wò dé',
  shPreviewBanner: 'Ìrísí olùrà',
  shBadgePhoneConfirmed: 'A ti jẹ́rìí nọ́mbà fóònù',
  shBadgeVerifiedFarm: 'Oko tó ní ìjẹ́rìí',
  shReviewsLabel: 'àríwísí',
  shNoReviewsYet: 'Kò sí àríwísí síbẹ̀',
  shNoLocationPublic: 'Agbẹ̀ fi ibi tó wà pamọ́',
  shPriceGuideTitle: 'Ìtọ́ni iye owó',
  shPriceGuideNotice: 'Ìṣírò lásán ni. Iye owó máa ń yàtọ̀ láàárín ọjà àti àkókò.',
  shPriceGuideUpdated: 'Ìgbà àtúnṣe',
  shPriceNoData: 'Kò sí ìṣírò síbẹ̀',
  shLogMarketPrice: 'Fi iye owó ọjà tuntun kún un',
  shMarketName: 'Orúkọ ọjà',
  shSaveMarketPrice: 'Fipamọ́ owó',
  shYourPricesTitle: 'Iye owó tí ẹ fi pamọ́',
  shPriceSaved: 'A ti fi iye owó ọjà pamọ́.',
  shStorageTitle: 'Ìmọ̀ràn ìpamọ́',
  shStorageDraftNotice: 'Àkọ́kọ́ àpẹẹrẹ: ẹ béèrè lọ́dọ̀ ògbógi.',
  shStorageShelfLife: 'Bí ó ṣe máa pẹ́',
  shHandoverNote: 'A ti kún un láti àkọsílẹ̀ irúgbìn yín. Ẹ jọ̀wọ́ ẹ tẹ owó kí ẹ sì yan ìpele.',
  shOrderCountNote: 'Kò sí òpin fún ọjà tàbí àṣẹ.',
  // Farm Map (PRO preview)
  fmTitleBefore: 'Àwòrán ',
  fmTitleHighlight: 'oko',
  fmSubtitle: 'Ẹ wo oko yín, àwọn ẹ̀ka ilẹ̀ àti irúgbìn ní ojú kan.',
  fmProBadge: 'PRO',
  fmBack: 'Padà',
  fmPreviewBanner: 'Àyẹ̀wò pẹ̀lú àpẹẹrẹ ni ẹ ń wò. Àwòrán oko wà nínú PRO.',
  fmWhatProGives: 'Ohun tí PRO máa fún mi',
  fmProModalTitle: 'Àwòrán oko nínú PRO',
  fmProModalBullets1: 'Ọ̀pọ̀lọpọ̀ oko ní ibi kan',
  fmProModalBullets2: 'Àwọn ẹ̀ka ilẹ̀ láìní òpin',
  fmProModalBullets3: 'Ìwọlé ẹgbẹ́ pẹ̀lú ẹ̀ka fún òṣìṣẹ́ kọ̀ọ̀kan',
  fmProHonestNote: 'PRO kò tí ì sí síbẹ̀. Àyẹ̀wò ọ̀fẹ́, àkọsílẹ̀ irúgbìn àti oko yín kò ní yí padà.',
  fmFreeLimitsNote: 'Òpin ọ̀fẹ́ yín wà bẹ́ẹ̀: àyẹ̀wò 150 lọ́sẹ̀, àkọsílẹ̀ irúgbìn 150, àkọsílẹ̀ oko 150.',
  fmUpgradeBtn: 'Gbé e sí PRO (ń bọ̀ láìpẹ́)',
  fmClose: 'Pa á dé',
  fmTabMap: 'Àwòrán',
  fmTabSectors: 'Ẹ̀ka ilẹ̀',
  fmTabCrops: 'Irúgbìn',
  fmTabSummary: 'Àkópọ̀',
  fmSampleBadge: 'ÀPẸẸRẸ',
  fmSampleBanner: 'Oko àpẹẹrẹ pẹ̀lú ẹ̀ka ilẹ̀ 5 ni yìí. Ẹ lè yọ ọ́ kúrò ní títẹ̀ kan.',
  fmRemoveSample: 'Yọ àpẹẹrẹ kúrò',
  fmLoadSample: 'Gba oko àpẹẹrẹ',
  fmSampleRemovedToast: 'A ti yọ oko àpẹẹrẹ kúrò.',
  fmStatusHealthy: 'Ó wà dáadáa',
  fmStatusAttention: 'Ó nílò àfiyèsí',
  fmStatusProblem: 'Ìṣòro wà',
  fmStatusHarvestSoon: 'Ìkórè ti súnmọ́',
  fmStatusResting: 'Ilẹ̀ ń sinmi',
  fmStageResting: 'Ilẹ̀ ń sinmi',
  fmStageUnknown: 'Ìpele kò dájú (ìṣírò)',
  fmStageLandPrep: 'Ìmúrasílẹ̀ ilẹ̀ (ìṣírò)',
  fmStageSeedling: 'Èso kékeré (ìṣírò)',
  fmStageVegetative: 'Ìdàgbà ewé (ìṣírò)',
  fmStageFlowering: 'Ìtànná / èso (ìṣírò)',
  fmStageHarvestReady: 'Ìkórè ti dé (ìṣírò)',
  fmZoomIn: 'Sunmọ́',
  fmZoomOut: 'Jìnnà',
  fmListViewToggle: 'Àtòjọ',
  fmMapViewToggle: 'Àwòrán',
  fmLegendTitle: 'Àmì ipò oko',
  fmMarkGps: 'Sàmì ibi tí oko mi wà',
  fmGpsSaved: 'A ti fi ibi oko pamọ́ sí ẹ̀rọ yìí',
  fmGpsCopy: 'Daakọ',
  fmGpsCopied: 'A ti daakọ ibi oko.',
  fmGpsDenied: 'A kọ̀ ìyọ̀nda GPS. Ẹ ṣì lè lo àwòrán oko láìsí GPS.',
  fmGpsUnavailable: 'GPS kò sí lórí ẹ̀rọ yìí. Ẹ ṣì lè lo àwòrán oko.',
  fmSectorCrop: 'Irúgbìn',
  fmSectorPlanting: 'Ọjọ́ gbígbin',
  fmSectorHarvest: 'Ọjọ́ ìkórè',
  fmSectorStage: 'Ìpele ìdàgbà',
  fmSectorArea: 'Ìtóbi',
  fmSectorWater: 'Orísun omi',
  fmSectorSoil: 'Nípa ilẹ̀',
  fmSectorLastScan: 'Àyẹ̀wò ìkẹyìn',
  fmSectorLastTreatment: 'Ìtọ́jú ìkẹyìn',
  fmSectorNone: 'Kò sí àkọsílẹ̀ síbẹ̀',
  fmBtnScanSector: 'Ṣàyẹ̀wò ẹ̀ka yìí',
  fmBtnOpenCropRecord: 'Ṣí àkọsílẹ̀ irúgbìn',
  fmBtnAddFarmRecord: 'Fi àkọsílẹ̀ oko kún un',
  fmListen: 'Gbọ́',
  fmSafetyLine: 'Ìṣírò AI ni. Ẹ tẹ̀lé ìwé ìtọ́ni orí ìgò, ẹ wọ ohun ààbò, ẹ jẹ́ kí ọmọ àti ẹranko jìnnà, kí ẹ sì béèrè lọ́dọ̀ òṣìṣẹ́ agbẹ̀.',
  fmAddSector: 'Fi ẹ̀ka kún un',
  fmEditSector: 'Ṣàtúnṣe ẹ̀ka',
  fmSectorName: 'Orúkọ ẹ̀ka',
  fmAreaValue: 'Ìwọ̀n ilẹ̀',
  fmAreaUnit: 'Òṣùwọ̀n',
  fmUnitSqm: 'Mítà onígun mẹ́rin',
  fmUnitPlots: 'Púlọ́ọ̀tì',
  fmUnitAcres: 'Ékà',
  fmUnitHectares: 'Hẹ́kítà',
  fmShapeLabel: 'Ìrísí rírọrùn',
  fmShapeRect: 'Onígun mẹ́rin',
  fmShapeSquare: 'Onígun mẹ́rin dọ́gba',
  fmShapeWide: 'Fífẹ̀',
  fmShapeTall: 'Gígùn',
  fmShapeL: 'Ìrísí L',
  fmSurveyDisclaimer: 'Àwòrán rírọrùn nìkan ni — kì í ṣe wíwọ̀n ilẹ̀ gidi.',
  fmWaterRainFed: 'Omi òjò',
  fmWaterIrrigated: 'Omi ìrìn',
  fmAssignWorkers: 'Yàn àwọn òṣìṣẹ́ (ẹ̀ka wọn nìkan ni wọ́n máa rí)',
  fmNoWorkersYet: 'Kò sí òṣìṣẹ́ nínú ẹgbẹ́ yín síbẹ̀.',
  fmSaveSector: 'Fipamọ́ ẹ̀ka',
  fmSectorSaved: 'A ti fi ẹ̀ka pamọ́.',
  fmSectorDeleted: 'A ti yọ ẹ̀ka kúrò.',
  fmDeleteSectorTitle: 'Ṣé kí a pa ẹ̀ka yìí rẹ́?',
  fmDeleteSectorBody: 'Èyí yóò yọ ẹ̀ka kúrò lórí ẹ̀rọ yìí.',
  fmOwnLimitReached: 'Àyẹ̀wò ọ̀fẹ́ gba ẹ̀ka 1 tiyín. Ẹ̀ka láìní òpin wà nínú PRO.',
  fmWorkerOnlyAssigned: 'Ìrísí òṣìṣẹ́: àwọn ẹ̀ka tí a yàn fún yín nìkan.',
  fmNoAssignedSectors: 'A kò tí ì yan ẹ̀ka kankan fún yín.',
  fmNoSectorsYet: 'Kò sí ẹ̀ka síbẹ̀.',
  fmEstimateNotice: 'Ìṣírò ni. Èso sinmi lórí ojú ọjọ́, irúgbìn, ilẹ̀ àti ìtọ́jú.',
  fmNoYieldData: 'Kò sí ìṣírò èso fún irúgbìn yìí síbẹ̀.',
  fmExpectedYield: 'Ìṣírò èso',
  fmHarvestWindow: 'Àkókò ìkórè',
  fmAreaChartTitle: 'Ilẹ̀ tí a gbìn (hẹ́kítà)',
  fmSumTotalArea: 'Àpapọ̀ ilẹ̀',
  fmSumSectors: 'Ẹ̀ka ilẹ̀',
  fmSumCrops: 'Irúgbìn',
  fmSumAttention: 'Ó nílò àfiyèsí',
  fmSumNextHarvest: 'Ìkórè tó ń bọ̀',
  fmSumTreatments: 'Ìtọ́jú lọ́dún yìí',
  fmSumSpent: 'Owó tí a ná',
  fmSumEarned: 'Owó tí a rí',
  fmShareSummary: 'Pín àkópọ̀ lórí WhatsApp',
  fmCopySummary: 'Daakọ àkópọ̀',
  fmSummaryCopied: 'A ti daakọ àkópọ̀.',
  fmOwnSectorsUsed: 'Àyẹ̀wò ọ̀fẹ́: {used} nínú 1',
  fmRestingCropHint: 'Ẹ fi sí òfo tí ilẹ̀ bá ń sinmi',
  // My Profile, Settings, PWA, Backup, Help, About, Privacy
  prBack: 'Padà',
  prTitleBefore: 'Àkòójọ ',
  prTitleHighlight: 'mi',
  prRoleTeamMember: 'Ọmọ ẹgbẹ́ oko',
  prLgaLabel: 'Ìjọba ìbílẹ̀ (LGA)',
  prEditBtn: 'Ṣàtúnṣe',
  prRowLanguage: 'Èdè',
  prRowTextSize: 'Ìtóbi lẹ́tà',
  prRowVoice: 'Tẹ́tí àti ohùn',
  prRowPlan: 'Ètò mi',
  prRowLimits: 'Ààlà mi',
  prRowTeam: 'Ìwọlé ẹgbẹ́',
  prRowInstall: 'Fi BEE sori fóònù',
  prRowBackup: 'Ìpamọ́ àti ìmúpadà',
  prRowHelp: 'Ìrànlọ́wọ́ àti ààbò',
  prRowAbout: 'Nípa BEE',
  prRowSignOut: 'Jáde',
  prLangHint: 'Ó máa ń yí gbogbo ààpù padà lẹ́sẹ̀kẹsẹ̀, á sì rántí rẹ̀.',
  prTextNormal: 'Déédéé',
  prTextLarge: 'Títóbi',
  prTextXLarge: 'Títóbi púpọ̀',
  prHighContrast: 'Ìyàtọ̀ àwọ̀ gíga',
  prHighContrastHint: 'Ó jẹ́ kí lẹ́tà dúdú kí ó sì túbọ̀ ṣe kedere.',
  prReduceMotion: 'Dín ìṣípo kù',
  prReduceMotionHint: 'Ó dá ìyípo àti àwọn àṣẹ ìṣípo dúró.',
  prVoiceLabel: 'Ohùn',
  prVoiceAuto: 'Ohùn fóònù déédéé',
  prVoiceSpeed: 'Ìyára',
  prSpeedSlow: 'Díẹ̀díẹ̀',
  prSpeedNormal: 'Déédéé',
  prSpeedFast: 'Kíákíá',
  prVoiceTestBtn: 'Dán ohùn wò',
  prVoiceTestSentence: 'Ẹ kú ìrọ̀lẹ́. Olùrànlọ́wọ́ oko rẹ BEE ti ṣetán láti ka ọ̀rọ̀ síta fún ẹ.',
  prVoiceNoMatch: 'Fóònù yìí kò tíì ní ohùn fún èdè yìí. A lo ohùn déédéé fóònù.',
  prVoiceUnsupported: 'Aṣàwákiri yìí kò lè ka ọ̀rọ̀ síta lórí fóònù yìí.',
  prPlanFreeTitle: 'Ètò ọ̀fẹ́',
  prPlanFreeDesc: 'Àwọn àyẹ̀wò, àkọsílẹ̀ àti ọjà rẹ ń ṣiṣẹ́ lórí fóònù yìí.',
  prPlanProTitle: 'PRO (ó ń bọ̀ láìpẹ́)',
  prPlanProB1: 'Àyẹ̀wò àti àkọsílẹ̀ láìní ààlà',
  prPlanProB2: 'Àwòrán oko',
  prPlanProB3: 'Oko tó ju ẹyọ kan lọ',
  prPlanProB4: 'Ìwọlé ẹgbẹ́',
  prProNotifyBtn: 'Sọ fún mi nígbà tí PRO bá ṣetán',
  prProNotifySaved: 'A ti fi pamọ́ sí fóònù yìí. A rí ìfẹ́ rẹ sí PRO ({date}).',
  prLimitsScansTitle: 'Àyẹ̀wò ọ̀sẹ̀ yìí',
  prLimitsScansReset: 'Ó ń tún bẹ̀rẹ̀ ní ọjọ́ Ajé 12:00 am WAT',
  prLimitsCropTitle: 'Àkọsílẹ̀ irúgbìn tí a fi kún',
  prLimitsFarmTitle: 'Àkọsílẹ̀ oko tí a fi kún',
  prLimitsUsedOf: '{used} nínú {limit} tí a ti lò',
  prLimitsFreeNote: 'Ohùn, ọjà, ìkójáde, kọ́dẹ́kì àti ìtàn jẹ́ ọ̀fẹ́.',
  prTestSwitchLabel: 'Fi bọtìnì ìtúnṣe àyẹ̀wò hàn',
  prTestOnlyBadge: 'Àyẹ̀wò nìkan',
  prResetTestLimitsBtn: 'Tún ààlà àyẹ̀wò ṣe',
  prResetTestLimitsDone: 'A ti tún ààlà àyẹ̀wò ṣe sí 0 lórí ẹ̀rọ yìí.',
  prTeamOwnerHint: 'Fi àwọn alákòóso, òṣìṣẹ́ tàbí olùwòye kún kí o sì yan ohun tí wọ́n lè rí.',
  prTeamOpenBtn: 'Ṣí ẹgbẹ́ mi',
  prTeamGuestHint: 'Ṣẹ̀dá àkọọ́lẹ̀ àgbẹ̀ ọ̀fẹ́ láti fi àwọn ọmọ ẹgbẹ́ kún.',
  prTeamMemberHint: 'O wọlé gẹ́gẹ́ bí ọmọ ẹgbẹ́. Olóko nìkan ló lè ṣàkóso ẹgbẹ́.',
  prStatusOnline: 'Lórí íńtánẹ́ẹ̀tì',
  prStatusOffline: 'Kò sí íńtánẹ́ẹ̀tì',
  prOfflineNotice: 'Kò sí íńtánẹ́ẹ̀tì. Àyẹ̀wò àti ohùn nílò íńtánẹ́ẹ̀tì. Àkọsílẹ̀, kọ́dẹ́kì àti ìtàn rẹ ṣì ń ṣiṣẹ́.',
  prLastUpdated: 'Ìmúdójúìwọ̀n ìkẹyìn',
  prUpdateAvailable: 'Ìmúdójúìwọ̀n wà. Tún ṣí',
  prRefreshBtn: 'Tún ṣí',
  prInstallBtn: 'Fi BEE sori fóònù',
  prInstalledText: 'A ti fi BEE sori fóònù',
  prInstallIosTitle: 'Fi sori iPhone tàbí iPad',
  prInstallIosStep1: 'Tẹ Share ní ìsàlẹ̀ Safari.',
  prInstallIosStep2: 'Tẹ Add to Home Screen.',
  prInstallUnsupported: 'Aṣàwákiri yìí kò lè fi BEE sílẹ̀ fúnra rẹ̀. Ṣí ojú-ewé yìí lórí Chrome (Android) tàbí Safari (iPhone).',
  prBackupWarn: 'Dátà rẹ wà lórí fóònù yìí. Tí fóònù bá sọnù tàbí tí o bá pa aṣàwákiri rẹ́, ó lè sọnù. Máa ṣe ìpamọ́ nígbà gbogbo.',
  prBackupBtn: 'Ṣe ìpamọ́ dátà mi',
  prBackupDone: 'Fáìlì ìpamọ́ ti wọlé. Tọ́jú rẹ̀ sí ibi ààbò.',
  prRestoreBtn: 'Mú dátà padà láti ìpamọ́',
  prRestoreSummaryTitle: 'Ṣé o fẹ́ fi ìpamọ́ yìí rọ́pò dátà rẹ?',
  prRestoreSummaryBody: 'Ìpamọ́ ọjọ́ {date}. Àkọsílẹ̀ oko: {farm}, Olùrà: {buyer}, Àyẹ̀wò: {scans}, Irúgbìn: {crops}, Ìpín àwòrán: {sectors}. Kò sí PIN rẹ nínú fáìlì yìí.',
  prRestoreConfirmBtn: 'Bẹ́ẹ̀ ni, mú padà',
  prRestoreDone: 'A ti mú ìpamọ́ padà sórí fóònù yìí.',
  prRestoreError: 'A kò lè ka fáìlì ìpamọ́ yẹn. Yan fáìlì ìpamọ́ BEE tó tọ́.',
  prDeleteDataTitle: 'Pa dátà mi rẹ́',
  prDeleteDataBtn: 'Pa dátà mi rẹ́',
  prDeleteStep1Body: 'Èyí yóò pa àkọọ́lẹ̀, àyẹ̀wò, àkọsílẹ̀ irúgbìn, àkọsílẹ̀ oko, àwòrán oko àti àwọn ọjà rẹ rẹ́ pátápátá lórí fóònù yìí.',
  prDeleteStep2Prompt: 'Kọ DELETE láti jẹ́rìí pé kí a pa gbogbo dátà rẹ rẹ́.',
  prDeleteWord: 'DELETE',
  prDeleteConfirmFinal: 'Pa gbogbo rẹ̀ rẹ́',
  prHelpTitle: 'Bí a ṣe ń lo BEE',
  prHelpListen: 'Tẹ́tí',
  prHelpScanTitle: 'Àyẹ̀wò ewé',
  prHelpScanBody: 'Ṣí Àyẹ̀wò, ya fọ́tò ewé kan tó ṣe kedere lójúmọ́, kí o sì dúró de èsì. Ó nílò íńtánẹ́ẹ̀tì.',
  prHelpMixTitle: 'Dída oògùn láìséwu',
  prHelpMixBody: 'Ṣí Dída àti ìwọ̀n, kọ ìtóbi oko rẹ àti ìwọ̀n lórí àmì ọjà, kí o sì wọ aṣọ ààbò.',
  prHelpRecordsTitle: 'Pípa àkọsílẹ̀ mọ́',
  prHelpRecordsBody: 'Fi iṣẹ́ irúgbìn, ìtọ́jú, ìnáwó àti títà pamọ́ sí Àkọsílẹ̀ irúgbìn àti oko. Ó ń ṣiṣẹ́ láìsí íńtánẹ́ẹ̀tì.',
  prHelpMarketTitle: 'Títà ìkórè',
  prHelpMarketBody: 'Fi ìkórè rẹ sí Títà ìkórè mi, wo ìtọ́ni iye àti ìtọ́jú, kí o sì ṣàkóso àṣẹ olùrà.',
  prSafetyTitle: 'Ìrántí ààbò',
  prSafetyBody: 'Ìṣírò AI ni èyí. Tẹ̀lé ohun tí wọ́n kọ sórí ọjà, wọ aṣọ ààbò, pa àwọn ọmọ àti ẹranko mọ́ kúrò, kí o sì kan sí agbẹ̀rànlọ́wọ́ ìjọba fún ọ̀ràn tó le.',
  prAboutVersion: 'Ẹ̀yà',
  prAboutTagline: 'Tọ́ka. Yẹ̀wò. Tọ́jú. Tà.',
  prAboutDraftNote: 'Àwọn ìtọ́jú àti kọ́dẹ́kì ṣì jẹ́ àkọsílẹ̀ àpẹẹrẹ tí àwọn ògbógi àgbẹ̀ yóò ṣàyẹ̀wò.',
  prAboutPrivacySummary: 'Àkọsílẹ̀ rẹ wà lórí fóònù yìí. Kò sí ohun tí ń kúrò lórí ẹ̀rọ rẹ àyàfi fọ́tò àyẹ̀wò àti ìbéèrè ohùn láti dáhùn.',
  prAboutPrivacyLink: 'Ka ojú-ewé Àṣírí',
  prAboutContactLabel: 'Ìbánisọ̀rọ̀ ìrànlọ́wọ́',
  prAboutContactValue: 'Ààyè ìbánisọ̀rọ̀ — a ó fi àdírẹ́sì ìmeèlì kún kí a tó ṣí i.',
  prPrivacyTitleBefore: 'Ojú-ewé ',
  prPrivacyTitleHighlight: 'àṣírí',
  prPrivacyDraftBadge: 'Àpẹẹrẹ: ẹ ṣàyẹ̀wò rẹ̀ kí ẹ tó ṣí i.',
  prPrivacyCollectTitle: 'Ohun tí a ń gbà',
  prPrivacyCollectBody: 'Orúkọ rẹ, nọ́mbà fóònù, ìpínlẹ̀, LGA, àkọsílẹ̀ oko àti irúgbìn, ọjà, àti fọ́tò ewé tí o bá fi yẹ̀wò.',
  prPrivacyWhyTitle: 'Ìdí tí a fi ń lò ó',
  prPrivacyWhyBody: 'Láti tọ́jú ìtàn oko rẹ, fi ìtọ́ni dída oògùn àti ìkórè hàn, àti láti dáhùn àyẹ̀wò tàbí ìbéèrè ohùn.',
  prPrivacyWhereTitle: 'Ibi tí ó wà',
  prPrivacyWhereBody: 'Àkọọ́lẹ̀, àkọsílẹ̀ àti ètò rẹ wà lórí fóònù yìí nínú aṣàwákiri. Fọ́tò àyẹ̀wò àti ohùn nìkan ni a fi ránṣẹ́ láti gba ìdáhùn.',
  prPrivacyDeleteTitle: 'Bí a ṣe ń pa á rẹ́',
  prPrivacyDeleteBody: 'Lọ sí Àkòójọ mi, ṣí Ìpamọ́ àti ìmúpadà, kí o sì tẹ Pa dátà mi rẹ́.',
  prPrivacyNdpaTitle: 'Òfin Ààbò Dátà Nàìjíríà (NDPA)',
  prPrivacyNdpaBody: 'A ṣe ààpù yìí láti tẹ̀lé àwọn ìlànà NDPA: dátà díẹ̀, ète tó ṣe kedere, àkóso lórí fóònù rẹ àti ìparẹ́ tó rọrùn.',
  prSignOutTitle: 'Ṣé o fẹ́ jáde?',
  prSignOutBody: 'Dátà rẹ yóò wà lórí fóònù yìí. O lè padà wọlé pẹ̀lú nọ́mbà fóònù àti PIN rẹ.',
  prDone: 'Ó parí',
  imgHeroFarmer: 'Àgbẹ̀ tó ń rẹ́rìn-ín músẹ́ ní oko àgbàdo àti gbágùdá ní àárọ̀',
  imgScanCrop: 'Àgbẹ̀ tó mú fóònù láti ya fọ́tò ewé ohun ọ̀gbìn',
  imgMixQuantity: 'Igo ìbomirin, ife wíwọn àti ìbọ̀wọ́ lórí tábìlì igi',
  imgMarketProduce: 'Àwọn agbọ̀n tòmátì, àgbàdo, iṣu, ẹ̀wà àti ata',
  imgFarmField: 'Ìlà àgbàdo àti gbágùdá aláwọ̀ ewé ní àárọ̀',
  imgCropRecord: 'Àgbẹ̀ tó ń kọ̀wé sí ìwé ní ẹ̀gbẹ́ tòmátì àti ata',
  imgCropMaize: 'Àgbàdo tuntun nínú agbọ̀n',
  imgCropTubers: 'Iṣu àti gbágùdá tuntun lórí ẹní',
  imgSampleMaize: 'Fọ́tò ewé àgbàdo ní tòsí',
  imgSampleTomato: 'Fọ́tò ewé tòmátì ní tòsí',
  imgSampleCocoa: 'Ewé kòkó aláwọ̀ ewé tó dán',
  imgStepPhoto: 'Yíya fọ́tò ewé ohun ọ̀gbìn pẹ̀lú fóònù',
  imgStepAnswer: 'Wíwọn omi àti ohun èlò lórí tábìlì',
  imgStepSell: 'Èso oko tuntun tó ṣetán fún ọjà',
  shCategoriesTitle: 'Ìpín ọjà',
  shAllCategories: 'Gbogbo',
};

const ig: Translations = {
  appName: 'BEE',
  tagline: 'Ndekọ ugbo na ahịa dị mfe maka Naịjirịa',
  welcomeLine: 'Banye ma ọ bụ mepụta akaụntụ iji chekwaa ndekọ gị na ekwentị a',
  welcomePhotoCaption: 'Emere maka iji kwa ụbọchị n’ugbo na n’ahịa — ọ na-arụ ọrụ n’ekwentị a.',
  heroPart1: 'Tụọ aka. ',
  heroHighlight: 'Nyochaa.',
  heroPart2: ' Gwọọ. Ree.',
  heroSubtitle: 'Dọkịta ihe ọkụkụ dị n’akpa onye ọrụ ugbo Naịjirịa ọ bụla.',
  whatBeeBefore: 'Ihe ',
  whatBeeAfter: ' na-eme',
  featScanTitle: 'Nyochaa ihe ọkụkụ m',
  featScanDesc: 'See foto akwụkwọ osisi iji chọta ọrịa, ahụhụ, ma ọ bụ enweghị nri.',
  featMixTitle: 'Ngwakọta na ọnụọgụ',
  featMixDesc: 'Chọpụta ole ọgwụ ma ọ bụ fatịlaịza ị ga-agwakọta n’enweghị nsogbu.',
  featSellTitle: 'Ree ihe ubi m',
  featSellDesc: 'Depụta ihe ọkụkụ gị ma chọta ndị na-azụ ahịa.',
  whyTitle: 'Ihe mere ndị ọrụ ugbo ji eji ya',
  whyPoint1: 'N’efu maka obere ndị ọrụ ugbo',
  whyPoint2: 'Bekee, Yoruba, Igbo na Hausa',
  whyPoint3: 'Ndekọ gị na-anọ na ekwentị gị',
  howTitle: 'Otu o si arụ ọrụ',
  step1Label: 'Nyochaa',
  step2Label: 'Gwọọ',
  step3Label: 'Ree',
  footerSafetyNote:
    'Atụmatụ AI. Soro akwụkwọ ngwaahịa, yiri uwe nchedo, debe ụmụaka na anụmanụ pụọ, ma jụọ onye ọrụ nkwado ugbo maka nsogbu siri ike.',
  brandSubtitle: 'Botanical Edge Engine',
  greetMorning: 'Ụtụtụ ọma',
  greetAfternoon: 'Ehihie ọma',
  greetEvening: 'Mgbede ọma',
  greetNight: 'Nnọọ',
  greetQuestion: 'Gịnị ka ị chọrọ ime taa?',
  homeMotto: 'Tụọ aka. Nyochaa. Gwọọ. Ree.',
  featureHeadingBefore: 'Gịnị ka ị chọrọ ',
  featureHeadingHighlight: 'ime',
  featureHeadingAfter: '?',
  editShortcuts: 'Dezie ụzọ mkpirisi m',
  shortcutsHint: 'Pịa kaadị iji bido. Ị nwere ike ịgbanwe ụzọ mkpirisi gị oge ọ bụla.',
  shortcutsTitle: 'Dezie ụzọ mkpirisi m',
  shortcutsSubtitle: 'Họrọ kaadị ndị ị chọrọ ịhụ na ibe Ụlọ gị. Ndị fọdụrụ ga-adị na menu na Ọzọ.',
  shortcutsSaved: 'Echekwara ụzọ mkpirisi gị na ekwentị a.',
  shortcutsReset: 'Gosi niile',
  proLabel: 'PRO',
  proPreviewNote: 'Nlele maapụ ugbo — njirimara PRO na-abịa n’oge adịghị anya. Hụ ugbo, mpaghara, na ndị ọrụ gị n’otu ebe.',
  comingSoonTitle: 'Na-abịa n’oge adịghị anya',
  comingSoonBody: 'Ibe a na-abịa n’oge adịghị anya',
  backToHome: 'Laghachi na Ụlọ',
  menuTitle: 'Menu',
  menuLanguage: 'Asụsụ',
  menuTextSize: 'Nha ederede',
  navScan: 'Nyochaa',
  navSell: 'Ree',
  navMore: 'Ọzọ',
  quickStatusTitle: 'Ọnọdụ ngwa ngwa',
  scansLeftLabel: 'Nyocha fọdụrụ izu a',
  scansLeftValue: '150 n’ime 150',
  scansResetNote: 'Ọ na-amalite ọzọ na Mọnde',
  cropsRecordedLabel: 'Ihe ọkụkụ edere',
  openBuyRequestsLabel: 'Arịrịọ ịzụ mepere emepe',
  ordersInProgressLabel: 'Ụzụ na-aga n’ihu',
  recentScansTitle: 'Nyocha ọhụrụ',
  noScansYet: 'Enweghị nyocha ka dị. Nyochaa akwụkwọ osisi mbụ gị.',
  howStep1Desc: 'See foto akwụkwọ osisi nwere nsogbu nke ọma.',
  howStep2Desc: 'Soro usoro ngwakọta na nlekọta dị mfe.',
  howStep3Desc: 'Depụta ihe ubi gị ma chọta ndị na-azụ ahịa.',
  cropsKnowTitle: 'Ihe ọkụkụ BEE maara',
  swipeHint: 'Gharịa iji hụ ọzọ',
  photoPlaceholderLabel: 'Ebe foto',
  scrollLeftLabel: 'Pụga aka ekpe',
  scrollRightLabel: 'Pụga aka nri',
  openMenuLabel: 'Mepee menu',
  closeMenuLabel: 'Mechie menu',
  featHistoryTitle: 'Akụkọ nyocha na Bio-Log',
  featHistoryDesc: 'Hụ nyocha akwụkwọ osisi gara aga na akụkọ ugbo gị.',
  featCropRecTitle: 'Ndekọ ihe ọkụkụ',
  featCropRecDesc: 'Debe ndekọ otú e si kụọ ihe ọkụkụ ọ bụla na ihe e ji mee ya.',
  featFarmRecTitle: 'Ndekọ ugbo',
  featFarmRecDesc: 'Debe akụkọ ugbo gị niile n’otu ebe.',
  featVoiceTitle: 'Jụọ BEE site n’olu',
  featVoiceDesc: 'Kwuo ajụjụ gị ma gee ntị n’azịza ya.',
  featCodexTitle: 'Akwụkwọ nsogbu ihe ọkụkụ',
  featCodexDesc: 'Chọọ nsogbu ihe ọkụkụ. Ọ na-arụ ọrụ n’enweghị ịntanetị.',
  featMapTitle: 'Maapụ ugbo',
  featMapDesc: 'Hụ ugbo, mpaghara, na ndị ọrụ gị n’otu ebe.',
  buyerBrowseTitle: 'Chọgharịa ihe ubi',
  buyerBrowseDesc: 'Hụ ihe ọkụkụ maka ọrịre dị nso gị.',
  buyerPostTitle: 'Tinye arịrịọ ịzụ ahịa',
  buyerPostDesc: 'Gwa ndị ọrụ ugbo ihe ọkụkụ na ọnụọgụ ị chọrọ.',
  buyerRequestsTitle: 'Arịrịọ ịzụ ahịa m',
  buyerRequestsDesc: 'Lelee ma melite arịrịọ ịzụ ahịa gị.',
  buyerOrdersTitle: 'Iwu m',
  buyerOrdersDesc: 'Soro iwu na ndekọ nnyefe gị.',
  buyerProfileDesc: 'Lelee nkọwa, ọrụ, na nkwado gị.',
  cropMaize: 'Ọka',
  cropCassava: 'Akpụ',
  cropTomato: 'Tomato',
  cropPepper: 'Ose',
  cropYam: 'Ji',
  cropRice: 'Osikapa',
  scanPageBefore: 'Nyochaa ',
  scanPageHighlight: 'ihe ọkụkụ m',
  scanCounterText: 'Nyocha efu {remaining} n’ime {limit} fọdụrụ izu a',
  scanLowReminder: 'Ị nwere nyocha efu {remaining} fọdụrụ izu a. Ha na-amalite ọzọ na Mọnde.',
  scanCriticalReminder: 'Naanị nyocha efu {remaining} fọdụrụ tupu Mọnde.',
  scanLimitTitle: 'Nyocha efu izu a agwụla',
  scanLimitBody: 'Ị jirila nyocha efu gị maka izu a. Ha ga-alọghachi na Mọnde.',
  learnAboutPro: 'Mụta maka PRO',
  scanCropLabel: 'Ihe ọkụkụ',
  scanCropAuto: 'Auto (chọta ihe ọkụkụ nye m)',
  scanCropCocoa: 'Koko',
  scanCropPlantain: 'Ogede',
  scanCropOther: 'Ọzọ',
  scanSectorLabel: 'Sector ID',
  scanPhotoPlaceholder: 'Foto gị ga-apụta ebe a',
  btnLiveCamera: 'Nyocha Igwefoto Ndụ',
  btnUploadPhoto: 'Bulite Foto',
  btnTestScan: 'Nyocha ule (akwụkwọ nlereanya)',
  btnScanThisPhoto: 'Nyochaa foto a',
  btnChooseAnother: 'Họrọ foto ọzọ',
  tipsTitle: 'Maka foto doro anya',
  tip1: 'Jide ekwentị gị n’ìhè ehihie doro anya',
  tip2: 'Mepee otu akwụkwọ osisi ka o ju ihuenyo',
  tip3: 'Zere onyinyo na ịma jijiji',
  trySampleTitle: 'Nwaa ihe nlereanya',
  demoSampleLabel: 'IHE NLEREANYA',
  sampleMaizeTitle: 'Ọka',
  sampleMaizeSub: 'Enweghị nitrogen',
  sampleTomatoTitle: 'Tomato',
  sampleTomatoSub: 'Early blight',
  sampleCocoaTitle: 'Koko',
  sampleCocoaSub: 'Akwụkwọ dị mma',
  loadingMsg1: 'Ana m ele akwụkwọ gị...',
  loadingMsg2: 'Ana m enyocha maka nsogbu...',
  loadingMsg3: 'Ana m akwadebe azịza gị...',
  scanTimeoutMsg: 'Nke a na-ewe ogologo oge. Lelee netwọkụ gị ma nwaa ọzọ.',
  cameraModalTitle: 'Igwefoto',
  cameraCaptureBtn: 'See foto',
  cameraAskPerm: 'Kwe ka igwefoto see otu akwụkwọ osisi n’ìhè ehihie.',
  errCameraDenied: 'BEE chọrọ igwefoto gị. Kwe ya na ntọala browser gị, ma ọ bụ pịa Bulite Foto.',
  errNoNetwork: 'Enweghị netwọkụ. Foto gị efughị. Nwaa ọzọ mgbe ị dị n’ịntanetị.',
  errPhotoTooLarge: 'Foto a buru ibu karịa oke. Nwaa foto pere mpe.',
  errPhotoDecode: 'Enweghị ike ịgụ foto ahụ. Biko họrọ JPEG ma ọ bụ PNG.',
  errMissingApiKey: 'Etinyebeghị GEMINI_API_KEY na sava.',
  errBadResponse: 'Enweghị ike ịgụ azịza si na sava. Biko nwaa ọzọ.',
  errServerError: 'Sava nwere nsogbu n’ịnyocha foto a. Biko nwaa ọzọ.',
  errRateLimit: 'Nyocha dị ọtụtụ ugbu a. Chere ntakịrị ma nwaa ọzọ.',
  errPreviewNoApi: 'Ebe nlele a enweghị ike ịrụ ọrụ /api/scan. Tinye na Vercel nwere GEMINI_API_KEY, ma ọ bụ jiri Nyocha ule dị n’okpuru.',
  resultStatusHealthy: 'Dị mma',
  resultStatusCheck: 'Lelee nke a',
  resultStatusProblem: 'Nsogbu',
  resultStatusUnclear: 'Edoghị anya',
  resultConfidenceLabel: 'Ntụkwasị obi',
  confidenceLow: 'Dị ala',
  confidenceMedium: 'Etiti',
  confidenceHigh: 'Dị elu',
  resultWhatISee: 'Ihe m na-ahụ',
  resultLikelyCause: 'Ihe nwere ike ịkpata ya',
  resultWhatToDo: 'Ihe ị ga-eme',
  resultGrowthStage: 'Oge uto',
  resultSectorLabel: 'Mpaghara',
  resultUnclearTitle: 'Biko see foto doro anya',
  resultUnclearBody: 'Anyị ahụghị akwụkwọ osisi nke ọma na foto a. Soro ntuziaka dị n’okpuru ma nwaa ọzọ.',
  btnScanAnother: 'Nyochaa ọzọ',
  btnListen: 'Gee ntị',
  btnStopListening: 'Kwụsị',
  speechNotSupported: 'Ọgụgụ olu adịghị na browser a.',
  btnPauseListening: 'Kwụsịtụ',
  btnResumeListening: 'Gaa n’ihu',
  btnReplayListening: 'Kpọọ ọzọ',
  resMissingDetails: 'Nkọwa ụfọdụ efuola. Nwaa inyocha ọzọ.',
  resHowSureTitle: 'Ogo ntụkwasị obi BEE',
  resOtherCausesTitle: 'Ihe ndị ọzọ nwere ike ibute ya',
  resSoilTestNote: 'Mee nyocha ala ma ọ bụ jụọ onye ọrụ ugbo.',
  resGeneralAdviceTitle: 'Nlekọta ọzọ',
  resTreatmentTitle: 'Ọgwụgwọ',
  remedyTypeFertilizer: 'Fatịlaịza',
  remedyTypeFungicide: 'Ọgwụ fungus',
  remedyTypeInsecticide: 'Ọgwụ ahụhụ',
  remedyTypeOrganic: 'Nke okike',
  remedyTypeCultural: 'Ụzọ ọrụ ugbo',
  applyBroadcast: 'Gbasaa n’ala',
  applySideDress: 'Tinye n’akụkụ osisi',
  applyRing: 'Gbaa osisi gburugburu',
  applyFoliar: 'Fesa n’akwụkwọ',
  applySpray: 'Fesa ọgwụ',
  applyOther: 'Ụzọ ọzọ',
  resExampleProducts: 'Ihe atụ ngwaahịa',
  resHowToApply: 'Otu e si etinye ya',
  resWhenToApply: 'Mgbe e kwesịrị',
  resTypicalAmount: 'Ọnụọgụ nkịtị',
  resCheckLabelExact: 'Lelee akwụkwọ ngwaahịa maka ọnụọgụ ziri ezi.',
  resEstimatedCost: 'Ọnụ ego a na-eme atụmatụ',
  resCostEstimateNote: 'atụmatụ, ọnụahịa na-adị iche n’ahịa',
  resOrganicOption: 'Nhọrọ dị ọnụ ala ma ọ bụ nke okike',
  resWhereToGet: 'Ebe a ga-enweta ya: agro-dealer nwere ikike ma ọ bụ ọfịs ADP',
  resNafdacConfirm: 'Kwenye ndebanye aha NAFDAC tupu ị zụta.',
  resHowMuchBtn: 'Ole ka m ga-eji?',
  resSafetyTitle: 'Ndụmọdụ nchedo',
  resSafetyWaitingPeriod: 'Egbula iwe ihe ubi ruo mgbe oge ichere dị n’akwụkwọ ngwaahịa gafere.',
  resHelpfulTitle: 'Nke a ọ bara uru?',
  resHelpfulYes: 'Ee, o yiri eziokwu',
  resHelpfulNo: 'Mba, e nwere nsogbu',
  resHelpfulThanks: 'Daalụ. Echekwara nzaghachi gị na ekwentị a.',
  resFeedbackReasonLabel: 'Gịnị na-ezighị ezi?',
  resReasonWrongCrop: 'Ihe ọkụkụ ezighị ezi',
  resReasonWrongProblem: 'Nsogbu ezighị ezi',
  resReasonUnsafeAdvice: 'Ndụmọdụ na-adịghị mma',
  resReasonOther: 'Ihe ọzọ',
  resFeedbackNoteLabel: 'Gwa anyị ọzọ (nhọrọ)',
  resFeedbackSubmit: 'Chekwaa mkpesa',
  resFeedbackSaved: 'Echekwara mkpesa na ekwentị a.',
  resReportBadTranslation: 'Kpesa nsụgharị ọjọọ',
  resTranslationReported: 'Echekwara mkpesa nsụgharị na ekwentị a.',
  resActionsTitle: 'Omume ndị ọzọ',
  resRescanBtn: 'Nyochaa ubi a ọzọ ma emechaa',
  resRescanTitle: 'Hazie ncheta nyocha ọzọ',
  resRescanDateLabel: 'Ụbọchị ncheta',
  resRescanSave: 'Chekwaa ncheta',
  resRescanSaved: 'Echekwara ncheta. Nyocha ọzọ ga-ejikọ na nke a.',
  resRescanBadge: 'Ncheta nyocha ọzọ',
  resMarkTreatedBtn: 'Kaa akara na a gwọọla ya',
  resTreatedTitle: 'Kaa akara na a gwọọla ubi a',
  resTreatedDateLabel: 'Ụbọchị ọgwụgwọ',
  resTreatedNotesLabel: 'Ihe ndetu (nhọrọ)',
  resTreatedSave: 'Chekwaa ọgwụgwọ',
  resTreatedSaved: 'Echekwara na a gwọọla ya.',
  resTreatedBadge: 'A gwọọla',
  resSaveCropRecordBtn: 'Chekwaa na ndekọ ihe ọkụkụ',
  resShareBtn: 'Kee',
  resShareCopied: 'E depụtagoro nchịkọta ka i nwee ike kesaa ya.',
  resShareFailed: 'Enweghị ike kesaa na ekwentị a.',
  resHealthyTitle: 'Ihe ọkụkụ gị dị mma',
  resHealthyBody: 'Ahụghị ọrịa, ahụhụ, ma ọ bụ enweghị nri na foto a. Na-enyocha ubi gị mgbe niile.',
  resPreventionTipsTitle: 'Ndụmọdụ mgbochi',
  resUnclearTipDaylight: 'Ìhè ehihie doro anya',
  resUnclearTipOneLeaf: 'Otu akwụkwọ juputara ihuenyo',
  resUnclearTipNoShadow: 'Enweghị ndò',
  resUnclearTipSteady: 'Jide ekwentị kwụ ọtọ',
  resAttachedScanTitle: 'Nyocha ejikọtara',
  resLinkedFromLabel: 'Ejikọtara na nyocha gara aga',
  resDateLabel: 'Ụbọchị',
  resSpeechSafetyPrefix: 'Ịdọ aka ná ntị nchedo mbụ.',
  resSpeechAmountPrefix: 'Ọnụọgụ nkịtị.',
  mixTitleBefore: 'Ngwakọta na ',
  mixTitleHighlight: 'ọnụọgụ',
  mixSubtitle: 'Chọpụta ole ọgwụ ma ọ bụ fatịlaịza ị ga-agwakọta n’enweghị nsogbu.',
  mixNoActiveScanTitle: 'Enweghị nyocha dị ugbu a',
  mixNoActiveScanBody: 'Nyochaa akwụkwọ mbụ ka i budata ọgwụgwọ ya, ma ọ bụ tinye ngwaahịa na ọnụọgụ n’okpuru.',
  mixOpenCodexBtn: 'Mepee Akwụkwọ Nsogbu Ihe Ọkụkụ',
  mixOrPickByHand: 'Ma ọ bụ họrọ ọgwụgwọ n’aka',
  mixCategoryLabel: 'Gịnị ka ị na-agwakọta?',
  mixFertilizerBtn: 'Fatịlaịza',
  mixSprayBtn: 'Ọgwụ fesị',
  mixSelectRemedyLabel: 'Họrọ ọgwụgwọ site na nyocha gị',
  mixProductNameLabel: 'Aha ngwaahịa',
  mixProductNamePlaceholder: 'Dịka: Urea, NPK 20-10-10, Mancozeb',
  mixFarmSizeLabel: 'Ogo ubi',
  mixFarmUnitLabel: 'Nkeji',
  mixUnitPlants: 'Osisi',
  mixUnitSqm: 'Mita square (m²)',
  mixUnitHectares: 'Hekta (ha)',
  mixPlantsPerHaLabel: 'Osisi n’otu hekta',
  mixGrowthStageLabel: 'Oge uto',
  mixLabelRateLabel: 'Ọnụọgụ dị n’akwụkwọ ngwaahịa',
  mixRateUnitLabel: 'Nkeji ọnụọgụ',
  mixRateGPerPlant: 'Gram maka otu osisi',
  mixRateKgPerHa: 'Kilogram maka otu hekta',
  mixRateMlPer15L: 'Mililita maka tankị 15 L',
  mixRateGPer15L: 'Gram maka tankị 15 L',
  mixRateMlPerL: 'Mililita maka otu lita',
  mixRateGPerL: 'Gram maka otu lita',
  mixRateLPerHa: 'Lita maka otu hekta',
  mixScanRangeHint: 'Ọnụọgụ site na nyocha',
  mixUseLowBtn: 'Jiri ntakịrị',
  mixUseMidBtn: 'Jiri etiti',
  mixUseHighBtn: 'Jiri nke ukwu',
  mixKnapsackLabel: 'Ogo tankị knapsack (lita)',
  mixSprayModeLabel: 'Olee otu i si mara mmiri fesị?',
  mixModeLitresHa: 'Lita maka otu hekta',
  mixModeTanksPlot: 'Tankị maka ubi a',
  mixSprayLHaLabel: 'Lita mmiri fesị maka hekta',
  mixTanksPlotLabel: 'Ọnụọgụ tankị maka ubi a',
  mixShopPriceLabel: 'Ọnụ ahịa ụlọ ahịa (₦, nhọrọ)',
  mixShopPackFertLabel: 'Ogo akpa (kg)',
  mixShopPackSprayLabel: 'Ogo karama ma ọ bụ ngwugwu (ml ma ọ bụ g)',
  mixOptionalPriceHint: 'Tinye ọnụahịa si n’ụlọ ahịa agro-dealer ka ị hụ ọnụ ego ziri ezi.',
  mixWaitingDaysLabel: 'Oge ichere tupu iwe ihe ubi (ụbọchị si n’akwụkwọ)',
  mixWaitingDaysHint: 'Hapụ ya ma ọ bụrụ na edeghị ya n’akwụkwọ. Anyị agaghị echepụta.',
  mixCalculateBtn: 'Gbakọọ n’enweghị nsogbu',
  mixCalculateAgainBtn: 'Gbakọọ ọzọ',
  mixResultTitle: 'Ọnụọgụ ngwakọta gị',
  mixAmountPerPlant: 'Ọnụọgụ maka otu osisi',
  mixAmountPerHa: 'Ọnụọgụ maka otu hekta',
  mixTotalForFarm: 'Mkpokọta maka ubi a',
  mixBags50kg: 'Akpa 50 kg',
  mixProductPerTank: 'Ngwaahịa maka otu tankị',
  mixTanksNeeded: 'Ọnụọgụ tankị dị mkpa',
  mixTotalSprayVol: 'Mkpokọta mmiri fesị',
  mixTotalProduct: 'Mkpokọta ngwaahịa dị mkpa',
  mixLocalMeasuresTitle: 'Ntuziaka nha nke ógbè',
  mixBottleCapLabel: 'Okpu karama (ihe dị ka)',
  mixMilkTinLabel: 'Mkpo mmiri ara (ihe dị ka)',
  mixProperMeasureNote: 'Jiri ihe nha kwesịrị ekwesị maka kemịkalụ.',
  mixExactCostLabel: 'Ọnụ ego ziri ezi',
  mixEstCostLabel: 'Ọnụ ego a na-eme atụmatụ',
  mixWaitHarvestLine: 'Ewekwala ihe ubi tupu {date}.',
  mixShowWorkingBtn: 'Gosi otu e si gbakọọ ya',
  mixHideWorkingBtn: 'Zoo mgbako ahụ',
  mixWorkingTitle: 'Mgbako nzọụkwụ site na nzọụkwụ',
  mixSaveCalcBtn: 'Chekwaa mgbako a',
  mixSavedToast: 'Echekwara mgbako a na ekwentị a.',
  mixLargeWarnTitle: 'Ọnụọgụ ndị a yiri ihe buru ibu karịa',
  mixLargeWarnBody: 'Lelee ogo ubi, nkeji, na akwụkwọ ngwaahịa ọzọ tupu ị gwakọta.',
  mixErrRequired: 'Tinye nọmba.',
  mixErrPositive: 'Nọmba ga-akarị efu.',
  mixErrTooLarge: 'Nọmba buru ibu karịa. Lelee nkeji.',
  mixErrMissingRate: 'Tinye ọnụọgụ dị n’akwụkwọ ngwaahịa.',
  mixSpeechRepeatHint: 'Ana m ekwughachi ọnụọgụ ndị ahụ.',
  histTitleBefore: 'Akụkọ nyocha na ',
  histTitleHighlight: 'Bio-Log',
  histSubtitle: 'Hụ nyocha akwụkwọ gara aga, ndetu mgbake, na akụkọ ugbo.',
  histTotalScans: 'Mkpokọta nyocha',
  histActiveProblems: 'Nsogbu ka dị',
  histRecovered: 'Agbakela',
  histRecoveryRateTitle: 'Ọnụego mgbake',
  histRecoveryRateDesc: '{recovered} n’ime {treated} nsogbu a gwọrọ agbakela',
  histNoTreatedYet: 'Ọ dịbeghị nsogbu a gwọrọ.',
  histEmptyTitle: 'Enweghị nyocha ma ọlị. Nyochaa akwụkwọ mbụ gị.',
  histNoMatches: 'Ọ dịghị nyocha dabara na ọchụchọ gị.',
  histSearchLabel: 'Chọọ site na ihe ọkụkụ ma ọ bụ nsogbu',
  histSearchPlaceholder: 'Dịka: ọka, blight',
  histFilterCrop: 'Ihe ọkụkụ',
  histFilterSector: 'Ngalaba (Sector)',
  histFilterStatus: 'Ọnọdụ',
  histFilterFrom: 'Site na ụbọchị',
  histFilterTo: 'Ruo ụbọchị',
  histAllCrops: 'Ihe ọkụkụ niile',
  histAllSectors: 'Ngalaba niile',
  histAllStatuses: 'Ọnọdụ niile',
  histClearFilters: 'Hichapụ nzacha',
  histStatusProblem: 'Nsogbu',
  histStatusTreated: 'A gwọọla',
  histStatusImproving: 'Na-akawanye mma',
  histStatusNotImproving: 'Anaghị akawanye mma',
  histStatusRecovered: 'Agbakela',
  histStatusHealthy: 'Dị mma',
  histStatusUnclear: 'Edoghị anya',
  histViewList: 'Nyocha niile',
  histViewSector: 'Site na ngalaba',
  histSectorCountScans: 'Nyocha {count}',
  histRescanToCheck: 'Nyochaa ọzọ ka i lelee',
  histOpenResult: 'Mepee nsonaazụ',
  histTreatedProductLabel: 'Ngwaahịa e jiri',
  histTreatedAmountLabel: 'Ọnụọgụ e jiri',
  histBeforeAfterTitle: 'Tupu na mgbe e mesịrị',
  histBeforeLabel: 'Tupu',
  histAfterLabel: 'Mgbe e mesịrị',
  histChooseOutcome: 'Kedu ka ihe ọkụkụ dị ugbu a?',
  histOutcomeSaved: 'Emelitere ọnọdụ mgbake.',
  histExportBtn: 'Bupụ akụkọ m',
  histExportDone: 'Ebudatala faịlụ CSV akụkọ gị.',
  histDeleteBtn: 'Hichapụ nyocha',
  histDeleteTitle: 'Hichapụ nyocha a?',
  histDeleteBody: 'Nke a ga-ewepụ nyocha na foto ya na ekwentị a.',
  histDeletedToast: 'Ehichapụla nyocha.',
  histFreeNote: 'Enweghị oke na akụkọ. Ilele, ịchọ, na ibupụ bụ efu mgbe niile.',
  btnCreateAccount: 'Mepụta akaụntụ',
  btnSignIn: 'Banye',
  btnContinueGuest: 'Gaa n’ihu na-enweghị akaụntụ',
  back: 'Azụ',
  cancel: 'Kagbuo',
  save: 'Chekwaa mgbanwe',
  close: 'Mechie',
  done: 'Emechaala',
  deleteLabel: 'Hichapụ',
  edit: 'Dezie',
  show: 'Gosi',
  hide: 'Zoo',
  optional: 'Nhọrọ',
  yes: 'Ee',
  no: 'Mba',
  or: 'ma ọ bụ',
  filterAll: 'Niile',
  navHome: 'Ụlọ',
  navRecords: 'Ndekọ',
  navProfile: 'Profaịlụ',

  createTitle: 'Mepụta akaụntụ',
  createSubtitle: 'Hazie profaịlụ gị na ekwentị a n’ime otu nkeji.',
  rolePrompt: 'Onye ka ị bụ?',
  roleFarmer: 'Abụ m Onye ọrụ ugbo',
  roleBuyer: 'Abụ m Onye na-azụ ahịa',
  fieldFullName: 'Aha zuru ezu',
  fieldFullNamePlaceholder: 'dịka Amina Bello',
  fieldPhone: 'Nọmba ekwentị',
  fieldPhonePlaceholder: 'dịka 0803 123 4567',
  fieldPin: 'PIN ọnụọgụ 4',
  fieldPinHint: 'Họrọ ọnụọgụ 4 dị mfe icheta.',
  fieldConfirmPin: 'Kwenye PIN',
  fieldLanguage: 'Asụsụ',
  fieldState: 'Steeti',
  selectStatePlaceholder: 'Họrọ steeti gị',
  farmerExtrasTitle: 'Nkọwa ugbo',
  fieldFarmLocation: 'Ebe ugbo dị',
  fieldFarmLocationPlaceholder: 'Obodo, ime obodo, ma ọ bụ LGA',
  fieldFamilyFarm: 'Ana m akọ ugbo maka ezinụlọ m',
  fieldFamilyFarmHelp: 'Kaa akara ebe a ma ọ bụrụ na ị na-akọ nri maka ụlọ gị.',
  buyerExtrasTitle: 'Nkọwa ịzụ ahịa',
  fieldBusinessName: 'Aha azụmaahịa',
  fieldBusinessNamePlaceholder: 'dịka Kano Grain Traders',
  fieldBuyerType: 'Ụdị onye na-azụ ahịa',
  selectBuyerTypePlaceholder: 'Họrọ ụdị onye na-azụ ahịa',
  fieldAreasServed: 'Ebe ị na-eje ozi',
  fieldAreasServedPlaceholder: 'dịka Enugu, Awka, Lagos',
  fieldCropsWanted: 'Ihe ọkụkụ ị chọrọ',
  fieldCustomCropPlaceholder: 'Tinye ihe ọkụkụ ọzọ',
  btnAddCrop: 'Tinye',
  termsAgreeLabel: 'Ekwenyere m na usoro na ọkwa nzuzo',
  privacyNoticeTitle: 'Ọkwa nzuzo n’asụsụ dị mfe',
  privacyNoticeBody:
    'Nkọwa akaụntụ gị, ndekọ ugbo gị, na arịrịọ ịzụ ahịa gị dị naanị na ekwentị a. E nweghị ihe a na-eziga n’ụlọ ọrụ ọzọ. A na-agbanwe PIN gị ka ọ bụrụ koodu nzuzo (hash) tupu echekwaa ya. Export ndekọ gị mgbe ụfọdụ iji nwee nkwado.',
  moveGuestTitle: 'Bufee ndekọ ọbịa gị',
  moveGuestBody: 'Ị nwere ndekọ {count} echekwara na profaịlụ ọbịa na ekwentị a.',
  moveGuestCheckbox: 'Bufee ndekọ ọbịa m n’akaụntụ ọhụrụ a',

  buyerTypes: {
    market_trader: 'Onye ahịa',
    aggregator: 'Onye nchịkọta',
    processor: 'Onye nhazi',
    cooperative: 'Òtù nkwekọrịta',
    feed_mill: 'Ụlọ ọrụ nri anụmanụ',
    exporter: 'Onye mbupụ',
    warehouse: 'Ụlọ nkwakọba',
    institution: 'Ụlọ ọrụ / Ụlọ akwụkwọ',
  },

  errFullName: 'Tinye aha gị zuru ezu',
  errPhone: 'Tinye nọmba ekwentị',
  errPhoneInvalid: 'Tinye nọmba ekwentị ziri ezi (ọnụọgụ 7 ruo 15)',
  errPhoneExists: 'Akaụntụ nwere nọmba ekwentị a adịlarị na ekwentị a. Biko banye.',
  errPinLength: 'PIN ga-abụ ọnụọgụ 4',
  errPinMismatch: 'PIN abụọ ahụ adabaghị',
  errState: 'Họrọ steeti gị',
  errTerms: 'Biko kaa akara igbe iji kwenye na usoro na ọkwa nzuzo',
  errBusinessName: 'Tinye aha azụmaahịa gị',
  errBuyerType: 'Họrọ ụdị onye na-azụ ahịa gị',
  errSignInWrong: 'Nọmba ekwentị ma ọ bụ PIN ezighi ezi',
  errNoAccountFound: 'Achọtaghị akaụntụ nwere nọmba ekwentị ahụ na ekwentị a',
  errResetMismatch: 'Aha na nọmba ekwentị adabaghị na akaụntụ ọ bụla na ekwentị a',
  errLockout: 'Ị nwara ezighi ezi ọtụtụ ugboro. Chere {seconds}s tupu ị nwaa ọzọ.',
  errCropRequired: 'Tinye aha ihe ọkụkụ',
  errQtyRequired: 'Tinye ọnụọgụ karịrị 0',

  signInTitle: 'Banye',
  signInSubtitle: 'Jiri nọmba ekwentị na PIN ọnụọgụ 4 echekwara na ekwentị a.',
  btnTryAgain: 'Nwaa ọzọ',
  btnForgotPin: 'Echefuru m PIN',
  forgotTitle: 'Tọgharịa PIN gị',
  forgotExplain:
    'Akaụntụ gị dị naanị na ekwentị a. Ị nwere ike ịtọgharịa PIN mgbe ị kwupụtachara aha na nọmba ekwentị gị.',
  btnVerifyIdentity: 'Kwenye nkọwa',
  btnSetNewPin: 'Chekwaa PIN ọhụrụ',
  forgotVerifiedMessage: 'Anyị hụrụ akaụntụ gị ({name}). Họrọ PIN ọhụrụ ọnụọgụ 4 n’okpuru.',
  forgotSuccessMessage: 'Emelitela PIN gị. Ị nwere ike ịbanye ugbu a.',
  newPinLabel: 'PIN ọhụrụ ọnụọgụ 4',
  confirmNewPinLabel: 'Kwenye PIN ọhụrụ',
  attemptsLeftLabel: 'Ohere {count} fọdụrụ tupu ezumike nkeji 1.',
  signInWaitButton: 'Chere {seconds}s',

  guestNote: 'Ndekọ gị dị naanị na ekwentị a. Mepụta akaụntụ iji debe ha n’okpuru aha gị.',
  guestBadge: 'Profaịlụ ọbịa',
  guestCreateAccountCta: 'Mepụta akaụntụ',

  farmerHomeTitle: 'Ebe ọrụ onye ọrụ ugbo',
  farmerHomeSub: 'Soro ihe ị kụrụ, owuwe ihe ubi, na nke dị njikere maka ire.',
  farmerAddRecord: 'Tinye ndekọ owuwe ihe ubi',
  farmerRecordsTitle: 'Ndekọ ugbo gị',
  farmerEmptyTitle: 'Enweghị ndekọ ugbo ka dị',
  farmerEmptyBody: 'Tinye ndekọ ihe ọkụkụ mbụ gị iji soro ọnụọgụ na ọnụahịa na ekwentị a.',
  farmerSummaryPlots: 'Ndekọ niile',
  farmerSummaryTotal: 'Ọnụ ahịa e mere atụmatụ',
  farmerSummaryReady: 'Dị njikere ire',
  fieldCropName: 'Ihe ọkụkụ',
  fieldCropPlaceholder: 'dịka Ọka, Akpụ, Osikapa',
  fieldQuantity: 'Ọnụọgụ',
  fieldQuantityPlaceholder: 'dịka 20',
  fieldUnit: 'Nha',
  fieldExpectedPrice: 'Ọnụahịa kwa otu (₦)',
  fieldExpectedPricePlaceholder: 'dịka 45000',
  fieldStatus: 'Ọnọdụ',
  fieldNotes: 'Ndekọ ọzọ',
  fieldNotesPlaceholder: 'Ụdị, ụbọchị owuwe ihe ubi, ma ọ bụ nkọwa ala',
  statusGrowing: 'Na-eto',
  statusHarvested: 'Eweputala',
  statusReady: 'Dị njikere ire',
  statusSold: 'Eresịla',

  buyerHomeTitle: 'Ebe ọrụ onye na-azụ ahịa',
  buyerHomeSub: 'Debe arịrịọ ịzụ ahịa na ndekọ ahịa gị n’otu ebe.',
  buyerAddRequest: 'Tinye arịrịọ ịzụ ahịa',
  buyerRecordsTitle: 'Arịrịọ ịzụ ahịa gị',
  buyerEmptyTitle: 'Enweghị arịrịọ ịzụ ahịa ka dị',
  buyerEmptyBody: 'Tinye ihe ọkụkụ ị chọrọ ịzụ, ọnụọgụ, na ọnụahịa ị chọrọ.',
  buyerSummaryOpen: 'Arịrịọ mepere emepe',
  buyerSummaryVolume: 'Ego atụmatụ',
  buyerSummaryCrops: 'Ihe ọkụkụ a na-eso',
  fieldTargetPrice: 'Ọnụahịa ị chọrọ (₦)',
  fieldTargetPricePlaceholder: 'dịka 42000',
  fieldDeliveryArea: 'Ebe nnyefe',
  fieldDeliveryAreaPlaceholder: 'dịka Ogbete Market, Enugu',
  statusOpen: 'Mepee emepe',
  statusNegotiating: 'Na-akparịta ụka',
  statusFulfilled: 'Emezuru',

  unitBags: 'Akpa',
  unitKg: 'Kg',
  unitTonnes: 'Tọn',
  unitCrates: 'Igbe',
  unitBaskets: 'Nkata',
  unitTubers: 'Ogbe ji',

  profileTitle: 'Profaịlụ',
  profileSubtitle: 'Jikwaa nkọwa, ọrụ, na nkwado ndekọ gị na ekwentị a.',
  profileNameLabel: 'Aha zuru ezu',
  profilePhoneLabel: 'Nọmba ekwentị',
  profileLanguageLabel: 'Asụsụ',
  profileStateLabel: 'Steeti',
  profileRoleLabel: 'Ụdị akaụntụ',
  profileLocationLabel: 'Ebe ugbo dị',
  profileFamilyLabel: 'Ịkọ ugbo maka ezinụlọ',
  profileBusinessLabel: 'Aha azụmaahịa',
  profileBuyerTypeLabel: 'Ụdị onye na-azụ ahịa',
  profileAreasLabel: 'Ebe ị na-eje ozi',
  profileCropsLabel: 'Ihe ọkụkụ ị chọrọ',
  notSet: 'Etinyebeghị',
  cloudNote: 'Akaụntụ igwe ojii (cloud) na-arụ ọrụ n’ekwentị niile na-abịa n’oge adịghị anya.',
  switchToBuyer: 'Gbanwee gaa na Onye na-azụ',
  switchToFarmer: 'Gbanwee gaa na Onye ọrụ ugbo',
  switchRoleSuccessFarmer: 'Agbanweela gaa n’ọnọdụ Onye ọrụ ugbo. Echekwara ndekọ gị niile.',
  switchRoleSuccessBuyer: 'Agbanweela gaa n’ọnọdụ Onye na-azụ ahịa. Echekwara ndekọ gị niile.',
  exportData: 'Bupụ data m (Export)',
  importData: 'Bubata data m (Import)',
  exportSuccess: 'Ebudatala faịlụ nkwado na ngwaọrụ a.',
  importSuccess: 'Ebubatala data nke ọma (ndekọ {count}).',
  importError: 'Enweghị ike ịgụ faịlụ ahụ. Biko họrọ faịlụ nkwado BEE JSON ziri ezi.',
  importConfirmTitle: 'Bubata data nkwado?',
  importConfirmBody: 'Nke a ga-eweghachi ndekọ {count} na profaịlụ gị na ekwentị a.',
  importConfirmBtn: 'Bubata data',
  signOut: 'Pụọ',
  signOutConfirmTitle: 'Ị chọrọ ịpụ na BEE?',
  signOutConfirmBody: 'Akaụntụ na ndekọ gị ka dị nchebe na ekwentị a. Ị nwere ike ịbanye ọzọ oge ọ bụla.',
  deleteAccount: 'Hichapụ akaụntụ na data m',
  deleteConfirmTitle: 'Hichapụ akaụntụ na data gị?',
  deleteConfirmBody: 'Nke a ga-ehichapụ akaụntụ na ndekọ gị niile na ekwentị a kpamkpam. Export nkwado mbụ ma ọ bụrụ na ị chọrọ idobe ya.',
  deleteConfirmBtn: 'Hichapụ kpamkpam',
  profileSaved: 'Emelitela nkọwa profaịlụ.',
  recordSaved: 'Echekwara ndekọ na ekwentị a.',
  recordDeleted: 'Ehichapụla ndekọ.',
  deleteRecordTitle: 'Hichapụ ndekọ a?',
  deleteRecordBody: 'Nke a ga-ewepụ "{crop}" na ekwentị a.',
  accountCreatedToast: 'Emepụtala akaụntụ ma chekwaa ya na ekwentị a.',
  guestMovedNote: 'Ebufela ndekọ ọbịa gị na akaụntụ ọhụrụ gị.',
  backupSectionTitle: 'Nkwado aka',
  accountSectionTitle: 'Omume akaụntụ',
  onThisPhoneNote: 'Echekwara naanị na ekwentị a',
  familyFarmYes: 'Ee, ana m akọ ugbo maka ezinụlọ m',
  familyFarmNo: 'Ọrụ ugbo azụmaahịa',
  crTitle: 'Ndekọ ihe ọkụkụ',
  crTitleAccent: 'ọkụkụ',
  crSubtitle: 'Debe ndekọ otú e si kụọ ihe ọkụkụ ọ bụla na ihe e ji mee ya.',
  crLimitCounter: '{left} n’ime {limit} ndekọ efu fọdụrụ',
  crLimitGentleReminder: 'Ị nwere {left} mgbakwunye ndekọ efu fọdụrụ. Ile, idezi, export na akụkọ PDF ka bụ efu.',
  crLimitUrgentReminder: 'Naanị {left} mgbakwunye ndekọ efu fọdụrụ. Ị ka nwere ike ile, idezi, export ma bipụta akụkọ.',
  crLimitReachedTitle: 'E ruela oke ndekọ efu',
  crLimitReachedBody: 'I jirila {limit} mgbakwunye ndekọ efu niile. Ihe ọkụkụ gị dị nchebe — ile, idezi, export na PDF ka bụ efu.',
  crTabActive: 'Ihe ọkụkụ dị ugbu a',
  crTabPast: 'Ihe ọkụkụ gara aga',
  crStartNewBtn: 'Malite ndekọ ihe ọkụkụ ọhụrụ',
  crStartLikeThisBtn: 'Malite ihe ọkụkụ ọhụrụ dị ka nke a',
  crExportCsvBtn: 'Export CSV',
  crExportedNote: 'E budatala ndekọ ihe ọkụkụ dị ka CSV.',
  crEmptyActiveTitle: 'Enweghị ihe ọkụkụ ugbu a',
  crEmptyActiveBody: 'Malite ndekọ ihe ọkụkụ iji soro ọkụkụ, ọrụ ugbo, nlele, scan, ọgwụgwọ na owuwe ihe ubi.',
  crEmptyPastTitle: 'Enweghị ihe ọkụkụ gara aga',
  crEmptyPastBody: 'Mgbe i mechiri ndekọ ihe ọkụkụ e wepụrụ, ọ ga-aga ebe a.',
  crDayCount: 'Ụbọchị {days}',
  crStatusActive: 'Na-aga n’ihu',
  crStatusPast: 'Ihe ọkụkụ gara aga',
  crFormCreateTitle: 'Malite ndekọ ihe ọkụkụ ọhụrụ',
  crFormEditTitle: 'Dezie nkọwa ihe ọkụkụ',
  crCropLabel: 'Ihe ọkụkụ',
  crCropPlaceholder: 'dịka Ọka, Tomato, Akpụ',
  crVarietyLabel: 'Ụdị ya (nhọrọ)',
  crVarietyPlaceholder: 'dịka SAMMAZ 15, Roma',
  crFarmLabel: 'Aha ugbo ma ọ bụ ebe ọ dị',
  crFarmPlaceholder: 'dịka Ugbo isi, azụ ụlọ',
  crSectorLabel: 'Sector ID',
  crPlantingDateLabel: 'Ụbọchị ọkụkụ',
  crAreaLabel: 'Ogo ala ma ọ bụ ọnụ ọgụgụ osisi',
  crAreaPlaceholder: 'dịka Ala 2, 0.5 ha, osisi 400',
  crSeedSourceLabel: 'Ebe e si nweta mkpụrụ',
  crSeedSourcePlaceholder: 'dịka Ụlọ ahịa ugbo, mkpụrụ echekwara',
  crSoilTypeLabel: 'Ụdị ala',
  crWaterSourceLabel: 'Isi mmiri',
  crStageLabel: 'Ọkwa ugbu a',
  crCoverPhotoLabel: 'Foto ihe ọkụkụ (nhọrọ)',
  crUploadPhotoBtn: 'Họrọ foto',
  crSaveRecordBtn: 'Chekwaa ndekọ ihe ọkụkụ',
  crRequiredError: 'Tinye aha ihe ọkụkụ, ugbo, Sector ID na ụbọchị ọkụkụ.',
  crWaterRain: 'Mmiri ozuzo',
  crWaterWell: 'Olulu mmiri',
  crWaterBorehole: 'Borehole',
  crWaterRiver: 'Osimiri',
  crSoilLoam: 'Ala ojii (Loam)',
  crSoilClay: 'Ala ụrọ',
  crSoilSandy: 'Ala ájá',
  crSoilSilt: 'Ala silt',
  crSoilMixed: 'Ngwakọta',
  crSoilUnknown: 'Amaghị m',
  crStageLandPrep: 'Nkwadebe ala',
  crStagePlanted: 'Akụola',
  crStageSeedling: 'Mkpụrụ ọhụrụ',
  crStageVegetative: 'Na-eto',
  crStageFlowering: 'Na-ama okooko',
  crStageFruiting: 'Na-amị mkpụrụ',
  crStageReady: 'Ọ dị njikere iwe',
  crStageHarvested: 'E wepụla',
  crBackToList: 'Ndekọ ihe ọkụkụ niile',
  crEditDetailsBtn: 'Dezie nkọwa',
  crCloseCropBtn: 'Mechie ndekọ',
  crReopenCropBtn: 'Laghachi na ndị na-arụ ọrụ',
  crDeleteCropBtn: 'Hichapụ ihe ọkụkụ',
  crDeleteCropTitle: 'Hichapụ ndekọ ihe ọkụkụ a?',
  crDeleteCropBody: 'Nke a ga-ewepụ "{crop}" na ekwentị a. Nhichapụ anaghị eweghachi ndekọ efu.',
  crDeleteEntryTitle: 'Hichapụ ntinye a?',
  crDeleteEntryBody: 'A ga-ewepụ ntinye a. Nhichapụ anaghị eweghachi ndekọ efu.',
  crCreateReportBtn: 'Mepụta akụkọ',
  crSellHarvestBtn: 'Ree ihe ubi a',
  crClosedBanner: 'Ebufela ihe ọkụkụ e mechiri na Ihe ọkụkụ gara aga.',
  crWaitingCardTitle: 'Oge ichere tupu owuwe ihe ubi',
  crDoNotHarvestBefore: 'Ewekwala ihe ubi tupu {date}',
  crSafeToHarvestAfter: 'Oge ichere kwụsịrị na {date}',
  crUnknownWaitingWarn: 'Otu ma ọ bụ karịa ọgwụ enweghị ụbọchị ichere. Lelee akara ngwaahịa ma tinye ụbọchị n’okpuru. BEE anaghị eche oge ichere.',
  crWaitingDaysLabel: 'Ụbọchị ichere si n’akara ngwaahịa',
  crWaitingDaysHint: 'Hapụ ya efu ma ọ bụrụ na ị maghị — echela.',
  crSectionTimeline: 'Usoro ọrụ ugbo',
  crAddActivityBtn: 'Tinye ọrụ',
  crNoActivities: 'Enwebeghị ọrụ e dekọrọ.',
  crActivityTypeLabel: 'Ọrụ',
  crActivityDateLabel: 'Ụbọchị',
  crActivityNotesLabel: 'Ndetu',
  crActivityLandPrep: 'Nkwadebe ala',
  crActivityPlanting: 'Ọkụkụ',
  crActivityWeeding: 'Ịbọ ahịhịa',
  crActivityWatering: 'Ịgba mmiri',
  crActivityFertilizer: 'Fatịlaịza',
  crActivityPruning: 'Ịbịcha alaka',
  crActivityOther: 'Ndị ọzọ',
  crSectionCheckIns: 'Nlele kwa izu',
  crAddCheckInBtn: 'Tinye nlele',
  crNoCheckIns: 'Enwebeghị nlele kwa izu.',
  crCheckInDateLabel: 'Ụbọchị',
  crCheckInNoteLabel: 'Ndetu dị mkpirikpi',
  crCheckInNotePlaceholder: 'Kedu ka ihe ọkụkụ dị izu a?',
  crSpeakNoteBtn: 'Kwuo ndetu',
  crStopSpeakBtn: 'Kwụsị ige ntị',
  crSpeakOfflineNote: 'Ịkwu okwu chọrọ ịntanetị. Ị nwere ike ịpị ya ugbu a.',
  crSpeakUnsupportedNote: 'Ịkwu okwu adịghị na browser a.',
  crGalleryTitle: 'Ụlọ ngosi foto uto',
  crNoGalleryPhotos: 'Tinye foto nlele ka ị hụ uto n’oge dị iche iche.',
  crSectionScans: 'Scans ejikọtara',
  crNoLinkedScans: 'Enwebeghị scan ejikọtara na ihe ọkụkụ a.',
  crLinkedScansHint: 'Scans nwere otu ihe ọkụkụ na Sector ID na-apụta ebe a ozugbo.',
  crOpenScanBtn: 'Mepee scan',
  crSectionTreatments: 'Ọgwụgwọ',
  crAddTreatmentBtn: 'Tinye ọgwụgwọ',
  crUseLastScanBtn: 'Jiri ọgwụgwọ si na scan m ikpeazụ',
  crNoLastScanNote: 'Achọtaghị scan nwere ọgwụgwọ ugbu a.',
  crPrefilledFromScan: 'E jupụtara ya site na scan ikpeazụ gị. Kwenye nha na ụbọchị ichere.',
  crNoTreatments: 'Enwebeghị ọgwụgwọ e dekọrọ.',
  crActiveIngredientLabel: 'Active ingredient',
  crBrandLabel: 'Aha ngwaahịa (Brand)',
  crAmountLabel: 'Ọnụ ọgụgụ e jiri',
  crUnitLabel: 'Unit',
  crMethodLabel: 'Ụzọ e si tinye ya',
  crAreaTreatedLabel: 'Ala a gwọrọ',
  crTreatmentDateLabel: 'Ụbọchị',
  crCostNairaLabel: 'Ọnụ ego na Naira (₦)',
  crResultLabel: 'Nsonaazụ',
  crResultNotYet: 'E lebeghị ya',
  crResultRecovered: 'Ọ gwọrọla',
  crResultImproving: 'Ọ na-akawanye mma',
  crResultNotImproving: 'Ọ naghị akawanye mma',
  crMethodSpray: 'Ịfesa (Spray)',
  crMethodBroadcast: 'Ịwụsa',
  crMethodSideDress: 'N’akụkụ',
  crMethodRing: 'Gburugburu',
  crMethodFoliar: 'N’akwụkwọ',
  crMethodDrench: 'N’ala mgbọrọgwụ',
  crMethodOther: 'Ndị ọzọ',
  crSectionHarvest: 'Owuwe ihe ubi',
  crAddHarvestBtn: 'Tinye owuwe ihe ubi',
  crNoHarvests: 'Enwebeghị owuwe ihe ubi e dekọrọ.',
  crHarvestDateLabel: 'Ụbọchị owuwe ihe ubi',
  crQuantityLabel: 'Ọnụ ọgụgụ',
  crQualityGradeLabel: 'Ọkwa mma',
  crLossesLabel: 'Mfu',
  crLossesPlaceholder: 'dịka Igbe 2 mebiri, enweghị',
  crGradeA: 'Ọkwa A',
  crGradeB: 'Ọkwa B',
  crGradeC: 'Ọkwa C',
  crGradeMixed: 'Ngwakọta',
  crCloseAfterHarvestHint: 'Ị mechala owuwe ihe ubi? Mechie ndekọ ka ọ gaa na Ihe ọkụkụ gara aga.',
  crReportTitle: 'Akụkọ ndekọ ihe ọkụkụ',
  crReportGenerated: 'Emepụtara na {date}',
  crReportPrintBtn: 'Bipụta ma ọ bụ chekwaa dị ka PDF',
  crReportCloseBtn: 'Laghachi na ndekọ',
  crReportCropDetails: 'Nkọwa ihe ọkụkụ',
  crReportProblems: 'Nsogbu na scans',
  crReportChemicals: 'Ọgwụgwọ na kemịkal e jiri',
  crReportTotalCost: 'Ngụkọta ego ọgwụgwọ',
  crReportNoEntries: 'Enweghị ndekọ',
  crSaveEntryBtn: 'Chekwaa',
  crEditBtn: 'Dezie',
  crSavedToast: 'Echekwara na ekwentị a.',
  crAttachedScanBanner: 'Scan dị njikere ijikọ: {crop} — {problem}',
  crAttachToThisCropBtn: 'Jikọọ scan na ihe ọkụkụ a',
  crUnknownValue: 'Ekweghị aha',
  frTitle: 'Ndekọ ugbo',
  frTitleAccent: 'ugbo',
  frSubtitle: 'Debe akụkọ ugbo gị niile n’otu ebe.',
  frLimitCounter: '{left} n’ime {limit} ndekọ efu fọdụrụ',
  frLimitGentleReminder: 'Ị nwere {left} mgbakwunye ndekọ ugbo efu fọdụrụ. Ile, idezi, export na nkwado ka bụ efu.',
  frLimitUrgentReminder: 'Naanị {left} mgbakwunye ndekọ ugbo efu fọdụrụ. Ile, idezi, export na nkwado ka bụ efu.',
  frLimitReachedTitle: 'E ruela oke ndekọ ugbo efu',
  frLimitReachedBody: 'I jirila {limit} mgbakwunye ndekọ ugbo efu niile. Ihe niile echekwara dị nchebe — ile, idezi na export ka bụ efu.',
  frExportCsvBtn: 'Export ndekọ ugbo m',
  frExportedNote: 'E budatala ndekọ ugbo dị ka CSV.',
  frPrintSummaryBtn: 'Nchịkọta e bipụtara',
  frPrintCloseBtn: 'Laghachi na ndekọ ugbo',
  frPrintTitle: 'Nchịkọta ndekọ ugbo',
  frSummaryTitle: 'Nchịkọta ugbo',
  frSumActiveCrops: 'Ihe ọkụkụ dị ugbu a',
  frSumMoneyIn: 'Ego batara (ọnwa)',
  frSumMoneyOut: 'Ego pụtara (ọnwa)',
  frSumLowStock: 'Ngwaahịa dị ala',
  frSumTasksDue: 'Ọrụ chọrọ ime',
  frSumLockedHint: 'Jiri PIN meghee Ego',
  frSearchPlaceholder: 'Chọọ n’ime ndekọ ugbo niile...',
  frSearchClear: 'Hichapụ',
  frSearchEmpty: 'Achọtaghị ndekọ dabara.',
  frFastTemplatesTitle: 'Ntinye ọsọ ọsọ',
  frTplBoughtFertilizer: 'Zụrụ fatịlaịza',
  frTplPaidWorker: 'Kwụrụ ọrụ',
  frTplSoldCrop: 'Rere ihe ọkụkụ',
  frEstimateLabel: 'Ego a bụ atụmatụ',
  frEstimateBadge: 'Atụmatụ',
  frSavedToast: 'Echekwara na ekwentị a.',
  frStockDeductedToast: 'Ebelatala ngwaahịa: {name} ({left} {unit} fọdụrụ).',
  frSecProfile: 'Profaịlụ ugbo',
  frFarmNameLabel: 'Aha ugbo',
  frStateLabel: 'Steeti',
  frLgaLabel: 'LGA',
  frCommunityLabel: 'Obodo',
  frTotalAreaHaLabel: 'Ogo ala niile (hectares)',
  frLandTypeLabel: 'Ụdị ala',
  frLandOwned: 'Nke gị',
  frLandRented: 'E goro ego',
  frLandFamily: 'Ala ezinụlọ',
  frLandShared: 'Ala nkekọrịta',
  frSoilLabel: 'Ụdị ala',
  frWaterLabel: 'Isi mmiri',
  frSaveProfileBtn: 'Chekwaa profaịlụ ugbo',
  frEditProfileBtn: 'Dezie',
  frSecPlots: 'Ala (Plots)',
  frAddPlotBtn: 'Tinye ala',
  frPlotSectorLabel: 'Sector ID',
  frPlotSizeLabel: 'Ogo ala',
  frPlotCurrentCropLabel: 'Ihe ọkụkụ ugbu a',
  frPlotLastCropLabel: 'Ihe ọkụkụ gara aga',
  frPlotSeasonsLabel: 'Oge ihe ọkụkụ a',
  frNoPlots: 'Etinyebeghị ala ọ bụla.',
  frSuggestionTag: 'Atụmatụ',
  frSuggestLegume: 'A kụrụ {crop} ebe a oge {seasons}. Chee echiche ịkụ agwa ma ọ bụ ahụekere ọzọ.',
  frSuggestRotate: 'A kụrụ {crop} ebe a oge {seasons}. Chee echiche ịgbanwe ihe ọkụkụ.',
  frSecInputs: 'Ngwaahịa na stock',
  frAddInputBtn: 'Tinye ngwaahịa',
  frInputCategoryLabel: 'Ụdị',
  frInputNameLabel: 'Aha ihe',
  frSupplierLabel: 'Onye ere',
  frQtyBoughtLabel: 'Ọnụ ọgụgụ a zụrụ',
  frQtyLeftLabel: 'Ọnụ ọgụgụ fọdụrụ',
  frPriceNairaLabel: 'Ọnụ ego (₦)',
  frExpiryDateLabel: 'Ụbọchị mmebi',
  frNoInputs: 'Enwebeghị ngwaahịa e dekọrọ.',
  frLowStockWarn: 'Ngwaahịa dị ala',
  frExpirySoonWarn: 'Ọ fọrọ obere ka ọ laa',
  frExpiredWarn: 'Ọ laala',
  frCatSeed: 'Mkpụrụ',
  frCatFertilizer: 'Fatịlaịza',
  frCatChemical: 'Ọgwụ',
  frCatTool: 'Ngwa ọrụ',
  frCatFuel: 'Mmanụ',
  frCatOther: 'Ndị ọzọ',
  frSecMoney: 'Ego',
  frAddMoneyBtn: 'Tinye ndekọ ego',
  frMoneyPinTitle: 'Tinye PIN akaụntụ gị',
  frMoneyPinBody: 'Echekwara ndekọ ego gị. Tinye PIN nọmba 4 gị iji lee ma ọ bụ tinye ego.',
  frMoneyPinLabel: 'PIN nọmba 4',
  frMoneyUnlockBtn: 'Meghee Ego',
  frMoneyLockBtn: 'Kpọchie Ego',
  frMoneyPinWrong: 'PIN ahụ ezighi ezi. Nwaa ọzọ.',
  frMoneyGuestNote: 'Ọbịa enweghị PIN. Mepụta akaụntụ mgbe ọzọ iji kpọchie ego gị.',
  frMoneyGuestUnlockBtn: 'Gosi ngalaba Ego',
  frMoneyKindIn: 'Ego batara',
  frMoneyKindOut: 'Ego pụtara',
  frMoneyCategoryLabel: 'Ụdị',
  frMoneyCropLabel: 'Ihe ọkụkụ (nhọrọ)',
  frMoneyAmountLabel: 'Ego (₦)',
  frReceiptPhotoLabel: 'Foto risiti (nhọrọ)',
  frNoMoney: 'Enwebeghị ndekọ ego.',
  frSeasonTotalsTitle: 'Ngụkọta kwa oge',
  frProfitLabel: 'Uru',
  frLossLabel: 'Mfu',
  frCostPerHaLabel: 'Ọnụ ego kwa hectare',
  frMcCropSale: 'Ọre ihe ọkụkụ',
  frMcOtherIncome: 'Ego ọzọ batara',
  frMcLabour: 'Ọrụ aka',
  frMcFuelTransport: 'Mmanụ na njem',
  frMcRentFees: 'Ụgwọ ala na ndị ọzọ',
  frMcEquipment: 'Ngwa ọrụ',
  frMcOtherExpense: 'Mmefu ọzọ',
  frSecWorkers: 'Ndị ọrụ',
  frAddWorkerBtn: 'Tinye onye ọrụ',
  frWorkerNameLabel: 'Aha onye ọrụ',
  frWorkerTasksLabel: 'Ọrụ',
  frDaysWorkedLabel: 'Ụbọchị ọ rụrụ',
  frWagesPaidLabel: 'Ụgwọ a kwụrụ (₦)',
  frWagesOwedLabel: 'Ụgwọ fọdụrụ (₦)',
  frNoWorkers: 'Enwebeghị ndekọ ndị ọrụ.',
  frSecEquipment: 'Ngwa ọrụ ugbo',
  frAddEquipmentBtn: 'Tinye ngwa ọrụ',
  frEqNameLabel: 'Aha ngwa ọrụ',
  frDateBoughtLabel: 'Ụbọchị a zụrụ ya',
  frConditionLabel: 'Ọnọdụ ya',
  frCondGood: 'Ọ dị mma',
  frCondFair: 'Ọ dị ntakịrị mma',
  frCondNeedsRepair: 'Ọ chọrọ nrụzi',
  frNextServiceLabel: 'Ụbọchị nrụzi ọzọ',
  frServiceDueWarn: 'Oge nrụzi eruola',
  frNoEquipment: 'Enwebeghị ngwa ọrụ.',
  frSecEvents: 'Ihe mere',
  frAddEventBtn: 'Tinye ihe mere',
  frEventTypeLabel: 'Ụdị ihe mere',
  frEvtRainfall: 'Mmiri ozuzo',
  frEvtDrought: 'Ọkọchị',
  frEvtFlood: 'Iju mmiri',
  frEvtPests: 'Ụmụ ahụhụ',
  frEvtOther: 'Ndị ọzọ',
  frAffectedPlotsLabel: 'Ala o metụtara (jiri comma kewaa)',
  frNoEvents: 'Enwebeghị ihe mere.',
  frDeleteEntryTitle: 'Hichapụ ndekọ a?',
  frDeleteEntryBody: 'Nke a ga-ewepụ ndekọ a. Nhichapụ anaghị eweghachi ndekọ efu.',
  frSaveBtn: 'Chekwaa',
  frEditBtn: 'Dezie',
  frPhotoBtn: 'Họrọ foto',
  frDateLabel: 'Ụbọchị',
  frNotesLabel: 'Ndetu',

  // Team Access
  tmTitle: 'Ndị otu m',
  tmTitleAccent: 'otu',
  tmSubtitle: 'Kwe ka ndị njikwa, ndị ọrụ, ma ọ bụ ndị na-ekiri nyere gị aka.',
  tmOpenBtn: 'Ndị otu m',
  tmProNote: 'Ndị otu ọzọ ga-abụ atụmatụ PRO.',
  tmDeviceNote: 'Mbanye ndị otu na-arụ ọrụ na ekwentị a ugbu a. Akaụntụ igwe ojii na-abịa n’oge adịghị anya.',
  tmFarmCodeLabel: 'Koodu ugbo',
  tmFarmCodeHelp: 'Kesa ndị otu gị koodu a ka ha banye na ekwentị a.',
  tmCopyCodeBtn: 'Detuo koodu',
  tmCodeCopied: 'E detuola koodu ugbo.',
  tmMemberCount: '{count} n’ime {limit} ndị otu',
  tmAddMemberBtn: 'Tinye onye otu',
  tmFormTitle: 'Onye otu ọhụrụ',
  tmFullNameLabel: 'Aha zuru ezu',
  tmPhoneLabel: 'Nọmba ekwentị',
  tmRoleLabel: 'Ọrụ',
  tmPinLabel: 'PIN nọmba 4',
  tmRoleOwner: 'Onye nwe',
  tmRoleManager: 'Onye njikwa',
  tmRoleWorker: 'Onye ọrụ',
  tmRoleViewer: 'Onye na-ekiri',
  tmPermissionsTitle: 'Ihe ha nwere ike iji',
  tmPermNone: 'Enweghị ikike',
  tmPermView: 'Lee naanị',
  tmPermAdd: 'Nwere ike itinye ndekọ',
  tmSecCropsScans: 'Ihe ọkụkụ na nyocha',
  tmSecPlots: 'Ala ugbo',
  tmSecInputs: 'Ngwa na ngwongwo',
  tmSecMoney: 'Ego',
  tmSecWorkers: 'Ndị ọrụ na ụgwọ',
  tmSecEquipment: 'Ngwá ọrụ',
  tmSecEvents: 'Ihe mere',
  tmMoneyWarning: 'Onye a ga-ahụ ego batara na ego pụtara gị.',
  tmEditAccessBtn: 'Dezie ikike',
  tmResetPinBtn: 'Tọgharịa PIN',
  tmPauseBtn: 'Kwụsịtụ ikike',
  tmResumeBtn: 'Maliteghachi ikike',
  tmPausedBadge: 'Akwụsịrị',
  tmRemoveBtn: 'Wepụ onye otu',
  tmRemoveConfirmTitle: 'Wepụ onye otu?',
  tmRemoveConfirmBody: 'Nke a ga-egbochi {name} ịbanye. Ndekọ o tinyere ka dị.',
  tmResetPinTitle: 'Tọgharịa PIN maka {name}',
  tmNewPinLabel: 'PIN ọhụrụ nọmba 4',
  tmSaveAccessBtn: 'Chekwaa ikike',
  tmSaveMemberBtn: 'Tinye onye otu',
  tmAddedOnLabel: 'Etinyere',
  tmNoMembers: 'Enwebeghị ndị otu. Pịa "Tinye onye otu" ka ị malite.',
  tmActivityTitle: 'Ọrụ ndị otu',
  tmNoActivity: 'Enwebeghị ọrụ ndị otu.',
  tmGuestNotice: 'Mepụta akaụntụ onye nwe iji jiri Mbanye ndị otu.',
  tmSignInBtn: 'Mbanye onye otu',
  tmSignInTitle: 'Mbanye onye otu',
  tmSignInSubtitle: 'Tinye koodu ugbo, nọmba ekwentị gị, na PIN gị.',
  tmFarmCodePlaceholder: 'dịka K7M4P2',
  tmErrInvalidCode: 'Enweghị ugbo nwere koodu ahụ na ekwentị a.',
  tmErrInvalidCreds: 'Nọmba ekwentị ma ọ bụ PIN ezighi ezi.',
  tmErrPaused: 'Akwụsịtụla ikike gị. Jụọ onye nwe ugbo.',
  tmErrLimit: 'Ị nwere ike itinye ihe ruru ndị otu {limit} ugbu a.',
  tmErrName: 'Tinye aha zuru ezu.',
  tmErrPhone: 'Tinye nọmba ekwentị ziri ezi.',
  tmErrDupPhone: 'Onye otu ọzọ na-eji nọmba ekwentị a.',
  tmErrPin: 'Tinye PIN nọmba 4.',
  tmBannerSignedIn: 'Ị banyere dị ka {name}, {role} na {farm}.',
  tmNoAccessTitle: 'E mechiri ngalaba a',
  tmNoAccessBody: 'Ị nweghị ikike ịhụ ngalaba a. Jụọ onye nwe ugbo.',
  tmAddedByLabel: '{name} tinyere',
  tmFilterByPersonLabel: 'Họrọ site na onye',
  tmFilterAllPeople: 'Onye ọ bụla',
  tmMemberSaved: 'Etinyela onye otu.',
  tmAccessSaved: 'Emelitela ikike.',
  tmPinResetDone: 'Emelitela PIN.',
  tmMemberPausedToast: 'Akwụsịtụla ikike.',
  tmMemberResumedToast: 'Emegheghachila ikike.',
  tmMemberRemovedToast: 'Ewepụla onye otu.',
  tmMemberHomeSubtitle: 'Naanị ngalaba enyere gị ikike ka a na-egosi.',
  avTitleBefore: 'Jụọ BEE site n’',
  avTitleHighlight: 'olu',
  avSubtitle: 'Jụọ ajụjụ dị mkpirikpi maka ugbo gị ma nụ azịza doro anya site na ndekọ ugbo gị.',
  avCheckedTitle: 'Ihe BEE buru ụzọ lelee',
  avScanLabel: 'Nyocha dị ugbu a',
  avNoScanLabel: 'Enwebeghị nyocha echekwara',
  avLowConfNote: 'Nyocha a edochaghị anya. Biko gosi onye ọrụ ugbo (extension officer).',
  avCropRecLabel: 'Ndekọ ihe ọkụkụ',
  avFarmSizeLabel: 'Oke ugbo',
  avSizeMissing: 'Edebebeghị (BEE ga-ajụ tupu o nye ole)',
  avSectorLabel: 'Ngalaba ugbo',
  avSavedMixLabel: 'Ngụkọ echekwara',
  avDaysSinceScan: 'Ụbọchị {days} kemgbe nyocha ikpeazụ',
  avDaysSinceTreat: 'Ụbọchị {days} kemgbe ọgwụgwọ ikpeazụ',
  avCodexMissing: 'Akwụkwọ nsogbu ihe ọkụkụ adịbeghị na ngwa a.',
  avPriceMissing: 'Ntụziaka ọnụahịa adịbeghị na ngwa a.',
  avPidginToggle: 'Kwuokwa na Pidgin Naịjirịa',
  avPidginOn: 'Pidgin na-arụ ọrụ',
  avQuickTitle: 'Ajụjụ ngwa ngwa',
  avQuick1: 'Gịnị ka m ga-eji?',
  avQuick2: 'Ole ka m ga-agwakọta?',
  avQuick3: 'Kedu mgbe m ga-efesa ya?',
  avQuick4: 'Ọ dị mma n’akụkụ ụmụ m?',
  avQuick5: 'Gịnị ka m ga-eme ma ọ bụrụ na ọ rụghị ọrụ?',
  avInputLabel: 'Ajụjụ gị',
  avInputPlaceholder: 'Pịnye ma ọ bụ kwuo ajụjụ dị mkpirikpi maka ihe ọkụkụ gị...',
  avSpeakBtn: 'Kwuo ajụjụ',
  avStopSpeakBtn: 'Kwụsị ige ntị',
  avAskBtn: 'Jụọ BEE',
  avThinking: 'Na-elele ndekọ ugbo gị...',
  avEmptyTitle: 'Anyị dị njikere',
  avEmptyBody: 'Pịa ajụjụ ngwa ngwa ma ọ bụ kwuo n’ime igwe okwu. BEE ga-elele nyocha na ndekọ gị tupu ọ zaa.',
  avReadAloudBtn: 'Gụọ n’olu dara ụda',
  avPauseReadBtn: 'Kwụsịtụ',
  avStopReadBtn: 'Kwụsị',
  avSimplifyBtn: 'Kọwaa ya nke ọma karị',
  avSourcesLabel: 'Ebe o si pụta',
  avNotNaturalBtn: 'Nke a adịghị ka okwu eziokwu',
  avNotNaturalTitle: 'Chekwaa ndetu dị mkpirikpi ka ndị asụsụ a nwee ike imeziwanye ya',
  avNotNaturalPlaceholder: 'Kedu okwu ga-ada mma karị? (ma ọ masịrị gị)',
  avNotNaturalSave: 'Chekwaa ndetu',
  avNotNaturalSaved: 'Echekwara na ekwentị a maka nlele.',
  avSavedNotesToggle: 'Ndetu asụsụ echekwara ({count})',
  avDraftNotice: 'Ndraft: ndị asụsụ a ga-elele ma mezie ihe ndị a.',
  avMicUnsupported: 'Igwe okwu adịghị arụ ọrụ na ihe nchọgharị a. Biko pịnye ajụjụ gị.',
  avOfflineError: 'Enweghị ịntanetị ugbu a. Jikọọ ma nwalee ọzọ.',
  avPreviewNoApi: 'Ebe nlele a enweghị ike ịrụ /api/ask. Tinye na Vercel nwere GEMINI_API_KEY.',
  avGenericError: 'BEE enweghị ike ịza ugbu a. Biko nwalee ọzọ.',
  avMissingQuestion: 'Biko pịnye ma ọ bụ kwuo ajụjụ mbụ.',
  avFollowUpHint: 'Jụọ ajụjụ ọzọ n’okpuru',
  avYouLabel: 'Gị',
  avBeeLabel: 'BEE',
  // Sell my harvest / My Shop
  shTitleBefore: 'Ree ',
  shTitleHighlight: 'ihe ubi m',
  shBack: 'Laghachi',
  shProductsForSale: 'Ngwaahịa maka ire',
  shNewOrders: 'Oru ọhụrụ',
  shSoldThisSeason: 'Nke e rere oge a',
  shAddProduct: 'Tinye ngwaahịa',
  shEditProduct: 'Dezie ngwaahịa',
  shTabProducts: 'Ngwaahịa',
  shTabOrders: 'Oru',
  shTabShop: 'Ụlọ ahịa',
  shTabPrices: 'Ọnụahịa',
  shTabStorage: 'Nchekwa',
  shSampleBadge: 'IHE NLERENYA',
  shSampleBanner: 'Ndị a bụ ngwaahịa na oru ihe nlerenya. Ha abụghị ire ahịa n’ezie.',
  shRemoveSample: 'Wepụ ihe nlerenya',
  shAddSample: 'Tinye ihe nlerenya',
  shSampleRemovedToast: 'E wepụla ngwaahịa na oru ihe nlerenya.',
  shPaymentNote: 'Kwụọ ụgwọ mgbe ị natara ngwaahịa ma ọ bụ kwekọrịta kpọmkwem. Ịkwụ ụgwọ n’ịntanetị na-abịa.',
  shListen: 'Gee ntị',
  shNoProducts: 'Enweghị ngwaahịa ugbu a. Pịa "Tinye ngwaahịa" ka i tinye ihe ubi gị.',
  shNoOrders: 'Enweghị oru ugbu a. Oru ndị na-azụ ga-apụta ebe a.',
  shGradeLabel: 'Ọkwa',
  shGradeA: 'Ọkwa A',
  shGradeB: 'Ọkwa B',
  shGradeC: 'Ọkwa C',
  shGradeADesc: 'Ọ dị ọcha, nha ya rụrụ ọrụ, enweghị mmerụ ahụ.',
  shGradeBDesc: 'Ọ dị mma maka ire ahịa kwa ụbọchị nwere obere akara.',
  shGradeCDesc: 'Maka ịhazi nri ma ọ bụ ọnụahịa dị ala.',
  shAvailAvailable: 'Dị na ngwa',
  shAvailSoldOut: 'Erechaala',
  shAvailComingSoon: 'Na-abịa',
  shCatGrains: 'Mkpụrụ ọka',
  shCatTubers: 'Akụkụ ala',
  shCatVegetables: 'Akwụkwọ nri',
  shCatFruits: 'Mkpụrụ osisi',
  shCatCashCrops: 'Ihe ọkụkụ ego',
  shCatLegumes: 'Agwa na ndị ọzọ',
  shCatSpicesHerbs: 'Ose na ngwa nri',
  shCatOther: 'Ọzọ',
  shUnitKg: 'kg',
  shUnitBag100: 'akpa (~100 kg)',
  shUnitTonne: 'ton',
  shUnitBasket: 'nkata',
  shUnitPiece: 'otu',
  shGrowRainFed: 'Mmiri ozuzo',
  shGrowIrrigated: 'Mmiri ịgba ugbo',
  shGrowOrganic: 'Usoro okike',
  shOrganicConfirm: 'M kwere na m jiri usoro okike na-enweghị ọgwụ kemịkal.',
  shDelPickup: 'Nara n’ugbo',
  shDelMarket: 'Zute n’ahịa',
  shDelDeliver: 'M nwere ike ibute ya',
  shFieldName: 'Aha ngwaahịa',
  shFieldCategory: 'Ụdị',
  shFieldQty: 'Ọnụọgụ dị',
  shFieldUnit: 'Mkpọrọ',
  shFieldPrice: 'Ọnụahịa maka otu (₦)',
  shFieldMinOrder: 'Oru kacha nta',
  shFieldHarvestDate: 'Ụbọchị iwe ihe ubi',
  shFieldGrade: 'Ọkwa mma (họrọ otu)',
  shFieldPhotos: 'Foto (ruo 4)',
  shFieldPhotosHint: 'A na-ebelata foto nke ọ bụla n’okpuru 1 MB.',
  shPhotoTooBig: 'Foto ahụ ka karịrị 1 MB. Biko họrọ ọzọ.',
  shAddPhoto: 'Tinye foto',
  shRemovePhoto: 'Wepụ',
  shFieldGrowing: 'Otu e si kụọ ya',
  shFieldStorage: 'Nchekwa na oge ọ ga-adị mma',
  shFieldDelivery: 'Nhọrọ mbufe',
  shFieldDelAreas: 'Ebe m nwere ike ibute ya',
  shFieldDelFee: 'Ego mbufe na ₦ (nhọrọ)',
  shSaveProduct: 'Chekwaa ngwaahịa',
  shCancel: 'Kagbuo',
  shPriceRequired: 'Biko tinye ọnụahịa maka otu na Naịra.',
  shNameRequired: 'Biko tinye aha ngwaahịa.',
  shGradeRequired: 'Biko họrọ Ọkwa A, B, ma ọ bụ C.',
  shProductSaved: 'E chekwaala ngwaahịa n’ụlọ ahịa m.',
  shProductDeleted: 'E wepụla ngwaahịa.',
  shDeleteConfirmTitle: 'Hichapụ ngwaahịa a?',
  shDeleteConfirmBody: 'Nke a ga-ewepụ ngwaahịa ahụ na ngwaọrụ a.',
  shDelete: 'Hichapụ',
  shEdit: 'Dezie',
  shHarvestDateLabel: 'Iwe ubi',
  shMinOrderLabel: 'Kacha nta',
  shHealthBoxTitle: 'Ahụike ihe ọkụkụ na oge nchere',
  shHealthNoIssues: 'Enweghị nsogbu ma ọ bụ nyocha ahụrụ maka ihe ọkụkụ a.',
  shHealthLastScan: 'Nyocha ikpeazụ',
  shHealthTreated: 'Nsogbu a gwọrọ',
  shHealthShowTick: 'Gosi na ibe ngwaahịa m',
  shHealthHonestNote: 'Ezochila nsogbu a maara ma ọ bụrụ na onye na-azụ ajụọ.',
  shWaitingOk: 'Ụbọchị iwe ubi gafere oge nchere',
  shWaitingWarn: 'Ịdọ aka ná ntị: Ụbọchị iwe ubi erubeghị oge nchere',
  shWaitingUnknown: 'Amaghị oge nchere — lelee akwụkwọ dị n’ahụ ọgwụ.',
  shStatusNew: 'Ọhụrụ',
  shStatusAccepted: 'Anabatara',
  shStatusReady: 'Dị njikere',
  shStatusDelivered: 'Ebutere ya',
  shStatusCompleted: 'Emechara',
  shStatusDeclined: 'Ajụrụ',
  shStatusCancelled: 'Kagbuola',
  shAccept: 'Nabata',
  shDecline: 'Jụ',
  shCounterOffer: 'Tụọ aro ọnụọgụ ma ọ bụ ọnụahịa ọzọ',
  shCounterSave: 'Zipu aro',
  shCounterQty: 'Ọnụọgụ ọhụrụ',
  shCounterPrice: 'Ọnụahịa ọhụrụ (₦)',
  shCounterNote: 'Ndetu dị mkpirikpi',
  shMarkReady: 'Dị njikere',
  shMarkDelivered: 'Ebutere ya',
  shMarkCompleted: 'Emechara',
  shOrderTotal: 'Mkpokọta',
  shDeliveryLabel: 'Mbufe',
  shPhoneHidden: 'Nọmba ekwentị zoro ruo mgbe ị nabatara oru a.',
  shCallBuyer: 'Kpọọ',
  shWhatsAppBuyer: 'WhatsApp',
  shRateBuyerTitle: 'Tụọ onye na-azụ a',
  shRateSave: 'Chekwaa',
  shRateNotePlaceholder: 'Ndetu dị mkpirikpi gbasara ịkwụ ụgwọ',
  shRatedLabel: 'Atụlela onye na-azụ',
  shIncomeSavedNote: 'E chekwaala ego a na Ndekọ ugbo.',
  shSafetyTitle: 'Nọrọ na nchekwa tupu izute',
  shSafetyBody: 'Zute n’ebe ọha ma ọ bụ ahịa, lelee onye na-azụ tupu izipu ngwaahịa, akwụla ego iji nata ego, ma kọọ ndị enyo.',
  shReportBuyer: 'Kọọ akụkọ',
  shBlockBuyer: 'Gbochie',
  shReportReasonLabel: 'Gịnị mere i ji akọ onye na-azụ a?',
  shReportSubmit: 'Chekwaa akụkọ',
  shReportedToast: 'E chekwaala akụkọ na ngwaọrụ a.',
  shBlockedBadge: 'Agbochiri',
  shBlockedToast: 'Agbochiri onye na-azụ a.',
  shOrderUpdated: 'Emelitela oru ahụ.',
  shStockSoldOutNote: 'Ngwaahịa ebelatala, ọ bụzi "Erechaala".',
  shShopName: 'Aha ụlọ ahịa',
  shFirstName: 'Aha mbụ gị',
  shState: 'Steeti',
  shLga: 'LGA',
  shShowLocation: 'Gosi ebe m nọ (steeti na LGA) ndị na-azụ',
  shLocationHiddenNote: 'Steeti na LGA gị zoro ezo.',
  shAboutFarm: 'Gbasara ugbo m',
  shShopPhoto: 'Foto ụlọ ahịa',
  shCropsGrown: 'Ihe ọkụkụ m na-akụ',
  shCropsGrownHint: 'Kewaa ha na rikọm (dịka: Ọka, Tomato, Ose)',
  shSaveShop: 'Chekwaa ụlọ ahịa',
  shShopSaved: 'E chekwaala ibe ụlọ ahịa m.',
  shPreviewShop: 'Lee ụlọ ahịa dịka onye na-azụ',
  shClosePreview: 'Mechie nlele',
  shPreviewBanner: 'Nlele onye na-azụ',
  shBadgePhoneConfirmed: 'E kwenyere nọmba ekwentị',
  shBadgeVerifiedFarm: 'Ugbo e kwenyere',
  shReviewsLabel: 'nlebanya',
  shNoReviewsYet: 'Enweghị nlebanya ugbu a',
  shNoLocationPublic: 'Onye ọrụ ugbo zoro ebe ọ nọ',
  shPriceGuideTitle: 'Ntuziaka ọnụahịa',
  shPriceGuideNotice: 'Ntụle. Ọnụahịa na-agbanwe site n’ahịa na oge.',
  shPriceGuideUpdated: 'Emelitela',
  shPriceNoData: 'Enweghị ntụle ugbu a',
  shLogMarketPrice: 'Tinye ọnụahịa ahịa ọhụrụ',
  shMarketName: 'Aha ahịa',
  shSaveMarketPrice: 'Chekwaa ọnụahịa',
  shYourPricesTitle: 'Ọnụahịa i chekwaara na ngwaọrụ a',
  shPriceSaved: 'E chekwaala ọnụahịa ahịa.',
  shStorageTitle: 'Ndụmọdụ nchekwa',
  shStorageDraftNotice: 'Ndepụta mbụ: jụọ ọkachamara.',
  shStorageShelfLife: 'Oge nchekwa',
  shHandoverNote: 'E jupụtara site na ndekọ ihe ọkụkụ gị. Biko tinye ọnụahịa ma họrọ ọkwa.',
  shOrderCountNote: 'Enweghị oke na ngwaahịa ma ọ bụ oru.',
  // Farm Map (PRO preview)
  fmTitleBefore: 'Maapụ ',
  fmTitleHighlight: 'ugbo',
  fmSubtitle: 'Hụ ugbo gị, ngalaba na ihe ọkụkụ n’otu ebe dị mfe.',
  fmProBadge: 'PRO',
  fmBack: 'Laghachi',
  fmPreviewBanner: 'Ị na-ele ihe nlele nwere data atụmatụ. Maapụ ugbo dị na PRO.',
  fmWhatProGives: 'Ihe PRO na-enye m',
  fmProModalTitle: 'Maapụ ugbo na PRO',
  fmProModalBullets1: 'Ọtụtụ ugbo n’otu ebe',
  fmProModalBullets2: 'Ngalaba ala na-enweghị oke',
  fmProModalBullets3: 'Ndị ọrụ na-ahụ naanị ngalaba e nyere ha',
  fmProHonestNote: 'PRO adịbeghị ugbu a. Nyocha, ndekọ ihe ọkụkụ na ndekọ ugbo efu gị agbanweghị.',
  fmFreeLimitsNote: 'Oke efu gị ka dị otu ahụ: nyocha 150 kwa izu, ndekọ ihe ọkụkụ 150, ndekọ ugbo 150.',
  fmUpgradeBtn: 'Kwalite gaa PRO (na-abịa)',
  fmClose: 'Mechie',
  fmTabMap: 'Maapụ',
  fmTabSectors: 'Ngalaba',
  fmTabCrops: 'Ihe ọkụkụ',
  fmTabSummary: 'Nchịkọta',
  fmSampleBadge: 'IHE NLERENYA',
  fmSampleBanner: 'Ugbo nlerenya nwere ngalaba 5. Ị nwere ike iwepụ ya otu mgbe.',
  fmRemoveSample: 'Wepụ ihe nlerenya',
  fmLoadSample: 'Tinye ugbo nlerenya',
  fmSampleRemovedToast: 'E wepụla ugbo nlerenya.',
  fmStatusHealthy: 'Ọ dị mma',
  fmStatusAttention: 'Chọrọ nlebara anya',
  fmStatusProblem: 'Achọtara nsogbu',
  fmStatusHarvestSoon: 'Iwe ubi n’oge adịghị anya',
  fmStatusResting: 'Ala na-ezu ike',
  fmStageResting: 'Ala na-ezu ike',
  fmStageUnknown: 'Amaghị ọkwa (ntụle)',
  fmStageLandPrep: 'Ịkwadebe ala (ntụle)',
  fmStageSeedling: 'Mkpụrụ ọhụrụ (ntụle)',
  fmStageVegetative: 'Akwụkwọ na-eto (ntụle)',
  fmStageFlowering: 'Okooko / mkpụrụ (ntụle)',
  fmStageHarvestReady: 'Dị njikere iwe ubi (ntụle)',
  fmZoomIn: 'Bụba ya',
  fmZoomOut: 'Belata ya',
  fmListViewToggle: 'Ndepụta',
  fmMapViewToggle: 'Maapụ',
  fmLegendTitle: 'Ntuziaka ọnọdụ',
  fmMarkGps: 'Kaa ebe ugbo m dị',
  fmGpsSaved: 'E chekwaala ebe ugbo na ngwaọrụ a',
  fmGpsCopy: 'Detuo',
  fmGpsCopied: 'E detuola ebe ugbo.',
  fmGpsDenied: 'Ajụrụ ikike GPS. Ị ka nwere ike iji maapụ ugbo.',
  fmGpsUnavailable: 'GPS adịghị na ngwaọrụ a. Ị ka nwere ike iji maapụ ugbo.',
  fmSectorCrop: 'Ihe ọkụkụ',
  fmSectorPlanting: 'Ụbọchị ịkụ',
  fmSectorHarvest: 'Ụbọchị iwe ubi',
  fmSectorStage: 'Ọkwa uto',
  fmSectorArea: 'Mpaghara',
  fmSectorWater: 'Isi mmiri',
  fmSectorSoil: 'Ndetu ala',
  fmSectorLastScan: 'Nyocha ikpeazụ',
  fmSectorLastTreatment: 'Ọgwụgwọ ikpeazụ',
  fmSectorNone: 'Enweghị ndekọ ugbu a',
  fmBtnScanSector: 'Nyochaa ngalaba a',
  fmBtnOpenCropRecord: 'Mepee ndekọ ihe ọkụkụ',
  fmBtnAddFarmRecord: 'Tinye ndekọ ugbo',
  fmListen: 'Gee ntị',
  fmSafetyLine: 'Ntụle AI. Soro akwụkwọ dị n’ahụ ọgwụ, yiri ihe nchedo, wepụ ụmụaka na anụmanụ, ma jụọ onye ọrụ ugbo.',
  fmAddSector: 'Tinye ngalaba',
  fmEditSector: 'Dezie ngalaba',
  fmSectorName: 'Aha ngalaba',
  fmAreaValue: 'Nha ala',
  fmAreaUnit: 'Mkpọrọ ala',
  fmUnitSqm: 'Square mita',
  fmUnitPlots: 'Plọt',
  fmUnitAcres: 'Ekạ',
  fmUnitHectares: 'Hekta',
  fmShapeLabel: 'Ụdị dị mfe',
  fmShapeRect: 'Rectangle',
  fmShapeSquare: 'Square',
  fmShapeWide: 'Ogologo dị obosara',
  fmShapeTall: 'Ogologo dị elu',
  fmShapeL: 'Ụdị L',
  fmSurveyDisclaimer: 'Eserese dị mfe — ọ bụghị nyocha ala ziri ezi.',
  fmWaterRainFed: 'Mmiri ozuzo',
  fmWaterIrrigated: 'Mmiri ịgba ugbo',
  fmAssignWorkers: 'Kenye ndị ọrụ (ha na-ahụ naanị ngalaba ha)',
  fmNoWorkersYet: 'Enweghị ndị ọrụ na ndị otu gị ugbu a.',
  fmSaveSector: 'Chekwaa ngalaba',
  fmSectorSaved: 'E chekwaala ngalaba.',
  fmSectorDeleted: 'E wepụla ngalaba.',
  fmDeleteSectorTitle: 'Hichapụ ngalaba a?',
  fmDeleteSectorBody: 'Nke a na-ewepụ ngalaba na ngwaọrụ a.',
  fmOwnLimitReached: 'Ihe nlele efu na-enye naanị 1 ngalaba nke gị. Ngalaba na-enweghị oke dị na PRO.',
  fmWorkerOnlyAssigned: 'Nlele onye ọrụ: naanị ngalaba e nyere gị.',
  fmNoAssignedSectors: 'E nweghị ngalaba e nyere gị ugbu a.',
  fmNoSectorsYet: 'Enweghị ngalaba ugbu a.',
  fmEstimateNotice: 'Ntụle. Mkpụrụ na-adabere n’ọnọdụ ihu igwe, mkpụrụ, ala na nlekọta.',
  fmNoYieldData: 'Enweghị ntụle mkpụrụ maka ihe ọkụkụ a ugbu a.',
  fmExpectedYield: 'Ntụle mkpụrụ',
  fmHarvestWindow: 'Oge iwe ubi',
  fmAreaChartTitle: 'Ala a kụrụ ihe (hekta)',
  fmSumTotalArea: 'Mkpokọta ala',
  fmSumSectors: 'Ngalaba',
  fmSumCrops: 'Ihe ọkụkụ',
  fmSumAttention: 'Chọrọ nlebara anya',
  fmSumNextHarvest: 'Iwe ubi na-esote',
  fmSumTreatments: 'Ọgwụgwọ oge a',
  fmSumSpent: 'Ego e mefuru',
  fmSumEarned: 'Ego e nwetara',
  fmShareSummary: 'Kesaa nchịkọta na WhatsApp',
  fmCopySummary: 'Detuo nchịkọta',
  fmSummaryCopied: 'E detuola nchịkọta.',
  fmOwnSectorsUsed: 'Nwalee efu: {used} n’ime 1',
  fmRestingCropHint: 'Hapụ ya efu ma ọ bụrụ na ala na-ezu ike',
  // My Profile, Settings, PWA, Backup, Help, About, Privacy
  prBack: 'Azụ',
  prTitleBefore: 'Profaịlụ ',
  prTitleHighlight: 'm',
  prRoleTeamMember: 'Onye otu ugbo',
  prLgaLabel: 'LGA',
  prEditBtn: 'Dezie',
  prRowLanguage: 'Asụsụ',
  prRowTextSize: 'Ogo ederede',
  prRowVoice: 'Gee ntị na olu',
  prRowPlan: 'Atụmatụ m',
  prRowLimits: 'Ókè m',
  prRowTeam: 'Mbanye otu',
  prRowInstall: 'Tinye BEE na ekwentị',
  prRowBackup: 'Nchekwa na mweghachi',
  prRowHelp: 'Enyemaka na nchekwa',
  prRowAbout: 'Banyere BEE',
  prRowSignOut: 'Pụọ',
  prLangHint: 'Ọ na-agbanwe ngwa ahụ niile ozugbo ma cheta nhọrọ gị.',
  prTextNormal: 'Nkịtị',
  prTextLarge: 'Nnukwu',
  prTextXLarge: 'Nnukwu karịa',
  prHighContrast: 'Ọdịiche dị elu',
  prHighContrastHint: 'Na-eme ka ederede gbaa ọchịchịrị na ahịrị doo anya.',
  prReduceMotion: 'Belata mmegharị',
  prReduceMotionHint: 'Na-akwụsị mmegharị na mgbanwe ihuenyo.',
  prVoiceLabel: 'Olu',
  prVoiceAuto: 'Olu ekwentị nkịtị',
  prVoiceSpeed: 'Ọsọ',
  prSpeedSlow: 'Nwayọọ',
  prSpeedNormal: 'Nkịtị',
  prSpeedFast: 'Ngwa ngwa',
  prVoiceTestBtn: 'Nwalee olu',
  prVoiceTestSentence: 'Nnọọ. Onye inyeaka ugbo gị BEE dị njikere ịgụrụ gị akwụkwọ.',
  prVoiceNoMatch: 'Ekwentị a enweghị olu maka asụsụ a ugbu a. Ejiri olu ekwentị nkịtị.',
  prVoiceUnsupported: 'Ihe nchọgharị a enweghị ike ịgụ olu na ekwentị a.',
  prPlanFreeTitle: 'Atụmatụ efu',
  prPlanFreeDesc: 'Nyocha, ndekọ na ahịa gị na-arụ ọrụ na ekwentị a.',
  prPlanProTitle: 'PRO (na-abịa n’oge na-adịghị anya)',
  prPlanProB1: 'Nyocha na ndekọ enweghị ókè',
  prPlanProB2: 'Maapụ ugbo',
  prPlanProB3: 'Karịa otu ugbo',
  prPlanProB4: 'Mbanye otu',
  prProNotifyBtn: 'Gwa m mgbe PRO dị njikere',
  prProNotifySaved: 'Echekwara ya na ekwentị a. Anyị edekọla mmasị gị na PRO ({date}).',
  prLimitsScansTitle: 'Nyocha izu a',
  prLimitsScansReset: 'Ọ na-amalite ọzọ na Mọnde 12:00 am WAT',
  prLimitsCropTitle: 'Ndekọ ihe ọkụkụ agbakwunyere',
  prLimitsFarmTitle: 'Ndekọ ugbo agbakwunyere',
  prLimitsUsedOf: '{used} n’ime {limit} ejirila',
  prLimitsFreeNote: 'Olu, ahịa, mbupụ data, kọdeks na akụkọ ihe mere eme bụ efu.',
  prTestSwitchLabel: 'Gosi ntọgharị ókè ule',
  prTestOnlyBadge: 'Maka ule naanị',
  prResetTestLimitsBtn: 'Tọgharịa ókè ule',
  prResetTestLimitsDone: 'Etọgharịala ókè ule na 0 na ekwentị a.',
  prTeamOwnerHint: 'Tinye ndị njikwa, ndị ọrụ ma ọ bụ ndị nlele ma họrọ ihe ha ga-ahụ.',
  prTeamOpenBtn: 'Mepee otu m',
  prTeamGuestHint: 'Mepụta akaụntụ onye ọrụ ugbo efu ka ị tinye ndị otu.',
  prTeamMemberHint: 'Ị banyere dị ka onye otu. Naanị onye nwe ugbo nwere ike ijikwa otu.',
  prStatusOnline: 'N’ịntanetị',
  prStatusOffline: 'Enweghị ịntanetị',
  prOfflineNotice: 'Ị nọghị n’ịntanetị. Nyocha na olu chọrọ ịntanetị. Ndekọ, kọdeks na akụkọ gị ka na-arụ ọrụ.',
  prLastUpdated: 'Emelitere ikpeazụ',
  prUpdateAvailable: 'Mmelite dị. Melite ihuenyo',
  prRefreshBtn: 'Melite',
  prInstallBtn: 'Tinye BEE',
  prInstalledText: 'Etinyela BEE na ekwentị',
  prInstallIosTitle: 'Tinye na iPhone ma ọ bụ iPad',
  prInstallIosStep1: 'Pịa Share na ala Safari.',
  prInstallIosStep2: 'Pịa Add to Home Screen.',
  prInstallUnsupported: 'Ihe nchọgharị a enweghị ike itinye BEE na-akpaghị aka. Mepee na Chrome (Android) ma ọ bụ Safari (iPhone).',
  prBackupWarn: 'Echekwara data gị na ekwentị a. Ọ bụrụ na ekwentị efuo ma ọ bụ ihichapụ ihe nchọgharị, ọ nwere ike ifu. Na-echekwa oge niile.',
  prBackupBtn: 'Chekwaa data m',
  prBackupDone: 'Ebudatala faịlụ nchekwa. Debe ya n’ebe dị mma.',
  prRestoreBtn: 'Weghachite site na nchekwa',
  prRestoreSummaryTitle: 'Dochie data site na nchekwa a?',
  prRestoreSummaryBody: 'Echekwara na {date}. Ndekọ ugbo: {farm}, Onye zụrụ: {buyer}, Nyocha: {scans}, Ihe ọkụkụ: {crops}, Ngalaba maapụ: {sectors}. PIN gị adịghị na faịlụ a.',
  prRestoreConfirmBtn: 'Ee, weghachite',
  prRestoreDone: 'Eweghachila nchekwa na ekwentị a.',
  prRestoreError: 'Enweghị ike ịgụ faịlụ ahụ. Họrọ faịlụ nchekwa BEE ziri ezi.',
  prDeleteDataTitle: 'Hichapụ data m',
  prDeleteDataBtn: 'Hichapụ data m',
  prDeleteStep1Body: 'Nke a ga-ehichapụ akaụntụ, nyocha, ndekọ ihe ọkụkụ, ndekọ ugbo, maapụ na ihe ahịa gị kpamkpam na ekwentị a.',
  prDeleteStep2Prompt: 'Pịnye DELETE iji kwado ihichapụ data gị niile.',
  prDeleteWord: 'DELETE',
  prDeleteConfirmFinal: 'Hichapụ ihe niile',
  prHelpTitle: 'Otu esi eji BEE',
  prHelpListen: 'Gee ntị',
  prHelpScanTitle: 'Ịnyocha ihe ọkụkụ',
  prHelpScanBody: 'Mepee Nyocha, see foto doro anya nke otu akwụkwọ nri n’ìhè, ma chere nsonaazụ. Ọ chọrọ ịntanetị.',
  prHelpMixTitle: 'Ịgwakọta n’enweghị nsogbu',
  prHelpMixBody: 'Mepee Ngwakọta na oke, tinye ogo ugbo na ntuziaka ngwaahịa, ma yiri uwe nchebe.',
  prHelpRecordsTitle: 'Idebe ndekọ',
  prHelpRecordsBody: 'Chekwaa ọrụ ugbo, ọgwụgwọ, ego na ire ere na Ndekọ ihe ọkụkụ na ugbo. Ọ na-arụ ọrụ n’enweghị ịntanetị.',
  prHelpMarketTitle: 'Ire ihe ubi',
  prHelpMarketBody: 'Tinye ihe ubi gị na Ree ihe ubi m, lee ntuziaka ọnụ ahịa na nchekwa, ma jikwaa iwu ndị zụrụ.',
  prSafetyTitle: 'Ncheta nchekwa',
  prSafetyBody: 'Ntụmatụ AI ka ọ bụ. Soro ntuziaka dị na ngwaahịa, yiri uwe nchebe, wepụ ụmụaka na anụmanụ, ma jụọ onye ọrụ ugbo gọọmentị maka okwu siri ike.',
  prAboutVersion: 'Ụdị',
  prAboutTagline: 'Tụọ aka. Nyochaa. Gwọọ. Ree.',
  prAboutDraftNote: 'Ọdịnaya ọgwụgwọ na kọdeks bụ akwụkwọ nwa oge ndị ọkachamara ugbo ga-enyocha.',
  prAboutPrivacySummary: 'Profaịlụ na ndekọ gị dị na ekwentị a. Ọ dịghị ihe na-apụ na ekwentị ma e wezụga foto nyocha na ajụjụ olu iji nweta azịza.',
  prAboutPrivacyLink: 'Gụọ peeji Nzuzo',
  prAboutContactLabel: 'Kọntaktị nkwado',
  prAboutContactValue: 'Ebe kọntaktị — a ga-etinye email tupu ewepụta ya.',
  prPrivacyTitleBefore: 'Peeji ',
  prPrivacyTitleHighlight: 'nzuzo',
  prPrivacyDraftBadge: 'Draft: lelee ya tupu ewepụta ya.',
  prPrivacyCollectTitle: 'Ihe anyị na-anakọta',
  prPrivacyCollectBody: 'Aha gị, nọmba ekwentị, steeti, LGA, ndekọ ugbo na ihe ọkụkụ, ngwa ahịa, na foto akwụkwọ ị họọrọ inyocha.',
  prPrivacyWhyTitle: 'Ihe kpatara anyị ji eji ya',
  prPrivacyWhyBody: 'Iji hazie akụkọ ugbo gị, gosi ntuziaka ngwakọta na nchekwa, ma zaa ajụjụ nyocha ma ọ bụ olu.',
  prPrivacyWhereTitle: 'Ebe echekwara ya',
  prPrivacyWhereBody: 'Akaụntụ, ndekọ na ntọala gị dị na ekwentị a. Naanị foto nyocha na ajụjụ olu ka ezigara obere oge iji nweta azịza.',
  prPrivacyDeleteTitle: 'Otu esi ehichapụ ya',
  prPrivacyDeleteBody: 'Gaa na Profaịlụ m, mepee Nchekwa na mweghachi, ma pịa Hichapụ data m.',
  prPrivacyNdpaTitle: 'Iwu Nchekwa Data Naịjirịa (NDPA)',
  prPrivacyNdpaBody: 'Ezubere ngwa a ka ọ soro ụkpụrụ NDPA: obere data, ebumnuche doro anya, njikwa na ekwentị gị na ihichapụ dị mfe.',
  prSignOutTitle: 'Pụọ?',
  prSignOutBody: 'Data gị ga-anọ n’enweghị nsogbu na ekwentị a. Ị nwere ike ịbanye ọzọ na nọmba ekwentị na PIN gị.',
  prDone: 'Emechala',
  imgHeroFarmer: 'Onye ọrụ ugbo na-amụmụ ọnụ ọchị n’ubi ọka na akpụ n’ụtụtụ',
  imgScanCrop: 'Onye ọrụ ugbo ji ekwentị ese foto akwụkwọ osisi',
  imgMixQuantity: 'Mmiri ịgba mmiri, iko atụ na uwe aka n’elu tebụl osisi',
  imgMarketProduce: 'Nkata tomato, ọka, ji, agwa na ose ọhụrụ',
  imgFarmField: 'Ahịrị akpụ na ọka na-acha akwụkwọ ndụ n’ụtụtụ',
  imgCropRecord: 'Onye ọrụ ugbo na-ede ihe n’akwụkwọ n’akụkụ tomato na ose',
  imgCropMaize: 'Ọka ọhụrụ n’ime nkata',
  imgCropTubers: 'Ji na akpụ ọhụrụ n’elu ute',
  imgSampleMaize: 'Foto akwụkwọ ọka n’ebe dị nso',
  imgSampleTomato: 'Foto akwụkwọ tomato n’ebe dị nso',
  imgSampleCocoa: 'Akwụkwọ koko na-acha akwụkwọ ndụ',
  imgStepPhoto: 'Ise foto akwụkwọ osisi na ekwentị',
  imgStepAnswer: 'Ịtụ mmiri na ọgwụ n’elu tebụl',
  imgStepSell: 'Ihe ọkụkụ ọhụrụ dị njikere maka ahịa',
  shCategoriesTitle: 'Ụdị ngwa ahịa',
  shAllCategories: 'Niile',
};

const ha: Translations = {
  appName: 'BEE',
  tagline: 'Bayanin gona da kasuwa mai sauƙi don Najeriya',
  welcomeLine: 'Shiga ko ƙirƙiri asusu don kiyaye bayananka lafiya a wannan waya',
  welcomePhotoCaption: 'An yi shi don amfanin yau da kullum a gona da kasuwa — yana aiki a wannan waya.',
  heroPart1: 'Nuna. ',
  heroHighlight: 'Bincika.',
  heroPart2: ' Magance. Siyar.',
  heroSubtitle: 'Likitan amfanin gona a aljihun kowane manomin Najeriya.',
  whatBeeBefore: 'Abin da ',
  whatBeeAfter: ' ke yi',
  featScanTitle: 'Bincika amfanin gonata',
  featScanDesc: 'Ɗauki hoton ganye don gano cuta, kwari, ko ƙarancin abinci.',
  featMixTitle: 'Haɗawa da adadi',
  featMixDesc: 'Gano adadin magani ko taki da za ka haɗa lafiya.',
  featSellTitle: 'Siyar da girbina',
  featSellDesc: 'Jera amfanin gonarka kuma ka sami masu saye.',
  whyTitle: 'Dalilin da manoma ke amfani da shi',
  whyPoint1: 'Kyauta ga ƙananan manoma',
  whyPoint2: 'Turanci, Yarabanci, Igbo da Hausa',
  whyPoint3: 'Bayananka suna zama a wayarka',
  howTitle: 'Yadda yake aiki',
  step1Label: 'Bincika',
  step2Label: 'Magance',
  step3Label: 'Siyar',
  footerSafetyNote:
    'Ƙiyasin AI. Bi lakabin samfurin, sanya kayan kariya, kiyaye yara da dabbobi nesa, kuma tabbatar da manyan matsaloli tare da jami’in gona.',
  brandSubtitle: 'Botanical Edge Engine',
  greetMorning: 'Barka da safiya',
  greetAfternoon: 'Barka da rana',
  greetEvening: 'Barka da yamma',
  greetNight: 'Sannu',
  greetQuestion: 'Me kake son yi yau?',
  homeMotto: 'Nuna. Bincika. Magance. Siyar.',
  featureHeadingBefore: 'Me kake son ',
  featureHeadingHighlight: 'yi',
  featureHeadingAfter: '?',
  editShortcuts: 'Gyara gajerun hanyoyina',
  shortcutsHint: 'Danna kati don farawa. Za ka iya canza gajerun hanyoyinka a kowane lokaci.',
  shortcutsTitle: 'Gyara gajerun hanyoyina',
  shortcutsSubtitle: 'Zaɓi katunan da kake son gani a shafin Gida. Waɗanda ba a zaɓa ba suna cikin menu da Ƙari.',
  shortcutsSaved: 'An ajiye gajerun hanyoyinka a wannan waya.',
  shortcutsReset: 'Nuna duka',
  proLabel: 'PRO',
  proPreviewNote: 'Samfotin taswirar gona — fasalin PRO yana nan tafe. Duba gonakinka, sassa, da ma’aikata a wuri ɗaya.',
  comingSoonTitle: 'Yana nan tafe',
  comingSoonBody: 'Wannan shafi yana nan tafe',
  backToHome: 'Koma Gida',
  menuTitle: 'Menu',
  menuLanguage: 'Harshe',
  menuTextSize: 'Girman rubutu',
  navScan: 'Bincika',
  navSell: 'Siyar',
  navMore: 'Ƙari',
  quickStatusTitle: 'Matsayi na gaggawa',
  scansLeftLabel: 'Bincike da ya rage wannan mako',
  scansLeftValue: '150 cikin 150',
  scansResetNote: 'Yana sake farawa ranar Litinin',
  cropsRecordedLabel: 'Amfanin gona da aka rubuta',
  openBuyRequestsLabel: 'Buƙatun saye masu buɗe',
  ordersInProgressLabel: 'Oda da ke kan hanya',
  recentScansTitle: 'Binciken kwanan nan',
  noScansYet: 'Babu bincike tukuna. Bincika ganyenka na farko.',
  howStep1Desc: 'Ɗauki hoton ganye mai matsala a fili.',
  howStep2Desc: 'Bi matakan haɗawa da kulawa masu sauƙi.',
  howStep3Desc: 'Jera girbinka kuma ka sami masu saye.',
  cropsKnowTitle: 'Amfanin gona da BEE ta sani',
  swipeHint: 'Gungura don ganin ƙari',
  photoPlaceholderLabel: 'Wurin hoto',
  scrollLeftLabel: 'Matsa hagu',
  scrollRightLabel: 'Matsa dama',
  openMenuLabel: 'Buɗe menu',
  closeMenuLabel: 'Rufe menu',
  featHistoryTitle: 'Tarihin bincike da Bio-Log',
  featHistoryDesc: 'Duba binciken ganye na baya da tarihin gonarka.',
  featCropRecTitle: 'Bayanin amfanin gona',
  featCropRecDesc: 'Kiyaye yadda aka shuka kowane amfanin gona da abin da aka yi amfani da shi.',
  featFarmRecTitle: 'Bayanan gona',
  featFarmRecDesc: 'Kiyaye tarihin duk gonarka a wuri ɗaya.',
  featVoiceTitle: 'Tambayi BEE da murya',
  featVoiceDesc: 'Faɗi tambayarka kuma ka saurari amsar.',
  featCodexTitle: 'Littafin matsalolin gona',
  featCodexDesc: 'Duba matsalolin amfanin gona. Yana aiki ba tare da intanet ba.',
  featMapTitle: 'Taswirar gona',
  featMapDesc: 'Duba gonakinka, sassa, da ma’aikata a wuri ɗaya.',
  buyerBrowseTitle: 'Duba girbi',
  buyerBrowseDesc: 'Duba amfanin gona da ake siyarwa kusa da kai.',
  buyerPostTitle: 'Saka buƙatar saye',
  buyerPostDesc: 'Sanar da manoma amfanin gona da adadin da kake buƙata.',
  buyerRequestsTitle: 'Buƙatun sayena',
  buyerRequestsDesc: 'Duba kuma ka sabunta buƙatun sayenka.',
  buyerOrdersTitle: 'Ododina',
  buyerOrdersDesc: 'Bi ododinka da bayanan isar da kaya.',
  buyerProfileDesc: 'Duba bayananka, matsayi, da ajiyar bayanai.',
  cropMaize: 'Masara',
  cropCassava: 'Rogo',
  cropTomato: 'Tumatir',
  cropPepper: 'Barkono',
  cropYam: 'Doya',
  cropRice: 'Shinkafa',
  scanPageBefore: 'Bincika ',
  scanPageHighlight: 'amfanin gona',
  scanCounterText: 'Bincike kyauta {remaining} cikin {limit} sun rage wannan mako',
  scanLowReminder: 'Kana da bincike kyauta {remaining} da suka rage wannan mako. Suna sake farawa ranar Litinin.',
  scanCriticalReminder: 'Bincike kyauta {remaining} kawai ya rage kafin Litinin.',
  scanLimitTitle: 'Bincike kyauta na mako ya ƙare',
  scanLimitBody: 'Ka yi amfani da bincikenka kyauta na wannan mako. Za su dawo ranar Litinin.',
  learnAboutPro: 'Koyi game da PRO',
  scanCropLabel: 'Amfanin gona',
  scanCropAuto: 'Auto (gano amfanin gonan don ni)',
  scanCropCocoa: 'Koko',
  scanCropPlantain: 'Ayaba mai girma',
  scanCropOther: 'Wani',
  scanSectorLabel: 'Sector ID',
  scanPhotoPlaceholder: 'Hotonka zai bayyana a nan',
  btnLiveCamera: 'Binciken Kyamara Kai Tsaye',
  btnUploadPhoto: 'Loda Hoto',
  btnTestScan: 'Gwajin bincike (ganyen samfuri)',
  btnScanThisPhoto: 'Bincika wannan hoto',
  btnChooseAnother: 'Zaɓi wani hoto',
  tipsTitle: 'Don samun hoto mai kyau',
  tip1: 'Riƙe wayar tsaye cikin hasken rana mai kyau',
  tip2: 'Cika allo da ganye guda ɗaya',
  tip3: 'Guji inuwa da girgiza',
  trySampleTitle: 'Gwada samfuri',
  demoSampleLabel: 'SAMFURIN GWAJI',
  sampleMaizeTitle: 'Masara',
  sampleMaizeSub: 'Ƙarancin nitrogen',
  sampleTomatoTitle: 'Tumatir',
  sampleTomatoSub: 'Early blight',
  sampleCocoaTitle: 'Koko',
  sampleCocoaSub: 'Ganye mai lafiya',
  loadingMsg1: 'Ina duba ganyenka...',
  loadingMsg2: 'Ina bincika matsaloli...',
  loadingMsg3: 'Ina shirya amsarka...',
  scanTimeoutMsg: 'Wannan yana ɗaukar lokaci. Duba intanet ɗinka ka sake gwadawa.',
  cameraModalTitle: 'Kyamara',
  cameraCaptureBtn: 'Ɗauki hoto',
  cameraAskPerm: 'Ba da izinin kyamara don ɗaukar ganye ɗaya cikin hasken rana.',
  errCameraDenied: 'BEE tana buƙatar kyamararka. Ba ta izini a saitunan browser ɗinka, ko danna Loda Hoto.',
  errNoNetwork: 'Babu intanet. Hotonka bai ɓace ba. Sake gwadawa idan kana kan layi.',
  errPhotoTooLarge: 'Wannan hoto ya yi girma sosai. Gwada ƙaramin hoto.',
  errPhotoDecode: 'Ba a iya karanta hoton ba. Zaɓi JPEG ko PNG.',
  errMissingApiKey: 'Ba a saita GEMINI_API_KEY a uwar garke ba.',
  errBadResponse: 'Ba a iya karanta amsar daga uwar garke ba. Sake gwadawa.',
  errServerError: 'Uwar garke ta sami matsala wajen bincika hoton. Sake gwadawa.',
  errRateLimit: 'An yi bincike da yawa yanzu. Jira kaɗan ka sake gwadawa.',
  errPreviewNoApi: 'Wannan samfoti ba zai iya gudanar da /api/scan ba. Tura zuwa Vercel tare da GEMINI_API_KEY, ko yi amfani da Gwajin bincike a ƙasa.',
  resultStatusHealthy: 'Lafiya',
  resultStatusCheck: 'Duba wannan',
  resultStatusProblem: 'Matsala',
  resultStatusUnclear: 'Ba a gani sosai ba',
  resultConfidenceLabel: 'Tabbaci',
  confidenceLow: 'Ƙasa',
  confidenceMedium: 'Matsakaici',
  confidenceHigh: 'Babba',
  resultWhatISee: 'Abin da nake gani',
  resultLikelyCause: 'Abin da zai iya jawowa',
  resultWhatToDo: 'Abin da za ka yi',
  resultGrowthStage: 'Matakin girma',
  resultSectorLabel: 'Sashi',
  resultUnclearTitle: 'Da fatan za a ɗauki hoto mai haske',
  resultUnclearBody: 'Ba mu iya ganin ganyen shuka sosai a wannan hoto ba. Bi shawarwarin da ke ƙasa ka sake gwadawa.',
  btnScanAnother: 'Bincika wani',
  btnListen: 'Saurara',
  btnStopListening: 'Tsaya',
  speechNotSupported: 'Karantawa da murya ba ta aiki a wannan browser.',
  btnPauseListening: 'Dakata',
  btnResumeListening: 'Ci gaba',
  btnReplayListening: 'Sake kunnawa',
  resMissingDetails: 'Wasu bayanai sun ɓace. Sake gwadawa.',
  resHowSureTitle: 'Yadda BEE ta tabbata',
  resOtherCausesTitle: 'Sauran abubuwan da za su iya haifarwa',
  resSoilTestNote: 'Yi gwajin ƙasa ko tuntuɓi jami’in gona.',
  resGeneralAdviceTitle: 'Ƙarin kulawa',
  resTreatmentTitle: 'Magani da kulawa',
  remedyTypeFertilizer: 'Taki',
  remedyTypeFungicide: 'Maganin fungus',
  remedyTypeInsecticide: 'Maganin kwari',
  remedyTypeOrganic: 'Na halitta',
  remedyTypeCultural: 'Hanyar noma',
  applyBroadcast: 'Watsawa',
  applySideDress: 'Sakawa a gefen shuka',
  applyRing: 'Zaga gindin shuka',
  applyFoliar: 'Feshi a ganye',
  applySpray: 'Feshi',
  applyOther: 'Wata hanya',
  resExampleProducts: 'Misalan samfura',
  resHowToApply: 'Yadda ake amfani da shi',
  resWhenToApply: 'Yaushe',
  resTypicalAmount: 'Adadin da aka saba',
  resCheckLabelExact: 'Duba lakabin samfurin don ainihin adadi.',
  resEstimatedCost: 'Kiyasin farashi',
  resCostEstimateNote: 'kiyasi, farashi yana bambanta a kasuwa',
  resOrganicOption: 'Zaɓi mai araha ko na halitta',
  resWhereToGet: 'Inda ake samu: shagon agro-dealer mai lasisi ko ofishin ADP',
  resNafdacConfirm: 'Tabbatar da rijistar NAFDAC kafin saye.',
  resHowMuchBtn: 'Nawa zan yi amfani da shi?',
  resSafetyTitle: 'Sanarwar tsaro',
  resSafetyWaitingPeriod: 'Kada a girbe har sai lokacin jira da ke kan lakabin samfurin ya cika.',
  resHelpfulTitle: 'Wannan ya taimaka?',
  resHelpfulYes: 'Eh, yayi daidai',
  resHelpfulNo: 'A’a, akwai kuskure',
  resHelpfulThanks: 'Mun gode. An ajiye ra’ayinka a wannan waya.',
  resFeedbackReasonLabel: 'Me ya yi kuskure?',
  resReasonWrongCrop: 'Ba wannan amfanin gona ba',
  resReasonWrongProblem: 'Ba wannan matsalar ba',
  resReasonUnsafeAdvice: 'Shawarar da ba ta da tsaro',
  resReasonOther: 'Wani abu',
  resFeedbackNoteLabel: 'Ƙarin bayani (ba dole ba)',
  resFeedbackSubmit: 'Ajiye rahoto',
  resFeedbackSaved: 'An ajiye rahoton a wannan waya.',
  resReportBadTranslation: 'Kai ƙarar mummunar fassara',
  resTranslationReported: 'An ajiye rahoton fassara a wannan waya.',
  resActionsTitle: 'Sauran matakai',
  resRescanBtn: 'Sake bincika wannan gona nan gaba',
  resRescanTitle: 'Saita tunatarwar sake bincike',
  resRescanDateLabel: 'Ranar tunatarwa',
  resRescanSave: 'Ajiye tunatarwa',
  resRescanSaved: 'An ajiye tunatarwa. Bincike na gaba zai haɗu da wannan sakamako.',
  resRescanBadge: 'Tunatarwar bincike',
  resMarkTreatedBtn: 'Alama an yi magani',
  resTreatedTitle: 'Yi alamar cewa an yi wa wannan gona magani',
  resTreatedDateLabel: 'Ranar yin magani',
  resTreatedNotesLabel: 'Bayani (ba dole ba)',
  resTreatedSave: 'Ajiye maganin',
  resTreatedSaved: 'An ajiye cewa an yi magani.',
  resTreatedBadge: 'An yi magani',
  resSaveCropRecordBtn: 'Ajiye a bayanan amfanin gona',
  resShareBtn: 'Raba',
  resShareCopied: 'An kwafi taƙaitaccen bayani don rabawa.',
  resShareFailed: 'Ba a iya rabawa a wannan waya ba.',
  resHealthyTitle: 'Amfanin gonarka yana da lafiya',
  resHealthyBody: 'Ba a ga cuta, kwari, ko ƙarancin abinci a wannan hoto ba. Ci gaba da duba gonarka akai-akai.',
  resPreventionTipsTitle: 'Shawarwarin rigakafi',
  resUnclearTipDaylight: 'Hasken rana mai kyau',
  resUnclearTipOneLeaf: 'Ganye ɗaya ya cika allo',
  resUnclearTipNoShadow: 'Babu inuwa',
  resUnclearTipSteady: 'Riƙe waya a tsaye',
  resAttachedScanTitle: 'Binciken da aka haɗa',
  resLinkedFromLabel: 'Ya haɗu da binciken baya',
  resDateLabel: 'Rana',
  resSpeechSafetyPrefix: 'Gargaɗin tsaro da farko.',
  resSpeechAmountPrefix: 'Adadin da aka saba.',
  mixTitleBefore: 'Haɗawa da ',
  mixTitleHighlight: 'adadi',
  mixSubtitle: 'Gano nawa magani ko taki za a haɗa cikin tsaro.',
  mixNoActiveScanTitle: 'Babu bincike tukuna',
  mixNoActiveScanBody: 'Bincika ganye da farko don ɗauko maganinsa, ko rubuta samfurin da adadin lakabi a ƙasa.',
  mixOpenCodexBtn: 'Buɗe Littafin Matsalolin Amfanin Gona',
  mixOrPickByHand: 'Ko zaɓi magani da hannu',
  mixCategoryLabel: 'Me kake haɗawa?',
  mixFertilizerBtn: 'Taki',
  mixSprayBtn: 'Maganin feshi',
  mixSelectRemedyLabel: 'Zaɓi magani daga bincikenka',
  mixProductNameLabel: 'Sunan samfurin',
  mixProductNamePlaceholder: 'Misali: Urea, NPK 20-10-10, Mancozeb',
  mixFarmSizeLabel: 'Girman gona',
  mixFarmUnitLabel: 'Naúrar awo',
  mixUnitPlants: 'Shuke-shuke',
  mixUnitSqm: 'Mita murabba’i (m²)',
  mixUnitHectares: 'Hekta (ha)',
  mixPlantsPerHaLabel: 'Shuke-shuke a kowace hekta',
  mixGrowthStageLabel: 'Matakin girma',
  mixLabelRateLabel: 'Adadin lakabin samfurin',
  mixRateUnitLabel: 'Naúrar adadi',
  mixRateGPerPlant: 'Gram ga kowace shuka',
  mixRateKgPerHa: 'Kilo ga kowace hekta',
  mixRateMlPer15L: 'Mililita ga tankin lita 15',
  mixRateGPer15L: 'Gram ga tankin lita 15',
  mixRateMlPerL: 'Mililita ga kowace lita',
  mixRateGPerL: 'Gram ga kowace lita',
  mixRateLPerHa: 'Lita ga kowace hekta',
  mixScanRangeHint: 'Adadin daga bincike',
  mixUseLowBtn: 'Yi amfani da ƙarami',
  mixUseMidBtn: 'Yi amfani da tsakiya',
  mixUseHighBtn: 'Yi amfani da babba',
  mixKnapsackLabel: 'Girman tankin feshi (lita)',
  mixSprayModeLabel: 'Ta yaya ka san ruwan feshin?',
  mixModeLitresHa: 'Lita ga kowace hekta',
  mixModeTanksPlot: 'Tankuna ga wannan gona',
  mixSprayLHaLabel: 'Litar ruwan feshi ga hekta',
  mixTanksPlotLabel: 'Adadin tankuna ga wannan gona',
  mixShopPriceLabel: 'Farashin shago (₦, ba dole ba)',
  mixShopPackFertLabel: 'Girman buhu (kg)',
  mixShopPackSprayLabel: 'Girman kwalba ko fakiti (ml ko g)',
  mixOptionalPriceHint: 'Rubuta farashin shagon kayan gona don ganin ainihin kuɗi.',
  mixWaitingDaysLabel: 'Lokacin jira kafin girbi (kwanaki daga lakabi)',
  mixWaitingDaysHint: 'Bar shi babu komai idan ba ya kan lakabi. Ba za mu yi hasashe ba.',
  mixCalculateBtn: 'Lissafa cikin tsaro',
  mixCalculateAgainBtn: 'Sake lissafawa',
  mixResultTitle: 'Adadin haɗawa',
  mixAmountPerPlant: 'Adadi ga kowace shuka',
  mixAmountPerHa: 'Adadi ga kowace hekta',
  mixTotalForFarm: 'Jimilla ga wannan gona',
  mixBags50kg: 'Buhunan 50 kg',
  mixProductPerTank: 'Magani ga kowane tanki',
  mixTanksNeeded: 'Adadin tankuna da ake buƙata',
  mixTotalSprayVol: 'Jimillar ruwan feshi',
  mixTotalProduct: 'Jimillar magani da ake buƙata',
  mixLocalMeasuresTitle: 'Kayan awo na gida',
  mixBottleCapLabel: 'Murfin kwalba (kimanin)',
  mixMilkTinLabel: 'Gwangwanin madara (kimanin)',
  mixProperMeasureNote: 'Yi amfani da abin awo mai kyau don sinadarai.',
  mixExactCostLabel: 'Ainihin farashi',
  mixEstCostLabel: 'Kiyasin farashi',
  mixWaitHarvestLine: 'Kada a girbe kafin {date}.',
  mixShowWorkingBtn: 'Nuna yadda aka lissafa',
  mixHideWorkingBtn: 'Ɓoye lissafin',
  mixWorkingTitle: 'Lissafi mataki-mataki',
  mixSaveCalcBtn: 'Ajiye wannan lissafi',
  mixSavedToast: 'An ajiye lissafin a wannan waya.',
  mixLargeWarnTitle: 'Waɗannan lambobi sun yi girma sosai',
  mixLargeWarnBody: 'Sake duba girman gona, naúrar awo, da lakabin samfurin kafin haɗawa.',
  mixErrRequired: 'Rubuta lamba.',
  mixErrPositive: 'Lamba ta fi sifili.',
  mixErrTooLarge: 'Lamba ta yi girma sosai. Duba naúrar awo.',
  mixErrMissingRate: 'Rubuta adadi daga lakabin samfurin.',
  mixSpeechRepeatHint: 'Ina maimaita adadin.',
  histTitleBefore: 'Tarihin bincike da ',
  histTitleHighlight: 'Bio-Log',
  histSubtitle: 'Duba binciken ganye na baya, bayanan warkewa, da tarihin gona.',
  histTotalScans: 'Jimillar bincike',
  histActiveProblems: 'Matsalolin da ke akwai',
  histRecovered: 'Sun warke',
  histRecoveryRateTitle: 'Ƙimar warkewa',
  histRecoveryRateDesc: '{recovered} cikin {treated} matsalolin da aka yi magani sun warke',
  histNoTreatedYet: 'Babu matsalar da aka yi magani tukuna.',
  histEmptyTitle: 'Babu bincike tukuna. Bincika ganyenka na farko.',
  histNoMatches: 'Babu binciken da ya dace da bincikenka.',
  histSearchLabel: 'Nema ta amfanin gona ko matsala',
  histSearchPlaceholder: 'Misali: masara, blight',
  histFilterCrop: 'Amfanin gona',
  histFilterSector: 'Sashe (Sector)',
  histFilterStatus: 'Matsayi',
  histFilterFrom: 'Daga rana',
  histFilterTo: 'Zuwa rana',
  histAllCrops: 'Duk amfanin gona',
  histAllSectors: 'Duk sassa',
  histAllStatuses: 'Duk matsayi',
  histClearFilters: 'Share tacewa',
  histStatusProblem: 'Matsala',
  histStatusTreated: 'An yi magani',
  histStatusImproving: 'Yana gyaruwa',
  histStatusNotImproving: 'Ba ya gyaruwa',
  histStatusRecovered: 'Ya warke',
  histStatusHealthy: 'Lafiya',
  histStatusUnclear: 'Ba a fahimta ba',
  histViewList: 'Duk bincike',
  histViewSector: 'Ta sashe',
  histSectorCountScans: 'Bincike {count}',
  histRescanToCheck: 'Sake bincike don dubawa',
  histOpenResult: 'Buɗe sakamako',
  histTreatedProductLabel: 'Samfurin da aka yi amfani',
  histTreatedAmountLabel: 'Adadin da aka yi amfani',
  histBeforeAfterTitle: 'Kafin da bayan',
  histBeforeLabel: 'Kafin',
  histAfterLabel: 'Bayan',
  histChooseOutcome: 'Yaya amfanin gonar yake yanzu?',
  histOutcomeSaved: 'An sabunta matsayin warkewa.',
  histExportBtn: 'Fitar da tarihina',
  histExportDone: 'An sauke fayil ɗin CSV na tarihi.',
  histDeleteBtn: 'Goge bincike',
  histDeleteTitle: 'Goge wannan binciken?',
  histDeleteBody: 'Wannan zai cire binciken da hotonsa daga wannan waya.',
  histDeletedToast: 'An goge binciken.',
  histFreeNote: 'Babu iyaka a kan tarihi. Duba, nema, da fitarwa kyauta ne koyaushe.',
  btnCreateAccount: 'Ƙirƙiri asusu',
  btnSignIn: 'Shiga',
  btnContinueGuest: 'Ci gaba ba tare da asusu ba',
  back: 'Koma',
  cancel: 'Soke',
  save: 'Ajiye canje-canje',
  close: 'Rufe',
  done: 'An gama',
  deleteLabel: 'Goge',
  edit: 'Gyara',
  show: 'Nuna',
  hide: 'Ɓoye',
  optional: 'Zaɓi',
  yes: 'Eh',
  no: 'A’a',
  or: 'ko',
  filterAll: 'Duka',
  navHome: 'Gida',
  navRecords: 'Bayanai',
  navProfile: 'Bayanan ni',

  createTitle: 'Ƙirƙiri asusu',
  createSubtitle: 'Saita bayananka a wannan waya cikin ƙasa da minti ɗaya.',
  rolePrompt: 'Wane ne kai?',
  roleFarmer: 'Ni Manomi ne',
  roleBuyer: 'Ni Mai saye ne',
  fieldFullName: 'Cikakken suna',
  fieldFullNamePlaceholder: 'misali Amina Bello',
  fieldPhone: 'Lambar waya',
  fieldPhonePlaceholder: 'misali 0803 123 4567',
  fieldPin: 'PIN mai lambobi 4',
  fieldPinHint: 'Zaɓi lambobi 4 da za ka iya tunawa da sauƙi.',
  fieldConfirmPin: 'Tabbatar da PIN',
  fieldLanguage: 'Harshe',
  fieldState: 'Jiha',
  selectStatePlaceholder: 'Zaɓi jiharka',
  farmerExtrasTitle: 'Bayanin gona',
  fieldFarmLocation: 'Wurin gona',
  fieldFarmLocationPlaceholder: 'Ƙauye, gari, ko ƙaramar hukuma',
  fieldFamilyFarm: 'Ina noma don iyalina',
  fieldFamilyFarmHelp: 'Alama nan idan galibi kana noman abinci ne don gidanka.',
  buyerExtrasTitle: 'Bayanin saye',
  fieldBusinessName: 'Sunan kasuwanci',
  fieldBusinessNamePlaceholder: 'misali Kano Grain Traders',
  fieldBuyerType: 'Nau’in mai saye',
  selectBuyerTypePlaceholder: 'Zaɓi nau’in mai saye',
  fieldAreasServed: 'Yankunan da kake aiki',
  fieldAreasServedPlaceholder: 'misali Kano, Zaria, Kaduna',
  fieldCropsWanted: 'Amfanin gona da kake so',
  fieldCustomCropPlaceholder: 'Ƙara wani amfanin gona',
  btnAddCrop: 'Ƙara',
  termsAgreeLabel: 'Na yarda da sharuɗɗa da sanarwar sirri',
  privacyNoticeTitle: 'Sanarwar sirri a sauƙaƙan harshe',
  privacyNoticeBody:
    'Bayanin asusunka, bayanan gona, da buƙatun saye suna zama a wannan waya kaɗai. Ba a aika komai zuwa wani uwar garke. Ana mayar da PIN ɗinka lambar sirri (hash) kafin ajiyewa. Yi Export na bayananka lokaci-lokaci don samun kwafin ajiya.',
  moveGuestTitle: 'Matsa bayanan baƙo',
  moveGuestBody: 'Kana da bayanai {count} da aka ajiye a matsayin baƙo a wannan waya.',
  moveGuestCheckbox: 'Matsa bayanan baƙo na zuwa wannan sabon asusu',

  buyerTypes: {
    market_trader: 'Ɗan kasuwa',
    aggregator: 'Mai tattara kaya',
    processor: 'Mai sarrafa kaya',
    cooperative: 'Ƙungiyar haɗin gwiwa',
    feed_mill: 'Masana’antar abincin dabbobi',
    exporter: 'Mai fitar da kaya waje',
    warehouse: 'Rumbun ajiya',
    institution: 'Cibiya / Makaranta',
  },

  errFullName: 'Shigar da cikakken sunanka',
  errPhone: 'Shigar da lambar waya',
  errPhoneInvalid: 'Shigar da lambar waya mai kyau (lambobi 7 zuwa 15)',
  errPhoneExists: 'Akwai asusu da wannan lambar waya a wannan waya. Gwada shiga.',
  errPinLength: 'PIN dole ne ya kasance lambobi 4',
  errPinMismatch: 'PIN biyun ba su dace ba',
  errState: 'Zaɓi jiharka',
  errTerms: 'Da fatan za a danna akwatin don yarda da sharuɗɗa da sanarwar sirri',
  errBusinessName: 'Shigar da sunan kasuwancinka',
  errBuyerType: 'Zaɓi nau’in mai saye',
  errSignInWrong: 'Lambar waya ko PIN ba daidai ba ne',
  errNoAccountFound: 'Ba a sami asusu mai wannan lambar waya a wannan waya ba',
  errResetMismatch: 'Suna da lambar waya ba su dace da kowane asusu a wannan waya ba',
  errLockout: 'An yi kuskure da yawa. Jira daƙiƙa {seconds} kafin ka sake gwadawa.',
  errCropRequired: 'Shigar da sunan amfanin gona',
  errQtyRequired: 'Shigar da adadi sama da 0',

  signInTitle: 'Shiga',
  signInSubtitle: 'Yi amfani da lambar waya da PIN lambobi 4 da aka ajiye a wannan waya.',
  btnTryAgain: 'Sake gwadawa',
  btnForgotPin: 'Na manta PIN',
  forgotTitle: 'Sake saita PIN',
  forgotExplain:
    'An ajiye asusunka a wannan waya kaɗai. Za ka iya sake saita PIN bayan ka tabbatar da sunanka da lambar waya.',
  btnVerifyIdentity: 'Tabbatar da bayanai',
  btnSetNewPin: 'Ajiye sabon PIN',
  forgotVerifiedMessage: 'Mun sami asusunka ({name}). Zaɓi sabon PIN mai lambobi 4 a ƙasa.',
  forgotSuccessMessage: 'An sabunta PIN ɗinka. Za ka iya shiga yanzu.',
  newPinLabel: 'Sabon PIN mai lambobi 4',
  confirmNewPinLabel: 'Tabbatar da sabon PIN',
  attemptsLeftLabel: 'Ya rage gwaji {count} kafin hutun minti 1.',
  signInWaitButton: 'Jira {seconds}s',

  guestNote: 'An ajiye bayananka a wannan waya kaɗai. Ƙirƙiri asusu don kiyaye su da sunanka.',
  guestBadge: 'Asusun baƙo',
  guestCreateAccountCta: 'Ƙirƙiri asusu',

  farmerHomeTitle: 'Wurin aikin manomi',
  farmerHomeSub: 'Kula da abin da ka shuka, girbi, da wanda ya shirya don siyarwa.',
  farmerAddRecord: 'Ƙara bayanin girbi',
  farmerRecordsTitle: 'Bayanan gonarka',
  farmerEmptyTitle: 'Babu bayanan gona tukuna',
  farmerEmptyBody: 'Ƙara bayanin amfanin gonarka na farko don kiyaye adadi da farashi a wannan waya.',
  farmerSummaryPlots: 'Jimlar bayanai',
  farmerSummaryTotal: 'Ƙiyasin daraja',
  farmerSummaryReady: 'Shirye don siyarwa',
  fieldCropName: 'Amfanin gona',
  fieldCropPlaceholder: 'misali Masara, Rogo, Shinkafa',
  fieldQuantity: 'Adadi',
  fieldQuantityPlaceholder: 'misali 20',
  fieldUnit: 'Ma’auni',
  fieldExpectedPrice: 'Farashin da ake sa ran (₦)',
  fieldExpectedPricePlaceholder: 'misali 45000',
  fieldStatus: 'Matsayi',
  fieldNotes: 'Ƙarin bayani',
  fieldNotesPlaceholder: 'Inganci, ranar girbi, ko bayanin gona',
  statusGrowing: 'Yana girma',
  statusHarvested: 'An girbe',
  statusReady: 'Shirye don siyarwa',
  statusSold: 'An siyar',

  buyerHomeTitle: 'Wurin aikin mai saye',
  buyerHomeSub: 'Kiyaye buƙatun sayen amfanin gona da bayanan kasuwa a wuri ɗaya.',
  buyerAddRequest: 'Ƙara buƙatar saye',
  buyerRecordsTitle: 'Buƙatun sayenka',
  buyerEmptyTitle: 'Babu buƙatun saye tukuna',
  buyerEmptyBody: 'Ƙara amfanin gonan da kake son siya, adadi, da farashin da kake so.',
  buyerSummaryOpen: 'Buƙatun da ke buɗe',
  buyerSummaryVolume: 'Ƙiyasin kasafin kuɗi',
  buyerSummaryCrops: 'Amfanin gona',
  fieldTargetPrice: 'Farashin da kake so (₦)',
  fieldTargetPricePlaceholder: 'misali 42000',
  fieldDeliveryArea: 'Wurin isar da kaya',
  fieldDeliveryAreaPlaceholder: 'misali Kasuwar Dawanau, Kano',
  statusOpen: 'Buɗe',
  statusNegotiating: 'Ana ciniki',
  statusFulfilled: 'An cika',

  unitBags: 'Buhuna',
  unitKg: 'Kg',
  unitTonnes: 'Tan',
  unitCrates: 'Akwatuna',
  unitBaskets: 'Kwando',
  unitTubers: 'Kwakwa / Doya',

  profileTitle: 'Bayanan ni',
  profileSubtitle: 'Sarrafa bayananka, matsayi, da ajiyar bayanai a wannan waya.',
  profileNameLabel: 'Cikakken suna',
  profilePhoneLabel: 'Lambar waya',
  profileLanguageLabel: 'Harshe',
  profileStateLabel: 'Jiha',
  profileRoleLabel: 'Nau’in asusu',
  profileLocationLabel: 'Wurin gona',
  profileFamilyLabel: 'Noma don iyali',
  profileBusinessLabel: 'Sunan kasuwanci',
  profileBuyerTypeLabel: 'Nau’in mai saye',
  profileAreasLabel: 'Yankunan aiki',
  profileCropsLabel: 'Amfanin gona da ake so',
  notSet: 'Ba a saita ba',
  cloudNote: 'Asusun girgije (cloud) da ke aiki a kowace waya suna nan tafe ba da daɗewa ba.',
  switchToBuyer: 'Koma Mai saye',
  switchToFarmer: 'Koma Manomi',
  switchRoleSuccessFarmer: 'An koma yanayin Manomi. An kiyaye duk bayananka.',
  switchRoleSuccessBuyer: 'An koma yanayin Mai saye. An kiyaye duk bayananka.',
  exportData: 'Fitar da bayanai (Export)',
  importData: 'Shigo da bayanai (Import)',
  exportSuccess: 'An sauke fayil ɗin ajiya a wannan na’ura.',
  importSuccess: 'An shigo da bayanai cikin nasara ({count}).',
  importError: 'Ba a iya karanta fayil ɗin ba. Zaɓi fayil ɗin ajiyar BEE JSON mai inganci.',
  importConfirmTitle: 'Shigo da bayanan ajiya?',
  importConfirmBody: 'Wannan zai maido da bayanai {count} zuwa asusunka a wannan waya.',
  importConfirmBtn: 'Shigo da bayanai',
  signOut: 'Fita',
  signOutConfirmTitle: 'Fita daga BEE?',
  signOutConfirmBody: 'Asusunka da bayananka za su kasance lafiya a wannan waya. Za ka iya sake shiga kowane lokaci.',
  deleteAccount: 'Goge asusuna da bayanai',
  deleteConfirmTitle: 'Goge asusunka da bayananka?',
  deleteConfirmBody: 'Wannan zai goge asusunka da duk bayananka daga wannan waya har abada. Yi Export kafin ka goge.',
  deleteConfirmBtn: 'Goge har abada',
  profileSaved: 'An sabunta bayanan profile.',
  recordSaved: 'An ajiye bayanin a wannan waya.',
  recordDeleted: 'An goge bayanin.',
  deleteRecordTitle: 'Goge wannan bayani?',
  deleteRecordBody: 'Wannan zai cire "{crop}" daga wannan waya.',
  accountCreatedToast: 'An ƙirƙiri asusu kuma an ajiye shi a wannan waya.',
  guestMovedNote: 'An matsa bayanan baƙo zuwa sabon asusunka.',
  backupSectionTitle: 'Ajiyar hannu',
  accountSectionTitle: 'Ayyukan asusu',
  onThisPhoneNote: 'An ajiye a wannan waya kaɗai',
  familyFarmYes: 'Eh, ina noma don iyalina',
  familyFarmNo: 'Noman kasuwanci',
  crTitle: 'Bayanin shuki',
  crTitleAccent: 'shuki',
  crSubtitle: 'Ajiye tarihin yadda aka shuka kowane shuki da abin da aka yi amfani da shi.',
  crLimitCounter: '{left} cikin {limit} bayanai kyauta sun rage',
  crLimitGentleReminder: 'Kana da ƙarin {left} bayanai kyauta sun rage. Duba, gyara, export da rahoton PDF kyauta ne.',
  crLimitUrgentReminder: 'Ƙarin {left} bayanai kyauta kawai suka rage. Har yanzu za ka iya duba, gyara, export da buga rahoto.',
  crLimitReachedTitle: 'An kai iyakar bayanai kyauta',
  crLimitReachedBody: 'Ka yi amfani da duka {limit} ƙarin bayanai kyauta. Shukokinka suna nan lafiya — duba, gyara, export da PDF kyauta ne.',
  crTabActive: 'Shuki masu gudana',
  crTabPast: 'Shuki da suka wuce',
  crStartNewBtn: 'Fara sabon bayanin shuki',
  crStartLikeThisBtn: 'Fara sabon shuki kamar wannan',
  crExportCsvBtn: 'Export CSV',
  crExportedNote: 'An sauke bayanan shuki a matsayin CSV.',
  crEmptyActiveTitle: 'Babu shuki masu gudana tukuna',
  crEmptyActiveBody: 'Fara bayanin shuki don bibiyar shuki, ayyuka, dubawa, scan, magani da girbi.',
  crEmptyPastTitle: 'Babu shuki da suka wuce tukuna',
  crEmptyPastBody: 'Idan ka rufe bayanin shuki bayan girbi, zai koma nan.',
  crDayCount: 'Rana {days}',
  crStatusActive: 'Yana gudana',
  crStatusPast: 'Shuki da ya wuce',
  crFormCreateTitle: 'Fara sabon bayanin shuki',
  crFormEditTitle: 'Gyara bayanin shuki',
  crCropLabel: 'Shuki',
  crCropPlaceholder: 'misali Masara, Tumatir, Rogo',
  crVarietyLabel: 'Iri (ba dole ba)',
  crVarietyPlaceholder: 'misali SAMMAZ 15, Roma',
  crFarmLabel: 'Sunan gona ko wuri',
  crFarmPlaceholder: 'misali Babbar gona, bayan gida',
  crSectorLabel: 'Sector ID',
  crPlantingDateLabel: 'Ranar shuki',
  crAreaLabel: 'Girman fili ko yawan shuki',
  crAreaPlaceholder: 'misali Fili 2, 0.5 ha, shuki 400',
  crSeedSourceLabel: 'Inda aka samo iri',
  crSeedSourcePlaceholder: 'misali Shagon noma, irin da aka ajiye',
  crSoilTypeLabel: 'Irin ƙasa',
  crWaterSourceLabel: 'Tushen ruwa',
  crStageLabel: 'Matakin yanzu',
  crCoverPhotoLabel: 'Hoton shuki (ba dole ba)',
  crUploadPhotoBtn: 'Zaɓi hoto',
  crSaveRecordBtn: 'Ajiye bayanin shuki',
  crRequiredError: 'Shigar da sunan shuki, gona, Sector ID da ranar shuki.',
  crWaterRain: 'Ruwan sama',
  crWaterWell: 'Rijiya',
  crWaterBorehole: 'Borehole',
  crWaterRiver: 'Kogi',
  crSoilLoam: 'Ƙasa mai kyau (Loam)',
  crSoilClay: 'Laka',
  crSoilSandy: 'Yashi',
  crSoilSilt: 'Silt',
  crSoilMixed: 'Gauraye',
  crSoilUnknown: 'Ban tabbata ba',
  crStageLandPrep: 'Shirin fili',
  crStagePlanted: 'An shuka',
  crStageSeedling: 'Ƙaramin shuki',
  crStageVegetative: 'Yana girma',
  crStageFlowering: 'Yana fure',
  crStageFruiting: 'Yana ’ya’ya',
  crStageReady: 'Ya shirya don girbi',
  crStageHarvested: 'An girbe',
  crBackToList: 'Duk bayanan shuki',
  crEditDetailsBtn: 'Gyara bayanai',
  crCloseCropBtn: 'Rufe bayani',
  crReopenCropBtn: 'Mayar zuwa masu gudana',
  crDeleteCropBtn: 'Goge shuki',
  crDeleteCropTitle: 'Goge wannan bayanin shuki?',
  crDeleteCropBody: 'Wannan zai cire "{crop}" daga wannan waya. Goge bayani baya dawo da adadin kyauta.',
  crDeleteEntryTitle: 'Goge wannan shigarwa?',
  crDeleteEntryBody: 'Za a cire wannan shigarwa. Goge bayani baya dawo da adadin kyauta.',
  crCreateReportBtn: 'Ƙirƙiri rahoto',
  crSellHarvestBtn: 'Sayar da wannan girbi',
  crClosedBanner: 'An matsa rufaffen shuki zuwa Shuki da suka wuce.',
  crWaitingCardTitle: 'Lokacin jira kafin girbi',
  crDoNotHarvestBefore: 'Kada a girbe kafin {date}',
  crSafeToHarvestAfter: 'Lokacin jira ya ƙare a {date}',
  crUnknownWaitingWarn: 'Ɗaya ko fiye daga magunguna ba su da ranakun jira. Duba alamar magani ka shigar da kwanaki a ƙasa. BEE ba ya taɓa cika ranar jira da kansa.',
  crWaitingDaysLabel: 'Kwanakin jira daga alamar magani',
  crWaitingDaysHint: 'Bar shi fanko idan ba ka sani ba — kada ka yi hasashe.',
  crSectionTimeline: 'Jerin ayyukan gona',
  crAddActivityBtn: 'Ƙara aiki',
  crNoActivities: 'Ba a rubuta aiki tukuna ba.',
  crActivityTypeLabel: 'Aiki',
  crActivityDateLabel: 'Rana',
  crActivityNotesLabel: 'Bayani',
  crActivityLandPrep: 'Shirin fili',
  crActivityPlanting: 'Shuki',
  crActivityWeeding: 'Noma / ciyawa',
  crActivityWatering: 'Ban ruwa',
  crActivityFertilizer: 'Takin zamani',
  crActivityPruning: 'Yanke rassa',
  crActivityOther: 'Wani abu',
  crSectionCheckIns: 'Dubawa mako-mako',
  crAddCheckInBtn: 'Ƙara dubawa',
  crNoCheckIns: 'Babu dubawa mako-mako tukuna.',
  crCheckInDateLabel: 'Rana',
  crCheckInNoteLabel: 'Gajeren bayani',
  crCheckInNotePlaceholder: 'Yaya shukin yake wannan mako?',
  crSpeakNoteBtn: 'Faɗi bayani',
  crStopSpeakBtn: 'Dakatar da saurare',
  crSpeakOfflineNote: 'Rubutun murya yana buƙatar intanet. Za ka iya rubutawa yanzu.',
  crSpeakUnsupportedNote: 'Rubutun murya baya aiki a wannan browser.',
  crGalleryTitle: 'Hotunan girma',
  crNoGalleryPhotos: 'Ƙara hotunan dubawa don ganin girman shuki.',
  crSectionScans: 'Scans da aka haɗa',
  crNoLinkedScans: 'Babu scan da aka haɗa da wannan shuki tukuna.',
  crLinkedScansHint: 'Scans masu irin shuki da Sector ID guda suna bayyana nan da kansu.',
  crOpenScanBtn: 'Buɗe scan',
  crSectionTreatments: 'Magani da taki',
  crAddTreatmentBtn: 'Ƙara magani',
  crUseLastScanBtn: 'Yi amfani da magani daga scan na ƙarshe',
  crNoLastScanNote: 'Ba a sami scan mai magani tukuna ba.',
  crPrefilledFromScan: 'An cika daga scan na ƙarshe. Tabbatar da adadi da kwanakin jira.',
  crNoTreatments: 'Ba a rubuta magani tukuna ba.',
  crActiveIngredientLabel: 'Active ingredient',
  crBrandLabel: 'Sunan kamfani (Brand)',
  crAmountLabel: 'Adadin da aka yi amfani',
  crUnitLabel: 'Naúri (Unit)',
  crMethodLabel: 'Hanyar amfani',
  crAreaTreatedLabel: 'Wurin da aka yi magani',
  crTreatmentDateLabel: 'Rana',
  crCostNairaLabel: 'Kuɗi a Naira (₦)',
  crResultLabel: 'Sakamako',
  crResultNotYet: 'Ba a duba ba',
  crResultRecovered: 'Ya warke',
  crResultImproving: 'Yana inganta',
  crResultNotImproving: 'Bai inganta ba',
  crMethodSpray: 'Fesa (Spray)',
  crMethodBroadcast: 'Watsawa',
  crMethodSideDress: 'Gefe',
  crMethodRing: 'Zagaye',
  crMethodFoliar: 'A kan ganye',
  crMethodDrench: 'A saiwa',
  crMethodOther: 'Wani abu',
  crSectionHarvest: 'Girbi',
  crAddHarvestBtn: 'Ƙara girbi',
  crNoHarvests: 'Babu girbi tukuna.',
  crHarvestDateLabel: 'Ranar girbi',
  crQuantityLabel: 'Yawa',
  crQualityGradeLabel: 'Darajar inganci',
  crLossesLabel: 'Asara',
  crLossesPlaceholder: 'misali Kwando 2 sun lalace, babu',
  crGradeA: 'Daraja A',
  crGradeB: 'Daraja B',
  crGradeC: 'Daraja C',
  crGradeMixed: 'Gauraye',
  crCloseAfterHarvestHint: 'Ka gama girbi? Rufe bayani domin ya koma Shuki da suka wuce.',
  crReportTitle: 'Rahoton bayanin shuki',
  crReportGenerated: 'An ƙirƙira a {date}',
  crReportPrintBtn: 'Buga ko ajiye a matsayin PDF',
  crReportCloseBtn: 'Koma zuwa bayani',
  crReportCropDetails: 'Bayanin shuki',
  crReportProblems: 'Matsaloli da scans',
  crReportChemicals: 'Magunguna da aka yi amfani da su',
  crReportTotalCost: 'Jimlar kuɗin magani',
  crReportNoEntries: 'Babu bayani',
  crSaveEntryBtn: 'Ajiye',
  crEditBtn: 'Gyara',
  crSavedToast: 'An ajiye a wannan waya.',
  crAttachedScanBanner: 'Scan a shirye don haɗawa: {crop} — {problem}',
  crAttachToThisCropBtn: 'Haɗa scan zuwa wannan shuki',
  crUnknownValue: 'Ba a bayyana ba',
  frTitle: 'Bayanan gona',
  frTitleAccent: 'gona',
  frSubtitle: 'Ajiye tarihin gonarka gaba ɗaya a wuri guda.',
  frLimitCounter: '{left} cikin {limit} bayanai kyauta sun rage',
  frLimitGentleReminder: 'Kana da ƙarin {left} bayanan gona kyauta sun rage. Duba, gyara, export da ajiya kyauta ne.',
  frLimitUrgentReminder: 'Ƙarin {left} bayanan gona kyauta kawai suka rage. Duba, gyara, export da ajiya kyauta ne.',
  frLimitReachedTitle: 'An kai iyakar bayanan gona kyauta',
  frLimitReachedBody: 'Ka yi amfani da duka {limit} ƙarin bayanan gona kyauta. Komai yana nan lafiya — duba, gyara da export kyauta ne.',
  frExportCsvBtn: 'Export bayanan gona',
  frExportedNote: 'An sauke bayanan gona a matsayin CSV.',
  frPrintSummaryBtn: 'Taƙaitaccen bugawa',
  frPrintCloseBtn: 'Koma zuwa bayanan gona',
  frPrintTitle: 'Taƙaitaccen bayanan gona',
  frSummaryTitle: 'Taƙaitaccen gona',
  frSumActiveCrops: 'Shuki masu gudana',
  frSumMoneyIn: 'Kuɗin shigowa (wata)',
  frSumMoneyOut: 'Kuɗin fita (wata)',
  frSumLowStock: 'Kayan da suka kusa ƙare',
  frSumTasksDue: 'Ayyukan da suka rage',
  frSumLockedHint: 'Buɗe Kuɗi da PIN',
  frSearchPlaceholder: 'Nema cikin duk bayanan gona...',
  frSearchClear: 'Share',
  frSearchEmpty: 'Ba a sami bayani mai dacewa ba.',
  frFastTemplatesTitle: 'Shigarwa mai sauri',
  frTplBoughtFertilizer: 'An sayi taki',
  frTplPaidWorker: 'An biya ma’aikaci',
  frTplSoldCrop: 'An sayar da shuki',
  frEstimateLabel: 'Wannan adadi ƙiyasi ne',
  frEstimateBadge: 'Ƙiyasi',
  frSavedToast: 'An ajiye a wannan waya.',
  frStockDeductedToast: 'An rage kaya: {name} ({left} {unit} suka rage).',
  frSecProfile: 'Bayanin gona',
  frFarmNameLabel: 'Sunan gona',
  frStateLabel: 'Jiha',
  frLgaLabel: 'LGA',
  frCommunityLabel: 'Gari / unguwa',
  frTotalAreaHaLabel: 'Girman fili (hectares)',
  frLandTypeLabel: 'Irin ƙasa / mallaka',
  frLandOwned: 'Mallakar ka',
  frLandRented: 'Haya',
  frLandFamily: 'Gonar dangi',
  frLandShared: 'Tarayya',
  frSoilLabel: 'Irin ƙasa',
  frWaterLabel: 'Tushen ruwa',
  frSaveProfileBtn: 'Ajiye bayanin gona',
  frEditProfileBtn: 'Gyara',
  frSecPlots: 'Filaye (Plots)',
  frAddPlotBtn: 'Ƙara fili',
  frPlotSectorLabel: 'Sector ID',
  frPlotSizeLabel: 'Girman fili',
  frPlotCurrentCropLabel: 'Shukin yanzu',
  frPlotLastCropLabel: 'Shukin da ya wuce',
  frPlotSeasonsLabel: 'Damina nawa aka shuka',
  frNoPlots: 'Babu filaye tukuna.',
  frSuggestionTag: 'Shawara',
  frSuggestLegume: 'An shuka {crop} a nan sau {seasons}. Yi la’akari da shuka wake ko gyaɗa gaba.',
  frSuggestRotate: 'An shuka {crop} a nan sau {seasons}. Yi la’akari da sauya irin shuki.',
  frSecInputs: 'Kayan aiki da kaya',
  frAddInputBtn: 'Ƙara kaya',
  frInputCategoryLabel: 'Nau’i',
  frInputNameLabel: 'Sunan abu',
  frSupplierLabel: 'Mai sayarwa',
  frQtyBoughtLabel: 'Adadin da aka saya',
  frQtyLeftLabel: 'Adadin da ya rage',
  frPriceNairaLabel: 'Farashi (₦)',
  frExpiryDateLabel: 'Ranar ƙarewa',
  frNoInputs: 'Babu kaya tukuna.',
  frLowStockWarn: 'Ya kusa ƙarewa',
  frExpirySoonWarn: 'Ya kusa lalacewa',
  frExpiredWarn: 'Ya ƙare',
  frCatSeed: 'Iri',
  frCatFertilizer: 'Taki',
  frCatChemical: 'Magunguna',
  frCatTool: 'Kayan aiki',
  frCatFuel: 'Mai',
  frCatOther: 'Wani abu',
  frSecMoney: 'Kuɗi',
  frAddMoneyBtn: 'Ƙara bayanin kuɗi',
  frMoneyPinTitle: 'Shigar da PIN na asusunka',
  frMoneyPinBody: 'An kare bayanan kuɗinka. Shigar da PIN lamba 4 don dubawa ko ƙara kuɗi.',
  frMoneyPinLabel: 'PIN lamba 4',
  frMoneyUnlockBtn: 'Buɗe Kuɗi',
  frMoneyLockBtn: 'Rufe Kuɗi',
  frMoneyPinWrong: 'PIN bai yi daidai ba. Sake gwadawa.',
  frMoneyGuestNote: 'Baƙo ba shi da PIN. Ƙirƙiri asusu daga baya don rufe kuɗinka da PIN.',
  frMoneyGuestUnlockBtn: 'Nuna sashin Kuɗi',
  frMoneyKindIn: 'Kuɗin shigowa',
  frMoneyKindOut: 'Kuɗin fita',
  frMoneyCategoryLabel: 'Rukuni',
  frMoneyCropLabel: 'Shuki (ba dole ba)',
  frMoneyAmountLabel: 'Adadi (₦)',
  frReceiptPhotoLabel: 'Hoton rasiti (ba dole ba)',
  frNoMoney: 'Babu bayanin kuɗi tukuna.',
  frSeasonTotalsTitle: 'Jimla a kowace damina',
  frProfitLabel: 'Riba',
  frLossLabel: 'Asara',
  frCostPerHaLabel: 'Kuɗi a kowane hectare',
  frMcCropSale: 'Sayar da shuki',
  frMcOtherIncome: 'Wani kuɗin shiga',
  frMcLabour: 'Kuɗin aiki',
  frMcFuelTransport: 'Mai da sufuri',
  frMcRentFees: 'Haya da kuɗaɗe',
  frMcEquipment: 'Kayan aiki',
  frMcOtherExpense: 'Wani kashewa',
  frSecWorkers: 'Ma’aikata',
  frAddWorkerBtn: 'Ƙara ma’aikaci',
  frWorkerNameLabel: 'Sunan ma’aikaci',
  frWorkerTasksLabel: 'Ayyuka',
  frDaysWorkedLabel: 'Kwanakin aiki',
  frWagesPaidLabel: 'Albashin da aka biya (₦)',
  frWagesOwedLabel: 'Albashin da ake bi (₦)',
  frNoWorkers: 'Babu ma’aikata tukuna.',
  frSecEquipment: 'Na’urorin gona',
  frAddEquipmentBtn: 'Ƙara na’ura',
  frEqNameLabel: 'Sunan abu',
  frDateBoughtLabel: 'Ranar siya',
  frConditionLabel: 'Yanayi',
  frCondGood: 'Mai kyau',
  frCondFair: 'Matsakaici',
  frCondNeedsRepair: 'Yana buƙatar gyara',
  frNextServiceLabel: 'Ranar gyara ta gaba',
  frServiceDueWarn: 'Lokacin gyara ya yi',
  frNoEquipment: 'Babu na’urori tukuna.',
  frSecEvents: 'Abubuwan da suka faru',
  frAddEventBtn: 'Ƙara abu',
  frEventTypeLabel: 'Irin abu',
  frEvtRainfall: 'Ruwan sama',
  frEvtDrought: 'Fari',
  frEvtFlood: 'Ambaliya',
  frEvtPests: 'Kwari',
  frEvtOther: 'Wani abu',
  frAffectedPlotsLabel: 'Filayen da ya shafa (raba da comma)',
  frNoEvents: 'Babu abubuwa tukuna.',
  frDeleteEntryTitle: 'Goge wannan bayani?',
  frDeleteEntryBody: 'Wannan zai cire bayanin. Goge bayani baya dawo da adadin kyauta.',
  frSaveBtn: 'Ajiye',
  frEditBtn: 'Gyara',
  frPhotoBtn: 'Zaɓi hoto',
  frDateLabel: 'Rana',
  frNotesLabel: 'Bayani',

  // Team Access
  tmTitle: 'Ƙungiyata',
  tmTitleAccent: 'Ƙungiyata',
  tmSubtitle: 'Bari manajoji, ma’aikata, ko masu kallo su taimaka a wannan gona.',
  tmOpenBtn: 'Ƙungiyata',
  tmProNote: 'Ƙarin membobin ƙungiya zai zama fasalin PRO.',
  tmDeviceNote: 'Shigar ƙungiya tana aiki akan wannan waya ne yanzu. Asusun girgije na zuwa nan gaba.',
  tmFarmCodeLabel: 'Lambar gona',
  tmFarmCodeHelp: 'Raba wannan lambar ga ƙungiyarka don su shiga akan wannan waya.',
  tmCopyCodeBtn: 'Kwafi lamba',
  tmCodeCopied: 'An kwafi lambar gona.',
  tmMemberCount: '{count} daga cikin membobi {limit}',
  tmAddMemberBtn: 'Ƙara memba',
  tmFormTitle: 'Sabon memba',
  tmFullNameLabel: 'Cikakken suna',
  tmPhoneLabel: 'Lambar waya',
  tmRoleLabel: 'Matsayi',
  tmPinLabel: 'PIN mai lambobi 4',
  tmRoleOwner: 'Mai gona',
  tmRoleManager: 'Manaja',
  tmRoleWorker: 'Ma’aikaci',
  tmRoleViewer: 'Mai kallo',
  tmPermissionsTitle: 'Abin da za su iya amfani',
  tmPermNone: 'Babu dama',
  tmPermView: 'Kallo kaɗai',
  tmPermAdd: 'Zai iya ƙara bayanai',
  tmSecCropsScans: 'Shuki da dubawa',
  tmSecPlots: 'Filayen gona',
  tmSecInputs: 'Kayan aiki da kaya',
  tmSecMoney: 'Kuɗi',
  tmSecWorkers: 'Ma’aikata da albashi',
  tmSecEquipment: 'Kayan aiki',
  tmSecEvents: 'Abubuwan da suka faru',
  tmMoneyWarning: 'Wannan mutum zai ga kuɗin shigowa da fita.',
  tmEditAccessBtn: 'Gyara dama',
  tmResetPinBtn: 'Sake saita PIN',
  tmPauseBtn: 'Dakatar da dama',
  tmResumeBtn: 'Cigaba da dama',
  tmPausedBadge: 'An dakatar',
  tmRemoveBtn: 'Cire memba',
  tmRemoveConfirmTitle: 'Cire memban ƙungiya?',
  tmRemoveConfirmBody: 'Wannan zai hana {name} shiga. Bayanan da ya ƙara suna nan.',
  tmResetPinTitle: 'Sake saita PIN na {name}',
  tmNewPinLabel: 'Sabon PIN mai lambobi 4',
  tmSaveAccessBtn: 'Ajiye dama',
  tmSaveMemberBtn: 'Ƙara memba',
  tmAddedOnLabel: 'An ƙara',
  tmNoMembers: 'Babu membobi tukuna. Danna "Ƙara memba" don farawa.',
  tmActivityTitle: 'Ayyukan ƙungiya',
  tmNoActivity: 'Babu ayyukan ƙungiya tukuna.',
  tmGuestNotice: 'Ƙirƙiri asusun mai gona don amfani da Shigar ƙungiya.',
  tmSignInBtn: 'Shigar memban ƙungiya',
  tmSignInTitle: 'Shigar memban ƙungiya',
  tmSignInSubtitle: 'Shigar da lambar gona, lambar wayarka, da PIN.',
  tmFarmCodePlaceholder: 'misali K7M4P2',
  tmErrInvalidCode: 'Ba mu sami gona da wannan lambar akan wannan waya ba.',
  tmErrInvalidCreds: 'Lambar waya ko PIN ba daidai ba ne.',
  tmErrPaused: 'An dakatar da damarka. Tambayi mai gona.',
  tmErrLimit: 'Za ka iya ƙara membobi har {limit} a yanzu.',
  tmErrName: 'Shigar da cikakken suna.',
  tmErrPhone: 'Shigar da lambar waya mai kyau.',
  tmErrDupPhone: 'Wani memba yana amfani da wannan lambar waya.',
  tmErrPin: 'Shigar da PIN mai lambobi 4.',
  tmBannerSignedIn: 'Ka shiga a matsayin {name}, {role} a {farm}.',
  tmNoAccessTitle: 'An rufe wannan sashe',
  tmNoAccessBody: 'Ba ka da dama ga wannan sashe. Tambayi mai gona.',
  tmAddedByLabel: '{name} ne ya ƙara',
  tmFilterByPersonLabel: 'Tace ta mutum',
  tmFilterAllPeople: 'Kowa',
  tmMemberSaved: 'An ƙara memba.',
  tmAccessSaved: 'An sabunta dama.',
  tmPinResetDone: 'An sabunta PIN.',
  tmMemberPausedToast: 'An dakatar da dama.',
  tmMemberResumedToast: 'An dawo da dama.',
  tmMemberRemovedToast: 'An cire memba.',
  tmMemberHomeSubtitle: 'Sashen da aka baka izini ne kawai za ka gani.',
  avTitleBefore: 'Tambayi BEE ta ',
  avTitleHighlight: 'murya',
  avSubtitle: 'Ku yi gajeriyar tambayar noma ku ji bayani mai sauƙi daga bayanan gonarku.',
  avCheckedTitle: 'Abin da BEE ta fara dubawa',
  avScanLabel: 'Binciken yanzu',
  avNoScanLabel: 'Babu bincike da aka adana tukuna',
  avLowConfNote: 'Binciken bai fito fili sosai ba. Don Allah ku tuntubi jami’in gona.',
  avCropRecLabel: 'Tarihin shuka',
  avFarmSizeLabel: 'Girman gona',
  avSizeMissing: 'Ba a sa ba tukuna (BEE za ta tambaya kafin ta faɗi adadi)',
  avSectorLabel: 'Sashen gona',
  avSavedMixLabel: 'Lissafin da aka adana',
  avDaysSinceScan: 'Kwanaki {days} tun binciken baya',
  avDaysSinceTreat: 'Kwanaki {days} tun jinyar baya',
  avCodexMissing: 'Littafin cututtukan shuka bai shiga wannan manhaja tukuna ba.',
  avPriceMissing: 'Jagoran farashi bai shiga wannan manhaja tukuna ba.',
  avPidginToggle: 'Yi magana da Pidgin Najeriya',
  avPidginOn: 'Pidgin yana kunne',
  avQuickTitle: 'Tambayoyi masu sauri',
  avQuick1: 'Me ya kamata in yi amfani da shi?',
  avQuick2: 'Nawa zan haɗa?',
  avQuick3: 'Yaushe zan fesa shi?',
  avQuick4: 'Yana da lafiya kusa da yarana?',
  avQuick5: 'Idan bai yi aiki ba fa?',
  avInputLabel: 'Tambayarku',
  avInputPlaceholder: 'Rubuta ko ka faɗi gajeriyar tambaya game da shukarka...',
  avSpeakBtn: 'Faɗi tambaya',
  avStopSpeakBtn: 'Dakatar da sauraro',
  avAskBtn: 'Tambayi BEE',
  avThinking: 'Ana duba bayanan gonarku...',
  avEmptyTitle: 'Mun shirya',
  avEmptyBody: 'Ku taɓa tambaya mai sauri ko ku yi magana da makirufo. BEE za ta duba bincikenku da bayanan gona kafin ta amsa.',
  avReadAloudBtn: 'Karanta a fili',
  avPauseReadBtn: 'Tsaya kaɗan',
  avStopReadBtn: 'Dakata',
  avSimplifyBtn: 'Ƙara sauƙaƙa bayani',
  avSourcesLabel: 'Tushen bayani',
  avNotNaturalBtn: 'Wannan bai yi kamar maganar gaske ba',
  avNotNaturalTitle: 'Ajiye ɗan bayani don masu jin harshen su gyara wannan amsa',
  avNotNaturalPlaceholder: 'Wace kalma ta fi dacewa? (idan kuna so)',
  avNotNaturalSave: 'Ajiye bayani',
  avNotNaturalSaved: 'An adana a wannan wayar don dubawa.',
  avSavedNotesToggle: 'Bayanin harshe da aka adana ({count})',
  avDraftNotice: 'Daftari: dole ne masu jin harshen su duba su gyara waɗannan.',
  avMicUnsupported: 'Makirufo bai aiki a wannan burauzar. Kuna iya rubuta tambayarku.',
  avOfflineError: 'Babu intanet yanzu. Haɗa ku sake gwadawa.',
  avPreviewNoApi: 'Wannan samfoti ba zai iya gudanar da /api/ask ba. Tura zuwa Vercel tare da GEMINI_API_KEY.',
  avGenericError: 'BEE ba ta iya amsawa yanzu ba. Don Allah ku sake gwadawa.',
  avMissingQuestion: 'Don Allah ku rubuta ko ku faɗi tambaya da farko.',
  avFollowUpHint: 'Ku yi wata tambaya a ƙasa',
  avYouLabel: 'Ku',
  avBeeLabel: 'BEE',
  // Sell my harvest / My Shop
  shTitleBefore: 'Sayar da ',
  shTitleHighlight: 'amfanin gona',
  shBack: 'Koma',
  shProductsForSale: 'Kayayyakin sayarwa',
  shNewOrders: 'Sababbin oda',
  shSoldThisSeason: 'An sayar wannan kakar',
  shAddProduct: 'Ƙara kaya',
  shEditProduct: 'Gyara kaya',
  shTabProducts: 'Kayayyaki',
  shTabOrders: 'Oda',
  shTabShop: 'Shagona',
  shTabPrices: 'Farashi',
  shTabStorage: 'Ajiya',
  shSampleBadge: 'MISALI',
  shSampleBanner: 'Waɗannan kayayyaki da oda ne na misali kawai. Ba ciniki na gaske ba ne.',
  shRemoveSample: 'Cire misali',
  shAddSample: 'Saka misali',
  shSampleRemovedToast: 'An cire kayayyaki da oda na misali.',
  shPaymentNote: 'A biya lokacin karɓar kaya ko a yi yarjejeniya kai tsaye. Biya ta intanet na nan tafe.',
  shListen: 'Saurara',
  shNoProducts: 'Babu kaya tukuna. Danna "Ƙara kaya" don saka amfanin gonarka.',
  shNoOrders: 'Babu oda tukuna. Oda daga masu saye za su bayyana a nan.',
  shGradeLabel: 'Matsayi',
  shGradeA: 'Matsayi A',
  shGradeB: 'Matsayi B',
  shGradeC: 'Matsayi C',
  shGradeADesc: 'Mai tsafta, girma ɗaya, sabo, babu lahani.',
  shGradeBDesc: 'Mai kyau don amfanin yau da kullum da ɗan alama.',
  shGradeCDesc: 'Don sarrafawa ko farashi mai sauƙi.',
  shAvailAvailable: 'Akwai',
  shAvailSoldOut: 'Ya ƙare',
  shAvailComingSoon: 'Na nan tafe',
  shCatGrains: 'Hatsi',
  shCatTubers: 'Doya da rogo',
  shCatVegetables: 'Ganye',
  shCatFruits: '’Ya’yan itace',
  shCatCashCrops: 'Amfanin kasuwanci',
  shCatLegumes: 'Wake da sauransu',
  shCatSpicesHerbs: 'Kayan yaji',
  shCatOther: 'Wani',
  shUnitKg: 'kg',
  shUnitBag100: 'buhu (~100 kg)',
  shUnitTonne: 'tan',
  shUnitBasket: 'kwando',
  shUnitPiece: 'guda',
  shGrowRainFed: 'Ruwan sama',
  shGrowIrrigated: 'Noman rani',
  shGrowOrganic: 'Hanyar gargajiya',
  shOrganicConfirm: 'Na tabbatar na bi hanyar noma ba tare da sinadarin kemikal ba.',
  shDelPickup: 'Ɗauka a gona',
  shDelMarket: 'Haɗuwa a kasuwa',
  shDelDeliver: 'Zan iya kawowa',
  shFieldName: 'Sunan kaya',
  shFieldCategory: 'Rukuni',
  shFieldQty: 'Yawan da ake da shi',
  shFieldUnit: 'Ma’auni',
  shFieldPrice: 'Farashi kowace guda (₦)',
  shFieldMinOrder: 'Mafi ƙarancin oda',
  shFieldHarvestDate: 'Ranar girbi ko lokacin da zai fito',
  shFieldGrade: 'Matsayin inganci (zaɓi ɗaya)',
  shFieldPhotos: 'Hotuna (har 4)',
  shFieldPhotosHint: 'Ana rage girman kowane hoto ƙasa da 1 MB.',
  shPhotoTooBig: 'Hoton har yanzu ya fi 1 MB. Don Allah gwada wani.',
  shAddPhoto: 'Ƙara hoto',
  shRemovePhoto: 'Cire',
  shFieldGrowing: 'Yadda aka noma',
  shFieldStorage: 'Bayanin ajiya da tsawon lokaci',
  shFieldDelivery: 'Zaɓin isarwa',
  shFieldDelAreas: 'Wuraren da zan iya kaiwa',
  shFieldDelFee: 'Kuɗin isarwa a ₦ (zaɓi)',
  shSaveProduct: 'Adana kaya',
  shCancel: 'Soke',
  shPriceRequired: 'Don Allah shigar da farashi a Naira.',
  shNameRequired: 'Don Allah shigar da sunan kaya.',
  shGradeRequired: 'Don Allah zaɓi Matsayi A, B, ko C.',
  shProductSaved: 'An adana kaya a Shagona.',
  shProductDeleted: 'An cire kaya.',
  shDeleteConfirmTitle: 'A goge wannan kayan?',
  shDeleteConfirmBody: 'Wannan zai cire kayan daga wannan na’ura.',
  shDelete: 'Goge',
  shEdit: 'Gyara',
  shHarvestDateLabel: 'Girbi',
  shMinOrderLabel: 'Mafi ƙaranci',
  shHealthBoxTitle: 'Lafiyar amfanin gona da lokacin jira',
  shHealthNoIssues: 'Babu matsala ko bincike da aka samu tukuna.',
  shHealthLastScan: 'Binciken ƙarshe',
  shHealthTreated: 'Matsalar da aka yi wa magani',
  shHealthShowTick: 'Nuna a shafin kayana',
  shHealthHonestNote: 'Kada ku ɓoye matsalar da kuka sani idan mai saye ya tambaya.',
  shWaitingOk: 'Ranar girbi tana bayan lokacin jira',
  shWaitingWarn: 'Gargaɗi: Ranar girbi ta yi wuri kafin lokacin jira',
  shWaitingUnknown: 'Ba a san lokacin jira ba — duba alamar kwalbar magani.',
  shStatusNew: 'Sabo',
  shStatusAccepted: 'An karɓa',
  shStatusReady: 'A shirye',
  shStatusDelivered: 'An kai',
  shStatusCompleted: 'An kammala',
  shStatusDeclined: 'An ƙi',
  shStatusCancelled: 'An soke',
  shAccept: 'Karɓa',
  shDecline: 'Ƙi',
  shCounterOffer: 'Ba da shawarar wani adadi ko farashi',
  shCounterSave: 'Aika shawara',
  shCounterQty: 'Sabon adadi',
  shCounterPrice: 'Sabon farashi (₦)',
  shCounterNote: 'Gajeren bayani',
  shMarkReady: 'A shirye',
  shMarkDelivered: 'An kai',
  shMarkCompleted: 'An kammala',
  shOrderTotal: 'Jimilla',
  shDeliveryLabel: 'Isarwa',
  shPhoneHidden: 'Lambar waya tana ɓoye har sai kun karɓi wannan oda.',
  shCallBuyer: 'Kira',
  shWhatsAppBuyer: 'WhatsApp',
  shRateBuyerTitle: 'Yaba wa wannan mai saye',
  shRateSave: 'Adana',
  shRateNotePlaceholder: 'Gajeren bayani game da biya ko ɗauka',
  shRatedLabel: 'An yaba wa mai saye',
  shIncomeSavedNote: 'An adana kuɗin shiga a Bayanan gona.',
  shSafetyTitle: 'Ku yi hankali kafin haɗuwa ta farko',
  shSafetyBody: 'Ku haɗu a wurin taruwar jama’a ko kasuwa, ku binciki mai saye kafin aika kaya, kada ku biya kuɗi don karɓar kuɗi, kuma ku kai ƙarar masu shakku.',
  shReportBuyer: 'Kai ƙara',
  shBlockBuyer: 'Toshe',
  shReportReasonLabel: 'Me ya sa kuke kai ƙarar wannan mai saye?',
  shReportSubmit: 'Adana ƙara',
  shReportedToast: 'An adana ƙara a wannan na’ura.',
  shBlockedBadge: 'An toshe',
  shBlockedToast: 'An toshe wannan mai saye.',
  shOrderUpdated: 'An sabunta oda.',
  shStockSoldOutNote: 'Kaya ya ragu kuma ya zama "Ya ƙare".',
  shShopName: 'Sunan shago',
  shFirstName: 'Sunanka na farko',
  shState: 'Jiha',
  shLga: 'Ƙaramar hukuma (LGA)',
  shShowLocation: 'Nuna inda nake (jiha da LGA) ga masu saye',
  shLocationHiddenNote: 'An ɓoye jiha da LGA daga masu saye.',
  shAboutFarm: 'Game da gonata',
  shShopPhoto: 'Hoton shago',
  shCropsGrown: 'Amfanin gonar da nake nomawa',
  shCropsGrownHint: 'Raba da waƙafi (misali: Masara, Tumatir, Barkono)',
  shSaveShop: 'Adana shafin shago',
  shShopSaved: 'An adana shafin shago.',
  shPreviewShop: 'Duba shago kamar mai saye',
  shClosePreview: 'Rufe dubawa',
  shPreviewBanner: 'Kallon mai saye',
  shBadgePhoneConfirmed: 'An tabbatar da lambar waya',
  shBadgeVerifiedFarm: 'Gona mai tabbaci',
  shReviewsLabel: 'sharhi',
  shNoReviewsYet: 'Babu sharhi tukuna',
  shNoLocationPublic: 'Manomi ya ɓoye inda yake',
  shPriceGuideTitle: 'Jagorar farashi',
  shPriceGuideNotice: 'Kiyasi ne. Farashi yana bambanta ta kasuwa da lokaci.',
  shPriceGuideUpdated: 'An sabunta',
  shPriceNoData: 'Babu kiyasi tukuna',
  shLogMarketPrice: 'Ƙara farashin kasuwa na baya-bayan nan',
  shMarketName: 'Sunan kasuwa',
  shSaveMarketPrice: 'Adana farashi',
  shYourPricesTitle: 'Farashin da ka adana a wannan na’ura',
  shPriceSaved: 'An adana farashin kasuwa.',
  shStorageTitle: 'Shawarwarin ajiya',
  shStorageDraftNotice: 'Daftari: a duba tare da ƙwararre.',
  shStorageShelfLife: 'Tsawon lokacin ajiya',
  shHandoverNote: 'An cika daga bayanan amfanin gonarka. Don Allah shigar da farashi ka zaɓi matsayi.',
  shOrderCountNote: 'Babu iyaka ga kaya ko oda.',
  // Farm Map (PRO preview)
  fmTitleBefore: 'Taswirar ',
  fmTitleHighlight: 'gona',
  fmSubtitle: 'Duba gonarka, sassa da amfanin gona a wuri ɗaya mai sauƙi.',
  fmProBadge: 'PRO',
  fmBack: 'Koma',
  fmPreviewBanner: 'Kana kallon samfoti da bayanan misali. Taswirar gona tana cikin PRO.',
  fmWhatProGives: 'Abin da PRO ke bayarwa',
  fmProModalTitle: 'Taswirar gona a PRO',
  fmProModalBullets1: 'Gonaki da yawa a wuri ɗaya',
  fmProModalBullets2: 'Sassa marasa iyaka',
  fmProModalBullets3: 'Masu aiki su ga sassan da aka ba su kaɗai',
  fmProHonestNote: 'PRO bai fito ba tukuna. Bincike, bayanan amfani da bayanan gona na kyauta ba su canza ba.',
  fmFreeLimitsNote: 'Iyakokin kyauta suna nan: bincike 150 a mako, bayanan amfani 150, bayanan gona 150.',
  fmUpgradeBtn: 'Haɓaka zuwa PRO (na nan tafe)',
  fmClose: 'Rufe',
  fmTabMap: 'Taswira',
  fmTabSectors: 'Sassa',
  fmTabCrops: 'Amfani',
  fmTabSummary: 'Taƙaitawa',
  fmSampleBadge: 'MISALI',
  fmSampleBanner: 'Gonaki misali mai sassa 5. Za ka iya cire shi da taɓawa ɗaya.',
  fmRemoveSample: 'Cire misali',
  fmLoadSample: 'Saka misali',
  fmSampleRemovedToast: 'An cire gonar misali.',
  fmStatusHealthy: 'Lafiya lau',
  fmStatusAttention: 'Yana buƙatar kulawa',
  fmStatusProblem: 'An samu matsala',
  fmStatusHarvestSoon: 'Girbi ya kusa',
  fmStatusResting: 'Ƙasa tana hutu',
  fmStageResting: 'Ƙasa tana hutu',
  fmStageUnknown: 'Ba a san mataki ba (kiyasi)',
  fmStageLandPrep: 'Shirin ƙasa (kiyasi)',
  fmStageSeedling: 'Sabon shuka (kiyasi)',
  fmStageVegetative: 'Ganye na girma (kiyasi)',
  fmStageFlowering: 'Fure / ’ya’ya (kiyasi)',
  fmStageHarvestReady: 'Girbi ya kusa (kiyasi)',
  fmZoomIn: 'Faɗaɗa',
  fmZoomOut: 'Rage',
  fmListViewToggle: 'Jeri',
  fmMapViewToggle: 'Taswira',
  fmLegendTitle: 'Ma’anar launuka',
  fmMarkGps: 'Saka alamar inda gonata take',
  fmGpsSaved: 'An adana wurin gona a wannan na’ura',
  fmGpsCopy: 'Kwafi',
  fmGpsCopied: 'An kwafi wurin gona.',
  fmGpsDenied: 'An ƙi izinin GPS. Har yanzu za ka iya amfani da taswirar.',
  fmGpsUnavailable: 'Babu GPS a wannan na’ura. Har yanzu za ka iya amfani da taswirar.',
  fmSectorCrop: 'Amfanin gona',
  fmSectorPlanting: 'Ranar shuka',
  fmSectorHarvest: 'Ranar girbi',
  fmSectorStage: 'Matakin girma',
  fmSectorArea: 'Girma',
  fmSectorWater: 'Tushen ruwa',
  fmSectorSoil: 'Bayanin ƙasa',
  fmSectorLastScan: 'Binciken ƙarshe',
  fmSectorLastTreatment: 'Maganin ƙarshe',
  fmSectorNone: 'Babu bayani tukuna',
  fmBtnScanSector: 'Binciki wannan sashi',
  fmBtnOpenCropRecord: 'Buɗe bayanan amfani',
  fmBtnAddFarmRecord: 'Ƙara bayanin gona',
  fmListen: 'Saurara',
  fmSafetyLine: 'Kiyasin AI ne. Bi alamar kwalbar magani, sa kayan kariya, nisanta yara da dabbobi, kuma ka tambayi jami’in gona.',
  fmAddSector: 'Ƙara sashi',
  fmEditSector: 'Gyara sashi',
  fmSectorName: 'Sunan sashi',
  fmAreaValue: 'Girman ƙasa',
  fmAreaUnit: 'Ma’auni',
  fmUnitSqm: 'Mita murabba’i',
  fmUnitPlots: 'Filaye',
  fmUnitAcres: 'Eka',
  fmUnitHectares: 'Hekta',
  fmShapeLabel: 'Siffa mai sauƙi',
  fmShapeRect: 'Rectangle',
  fmShapeSquare: 'Square',
  fmShapeWide: 'Faɗi',
  fmShapeTall: 'Tsawo',
  fmShapeL: 'Siffar L',
  fmSurveyDisclaimer: 'Zane mai sauƙi ne — ba auna ƙasa na gaske ba.',
  fmWaterRainFed: 'Ruwan sama',
  fmWaterIrrigated: 'Noman rani',
  fmAssignWorkers: 'Raba wa ma’aikata (suna ganin sassansu kaɗai)',
  fmNoWorkersYet: 'Babu ma’aikata a ƙungiyar gona tukuna.',
  fmSaveSector: 'Adana sashi',
  fmSectorSaved: 'An adana sashi.',
  fmSectorDeleted: 'An cire sashi.',
  fmDeleteSectorTitle: 'A goge wannan sashi?',
  fmDeleteSectorBody: 'Wannan zai cire sashin daga wannan na’ura.',
  fmOwnLimitReached: 'Samfoti na kyauta yana ba da sashi 1 na kanka. Sassa marasa iyaka suna cikin PRO.',
  fmWorkerOnlyAssigned: 'Kallon ma’aikaci: sassan da aka ba ka kaɗai.',
  fmNoAssignedSectors: 'Ba a ba ka wani sashi tukuna ba.',
  fmNoSectorsYet: 'Babu sassa tukuna.',
  fmEstimateNotice: 'Kiyasi ne. Yawan amfani ya dogara da yanayi, iri, ƙasa da kulawa.',
  fmNoYieldData: 'Babu kiyasin yawan amfani ga wannan amfanin gona tukuna.',
  fmExpectedYield: 'Kiyasin yawan amfani',
  fmHarvestWindow: 'Lokacin girbi',
  fmAreaChartTitle: 'Ƙasar da aka shuka (hekta)',
  fmSumTotalArea: 'Jimillar ƙasa',
  fmSumSectors: 'Sassa',
  fmSumCrops: 'Amfanin gona',
  fmSumAttention: 'Suna buƙatar kulawa',
  fmSumNextHarvest: 'Girbi na gaba',
  fmSumTreatments: 'Magungunan kakar',
  fmSumSpent: 'Kuɗin da aka kashe',
  fmSumEarned: 'Kuɗin da aka samu',
  fmShareSummary: 'Raba taƙaitawa a WhatsApp',
  fmCopySummary: 'Kwafi taƙaitawa',
  fmSummaryCopied: 'An kwafi taƙaitawa.',
  fmOwnSectorsUsed: 'Gwajin kyauta: {used} cikin 1',
  fmRestingCropHint: 'Bar shi babu komai idan ƙasa tana hutu',
  // My Profile, Settings, PWA, Backup, Help, About, Privacy
  prBack: 'Koma',
  prTitleBefore: 'Bayanan ',
  prTitleHighlight: 'kaina',
  prRoleTeamMember: 'Memban ƙungiyar gona',
  prLgaLabel: 'Karamar hukuma (LGA)',
  prEditBtn: 'Gyara',
  prRowLanguage: 'Harshe',
  prRowTextSize: 'Girman rubutu',
  prRowVoice: 'Sauraro da murya',
  prRowPlan: 'Tsarina',
  prRowLimits: 'Iyakokina',
  prRowTeam: 'Shigar ƙungiya',
  prRowInstall: 'Sanya BEE',
  prRowBackup: 'Ajiya da dawo da bayanai',
  prRowHelp: 'Taimako da tsaro',
  prRowAbout: 'Game da BEE',
  prRowSignOut: 'Fita',
  prLangHint: 'Yana canza dukkan manhajar nan take kuma yana tunawa da zaɓinka.',
  prTextNormal: 'Na al’ada',
  prTextLarge: 'Babba',
  prTextXLarge: 'Babba sosai',
  prHighContrast: 'Bambancin launi mai ƙarfi',
  prHighContrastHint: 'Yana sanya rubutu ya yi duhu da layuka su fito fili.',
  prReduceMotion: 'Rage motsi',
  prReduceMotionHint: 'Yana kashe motsi da sauye-sauyen allo.',
  prVoiceLabel: 'Murya',
  prVoiceAuto: 'Muryar waya ta asali',
  prVoiceSpeed: 'Gudu',
  prSpeedSlow: 'A hankali',
  prSpeedNormal: 'Na al’ada',
  prSpeedFast: 'Da sauri',
  prVoiceTestBtn: 'Gwada murya',
  prVoiceTestSentence: 'Sannu. Mataimakin gonarka BEE yana shirye ya karanta maka bayani.',
  prVoiceNoMatch: 'Wannan wayar ba ta da muryar wannan harshe tukuna. An yi amfani da muryar waya ta asali.',
  prVoiceUnsupported: 'Wannan burauzar ba ta iya karanta rubutu a bayyane a wannan wayar.',
  prPlanFreeTitle: 'Tsarin kyauta',
  prPlanFreeDesc: 'Bincike, bayanai da kayan kasuwarka suna aiki a wannan wayar.',
  prPlanProTitle: 'PRO (yana zuwa nan ba da jimawa ba)',
  prPlanProB1: 'Bincike da bayanai marasa iyaka',
  prPlanProB2: 'Taswirar gona',
  prPlanProB3: 'Fiye da gona ɗaya',
  prPlanProB4: 'Shigar ƙungiya',
  prProNotifyBtn: 'Sanar da ni idan PRO ya shirya',
  prProNotifySaved: 'An ajiye a wannan wayar. Mun rubuta sha’awarka ga PRO ({date}).',
  prLimitsScansTitle: 'Binciken wannan makon',
  prLimitsScansReset: 'Yana sake farawa Litinin 12:00 am WAT',
  prLimitsCropTitle: 'Bayanin amfanin gona da aka ƙara',
  prLimitsFarmTitle: 'Bayanin gona da aka ƙara',
  prLimitsUsedOf: 'An yi amfani da {used} cikin {limit}',
  prLimitsFreeNote: 'Murya, kasuwa, fitar da bayanai, kodex da tarihi kyauta ne.',
  prTestSwitchLabel: 'Nuna sake saita iyakar gwaji',
  prTestOnlyBadge: 'Don gwaji kawai',
  prResetTestLimitsBtn: 'Sake saita iyakokin gwaji',
  prResetTestLimitsDone: 'An sake saita iyakokin gwaji zuwa 0 a wannan na’urar.',
  prTeamOwnerHint: 'Ƙara manajoji, ma’aikata ko masu kallo kuma ka zaɓi abin da kowa zai iya gani.',
  prTeamOpenBtn: 'Buɗe ƙungiyata',
  prTeamGuestHint: 'Ƙirƙiri asusun manomi kyauta don ƙara membobin ƙungiya.',
  prTeamMemberHint: 'Ka shiga a matsayin memban ƙungiya. Mai gona kaɗai zai iya sarrafa ƙungiyar.',
  prStatusOnline: 'A kan layi',
  prStatusOffline: 'Babu intanet',
  prOfflineNotice: 'Babu intanet. Bincike da murya suna buƙatar intanet. Bayananka, kodex da tarihi suna ci gaba da aiki.',
  prLastUpdated: 'Sabuntawa ta ƙarshe',
  prUpdateAvailable: 'Akwai sabuntawa. Sabunta allo',
  prRefreshBtn: 'Sabunta',
  prInstallBtn: 'Sanya BEE',
  prInstalledText: 'An sanya BEE a wayar',
  prInstallIosTitle: 'Sanya a iPhone ko iPad',
  prInstallIosStep1: 'Danna Share a ƙasan Safari.',
  prInstallIosStep2: 'Danna Add to Home Screen.',
  prInstallUnsupported: 'Wannan burauzar ba ta iya sanya BEE kai tsaye. Buɗe shafin a Chrome (Android) ko Safari (iPhone).',
  prBackupWarn: 'An ajiye bayananka a wannan wayar. Idan wayar ta ɓace ko aka goge burauza, za su iya ɓacewa. Ka riƙa ajiya akai-akai.',
  prBackupBtn: 'Ajiye bayanaina',
  prBackupDone: 'An sauke fayil ɗin ajiya. Ajiye shi a wuri mai tsaro.',
  prRestoreBtn: 'Dawo da bayanai daga ajiya',
  prRestoreSummaryTitle: 'A maye gurbin bayanai da wannan ajiyar?',
  prRestoreSummaryBody: 'An ajiye ranar {date}. Bayanan gona: {farm}, Mai saye: {buyer}, Bincike: {scans}, Amfanin gona: {crops}, Sashen taswira: {sectors}. PIN ɗinka ba ya cikin wannan fayil.',
  prRestoreConfirmBtn: 'Ee, dawo da ajiya',
  prRestoreDone: 'An dawo da bayanai a wannan wayar.',
  prRestoreError: 'Ba a iya karanta fayil ɗin ba. Zaɓi ingantaccen fayil ɗin ajiyar BEE.',
  prDeleteDataTitle: 'Goge bayanaina',
  prDeleteDataBtn: 'Goge bayanaina',
  prDeleteStep1Body: 'Wannan zai goge asusunka, bincike, bayanan amfanin gona, bayanan gona, taswira da kayan shagonka gaba ɗaya daga wannan wayar.',
  prDeleteStep2Prompt: 'Rubuta DELETE don tabbatar da goge dukkan bayananka.',
  prDeleteWord: 'DELETE',
  prDeleteConfirmFinal: 'Goge komai',
  prHelpTitle: 'Yadda ake amfani da BEE',
  prHelpListen: 'Saurara',
  prHelpScanTitle: 'Binciken ganye',
  prHelpScanBody: 'Buɗe Bincike, ɗauki hoton ganye ɗaya mai haske a rana, ka jira sakamako. Yana buƙatar intanet.',
  prHelpMixTitle: 'Haɗa magani cikin aminci',
  prHelpMixBody: 'Buɗe Haɗawa da adadi, shigar da girman gona da umarnin kwalbar magani, kuma ka sanya kayan kariya.',
  prHelpRecordsTitle: 'Ajiye bayanai',
  prHelpRecordsBody: 'Ajiye ayyukan gona, magani, kuɗi da ciniki a Bayanan amfanin gona da gona. Yana aiki ba tare da intanet ba.',
  prHelpMarketTitle: 'Sayar da amfanin gona',
  prHelpMarketBody: 'Ƙara amfanin gonarka a Sayar da amfanin gonata, duba jagorar farashi da ajiya, kuma ka sarrafa odar masu saye.',
  prSafetyTitle: 'Tuna tsaro',
  prSafetyBody: 'Ƙiyasin AI ne. Bi umarnin jikin kwalba, sanya kayan kariya, nesanta yara da dabbobi, kuma ka tuntubi jami’in gona idan matsalar ta yi tsanani.',
  prAboutVersion: 'Sigar',
  prAboutTagline: 'Nuna. Bincika. Warkar. Sayar.',
  prAboutDraftNote: 'Magunguna da bayanan kodex daftari ne da ƙwararrun noma za su duba.',
  prAboutPrivacySummary: 'Bayananka suna kan wannan wayar. Babu abin da ke barin na’urarka sai hotunan bincike da tambayoyin murya da aka tura don samun amsa.',
  prAboutPrivacyLink: 'Karanta shafin Sirri',
  prAboutContactLabel: 'Hanyar tuntuɓa',
  prAboutContactValue: 'Wurin tuntuɓa — za a ƙara imel kafin ƙaddamarwa.',
  prPrivacyTitleBefore: 'Shafin ',
  prPrivacyTitleHighlight: 'sirri',
  prPrivacyDraftBadge: 'Draft: a duba shi kafin ƙaddamarwa.',
  prPrivacyCollectTitle: 'Abin da muke tattarawa',
  prPrivacyCollectBody: 'Sunanka, lambar waya, jiha, LGA, bayanan gona da amfanin gona, kayan shago, da hotunan ganye da ka zaɓa ka bincika.',
  prPrivacyWhyTitle: 'Dalilin amfani da shi',
  prPrivacyWhyBody: 'Don tsara tarihin gonarka, nuna jagorar haɗa magani da girbi, da ba da amsar bincike ko murya.',
  prPrivacyWhereTitle: 'Inda ake ajiyewa',
  prPrivacyWhereBody: 'Asusu, bayanai da saitunanka suna kan wannan wayar. Hoton bincike da tambayar murya kawai ake turawa don samun amsa.',
  prPrivacyDeleteTitle: 'Yadda ake gogewa',
  prPrivacyDeleteBody: 'Je Bayanan kaina, buɗe Ajiya da dawo da bayanai, ka danna Goge bayanaina.',
  prPrivacyNdpaTitle: 'Dokar Kare Bayanai ta Najeriya (NDPA)',
  prPrivacyNdpaBody: 'An tsara wannan manhajar don bin ƙa’idodin NDPA: ƙananan bayanai, dalili bayyananne, iko a hannunka da gogewa mai sauƙi.',
  prSignOutTitle: 'Fita?',
  prSignOutBody: 'Bayananka za su kasance lafiya a wannan wayar. Za ka iya sake shiga da lambar waya da PIN ɗinka.',
  prDone: 'An gama',
  imgHeroFarmer: 'Manomi yana murmushi a gonar masara da rogo da safe',
  imgScanCrop: 'Manomi yana ɗaukar hoton ganye da waya',
  imgMixQuantity: 'Gwangwanin ban ruwa, kofin awo da safar hannu a kan tebur',
  imgMarketProduce: 'Kwandon tumatir, masara, doya, wake da barkono',
  imgFarmField: 'Layukan rogo da masara kore a gonar safe',
  imgCropRecord: 'Manomi yana rubutu a littafi kusa da tumatir da barkono',
  imgCropMaize: 'Sabuwar masara a cikin kwando',
  imgCropTubers: 'Sabuwar doya da rogo a kan tabarma',
  imgSampleMaize: 'Hoton ganyen masara daga kusa',
  imgSampleTomato: 'Hoton ganyen tumatir daga kusa',
  imgSampleCocoa: 'Ganyen koko kore masu kyalli',
  imgStepPhoto: 'Ɗaukar hoton ganye da waya',
  imgStepAnswer: 'Auna ruwa da magani a kan tebur',
  imgStepSell: 'Amfanin gona a shirye don kasuwa',
  shCategoriesTitle: 'Rukunan shago',
  shAllCategories: 'Duka',
};

export const TRANSLATIONS: Record<Language, Translations> = {
  en,
  yo,
  ig,
  ha,
};

export function getTranslations(lang: Language): Translations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}

export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const val = values[key];
    return val !== undefined ? String(val) : `{${key}}`;
  });
}
