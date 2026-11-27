// ข้อมูลหน้า "สรุปสำหรับอาจารย์ที่ปรึกษา" (Advisor Brief — โครงสร้าง Top-Down จากภาพใหญ่สู่รายละเอียด)
// ลำดับ: 1. Roadmap 3 ปี -> 2. OKR รายเดือน -> 3. ส่วนงานพัฒนา -> 4. ทีม & บทบาทตาม OKR -> 5. งบ ดีล & Cut-Loss -> 6. ตอบข้อกังวล

export const ADVISOR_BRIEF_DATA = {
  topDownFlow: [
    { num: '1', emoji: '🗺️', label: 'Roadmap 3 ปี', href: '#advisor-roadmap' },
    { num: '2', emoji: '🎯', label: 'OKR รายเดือน', href: '#advisor-okr' },
    { num: '3', emoji: '🧩', label: 'ส่วนงานพัฒนา', href: '#advisor-parts' },
    { num: '4', emoji: '👥', label: 'ทีม & พี่ปิ๊ง', href: '#advisor-team' },
    { num: '5', emoji: '💰', label: 'งบ & Stop-Loss', href: '#advisor-budget' },
    { num: '6', emoji: '🛠️', label: 'สเปกต้นแบบแรก', href: '#advisor-prototype-spec' },
    { num: '7', emoji: '❓', label: 'ตอบข้อกังวล', href: '#advisor-concerns' }
  ],

  quickKpis: [
    {
      emoji: '🗺️',
      label: 'เป้าหมายปีที่ 1 (1x Scope)',
      value: 'TRL 7 รพ. + นิทรรศการ',
      sub: 'PetGuard ICU เป้าหลัก · Pressing Sense Feasibility'
    },
    {
      emoji: '💰',
      label: 'กองกลางโครงการปีที่ 1',
      value: '~500,000 ฿ (50:50)',
      sub: 'ตกลงแล้วถือเงินในมือ · แจ้งใช้จ่ายโปร่งใส'
    },
    {
      emoji: '🛡️',
      label: 'Project Stop-Loss รายรอบ',
      value: 'ตั้งตามราคาเทสต์แรก',
      sub: 'ตรวจทุกด่าน: Continue · Repeat · Stop',
      darkIcon: true
    },
    {
      emoji: '👥',
      label: 'ทีมตอนนี้ & ส่วนที่ยังเปิด',
      value: 'มี 4 คน · เปิดรับ 2+1',
      sub: 'Pannathorn · พี่ปิ๊ง · หมอเอม · หมอแอร์รี่'
    }
  ],

  // 1. Technology Roadmap (This Year -> Next Year -> Next Next Year)
  technologyRoadmap: [
    {
      yearTag: 'ปีที่ 1 (12 เดือนหลังอนุมัติ)',
      scaleBadge: 'ขั้น 1x · งบ 500,000 ฿',
      emoji: '🏥',
      title: 'TRL 3 → TRL 7 ใช้งานจริง 1 เตียง + นิทรรศการ',
      highlight: true,
      focus: 'พิสูจน์คุณค่าคลินิกจริงและเปิดตัวต้นแบบร่วมกับ รพ.สัตว์ทองหล่อ',
      milestones: [
        '🛏️ PetGuard ICU (Priority 1): ทดสอบส่งเวรจริง 1 เตียงใน ICU (Shadow Pilot) จนผ่านเกณฑ์ TRL 7',
        '🗺️ Pressing Sense: ใช้ซอฟต์แวร์กลางร่วมกัน จบ Feasibility & ต้นทุนตัดสินใจ Pilot (ไป TRL 7 ได้ถ้าพร้อม)',
        '🎪 งานแสดงสินค้าสัตวแพทย์ (Exhibition): นำต้นแบบ PetGuard ICU ออกงานร่วมกับ PetThonglor ภายใน 1 ปี',
        '📜 เตรียมฐาน Commercial: ทบทวน Intended Use/มาตรฐาน และส่งมอบคู่มือ + ข้อเสนอบริการหลัง TRL 7'
      ]
    },
    {
      yearTag: 'ปีที่ 2 (Next Year)',
      scaleBadge: 'ขั้น 10x · ตัดสินใจหลัง TRL 7',
      emoji: '⚙️',
      title: 'Commercial Prototype & มาตรฐาน/อย. + นำร่องเชิงพาณิชย์',
      highlight: false,
      focus: 'ยกระดับต้นแบบที่ผ่านคลินิกแล้วสู่สินค้าพร้อมขายจริง โดยใช้หลักฐานปีที่ 1 ระดมทุน',
      milestones: [
        '🛡️ ยกระดับเป็น Commercial Prototype: ทดสอบความทนทาน มาตรฐาน/อย. และออกแบบเพื่อผลิตล็อตแรก',
        '🤝 ใช้ผล TRL 7 + งานนิทรรศการปีที่ 1 ขอทุนขยายผล/ระดมทุน (ไม่เอาเงินดำเนินงานบริษัทมาแบก 10x)',
        '💼 เริ่มโมเดลรายได้แรก: ค่าบำรุงรักษาฮาร์ดแวร์ (MA) + Software Subscription & Data Analytics ใน รพ.นำร่อง'
      ]
    },
    {
      yearTag: 'ปีที่ 3 (Next Next Year)',
      scaleBadge: 'ขั้น 100x · ขยายตลาด',
      emoji: '🚀',
      title: 'Commercialization & Mass Scaling (ขยายเครือข่าย รพ.สัตว์)',
      highlight: false,
      focus: 'ผลิตจำนวนมาก ลดต้นทุนต่อหน่วย และขยายสู่ตลาดโรงพยาบาลสัตว์เต็มรูปแบบ',
      milestones: [
        '🏭 Mass Market Scaling / China Model: ปรับสายการผลิตเพื่อลดต้นทุนต่อหน่วยเมื่อมีคำสั่งซื้อชัดเจน',
        '🌐 ขยายการติดตั้งไปยังเครือข่ายโรงพยาบาลสัตว์และคลินิกผ่านพันธมิตรและงานแสดงสินค้า',
        '📊 ต่อยอดกลุ่มผลิตภัณฑ์ Non-contact Pet Healthcare (PetGuard ICU + Pressing Sense + Analytics)'
      ]
    }
  ],

  // 2. OKR in Months (M0 -> M12)
  monthlyOkrs: [
    {
      period: 'เดือนที่ 0 (M0)',
      shortCode: 'M0',
      emoji: '🚀',
      trl: 'TRL 3 Baseline',
      objective: 'ปิดด่านก่อนจ่ายเงินและยืนยันฐานเทคโนโลยีเดิม',
      krs: [
        'ทำซ้ำรันกล้อง/แผ่นวัดเดิมที่ดีที่สุดได้ และทำบัญชีข้อจำกัดครบ',
        'ลงนามสิทธิ์ไฟล์/IP กับพี่ปิ๊ง + ตกลงข้อตกลงงบร่วมกับ PetThonglor',
        'ได้รายชื่อผู้อนุมัติพื้นที่และสิทธิ์ข้อมูลจาก PetThonglor'
      ]
    },
    {
      period: 'เดือนที่ 1 (M1)',
      shortCode: 'M1',
      emoji: '🔍',
      trl: 'Discovery → Spec',
      objective: 'เก็บเคสหน้างานจริงแล้วแปลงเป็นสเปกที่วัดผลได้',
      krs: [
        'จบ Insight Plan 4 วันกับหมอเอม (ICU), หมอแอร์รี่ (PS) และทีมข้างเตียง',
        'บันทึก 02_VOC → 06_Req_to_Spec ครบทั้ง 2 ผลิตภัณฑ์',
        'ยืนยันขนาดกรง ผ้าปู แนวสายไฟ และวิธีทำความสะอาดก่อนสั่งผลิต'
      ]
    },
    {
      period: 'เดือนที่ 2–3 (M2–3)',
      shortCode: 'M2–3',
      emoji: '🔧',
      trl: 'TRL 4 · Lab Bench',
      objective: 'พิสูจน์เส้นทางข้อมูลครบ 1 เตียงบนโต๊ะแล็บ',
      krs: [
        'Software A เชื่อมต่อตัวอ่าน, Replay ไฟล์มาตรฐาน และจับสายหลุดเป็น Gap ได้จริงก่อนจ่ายเงิน',
        'Pressing Sense แสดงแผนที่แรงกดคู่ในทิศทาง/สเกลเดียวกันได้',
        'AI B ส่งนิยามเหตุการณ์ คู่มือติดฉลาก และแผนประเมินผลเสร็จก่อนเก็บข้อมูลสัตว์'
      ]
    },
    {
      period: 'เดือนที่ 4–6 (M4–6)',
      shortCode: 'M4–6',
      emoji: '🐾',
      trl: 'TRL 5 · Animal Tests',
      objective: 'ทดสอบสุนัขเล็ก/แมวในสภาพจริงและตั้งเกณฑ์ตัวเลข',
      krs: [
        'รายงานชุดแรกวัด Missed / False / Usable Time แยกชนิดสัตว์และผ้าปู',
        'ตกลงเกณฑ์ตัวเลข Pass / Repeat / Stop ร่วมกับหมอเอมและหมอแอร์รี่',
        'เสริม Field Coordinator (PT) ดูแลความสม่ำเสมอของรอบทดสอบซ้ำ'
      ]
    },
    {
      period: 'เดือนที่ 7–9 (M7–9)',
      shortCode: 'M7–9',
      emoji: '⚙️',
      trl: 'TRL 6 · Integrated',
      objective: 'ยืนยันความเสถียรบนรอบข้อมูลใหม่และตัดสินใจขั้นถัดไปของ PS',
      krs: [
        'PetGuard ICU ผ่านเกณฑ์ Pilot บน Fresh Sessions ในเวิร์กโฟลว์ส่งเวรจริง',
        'สรุปรายงาน Feasibility & Costed Pilot Decision ของ Pressing Sense',
        'จบทบทวน Intended Use มาตรฐานการติดตั้ง และข้อจำกัดที่รองรับได้'
      ]
    },
    {
      period: 'เดือนที่ 10–12 (M10–12)',
      shortCode: 'M10–12',
      emoji: '🏥',
      trl: 'TRL 7 + Exhibition',
      objective: 'สาธิตใช้งานจริงในโรงพยาบาลและเปิดตัวในงานนิทรรศการ',
      krs: [
        'จบ One-Bed Shadow Pilot ส่งเวรจริงกับหมอเอม (ลงมติ Scoped TRL 7 ร่วมกัน)',
        'ส่งมอบคู่มือ รพ. (ใช้งาน/ล้าง/แจ้งซ่อม) + ข้อเสนอบริการหลัง TRL 7 แบบแยกงบ',
        'ออกงานแสดงสินค้าสัตวแพทย์ร่วมกับ PetThonglor (แยกวันจากตรวจรับคลินิก)'
      ]
    }
  ],

  // 3. Development Parts We Want
  developmentParts: [
    {
      id: 'hw',
      emoji: '🔧',
      title: '1. Hardware & Firmware',
      budgetTag: 'ICU 70k · PS 65k',
      ownerTag: 'พี่ปิ๊ง (P’Ping)',
      summary: 'แผ่นเซนเซอร์ใต้เบาะ (Non-wearable), ตัวอ่านสัญญาณสด, เฟิร์มแวร์ และกล้องอ้างอิง',
      deliverables: [
        'พิสูจน์การอ่านแผ่นวัดเดิมก่อนสั่งออกแบบ/ผลิตใหม่',
        'เช็กการติดตั้งในกรงจริง ผ้าปู แนวสายไฟ และวิธีทำความสะอาด',
        'ส่งมอบแบบวงจร เฟิร์มแวร์ และเอกสารอินเทอร์เฟซแบบทำซ้ำได้ทุก Build'
      ]
    },
    {
      id: 'sw',
      emoji: '💻',
      title: '2. Software Platform (แกนกลางร่วม)',
      budgetTag: 'Shared 100k + UI เฉพาะตัว',
      ownerTag: 'Software A (เปิดรับ)',
      summary: 'ซอฟต์แวร์แกนกลางชุดเดียวใช้ร่วม 2 สินค้า ไม่เสียชั่วโมงวิศวกรซ้ำซ้อน',
      deliverables: [
        'รับข้อมูล ลงเวลา บันทึก เล่นย้อนหลัง (Replay) และ Export Log',
        'แสดงช่วงสายหลุดหรือข้อมูลขาดตอนเป็น Gap อย่างชัดเจน',
        'หน้าจอ ICU (ไทม์ไลน์ส่งเวร 1 เตียง) และ PS (แผนที่แรงกดคู่ก่อน-หลังพลิกตัว)'
      ]
    },
    {
      id: 'ai',
      emoji: '🤖',
      title: '3. Data & AI Evaluation',
      budgetTag: 'รวมในแพ็กเกจ ICU/PS',
      ownerTag: 'AI B (เปิดรับ)',
      summary: 'ติดฉลากเหตุการณ์ เทียบผลกับวิดีโอ/ผู้สังเกต และประเมินความน่าเชื่อถือ',
      deliverables: [
        'วัด Missed / False / Usable Time แยกตามชนิดสัตว์ (สุนัขเล็ก/แมว) และผ้าปู',
        'แยกแยะการพลิกตัว vs ผ้าปูเปลี่ยน vs การจับตัวโดยเจ้าหน้าที่',
        'เทรนโมเดลเฉพาะเมื่อได้ชุดข้อมูลที่ทบทวนแล้วและได้รับสิทธิ์เทรนแยกจาก รพ.'
      ]
    },
    {
      id: 'tester',
      emoji: '🧪',
      title: '4. Field Tester & QA Coordination',
      budgetTag: 'Shared Field 40k',
      ownerTag: 'Field Coordinator (PT · M4+)',
      summary: 'ผู้ทดสอบและประสานงานภาคสนามเพื่อคุมคุณภาพรอบเก็บข้อมูลในโรงพยาบาล',
      deliverables: [
        'จัดตารางรอบทดสอบ ติดตั้งอุปกรณ์ และคุมเช็กลิสต์ซ้ำทุกครั้ง',
        'บันทึกเวอร์ชันฮาร์ดแวร์/ซอฟต์แวร์ และแจ้งปัญหาหน้างานให้ทีมแก้',
        'รวบรวมหลักฐานลง NPD Workbook (10_Test_Plan → 11_Beta_Trial → 13_Gate_Review)'
      ]
    },
    {
      id: 'clinical',
      emoji: '🩺',
      title: '5. Clinical Workflow & Governance',
      budgetTag: 'พันธมิตร รพ.สัตว์ทองหล่อ',
      ownerTag: 'หมอเอม · หมอแอร์รี่ · ผู้อนุมัติ รพ.',
      summary: 'การร่วมออกแบบจากหน้างานจริง ความปลอดภัยสัตว์ป่วย และการอนุมัติพื้นที่/ข้อมูล',
      deliverables: [
        'ร่วมทบทวนเคสส่งเวร ICU และเคสพลิกตัวผู้ป่วยในก่อนล็อกสเปก',
        'สิทธิ์พักใช้งานทันที (Safety Pause) หากอุปกรณ์รบกวนการดูแล',
        'ร่วมตรวจรับหลักฐาน TRL 7 และทบทวน Intended Use / มาตรฐาน'
      ]
    }
  ],

  // 4. Current Team, Where P'Ping Fits & Role x OKR Timeline Contribution
  currentTeam: {
    ppingSpotlight: {
      name: 'พี่ปิ๊ง (P’Ping)',
      role: 'Hardware & Firmware Lead (ภายใต้ทีมโครงการ FondTech)',
      status: 'วางบทบาทแล้ว · รอสรุปสัญญาสิทธิ์ไฟล์และเงื่อนไขก่อนจ่าย Build แรก',
      points: [
        'อยู่ตรงไหนในทีม: เป็นหัวหน้าสายฮาร์ดแวร์ของทั้ง PetGuard ICU และ Pressing Sense ทำงานร่วมกับ Pannathorn (Product Lead) และทีมสัตวแพทย์ตั้งแต่ขั้นลงพื้นที่',
        'ขอบเขตความรับผิดชอบ: สถาปัตยกรรมฮาร์ดแวร์ทั้งหมด, ประเมิน BOM & ชั่วโมงงาน, สร้างต้นแบบ (Dirty Prototype → Integrated Build) และแก้ไขตามผลหน้างาน',
        'การคานอำนาจและกำกับดูแล: FondTech (Pannathorn) ยังเป็นผู้ถือสิทธิ์จัดลำดับงานและคุมงบทุก Build และพี่ปิ๊งต้องส่งมอบไฟล์แบบ/เฟิร์มแวร์แบบทำซ้ำได้ทุกงวด'
      ]
    },
    haveNow: [
      {
        emoji: '🧭',
        name: 'Pannathorn',
        org: 'FondTech',
        role: 'Product & Program Lead',
        status: 'ประจำทีมแล้ว',
        statusType: 'ok',
        note: 'คุมแผน 12 เดือน, ลำดับความสำคัญ (ICU ก่อน), งบ 500k / Stop-Loss รายรอบ และตรวจรับระบบรวม'
      },
      {
        emoji: '🔧',
        name: 'พี่ปิ๊ง (P’Ping)',
        org: 'FondTech Project Team',
        role: 'Hardware & Firmware Lead',
        status: 'รอตกลงสิทธิ์ไฟล์/ดีล',
        statusType: 'warn',
        note: 'นำออกแบบ-สร้าง-แก้ฮาร์ดแวร์ทั้ง 2 ตัว เสนอทางเลือก BOM และราคาทุกรอบ Design Review'
      },
      {
        emoji: '🩺',
        name: 'หมอเอม',
        org: 'PetThonglor',
        role: 'Clinical Lead · PetGuard ICU',
        status: 'ระบุชื่อแล้ว',
        statusType: 'ok',
        note: 'นำเก็บเคส ICU, ทบทวนขั้นตอนส่งเวร, ออกแบบ Shadow Pilot และตรวจรับ TRL 7'
      },
      {
        emoji: '🦴',
        name: 'หมอแอร์รี่',
        org: 'PetThonglor',
        role: 'Clinical Lead · Pressing Sense',
        status: 'ระบุชื่อแล้ว',
        statusType: 'ok',
        note: 'นำเก็บเคสพลิกตัวผู้ป่วยใน (พร้อมมุมมองเวชศาสตร์ฟื้นฟู) และทบทวนแผนที่แรงกดคู่'
      }
    ],
    needToFill: [
      {
        emoji: '💻',
        name: 'Software A',
        org: 'FondTech',
        role: 'Software Platform Engineer',
        status: 'เปิดรับ (ต้องได้ก่อนเก็บข้อมูล)',
        statusType: 'danger',
        note: 'พัฒนาซอฟต์แวร์กลางบันทึก/Replay/Gap, ไทม์ไลน์ 1 เตียง และแผนที่คู่'
      },
      {
        emoji: '🤖',
        name: 'AI B',
        org: 'FondTech',
        role: 'Data & AI Evaluation',
        status: 'เปิดรับ (ต้องได้ก่อนเก็บข้อมูล)',
        statusType: 'danger',
        note: 'ทำนิยามเหตุการณ์, คู่มือติดฉลาก, วัด Missed/False และเทรนโมเดลหลังได้สิทธิ์'
      },
      {
        emoji: '🧪',
        name: 'Field Tester / Coordinator (PT)',
        org: 'FondTech',
        role: 'ผู้ทดสอบและประสานภาคสนาม',
        status: 'เพิ่มช่วงเก็บข้อมูลซ้ำ (M4+)',
        statusType: 'soft',
        note: 'ตั้งอุปกรณ์ คุมเช็กลิสต์ เวอร์ชัน บันทึกปัญหา และรวมหลักฐาน TRL 7'
      },
      {
        emoji: '🔐',
        name: 'ผู้อนุมัติพื้นที่/ข้อมูล & ทีมเวร',
        org: 'PetThonglor',
        role: 'Site/Data Approvers & Nurses',
        status: 'รอระบุรายชื่อ',
        statusType: 'warn',
        note: 'อนุมัติเข้าพื้นที่ เซนเซอร์ วิดีโอ สิทธิ์เทรน AI และจัดทีมข้างเตียงร่วมทดสอบ'
      }
    ],
    roleTimelineMatrix: [
      {
        id: 'pm',
        emoji: '🧭',
        role: 'Pannathorn',
        sub: 'Product Lead · มีแล้ว',
        highlight: false,
        activities: {
          M0: 'ปิดดีล 500k, สิทธิ์ไฟล์พี่ปิ๊ง & คุม Cut-Loss',
          M1: 'นำ Insight Plan 4 วัน & ล็อกสเปก QFD',
          'M2–3': 'คุมคิวงาน & ตรวจรับ Build แล็บ',
          'M4–6': 'ร่วมตั้งเกณฑ์ Pass/Stop & แจ้งใช้จ่าย รพ.',
          'M7–9': 'ทบทวน Intended Use & มติ Pressing Sense',
          'M10–12': 'ตรวจรับ TRL 7, ส่งคู่มือ & จัดนิทรรศการ'
        }
      },
      {
        id: 'pping',
        emoji: '🔧',
        role: 'พี่ปิ๊ง (P’Ping)',
        sub: 'Hardware Lead · จุดโฟกัส',
        highlight: true,
        activities: {
          M0: 'ร่วมเตรียมตัวและร่างแผนเซนเซอร์ที่ต้องใช้สำหรับProtoypeแรก',
          M1: 'ลง รพ. เช็กกรง ผ้าปู สายไฟ & ความสะอาด',
          'M2–3': 'พิสูจน์ตัวอ่านสด + ส่งข้อมูลเข้า PC (TRL 4)',
          'M4–6': 'ปรับแก้ฮาร์ดแวร์/แผ่นวัดตามผลสัตว์จริง',
          'M7–9': 'สร้างรุ่นบูรณาการ (TRL 6) & คุม BOM',
          'M10–12': 'เตรียมเครื่อง Shadow Pilot, คู่มือซ่อม & บูธ'
        }
      },
      {
        id: 'sw',
        emoji: '💻',
        role: 'Software A',
        sub: 'Software · เปิดรับ',
        highlight: false,
        activities: {
          M0: 'สรรหา & ประเมินชั่วโมงตามไมล์สโตน',
          M1: 'ออกแบบโครงสร้างข้อมูลจากเคสจริง',
          'M2–3': 'สร้างแกนกลาง บันทึก/Replay/จับ Gap',
          'M4–6': 'รองรับเก็บข้อมูลสัตว์จริง & Export Log',
          'M7–9': 'ขัดเกลาไทม์ไลน์ส่งเวร & แผนที่คู่ PS',
          'M10–12': 'ดูแลระบบช่วง Shadow Pilot & นิทรรศการ'
        }
      },
      {
        id: 'ai',
        emoji: '🤖',
        role: 'AI B',
        sub: 'Data & AI · เปิดรับ',
        highlight: false,
        activities: {
          M0: 'สรรหา & ตรวจข้อกำหนดสิทธิ์เทรน AI',
          M1: 'เก็บนิยามเหตุการณ์สำคัญจากหมอ',
          'M2–3': 'ทำคู่มือติดฉลาก & แผนประเมินผล',
          'M4–6': 'วัด Missed/False/Usable แยกสุนัข/แมว',
          'M7–9': 'เทรน & ยืนยันผลบน Fresh Sessions',
          'M10–12': 'สรุปรายงานความแม่นยำประกอบ TRL 7'
        }
      },
      {
        id: 'tester',
        emoji: '🧪',
        role: 'Field Tester (PT)',
        sub: 'QA ภาคสนาม · เสริม M4+',
        highlight: false,
        activities: {
          M0: '— (ช่วงเตรียมสัญญา)',
          M1: '— (ทีมหลักลงพื้นที่ร่วมกัน)',
          'M2–3': 'เตรียมเช็กลิสต์ทดสอบบนโต๊ะร่วมทีม',
          'M4–6': 'ตั้งอุปกรณ์ คุมรอบเก็บข้อมูลสัตว์จริง',
          'M7–9': 'บันทึกเวอร์ชัน & แจ้งจุดเสียหน้างาน',
          'M10–12': 'รัน Shadow Pilot & รวบรวมหลักฐาน NPD'
        }
      },
      {
        id: 'clinical',
        emoji: '🩺',
        role: 'หมอเอม & หมอแอร์รี่',
        sub: 'PetThonglor · ระบุชื่อแล้ว',
        highlight: false,
        activities: {
          M0: 'ระบุผู้อนุมัติพื้นที่ & สิทธิ์ข้อมูล รพ.',
          M1: 'ให้เคส ICU/พลิกตัว & ลองส่งเวร 4 วัน',
          'M2–3': 'ทบทวนเดโมบนโต๊ะก่อนนำเข้า รพ.',
          'M4–6': 'คุมรอบสัตว์จริง & ตั้งเกณฑ์ตัวเลข',
          'M7–9': 'ทดสอบผู้ใช้จริง & ร่วมลงมติ PS',
          'M10–12': 'ใช้ส่งเวรจริง (TRL 7) & ร่วมออกบูธ'
        }
      }
    ]
  },

  // 5. Budget, Deal Structure & Round-Based Project Stop-Loss (Professor View — Project-Focused)
  projectStopLoss: {
    steppingRule: {
      title: 'กติกาเพดานขั้นบันได (Stepping Stop-Loss) — ไม่ใช่เพดานเดียวตลอดปี',
      formula: 'เพดานรอบ N = งบสะสมที่จ่ายไปแล้ว + ราคารอบ N + เผื่อแก้งาน 1 รอบ (ตกลงร่วมกันก่อนออก PO)',
      note: 'ขยับเพดานขึ้นได้เฉพาะเมื่อ "ผ่านด่านก่อนหน้า" เท่านั้น · หากไม่ผ่าน หยุดทันทีที่เพดานของรอบนั้นเพื่อเซฟงบส่วนที่เหลือทั้งหมด'
    },
    icuRounds: [
      { round: 'รอบ 1', emoji: '🔬', name: 'Bench Test', gate: 'จับน้ำหนัก + สายหลุด (Gap) ได้ไหม?', detail: 'ทดสอบบนโต๊ะ 1 เตียง ยืนยันการเปลี่ยนน้ำหนักและการแจ้งสายหลุด', capLabel: 'เพดานสะสม ≤ 120k' },
      { round: 'รอบ 2', emoji: '🐾', name: 'Representative Bed', gate: 'แม่นยำผ่านเกณฑ์บนกรง/ผ้าปูจริงไหม?', detail: 'ติดตั้งในกรงและผ้าปูจริง เทียบผลกับวิดีโอ/ผู้สังเกตอ้างอิง', capLabel: 'เพดานสะสม ≤ 210k' },
      { round: 'รอบ 3', emoji: '👩‍⚕️', name: 'Staff Trial', gate: 'ทีมพยาบาลอ่านไทม์ไลน์และ Gap ถูกไหม?', detail: 'เจ้าหน้าที่ใช้ไทม์ไลน์คู่การดูแลปกติ ตรวจความเข้าใจและภาระงาน', capLabel: 'เพดานสะสม ≤ 280k' },
      { round: 'รอบ 4', emoji: '🏥', name: 'Operational Handover', gate: 'พร้อมส่งมอบ TRL 7 และลงทุนต่อไหม?', detail: 'ส่งเวรจริง 1 เตียงใน ICU เพื่อสรุปหลักฐาน TRL 7 และนิทรรศการ', capLabel: 'เพดานสะสม ≤ 360k' }
    ],
    happyPath: [
      { step: 'รอบ 1 · Bench Test', emoji: '🔬', status: '✅ ผ่าน Gate 1', spend: 'สะสม 100k / เพดาน 120k (ฝ่ายละ 50k)', note: 'จับการขยับและสายหลุดเป็น Gap ได้ชัด → อนุมัติงบ & เพดานรอบ 2 (≤ 210k)' },
      { step: 'รอบ 2 · กรง & ผ้าปูจริง', emoji: '🐾', status: '✅ ผ่าน Gate 2', spend: 'สะสม 180k / เพดาน 210k (ฝ่ายละ 90k)', note: 'ความแม่นยำผ่านเกณฑ์ที่ตกลงกับทีมแพทย์ → อนุมัติงบ & เพดานรอบ 3 (≤ 280k)' },
      { step: 'รอบ 3 · Staff Trial', emoji: '👩‍⚕️', status: '✅ ผ่าน Gate 3', spend: 'สะสม 250k / เพดาน 280k (ฝ่ายละ 125k)', note: 'พยาบาลใช้งานคู่เวรจริงเข้าใจง่าย → อนุมัติงบ & เพดานรอบ 4 (≤ 360k)' },
      { step: 'รอบ 4 · ส่งเวรจริง TRL 7', emoji: '🎉', status: '🏆 สำเร็จ TRL 7', spend: 'สะสม ~320k / เพดาน 360k (ใต้กรอบ 500k)', note: 'ส่งมอบคู่มือ รพ. + ออกงานนิทรรศการร่วมกับ PetThonglor' }
    ],
    unhappyScenarios: [
      {
        id: 'fail-r2',
        tabLabel: '🛑 ไม่ผ่านรอบ 2 (ผ้าปู/กรงจริง)',
        headline: 'ติดปัญหารอบ 2 → Stop-Loss เบรกที่เพดานรอบ 2',
        capBadge: 'หยุด ≤ 210k (ฝ่ายละ 105k)',
        spentPct: 42,
        savedPct: 58,
        spentBarLabel: 'หยุดขาดทุน ≤ 210k',
        savedBarLabel: '✅ เซฟงบที่เหลือ ~290,000 ฿ (58%)',
        steps: [
          { step: 'รอบ 1 · Bench Test', emoji: '🔬', status: '✅ ผ่าน Gate 1', badgeType: 'ok', spend: 'สะสม 100k / เพดาน 120k (ฝ่ายละ 50k)', note: 'บนโต๊ะผ่าน → ตกลงราคารอบ 2 (+80k) และล็อกเพดานสะสมรอบ 2 ที่ 210k (เผื่อแก้ 30k)' },
          { step: 'รอบ 2 · กรง & ผ้าปูจริง', emoji: '⚠️', status: '⚠️ ไม่ผ่าน Gate 2', badgeType: 'warn', spend: 'สะสม 180k (ฝ่ายละ 90k)', note: 'ติดตั้งจริงพบผ้าปูหนาเกินไป สัญญาณเพี้ยนจนต่ำกว่าเกณฑ์แพทย์' },
          { step: 'จังหวะ Repeat (แก้เฉพาะจุด)', emoji: '🔄', status: '🔄 เทสต์ซ้ำ 1 รอบ', badgeType: 'warn', highlight: 'repeat', spend: 'เพิ่ม 30k → สะสม 210k ≤ เพดาน 210k', note: 'มีวิธีปรับวางเซนเซอร์ชัด + ค่าเทสต์ซ้ำยังอยู่ใต้เพดาน 210k จึงให้ลองแก้ 1 รอบ' },
          { step: 'จังหวะ Stop-Loss ทำงาน', emoji: '⛔', status: '⛔ หยุดก่อนรอบ 3', badgeType: 'danger', highlight: 'stop', spend: 'หยุดที่ ~210k (ฝ่ายละ 105k)', note: 'หากเทสต์ซ้ำยังไม่ผ่าน หรือต้องเปลี่ยนเซนเซอร์ใหม่ซึ่งทะลุเพดาน 210k → หยุดทันที ไม่เปิด PO รอบ 3 (เซฟงบ ~290k)' }
        ]
      },
      {
        id: 'fail-r3',
        tabLabel: '🛑 ไม่ผ่านรอบ 3 (Staff Trial)',
        headline: 'ผ่านรอบ 1–2 แล้ว แต่ติดรอบ 3 → เบรกที่เพดานรอบ 3',
        capBadge: 'หยุด ≤ 280k (ฝ่ายละ 140k)',
        spentPct: 56,
        savedPct: 44,
        spentBarLabel: 'หยุดขาดทุน ≤ 280k',
        savedBarLabel: '✅ เซฟงบที่เหลือ ~220,000 ฿ (44%)',
        steps: [
          { step: 'รอบ 1–2 · Bench & กรงจริง', emoji: '✅', status: '✅ ผ่าน Gate 1–2', badgeType: 'ok', spend: 'สะสม 180k (ฝ่ายละ 90k)', note: 'ผ่านทั้ง 2 ด่านแรก → ทั้งสองฝ่ายจึงอนุมัติงบรอบ 3 (+70k) และขยับเพดานสะสมใหม่เป็น 280k' },
          { step: 'รอบ 3 · Staff Trial', emoji: '⚠️', status: '⚠️ ไม่ผ่าน Gate 3', badgeType: 'warn', spend: 'สะสม 250k (ฝ่ายละ 125k)', note: 'พยาบาลลองใช้คู่เวรจริงแล้วตีความไทม์ไลน์ยากหรือเพิ่มภาระงานหน้างานเกินเกณฑ์' },
          { step: 'จังหวะ Repeat (ปรับ UX/วิธีแสดงผล)', emoji: '🔄', status: '🔄 เทสต์ซ้ำ 1 รอบ', badgeType: 'warn', highlight: 'repeat', spend: 'เพิ่ม 30k → สะสม 280k ≤ เพดาน 280k', note: 'ปรับหน้าจอสรุปส่งเวรและลองกับทีมพยาบาลซ้ำ 1 รอบ ภายใต้เพดานรอบ 3 ที่ 280k' },
          { step: 'จังหวะ Stop-Loss ทำงาน', emoji: '⛔', status: '⛔ หยุดก่อนรอบ 4', badgeType: 'danger', highlight: 'stop', spend: 'หยุดที่ ~280k (ฝ่ายละ 140k)', note: 'หากแก้แล้วยังไม่ช่วยลดภาระหน้างาน → หยุดทันทีก่อนออก PO รอบ 4 (เซฟงบ ~220k และไม่ต้องเสียเวลาทำ Pilot)' }
        ]
      },
      {
        id: 'fail-r4',
        tabLabel: '🛑 ไม่ผ่านรอบ 4 (ส่งเวร TRL 7)',
        headline: 'ผ่านถึงรอบ 3 แต่ติดรอบ 4 → เบรกก่อนจมทุนปีที่ 2',
        capBadge: 'หยุด ≤ 360k (ฝ่ายละ 180k)',
        spentPct: 72,
        savedPct: 28,
        spentBarLabel: 'หยุดขาดทุน ≤ 360k',
        savedBarLabel: '✅ เซฟงบปี 1 ~140k + ไม่จมทุนปี 2 (10x)',
        steps: [
          { step: 'รอบ 1–3 · Bench → Staff Trial', emoji: '✅', status: '✅ ผ่าน Gate 1–3', badgeType: 'ok', spend: 'สะสม 250k (ฝ่ายละ 125k)', note: 'ผ่านครบ 3 ด่าน → อนุมัติงบรอบ 4 (+70k) และขยับเพดานสะสมรอบสุดท้ายเป็น 360k (เผื่อแก้ 40k)' },
          { step: 'รอบ 4 · ส่งเวรจริง TRL 7', emoji: '⚠️', status: '⚠️ ไม่ผ่าน Gate 4', badgeType: 'warn', spend: 'สะสม 320k (ฝ่ายละ 160k)', note: 'ช่วงส่งเวรจริงใน ICU พบข้อจำกัดสำคัญ (เช่น สายหลุด/สัญญาณขาดบ่อยเกินเกณฑ์รับรอง TRL 7)' },
          { step: 'จังหวะ Repeat (แก้จุดวิกฤต)', emoji: '🔄', status: '🔄 ปรับแก้ 1 รอบ', badgeType: 'warn', highlight: 'repeat', spend: 'เพิ่ม 40k → สะสม 360k ≤ เพดาน 360k', note: 'แก้เฉพาะจุดที่พบหน้างานและรันส่งเวรซ้ำ 1 รอบ ภายใต้เพดาน 360k (ยังต่ำกว่ากรอบ 500k)' },
          { step: 'จังหวะ Stop-Loss ทำงาน', emoji: '⛔', status: '⛔ ปิดโครงการปีที่ 1', badgeType: 'danger', highlight: 'stop', spend: 'หยุดที่ ~360k (ฝ่ายละ 180k)', note: 'หากยังไม่ผ่านเกณฑ์ TRL 7 → หยุดก่อนใช้เงินส่วนที่เหลือ ~140k และไม่เดินหน้าลงทุนขั้น 10x ในปีที่ 2' }
        ]
      }
    ],
    unhappyPath: [
      { step: 'รอบ 1 · Bench Test', emoji: '🔬', status: '✅ ผ่าน Gate 1', spend: 'สะสม 100k / เพดาน 120k (ฝ่ายละ 50k)', note: 'บนโต๊ะผ่าน → ตกลงราคารอบ 2 (+80k) และล็อกเพดานสะสมรอบ 2 ที่ 210k' },
      { step: 'รอบ 2 · กรง & ผ้าปูจริง', emoji: '⚠️', status: '⚠️ ไม่ผ่าน Gate 2', spend: 'สะสม 180k (ฝ่ายละ 90k)', note: 'พบปัญหาผ้าปูจริงหนาเกินไป สัญญาณเพี้ยนจนต่ำกว่าเกณฑ์' },
      { step: 'จังหวะ Repeat (แก้เฉพาะจุด)', emoji: '🔄', status: '🔄 เทสต์ซ้ำ 1 รอบ', spend: 'เพิ่ม 30k → สะสม 210k ≤ 210k', note: 'มีวิธีแก้ชัด + ราคาเทสต์ซ้ำยังอยู่ใต้เพดาน 210k จึงให้ลองแก้ 1 รอบ' },
      { step: 'จังหวะ Stop-Loss ทำงาน', emoji: '⛔', status: '⛔ หยุดโครงการทันที', spend: 'หยุดที่ ~210k (ฝ่ายละ 105k)', note: 'หากเทสต์ซ้ำยังไม่ผ่าน หรือต้องเปลี่ยนเซนเซอร์ใหม่ซึ่งทะลุเพดาน 210k → หยุดก่อนออก PO รอบ 3 (เซฟงบ ~290k)' }
    ]
  },

  settlementExample: {
    title: 'กรณีใช้ทางเลือก 3x แล้วต้องปิดโครงการกลางคัน',
    subtitle: 'จ่ายสูงสุดไม่เกินเงินสดคงเหลือจริงในกองกลางโครงการ ไม่มีภาระหนี้ผูกพันเพิ่ม',
    cap: 210000,
    remainingCash: 100000,
    writtenOff: 110000
  },

  // 6. Development Approach & Initial Prototype Specification (Shared 8-Zone FSR Mat, Split Hardware Concepts & Simplified Software)
  initialPrototypeSpec: {
    sharedMatBanner:
      'ทั้ง PetGuard ICU และ Pressing Sense ต่อยอดแผ่นวัดแรงกด 8 โซน (Square FSRs) และกล้อง AI จากโครงการ "Fall risk - กทปส" มาใช้สเปกเดียวกันในเทสต์แรก เพื่อลดต้นทุนและเวลาพัฒนา แล้วค่อยเทียบกับแผ่น 16×16 (~20 mm) ในภายหลังหาก 8 โซนพลาดรายละเอียดสำคัญ',
    hardwareTracks: {
      icu: {
        title: '🛏️ PetGuard ICU',
        subtitle: 'ติดตามสัตว์ป่วยในกรง ICU แบบไม่ต้องสวมใส่ (Non-wearable)',
        badge: 'Priority 1 · ICU Bed Monitoring',
        image: './images/petguard-icu-concept.jpg',
        sensors: [
          {
            pin: '①',
            emoji: '🟩',
            name: 'แผ่นวัดแรงกด 8 โซนใต้ผ้าปู (Shared-Spec FSR Mat)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            sourceTag: '♻️ Fall risk - กทปส',
            measures: 'วัดการเคลื่อนไหว, การเปลี่ยนตำแหน่ง/แรงกดระหว่างรอบตรวจ และตรวจจับช่วงสายหลุด (Gap) — ใช้สเปก 8 โซนเดียวกับ Pressing Sense'
          },
          {
            pin: '②',
            emoji: '📷',
            name: 'กล้อง AI / USB RGB เดิม (เมื่อ รพ. อนุมัติ)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            sourceTag: '♻️ Fall risk - กทปส',
            measures: 'บันทึกภาพเทียบเวลา (Ground Truth) เพื่อเช็กท่าทางและแยกเหตุการณ์ "คนจับสัตว์" ออกจากสัตว์ขยับเอง (ถ้าไม่มีวิดีโอใช้ผู้สังเกตจดเวลาแทน)'
          },
          {
            pin: '③',
            emoji: '📡',
            name: 'mmWave Radar 24 GHz (เช่น BU1 / HLK-LD2410C)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            measures: 'ตรวจการมีสัตว์ในกรง (ว่าง vs มีสัตว์), สถานะเคลื่อนไหว vs อยู่นิ่ง และระยะ เพื่อช่วยยืนยันข้อมูลร่วมกับแผ่นวัด (ไม่มี Raw I/Q จึงยังไม่ใช้วัด RR/HR)'
          },
          {
            pin: '④',
            emoji: '📦',
            name: 'ตัวอ่านนอกกรง + Test PC (Shared Reader & Recorder)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            measures: 'เดินสายติดฉลากออกนอกกรงเข้าตัวอ่านและ Test PC เพื่อบันทึก/Replay และประเมิน USB-C สายเดียวในรุ่นถัดไป'
          }
        ],
        laterOptions: [
          {
            emoji: '🔬',
            name: 'mmWave 60 / 77 GHz (เช่น TI IWR6843 / IWR1843BOOST — เข้าถึง Phase/I-Q)',
            measures: 'วัดการขยับทรวงอกเพื่อหาอัตราการหายใจ (RR) ช่วงสัตว์พักนิ่ง (มีหลักฐานวิจัยในสุนัข MAE ~2.4–2.6 ครั้ง/นาที) และศึกษาแนวโน้มชีพจร (HR) เทียบ ECG เป็นงานวิจัยแยก'
          },
          {
            emoji: '📐',
            name: 'แผ่น Pressure Matrix 16×16 (~20 mm)',
            measures: 'นำมาเทียบกับ 8 โซนในรอบถัดไป หากต้องการความละเอียดตำแหน่งแรงกดสูงขึ้น'
          },
          {
            emoji: '🌡️',
            name: 'Infrared Thermal Sensor',
            measures: 'ประเมินภายหลังเฉพาะกรณี PetThonglor ระบุงานที่ต้องการติดตามแนวโน้มอุณหภูมิผิว'
          }
        ]
      },
      ps: {
        title: '🗺️ Pressing Sense',
        subtitle: 'วิเคราะห์การเดิน การเคลื่อนไหว และแรงกดบนแผ่นเซนเซอร์ (Gait Analysis & Movement)',
        badge: 'Gait Analysis + Pressure Mapping',
        image: './images/pressing-sense-concept.jpg',
        sensors: [
          {
            pin: '①',
            emoji: '🟩',
            name: 'แผ่นวัดแรงกด 8 โซน (Shared-Spec FSR Mat สเปกเดียวกับ ICU)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            sourceTag: '♻️ Fall risk - กทปส',
            measures: 'วัดการกระจายแรงกด (Relative Load), จังหวะการลงน้ำหนักเท้าและการเคลื่อนไหวบนแผ่น (Movement & Weight-Bearing) พร้อมรองรับการเทียบแรงกดก่อน-หลังพลิกตัวผู้ป่วยใน'
          },
          {
            pin: '②',
            emoji: '🎥',
            name: 'กล้อง AI ที่มีอยู่แล้ว (AI Camera — Gait Analysis)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            sourceTag: '♻️ Fall risk - กทปส',
            measures: 'จับจุดข้อต่อและวิเคราะห์ท่าทางการเดิน (Gait Analysis) เทียบเวลาคู่กับแรงกดบนแผ่น พร้อมช่วยแยกการเคลื่อนไหวจริงออกจากการจับตัวของเจ้าหน้าที่'
          },
          {
            pin: '③',
            emoji: '📦',
            name: 'ตัวอ่านสัญญาณร่วม (2× ADS1115 + Raspberry Pi / Shared Reader)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            measures: 'อ่านค่าทั้ง 8 โซนแบบเรียลไทม์ ตรวจจับช่องสัญญาณหลุด/เสีย (Missing Channel) และส่งสตรีมเข้า Test PC'
          },
          {
            pin: '④',
            emoji: '💻',
            name: 'Test PC & ซอฟต์แวร์กลางร่วม (Local Browser App)',
            phase: 'first',
            phaseLabel: '✅ ใช้ในเทสต์แรก',
            measures: 'บันทึกข้อมูลแรงกดและวิดีโอ Gait ให้ตรงเวลากัน เล่นย้อนหลัง (Replay) และ Export CSV ให้สัตวแพทย์และทีม AI ตรวจสอบ'
          }
        ],
        laterOptions: [
          {
            emoji: '📐',
            name: 'แผ่น Pressure Matrix 16×16 (~20 mm Spacing)',
            measures: 'เปรียบเทียบกับแผ่น 8 โซนเฉพาะเมื่อ 8 โซนพลาดรายละเอียดการลงน้ำหนักหรือจุดเปลี่ยนแรงกดที่ผู้ดูแล/นักกายภาพต้องเห็น'
          },
          {
            emoji: '⚖️',
            name: 'การสอบเทียบเป็นหน่วยแรงจริง (Physical Units Calibration)',
            measures: 'แสดงเป็น Relative Load ในรุ่นแรกก่อน แล้วจึงพัฒนาหน่วยทางกายภาพหลังทดสอบความซ้ำได้และ Drift ผ่านผ้าปู/พื้นจริง'
          }
        ]
      }
    },
    softwareOverview: {
      sharedCore: [
        'รันเป็น Local Browser App บน Test PC โดยใช้ไฟล์ Session เวอร์ชันเดียวกันทั้ง 2 สินค้า',
        'บันทึกค่าดิบ, เวลา (Timestamp), เวอร์ชันเครื่อง/Firmware, ผังช่องสัญญาณ และ Export CSV ได้',
        'ระบุสถานะ Live / Replay ชัดเจน และทำเครื่องหมายช่วงสายหลุดหรือช่องสัญญาณหาย (Recording Gap / Missing Channel) ไม่ปั้นข้อมูลหลอก',
        'แยกเก็บวิดีโอกล้องตาม Session & Timestamp พร้อมบันทึกสิทธิ์การเข้าถึง ระยะเวลาเก็บ และสิทธิ์เทรน AI ก่อนใช้งาน'
      ],
      icuFocus: 'แสดงไทม์ไลน์การเคลื่อนไหว 1 เตียง, ช่วงสัญญาณขาด (Gap), โน้ตส่งเวร และเทียบกับวิดีโออ้างอิง (แยก Vital-sign alerts ไว้หลังมีหลักฐานเพียงพอ)',
      psFocus: 'เล่นย้อนหลังแรงกด 8 โซนคู่กับวิดีโอ Gait Analysis / Movement และเปรียบเทียบแผนที่ก่อน-หลังพลิกตัวในทิศทางและสเกลสีเดียวกัน'
    },
    buildSequence: [
      {
        step: 'ขั้น 1',
        emoji: '🔌',
        title: 'ประกอบ & พิสูจน์การอ่าน',
        work: 'พี่ปิ๊งส่ง Interface + ไฟล์ตัวอย่างของแผ่น 8 โซน & 24 GHz → Software A เล่นย้อนหลังและอ่านสด',
        evidence: 'ICU แสดงโหลดเปลี่ยน + Gap + เชื่อมต่อใหม่ได้ · PS แสดงโซนตรงตำแหน่งและแจ้งช่องหายได้'
      },
      {
        step: 'ขั้น 2',
        emoji: '🏥',
        title: 'ลงหน้างาน & ทบทวนการใช้งาน',
        work: 'Insight Plan 4 วันกับหมอเอม (ICU) และทบทวนเคสการเดิน/แรงกดกับหมอแอร์รี่ (PS)',
        evidence: 'ทีมเวรอธิบายการเคลื่อนไหวและ Gap ได้ · ทีมคลินิกตีความแรงกดและการเคลื่อนไหวได้ตรงโจทย์'
      },
      {
        step: 'ขั้น 3',
        emoji: '🐾',
        title: 'ทดสอบสภาพจำลอง & สัตว์จริง',
        work: 'เทสต์ผ่านผ้าปู/โหลดค้าง + รอบสุนัขเล็ก/แมว (AI B ทำคู่มือติดฉลากเทียบวิดีโอ/ผู้สังเกต)',
        evidence: 'ICU รายงาน Missed/False/Usable · PS รายงานความซ้ำได้และผล Gait/แรงกด → ตั้งเกณฑ์บน Fresh Sessions'
      },
      {
        step: 'ขั้น 4',
        emoji: '🚦',
        title: 'ทบทวน Build ถัดไป (NPD)',
        work: 'ผูกทุกจุดที่แก้กับเคสจริง สเปก ผลเทสต์ เจ้าของงาน และราคา (ประเมินความคุ้มค่า 16×16 และ 60/77 GHz)',
        evidence: 'บันทึกมติ NPD → ICU เดินหน้า Shadow Pilot 1 เตียง · PS เดินหน้า Feasibility & Costed Pilot Decision'
      }
    ]
  },

  // 7. Answering Concerns (Grouped by Category — Accordion Dropdowns, no individual professor names)
  concernThemes: [
    {
      id: 'strategy',
      tabEmoji: '🎯',
      tabLabel: '1. กลยุทธ์ โมเดลจ่ายเงิน & ต้นทุนขยายผล',
      headline: 'คุมขอบเขตปีที่ 1 ไว้ที่ 1x (TRL 7), ล้อมกรอบทางเลือก 3x และโฟกัสหลักฐานเชิงพาณิชย์',
      items: [
        {
          id: 'c-scale',
          emoji: '📈',
          concernTitle: 'กับดักต้นทุน 1x → 10x → 100x (กลัวติดหล่มช่วง Commercial Prototype)',
          concernSummary: 'ต้นแบบแรก (1x) อาจถูก แต่พอขยับเป็น Commercial Prototype (10x: มาตรฐาน ความทนทาน บริการ) และผลิตมวลชน (100x) ต้นทุนจะพุ่งสูงมากจนติดหล่ม',
          answerTitle: 'แยกขอบเขตปีที่ 1 (500k) ไว้ที่ 1x เท่านั้น และใช้ผล TRL 7 ตัดสินใจหาทุนขั้น 10x ในปีที่ 2',
          answerBullets: [
            'ไม่ปนงบผลิตจำนวนมากเข้ามากับ 500k: ปีที่ 1 โฟกัสแค่พิสูจน์การใช้งานจริง 1 เตียงใน รพ. (TRL 7)',
            'เตรียมรับมือ 10x ล่วงหน้า: บรรจุการทบทวน Intended Use / มาตรฐานไว้ในเดือนที่ 7–9 และแยกข้อเสนอบริการหลัง TRL 7 ไว้คิดต้นทุนต่างหาก',
            'ไม่ใช้เงินดำเนินงานบริษัทแบก 10x: เดินหน้าปีที่ 2 เฉพาะเมื่อผลคลินิก TRL 7 ผ่านและระดมทุนขยายผลได้'
          ],
          openNote: 'แผนระดมทุน 10x และรายการมาตรฐาน/อย. ฉบับเต็มจะสรุปจากผลทบทวนในเดือนที่ 7–9',
          deepLinkSection: 'trl-cycle',
          deepLinkLabel: 'ดูบันได TRL 3 → 7 ใน CEO Dashboard'
        },
        {
          id: 'c-3x',
          emoji: '⚖️',
          concernTitle: 'ความเสี่ยงโมเดลลดค่าแรงคูณ 3 เท่า / แบ่งกำไร 15% (ทางเลือกเสริมกับพี่ปิ๊ง)',
          concernSummary: 'การนำส่วนลดค่าแรงมาคูณ 3 เท่าเพื่อรับส่วนแบ่งกำไร 15% ไม่มีบรรทัดฐานในวงการ เสี่ยงขัดแย้งสูงตอนตีความและเบิกจ่ายจริง',
          answerTitle: 'ยึดการจ่ายตามจริงทีละ Build ภายใต้งบ 500k เป็นแกนหลัก และล้อมกรอบ 5 ชั้นหากใช้ทางเลือก 3x',
          answerBullets: [
            'ราคากลาง 3 ขั้น: เสนอราคาเต็ม (BOM + ชั่วโมง) → ผู้เชี่ยวชาญและทีมบริหารตรวจความสมเหตุสมผล → ยืนยันราคากลางก่อนเริ่มงาน',
            'ประกันจ่ายเงินสดขั้นต่ำ 10% ต่อ Build + เพดานรวม 500k: กันการกดค่าแรงเหลือ 0 เพื่อปั่นยอด 3x เกินจริง',
            'Project-Based Isolation + หักยอดเมื่อได้ทุน TED: ไม่มีสิทธิ์ในหุ้น/คลังกลาง และเงินเบิกจากทุนนำมาหักออกจากเพดาน 3x ทันที',
            'กติกาปิดโครงการ "จ่ายเท่าที่มีเงินเหลือจริง" (เช่น 210k → เหลือ 100k → จ่าย 100k ตัดทิ้ง 110k) + ช่วงถ่ายทอดงาน 1–3 เดือน'
          ],
          openNote: 'สัญญาสิทธิ์ถือครองไฟล์/IP และรูปแบบจ่ายค่าตอบแทนพี่ปิ๊งต้องสรุปเป็นลายลักษณ์อักษรก่อนออก PO แรก',
          deepLinkSection: 'team-gov',
          deepLinkLabel: 'ดูโครงสร้างทีม & กฎส่งมอบทำซ้ำได้'
        },
        {
          id: 'c-paper',
          emoji: '🎪',
          concernTitle: 'คุณค่าเชิงพาณิชย์ vs เปเปอร์วิชาการ',
          concernSummary: 'การมีชื่อร่วมในเปเปอร์วิชาการไม่ได้มีมูลค่าเชิงพาณิชย์สูงในภาคเอกชน เว้นแต่นำไปต่อยอดขอทุนหรือสร้างความน่าเชื่อถือ',
          answerTitle: 'โฟกัสที่หลักฐานคลินิกหน้างาน (NPD) + ออกงานนิทรรศการสัตวแพทย์ร่วมกับ PetThonglor ในปีที่ 1',
          answerBullets: [
            'เก็บหลักฐานการใช้งานจริงใน NPD Workbook (11_Beta_Trial & 13_Gate_Review) เพื่อใช้ยื่นขอทุนภายนอก (เช่น TED Fund) และปิดดีลเชิงพาณิชย์',
            'จัดงานนิทรรศการร่วมกับ PetThonglor ภายใน 12 เดือน (แยกตารางออกจากวันตรวจรับทางคลินิก)'
          ],
          openNote: 'กำหนดการงานนิทรรศการจะแยกออกจากกำหนดการประเมินหลักฐาน TRL 7',
          deepLinkSection: 'timeline',
          deepLinkLabel: 'ดูไทม์ไลน์ 12 เดือนใน CEO Dashboard'
        }
      ]
    },
    {
      id: 'budget',
      tabEmoji: '💰',
      tabLabel: '2. งบประมาณ เงินกองกลาง 500k & Project Stop-Loss',
      headline: 'เพดาน 500k แบ่ง 6 ก้อน + คุมความเสี่ยงรายรอบทดสอบ (Continue · Repeat · Stop)',
      items: [
        {
          id: 'c-cap',
          emoji: '🧱',
          concernTitle: 'การตั้งเพดานงบโครงการและป้องกันเงินไหลออกไม่จบ (Lack of Financial Boundary)',
          concernSummary: 'การทำงานแบบเบิร์นเงินทีละงวดโดยไม่มี Project Cap ทำให้เงินไหลออกเรื่อยๆ และอาจนำไปสู่ข้อพิพาททางกฎหมาย',
          answerTitle: 'ล็อกเพดาน 500,000 ฿ แบ่ง 6 ก้อน + ให้ทุนทีละรอบทดสอบพร้อมเกณฑ์ Continue / Repeat / Stop',
          answerBullets: [
            'งานตามแผน 450,000 ฿ + งบสำรองกลาง 50,000 ฿ (เบิกได้เฉพาะเมื่อมี Documented Change ใบเสนอราคา และแผนเทสต์ซ้ำ)',
            'เมื่อตกลงกับ PetThonglor แล้ว ถือเงินกองกลาง ~500k บริหารงานได้คล่องตัว โดยแจ้งรายการที่จะจ่ายให้ PetThonglor ทราบทุกรอบ',
            'ตัดสินใจหลังจบรอบทดสอบ: Continue (ผ่านเกณฑ์และอนุมัติงบรอบถัดไป) · Repeat (เฉพาะเมื่อมีวิธีแก้+ราคาเทสต์ซ้ำใต้เพดาน) · Stop (หลักฐานไม่คุ้มลงทุนต่อ)'
          ],
          openNote: 'ใบเสนอราคาเทสต์แรกและประมาณการชั่วโมงทีมต้องสรุปเพื่อตั้งตัวเลข Project Stop-Loss รอบแรกก่อนเริ่ม',
          deepLinkSection: 'budget',
          deepLinkLabel: 'ดูสัดส่วนงบ 6 ก้อน & จำลอง Stop-Loss'
        },
        {
          id: 'c-5050',
          emoji: '🛡️',
          concernTitle: 'การลงขัน 50:50 กับ PetThonglor และกลไก Project Stop-Loss ในแต่ละเฟส',
          concernSummary: 'ต้องไม่ให้ FondTech แบกภาระเงินฝ่ายเดียว และต้องรู้เพดานขาดทุนสะสมสูงสุดก่อนเริ่มแต่ละรอบทดสอบ',
          answerTitle: 'ลงขัน 50:50 จากเงินเฉพาะโครงการ และล็อกเพดาน Project Stop-Loss ก่อนเริ่มทุกรอบทดสอบ',
          answerBullets: [
            'ก่อนเริ่มแต่ละรอบ ทั้งสองฝ่ายตกลงร่วมกัน 3 เรื่อง: โจทย์การทดสอบ, ใบเสนอราคาจนได้ผล, และเพดานขาดทุนสะสม (Project Stop-Loss)',
            'ยอดใช้จ่ายสะสมยกข้ามรอบ (Carry Forward) — หากไม่ผ่านเกณฑ์จะให้แก้ซ้ำ (Repeat) ได้เฉพาะเมื่อยังเหลือพื้นที่ใต้เพดานเท่านั้น',
            'ตัวอย่างการคำนวณ (ยังรออนุมัติ): หากเทสต์แรกรวม 100k → เสี่ยงฝ่ายละ 50k; หากเทสต์แรก 150k → ต้องยอมรับฝ่ายละ 75k ก่อนเริ่ม หรือหาวิธีเทสต์ที่ถูกลง/ชะลอ'
          ],
          openNote: 'ตัวเลข Project Stop-Loss รอบแรก (ตัวอย่าง 50k/75k) รอราคาเทสต์จริงและการอนุมัติร่วมกับพันธมิตร',
          deepLinkSection: 'budget',
          deepLinkLabel: 'ลองกดจำลอง Project Stop-Loss ใน CEO Dashboard'
        }
      ]
    },
    {
      id: 'clinical',
      tabEmoji: '🏥',
      tabLabel: '3. คลินิก การทดสอบหน้างาน & ความปลอดภัย',
      headline: 'ยึดแนวโน้มที่เชื่อถือได้ (แบบ Garmin) + ทดสอบ 4 ขั้นคู่เวรจริง + ปุ่มหยุดฉุกเฉิน Safety Pause',
      items: [
        {
          id: 'c-trend',
          emoji: '📉',
          concernTitle: 'ความแม่นยำ Gold Standard vs แนวโน้มการเปลี่ยนแปลง (Trend Monitoring)',
          concernSummary: 'อุปกรณ์ติดตามสัตว์ป่วยไม่จำเป็นต้องแม่นระดับเครื่องแพทย์สูงสุดตั้งแต่วันแรก แค่ให้แนวโน้มที่สม่ำเสมอเทียบ Baseline ก็เพียงพอเหมือน Garmin',
          answerTitle: 'ออกแบบให้แสดง "การเคลื่อนไหวและแนวโน้มอย่างซื่อสัตย์" แจ้งช่วงสัญญาณหายชัดเจน',
          answerBullets: [
            'ตอบโจทย์หน้างานตรงจุด: "ระหว่างรอบตรวจ สัตว์ขยับหรือเปลี่ยนไปอย่างไร และทีมต้องรู้อะไรตอนส่งเวร"',
            'Honest Signal Rule: แสดงช่วงสายหลุดเป็น Gap เสมอ — ถ้าสัตว์ขยับจนวัดชีพจรไม่ได้ ให้แสดงการเคลื่อนไหวและระบุว่า "HR ใช้ไม่ได้" ห้ามปั้นตัวเลขหลอก',
            'Pressing Sense เน้นเทียบแผนที่แรงกดก่อน-หลังพลิกตัวเพื่อตัดสินใจเช็กต่อ ส่วนการป้องกันแผลกดทับบันทึกเป็นผลลัพธ์ระยะยาว'
          ],
          openNote: 'ค่าเกณฑ์ตัวเลข Pass / Repeat / Stop จะตกลงกับหมอเอมและหมอแอร์รี่หลังเห็นผล Dirty Prototype ชุดแรก',
          deepLinkSection: 'architecture',
          deepLinkLabel: 'ดูสถาปัตยกรรมระบบ & 2 สินค้า'
        },
        {
          id: 'c-validation',
          emoji: '🐾',
          concernTitle: 'ความท้าทายในการทำ Clinical Validation หน้างานให้สัตวแพทย์ยอมรับ',
          concernSummary: 'การทำให้ทีมรักษายอมรับต้องอาศัยการทดสอบหน้างานจริง ใช้งานสะดวก และไม่รบกวนหรือเสี่ยงต่อสัตว์ป่วย',
          answerTitle: 'ทดสอบเป็น 4 ขั้นจากโต๊ะแล็บสู่ One-Bed Shadow Pilot พร้อมกฎ Safety Pause',
          answerBullets: [
            '1. Insight Plan 4 วันกับหมอเอม หมอแอร์รี่ และทีมข้างเตียง → 2. เทสต์บนโต๊ะ (TRL 4) → 3. สุนัขเล็ก/แมวแยกชนิดตั้งเกณฑ์ตัวเลข (TRL 5–6) → 4. Shadow Pilot 1 เตียงคู่เวรปกติ (TRL 7)',
            'Safety Pause: ทีมข้างเตียงสั่งหยุดระบบได้ทันทีถ้ารบกวนการดูแลหรือแสดงผลพลาด แล้วกลับไปดูแลตามปกติ',
            'ขอสิทธิ์แยกชัดเจนก่อนเก็บข้อมูลสัตว์: สิทธิ์พื้นที่ บันทึกเซนเซอร์ วิดีโอ ระยะเวลาเก็บ และสิทธิ์เทรน AI B'
          ],
          openNote: 'รอรายชื่อผู้อนุมัติพื้นที่/ข้อมูลจาก PetThonglor และการยืนยันทีมพยาบาลข้างเตียง',
          deepLinkSection: 'trl-cycle',
          deepLinkLabel: 'ดูวงจรทดสอบทำซ้ำใน CEO Dashboard'
        }
      ]
    }
  ],

  readinessReady: [
    {
      emoji: '📋',
      title: 'แผนแม่บท 12 เดือน & เป้าหมาย 2 สินค้า',
      detail: 'อนุมัติกรอบงาน 26 พ.ย. 2026: PetGuard ICU เป้าหลัก TRL 7 + นิทรรศการ · Pressing Sense แยกไมล์สโตนชัด'
    },
    {
      emoji: '💰',
      title: 'กรอบงบ 500,000 ฿ & โครงสร้าง Project Stop-Loss รายรอบ',
      detail: 'แบ่ง 6 ก้อน (450k + สำรอง 50k) และวาง 4 รอบทดสอบหลักพร้อมกฎตัดสินใจ Continue / Repeat / Stop'
    },
    {
      emoji: '🩺',
      title: 'ระบุทีมสัตวแพทย์หลักทั้ง 2 ผลิตภัณฑ์',
      detail: 'หมอเอม (ICU) และ หมอแอร์รี่ (Pressing Sense) + บริบท รพ.สัตว์ทองหล่อเป็นบริษัทจำกัด ตัดสินใจคล่องตัว'
    },
    {
      emoji: '🛡️',
      title: 'กฎความปลอดภัยหน้างาน & ส่งมอบทำซ้ำได้',
      detail: 'กำหนด Safety Pause, แจ้ง Gap ชัดเจน, เก็บหลักฐานผ่าน NPD Workbook 02_VOC → 13_Gate_Review'
    }
  ],

  readinessPending: [
    {
      emoji: '🤝',
      title: 'ลงนามข้อตกลง & รับเงินกองกลางร่วมกับ PetThonglor',
      detail: 'เมื่อตกลงแล้วจะมีเงินกองกลาง ~500,000 ฿ ในมือ (แจ้งรายการใช้จ่ายให้ รพ. ทราบ ไม่ต้องรออนุมัติทุกรอบ)'
    },
    {
      emoji: '📐',
      title: 'สรุปสัญญาสิทธิ์ไฟล์/IP & ดีลค่าตอบแทนกับพี่ปิ๊ง',
      detail: 'ระบุสิทธิ์ถือครองไฟล์ออกแบบ/เฟิร์มแวร์ การแก้ไขทำซ้ำ และกติกาปิดโครงการก่อนจ่าย Build แรก'
    },
    {
      emoji: '🔐',
      title: 'รายชื่อผู้อนุมัติพื้นที่ & สิทธิ์ข้อมูลจาก รพ.',
      detail: 'แยกสิทธิ์บันทึกเซนเซอร์ วิดีโอ ระยะเวลาเก็บ และสิทธิ์เทรน AI B ชัดเจนก่อนเก็บข้อมูลสัตว์'
    },
    {
      emoji: '👥',
      title: 'สรรหา Software A, AI B & ระดมเงินเฉพาะโครงการ 250k + เคาะ Stop-Loss รอบแรก',
      detail: 'เปิดรับ 2 ตำแหน่งเทคนิค ระดมเงินเฉพาะโครงการ 250k หลังตกลงกับ รพ. และสรุปราคาเทสต์แรกเพื่ออนุมัติ Project Stop-Loss'
    }
  ],

  // 9-Slide Deck synchronized with Top-Down narrative (including Initial Prototype Spec before Q&A)
  slides: [
    {
      id: 's1',
      tag: 'สไลด์ 1 / 9 · 1. Technology Roadmap (ภาพใหญ่ 3 ปี)',
      title: 'แผนเทคโนโลยี 3 ปี: จาก TRL 7 & นิทรรศการ สู่ Commercialization',
      subtitle: 'เริ่มจากภาพใหญ่: ปีที่ 1 พิสูจน์ 1 เตียง (1x) → ปีที่ 2 Commercial Prototype (10x) → ปีที่ 3 Mass Scaling (100x)'
    },
    {
      id: 's2',
      tag: 'สไลด์ 2 / 9 · 2. OKR รายเดือน (12 เดือน)',
      title: 'OKR รายเดือนตลอด 1 ปี (M0 → M12)',
      subtitle: 'เป้าหมายและตัวชี้วัดชัดเจนทีละช่วงเดือน ตั้งแต่ปิดด่านก่อนจ่ายจนถึง Shadow Pilot 1 เตียงและนิทรรศการ'
    },
    {
      id: 's3',
      tag: 'สไลด์ 3 / 9 · 3. ส่วนงานพัฒนาที่ต้องการ',
      title: '5 ส่วนงานพัฒนาหลักที่ต้องทำให้ครบระบบ',
      subtitle: 'Hardware/Firmware · Software กลางร่วม · Data/AI · Field Tester/QA · Clinical Workflow'
    },
    {
      id: 's4',
      tag: 'สไลด์ 4 / 9 · 4. ทีมงานปัจจุบัน & บทบาทตาม OKR',
      title: 'ทีมที่มีอยู่ตอนนี้, ตำแหน่งของพี่ปิ๊ง และกิจกรรมแต่ละบทบาทตามไทม์ไลน์',
      subtitle: 'เห็นชัดว่าใครรับผิดชอบงานอะไรในแต่ละช่วงเดือน M0 → M12 และยังเปิดรับตำแหน่งใด'
    },
    {
      id: 's5',
      tag: 'สไลด์ 5 / 9 · 5. งบประมาณ 500k & โครงสร้างดีล',
      title: 'กองกลาง 500,000 ฿ (6 ก้อน) + โครงสร้างดีล PetThonglor & พี่ปิ๊ง',
      subtitle: 'ตกลงแล้วถือเงิน ~500k ในมือ แจ้งใช้จ่ายโปร่งใสไม่ต้องรออนุมัติทุกรอบ + ดีลพี่ปิ๊งล้อมกรอบความเสี่ยง'
    },
    {
      id: 's6',
      tag: 'สไลด์ 6 / 9 · 5. Project Stop-Loss รายรอบ (Happy vs. Unhappy Path)',
      title: 'กลไก Project Stop-Loss ทีละเฟส: ตัวอย่าง PetGuard ICU ผ่านแผน vs. หยุดคุมความเสียหาย',
      subtitle: 'ล็อกเพดานขาดทุนสะสมก่อนเริ่มรอบ → ตรวจ 4 รอบทดสอบ (Continue · Repeat · Stop) → เบรกทันก่อนเงินหมด'
    },
    {
      id: 's7',
      tag: 'สไลด์ 7 / 9 · 6. สเปกต้นแบบชุดแรก (Initial Prototype Spec)',
      title: 'ฟีเจอร์และสเปกตั้งต้นที่จะสร้างก่อน (แยก PetGuard ICU vs. Pressing Sense)',
      subtitle: 'ฮาร์ดแวร์ตั้งต้น + หน้าจอรุ่นแรก 2 ตัวบนซอฟต์แวร์กลางร่วมกัน (ก่อนลงเก็บความต้องการเพิ่มเติมหน้างาน)'
    },
    {
      id: 's8',
      tag: 'สไลด์ 8 / 9 · 7. ตอบข้อกังวลจากการประชุม',
      title: 'สรุปคำตอบข้อกังวลทั้ง 3 หมวด (กลยุทธ์ · งบประมาณ · คลินิก)',
      subtitle: 'คุมขอบเขต 1x · กติกาปิดโครงการจ่ายเท่าที่มีเงินเหลือ · Trend แบบ Garmin + Safety Pause'
    },
    {
      id: 's9',
      tag: 'สไลด์ 9 / 9 · ความโปร่งใส & เจาะลึก',
      title: 'พร้อมแล้ว vs 4 ด่านที่ต้องปิดก่อนจ่ายบาทแรก + เปิด CEO Dashboard',
      subtitle: 'แสดงจุดที่ยังเปิดอยู่อย่างตรงไปตรงมา และเข้าดูรายละเอียดฉบับเต็มได้ทันทีใน CEO Dashboard'
    }
  ]
};
