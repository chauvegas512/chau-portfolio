(function (root) {
  function makeAward(entry) {
    entry.previewUrl = entry.certificateId
      ? 'https://drive.google.com/thumbnail?id=' + entry.certificateId + '&sz=w1200'
      : '';
    return entry;
  }

  root.SF_AWARDS = [
    makeAward({
      id: 1,
      title: 'Certificate of Scholarship - Hyundai Motor Chung Mong-Koo (for exchange semester at Hanyang University)',
      issuer: 'Hyundai Motor Chung Mong-Koo Foundation',
      date: '2025-08-26',
      category: 'Scholarships',
      sourceCategory: 'Scholarship & Academic Regcognition',
      description: 'Scholarship for an exchange semester at Hanyang University.',
      featured: true,
      gallery: true,
      certificateId: '1YumRBrfptHyRNyC_o_Z4gVeuoIfjwTF4',
      certificateUrl: 'https://drive.google.com/file/d/1YumRBrfptHyRNyC_o_Z4gVeuoIfjwTF4/view?usp=drive_link'
    }),
    makeAward({
      id: 2,
      title: 'Certification of Achievement - Outstanding Performance for Two Consecutive Years in the Green Summer Volunteer Campaign',
      issuer: 'Executive Committee of the HCYU of University of Economics and Law, VNU-HCMC',
      date: '2025-08-01',
      category: 'Community & Volunteering',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '1uyW-YQbWKaMZou499mZPiP5qySpihXYd',
      certificateUrl: 'https://drive.google.com/file/d/1uyW-YQbWKaMZou499mZPiP5qySpihXYd/view?usp=sharing'
    }),
    makeAward({
      id: 3,
      title: 'Certificate of Achievement – Champion Award at Financial Arena 2025',
      issuer: 'Bao Tuoi Tre',
      date: '2025-06-15',
      category: 'Competitions',
      sourceCategory: 'Competition',
      featured: true,
      gallery: true,
      certificateId: '1fGBbN2vS_VFcLNRd94pXf30vy_tErzpS',
      certificateUrl: 'https://drive.google.com/file/d/1fGBbN2vS_VFcLNRd94pXf30vy_tErzpS/view?usp=sharing'
    }),
    makeAward({
      id: 4,
      title: 'Certification of Achievement "VNU Advanced Youth follow President Ho Chi Minh’s wills" in 2021 - 2025',
      issuer: 'Steering Committee of the HCYU of HCMC Vietnam National University',
      date: '2025-05-19',
      category: 'Leadership',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: true,
      gallery: true,
      certificateId: '1wZPhJxpJ0agDNaaLWRqVNL5Du_Tfg-NF',
      certificateUrl: 'https://drive.google.com/file/d/1wZPhJxpJ0agDNaaLWRqVNL5Du_Tfg-NF/view?usp=sharing'
    }),
    makeAward({
      id: 5,
      title: 'Certificate of Achievement – “UEL Youth Following President Ho Chi Minh’s Ideals” (2025)',
      issuer: 'Ban Chấp hành Đảng bộ Trường Đại học Kinh tế - Luật',
      date: '2025-05-18',
      category: 'Leadership',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '',
      certificateUrl: ''
    }),
    makeAward({
      id: 6,
      title: 'Certificate of Achievement – Outstanding Youth Union and Student Association Officer (2025)',
      issuer: 'Ban Chấp hành Đoàn trường Đại học Kinh tế - Luật, ĐHQG-HCM',
      date: '2025-03-20',
      category: 'Leadership',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: true,
      gallery: true,
      certificateId: '1YnSxBam18q5nvXtp3fTA7rMvLAF8kSKn',
      certificateUrl: 'https://drive.google.com/file/d/1YnSxBam18q5nvXtp3fTA7rMvLAF8kSKn/view?usp=sharing'
    }),
    makeAward({
      id: 7,
      title: 'Certificate of Student with 5 Good Criteria - University of Economics and Law',
      issuer: 'University of Economics and Law, VNU',
      date: '2024-11-13',
      category: 'Academic Recognition',
      sourceCategory: 'Scholarship & Academic Regcognition',
      featured: true,
      gallery: true,
      certificateId: '1O0qa0QxDhflib_hV6fqnRLI2zWf9XqfQ',
      certificateUrl: 'https://drive.google.com/file/d/1O0qa0QxDhflib_hV6fqnRLI2zWf9XqfQ/view?usp=sharing'
    }),
    makeAward({
      id: 8,
      title: 'Certificate of Students with Five Good Criteria - Finance - Banking Falcuty',
      issuer: 'Vietnam Union of Students of Ho Chi Minh City, Executive Committee of University of Economics and Law',
      date: '2024-10-21',
      category: 'Academic Recognition',
      sourceCategory: 'Scholarship & Academic Regcognition',
      featured: false,
      gallery: false,
      certificateId: '1A86BykBQ_WGiyICUGseUJB6upc8Z5vE9',
      certificateUrl: 'https://drive.google.com/file/d/1A86BykBQ_WGiyICUGseUJB6upc8Z5vE9/view?usp=sharing'
    }),
    makeAward({
      id: 9,
      title: 'Certificate of Appreciation for Contributions to HCYU activities and Student engagement at UEL 2023-2024',
      issuer: 'Executive Committee of the HCYU of University of Economics and Law, VNU-HCMC',
      date: '2024-09-24',
      category: 'Community & Volunteering',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '1ROhn-G-XGQoDIQSD5CFCh3NX01pFvznv',
      certificateUrl: 'https://drive.google.com/file/d/1ROhn-G-XGQoDIQSD5CFCh3NX01pFvznv/view?usp=sharing'
    }),
    makeAward({
      id: 10,
      title: 'Certification of Appreciation for Participation in TechYouth Incubator Program - UpYouth 2024',
      issuer: 'UpYouth',
      date: '2024-09-01',
      category: 'Entrepreneurship',
      sourceCategory: 'Entrepreneurship',
      featured: false,
      gallery: false,
      certificateId: '17_RpW8sO3dcUy1NI0upxbiRLZDTp613_',
      certificateUrl: 'https://drive.google.com/file/d/17_RpW8sO3dcUy1NI0upxbiRLZDTp613_/view?usp=sharing'
    }),
    makeAward({
      id: 11,
      title: 'Certification of Outstanding Performance in Green Summer Volunteer Campaign at Thoi An Ward 2024',
      issuer: 'People\'s Committee of Thoi An Ward, District 12',
      date: '2024-08-02',
      category: 'Community & Volunteering',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '14iH14dfXYpAEp36eaq1MRyh4_qql7QJ9',
      certificateUrl: 'https://drive.google.com/file/d/14iH14dfXYpAEp36eaq1MRyh4_qql7QJ9/view?usp=sharing'
    }),
    makeAward({
      id: 12,
      title: 'Certificate of Appreciation for Contributions to Green Summer Volunteer Campaign, Vietnam National University 2024',
      issuer: 'Steering Committee of the HCYU of HCMC Vietnam National University',
      date: '2024-07-31',
      category: 'Community & Volunteering',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '1bKPGgqNFSn0zvFiO4b62jBpUODLZHLD9',
      certificateUrl: 'https://drive.google.com/file/d/1bKPGgqNFSn0zvFiO4b62jBpUODLZHLD9/view?usp=sharing'
    }),
    makeAward({
      id: 13,
      title: 'Certification of Outstanding Performance in Green Summer Volunteer Campaign 2024 - District 12',
      issuer: 'Standing Committee of the HCYU of District 12',
      date: '2024-07-30',
      category: 'Community & Volunteering',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '1TPTarB-iwbRKWDMFlzyKPVPAGTTHzSNn',
      certificateUrl: 'https://drive.google.com/file/d/1TPTarB-iwbRKWDMFlzyKPVPAGTTHzSNn/view?usp=sharing'
    }),
    makeAward({
      id: 14,
      title: 'Certificate of Appointment for Participation in National Young Leaders Fellowship 2024',
      issuer: 'Halogen (Singapore)',
      date: '2024-06-15',
      category: 'Leadership',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: true,
      gallery: true,
      certificateId: '1NGv7qi6k_fVpdMbr5yd0ZOasDfKpDAAf',
      certificateUrl: 'https://drive.google.com/file/d/1NGv7qi6k_fVpdMbr5yd0ZOasDfKpDAAf/view?usp=sharing'
    }),
    makeAward({
      id: 15,
      title: 'Certificate of Best Perfomance in Youth Months 2024',
      issuer: 'Executive Committee of the HCYU of University of Economics and Law, VNU-HCMC',
      date: '2024-04-04',
      category: 'Leadership',
      sourceCategory: 'Leadership & Youth Community Recognition',
      featured: false,
      gallery: false,
      certificateId: '13E-pUZqmXgPkWmC3GaVQVwDW-OrqSiJ_',
      certificateUrl: 'https://drive.google.com/file/d/13E-pUZqmXgPkWmC3GaVQVwDW-OrqSiJ_/view?usp=sharing'
    }),
    makeAward({
      id: 16,
      title: 'Certification of Achievement in Provincial English Gifted Student Competition 2022 - 2023',
      issuer: 'Department of Education and Training of Ho Chi Minh City',
      date: '2022-12-28',
      category: 'Competitions',
      sourceCategory: 'Scholarship & Academic Regcognition',
      featured: false,
      gallery: false,
      certificateId: '1_Df5ZY0Nyk2Y3U_J3YrwXTwLgPTWUPpc',
      certificateUrl: 'https://drive.google.com/file/d/1_Df5ZY0Nyk2Y3U_J3YrwXTwLgPTWUPpc/view?usp=sharing'
    })
  ];
})(window);
