// Internationalization system for English and Japanese

import { Language } from './types';

export const translations = {
  en: {
    // Common
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      submit: 'Submit',
      cancel: 'Cancel',
      confirm: 'Confirm',
      delete: 'Delete',
      edit: 'Edit',
      save: 'Save',
      back: 'Back',
      next: 'Next',
      close: 'Close',
      search: 'Search',
      filter: 'Filter',
      reset: 'Reset',
    },
    
    // Navigation
    nav: {
      home: 'Home',
      clinics: 'Clinics',
      about: 'About',
      contact: 'Contact',
      adminLogin: 'Clinic Admin',
    },
    
    // Home/Landing Page
    home: {
      title: 'Find Your Perfect Appointment',
      subtitle: 'Browse available appointment slots from trusted clinics and book with confidence',
      searchPlaceholder: 'Search by clinic name or specialty...',
      browseSlots: 'Browse Available Slots',
      howItWorks: 'How It Works',
      step1Title: 'Browse Clinics',
      step1Description: 'Find trusted medical facilities and available time slots',
      step2Title: 'Request Booking',
      step2Description: 'Submit your preferred appointment with contact information',
      step3Title: 'Get Confirmed',
      step3Description: 'Receive confirmation from the clinic via email or LINE',
    },
    
    // Clinic List
    clinics: {
      title: 'Available Clinics',
      noResults: 'No clinics found',
      viewDetails: 'View Details',
      availableSlots: 'Available Slots',
      specialties: 'Specialties',
    },
    
    // Slots
    slots: {
      title: 'Available Appointment Slots',
      noSlots: 'No available slots found',
      filterByClinic: 'Filter by Clinic',
      filterByDate: 'Filter by Date',
      allClinics: 'All Clinics',
      sortBy: 'Sort By',
      earliest: 'Earliest First',
      latest: 'Latest First',
      date: 'Date',
      time: 'Time',
      duration: 'Duration',
      minutes: 'minutes',
      requestBooking: 'Request Booking',
      available: 'Available',
      booked: 'Booked',
    },
    
    // Booking Form
    booking: {
      title: 'Request Appointment',
      patientName: 'Full Name',
      patientNamePlaceholder: 'Enter your full name',
      patientEmail: 'Email Address',
      patientEmailPlaceholder: 'your.email@example.com',
      patientPhone: 'Phone Number',
      patientPhonePlaceholder: '+81 90-1234-5678',
      message: 'Message (Optional)',
      messagePlaceholder: 'Any specific concerns or requests...',
      submitRequest: 'Submit Request',
      confirmationTitle: 'Booking Request Submitted!',
      confirmationMessage: 'Your appointment request has been sent to the clinic. You will receive a confirmation notification soon.',
      requestId: 'Request ID',
      notificationSent: 'Notification sent via email',
      backToHome: 'Back to Home',
    },
    
    // Admin
    admin: {
      loginTitle: 'Clinic Admin Login',
      email: 'Email',
      password: 'Password',
      login: 'Login',
      logout: 'Logout',
      dashboard: 'Dashboard',
      myClinic: 'My Clinic',
      manageSlots: 'Manage Slots',
      bookingRequests: 'Booking Requests',
      createSlot: 'Create New Slot',
      editSlot: 'Edit Slot',
      deleteSlot: 'Delete Slot',
      slotDate: 'Date',
      slotTime: 'Start Time',
      slotDuration: 'Duration (minutes)',
      slotNotes: 'Notes',
      noBookings: 'No booking requests',
      pending: 'Pending',
      confirmed: 'Confirmed',
      rejected: 'Rejected',
      confirmBooking: 'Confirm',
      rejectBooking: 'Reject',
      bookingDetails: 'Booking Details',
      patientInfo: 'Patient Information',
    },
  },
  
  ja: {
    // Common
    common: {
      loading: '読み込み中...',
      error: 'エラーが発生しました',
      submit: '送信',
      cancel: 'キャンセル',
      confirm: '確認',
      delete: '削除',
      edit: '編集',
      save: '保存',
      back: '戻る',
      next: '次へ',
      close: '閉じる',
      search: '検索',
      filter: 'フィルター',
      reset: 'リセット',
    },
    
    // Navigation
    nav: {
      home: 'ホーム',
      clinics: 'クリニック',
      about: '私たちについて',
      contact: 'お問い合わせ',
      adminLogin: 'クリニック管理者',
    },
    
    // Home/Landing Page
    home: {
      title: '最適な予約を見つける',
      subtitle: '信頼できるクリニックから利用可能な予約枠を閲覧し、安心して予約できます',
      searchPlaceholder: 'クリニック名または専門分野で検索...',
      browseSlots: '空き枠を見る',
      howItWorks: 'ご利用方法',
      step1Title: 'クリニックを探す',
      step1Description: '信頼できる医療施設と空き時間を探します',
      step2Title: '予約リクエスト',
      step2Description: '希望の予約と連絡先情報を送信します',
      step3Title: '確認を受ける',
      step3Description: 'メールまたはLINEでクリニックから確認を受け取ります',
    },
    
    // Clinic List
    clinics: {
      title: '利用可能なクリニック',
      noResults: 'クリニックが見つかりません',
      viewDetails: '詳細を見る',
      availableSlots: '空き枠',
      specialties: '専門分野',
    },
    
    // Slots
    slots: {
      title: '利用可能な予約枠',
      noSlots: '空き枠が見つかりません',
      filterByClinic: 'クリニックで絞り込み',
      filterByDate: '日付で絞り込み',
      allClinics: '全てのクリニック',
      sortBy: '並び順',
      earliest: '早い順',
      latest: '遅い順',
      date: '日付',
      time: '時間',
      duration: '所要時間',
      minutes: '分',
      requestBooking: '予約リクエスト',
      available: '空き',
      booked: '予約済み',
    },
    
    // Booking Form
    booking: {
      title: '予約リクエスト',
      patientName: '氏名',
      patientNamePlaceholder: 'フルネームを入力してください',
      patientEmail: 'メールアドレス',
      patientEmailPlaceholder: 'your.email@example.com',
      patientPhone: '電話番号',
      patientPhonePlaceholder: '090-1234-5678',
      message: 'メッセージ（任意）',
      messagePlaceholder: '特定の懸念や要望があれば...',
      submitRequest: 'リクエストを送信',
      confirmationTitle: '予約リクエストを送信しました！',
      confirmationMessage: '予約リクエストがクリニックに送信されました。まもなく確認通知を受け取ります。',
      requestId: 'リクエストID',
      notificationSent: 'メールで通知を送信しました',
      backToHome: 'ホームに戻る',
    },
    
    // Admin
    admin: {
      loginTitle: 'クリニック管理者ログイン',
      email: 'メールアドレス',
      password: 'パスワード',
      login: 'ログイン',
      logout: 'ログアウト',
      dashboard: 'ダッシュボード',
      myClinic: 'マイクリニック',
      manageSlots: '予約枠管理',
      bookingRequests: '予約リクエスト',
      createSlot: '新しい予約枠を作成',
      editSlot: '予約枠を編集',
      deleteSlot: '予約枠を削除',
      slotDate: '日付',
      slotTime: '開始時間',
      slotDuration: '所要時間（分）',
      slotNotes: 'メモ',
      noBookings: '予約リクエストはありません',
      pending: '保留中',
      confirmed: '確認済み',
      rejected: '拒否',
      confirmBooking: '確認',
      rejectBooking: '拒否',
      bookingDetails: '予約詳細',
      patientInfo: '患者情報',
    },
  },
};

export type TranslationKeys = typeof translations.en;

export function useTranslation(lang: Language) {
  return translations[lang];
}

