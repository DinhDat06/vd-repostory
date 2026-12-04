const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_DATA_PATH = path.join(__dirname, '..', 'data', 'db.json');

function createSeedData() {
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const tomorrowStr = tomorrow.toISOString().slice(0, 10);

  return {
    rooms: [
      {
        id: 'r-201-a2',
        code: '201-A2',
        building: 'Nhà A2',
        capacity: 60,
        hasProjector: true,
        projectorModel: 'Epson EB-X51',
        projectorStatus: 'good', // good | maintenance | broken | none
        hasAudio: true,
        hasAC: true,
      },
      {
        id: 'r-305-b1',
        code: '305-B1',
        building: 'Nhà B1',
        capacity: 45,
        hasProjector: true,
        projectorModel: 'Sony VPL-DX241',
        projectorStatus: 'good',
        hasAudio: true,
        hasAC: true,
      },
      {
        id: 'r-402-c5',
        code: '402-C5',
        building: 'Nhà C5',
        capacity: 80,
        hasProjector: true,
        projectorModel: 'BenQ MX560',
        projectorStatus: 'maintenance',
        hasAudio: true,
        hasAC: true,
      },
      {
        id: 'r-102-h1',
        code: '102-H1',
        building: 'Nhà H1',
        capacity: 35,
        hasProjector: false,
        projectorModel: '',
        projectorStatus: 'none',
        hasAudio: false,
        hasAC: true,
      },
      {
        id: 'r-501-a1',
        code: '501-A1',
        building: 'Nhà A1',
        capacity: 120,
        hasProjector: true,
        projectorModel: 'Panasonic PT-LB386',
        projectorStatus: 'good',
        hasAudio: true,
        hasAC: true,
      },
    ],
    bookings: [
      {
        id: 'bk-1001',
        roomId: 'r-201-a2',
        userEmail: 'sinhvien01@tlu.edu.vn',
        userName: 'Nguyễn Văn An',
        purpose: 'Seminar Nhóm nghiên cứu Web',
        date: todayStr,
        startTime: '14:00',
        endTime: '16:00',
        status: 'approved', // pending | approved | rejected | cancelled
        reminded: false,
        createdAt: now.toISOString(),
      },
      {
        id: 'bk-1002',
        roomId: 'r-305-b1',
        userEmail: 'giangvien02@tlu.edu.vn',
        userName: 'Trần Thị Bình',
        purpose: 'Bảo vệ đồ án môn học',
        date: tomorrowStr,
        startTime: '08:00',
        endTime: '10:30',
        status: 'approved',
        reminded: false,
        createdAt: now.toISOString(),
      },
      {
        id: 'bk-1003',
        roomId: 'r-402-c5',
        userEmail: 'sinhvien03@tlu.edu.vn',
        userName: 'Lê Hoàng Minh',
        purpose: 'Sinh hoạt CLB Tin học',
        date: tomorrowStr,
        startTime: '15:00',
        endTime: '17:00',
        status: 'pending',
        reminded: false,
        createdAt: now.toISOString(),
      },
    ],
    ratings: [
      {
        id: 'rt-1',
        roomId: 'r-201-a2',
        userEmail: 'sinhvien01@tlu.edu.vn',
        stars: 5,
        equipmentType: 'projector',
        comment: 'Máy chiếu Epson nét, màu chuẩn, kết nối HDMI nhanh.',
        reportBroken: false,
        createdAt: now.toISOString(),
      },
      {
        id: 'rt-2',
        roomId: 'r-402-c5',
        userEmail: 'giangvien02@tlu.edu.vn',
        stars: 2,
        equipmentType: 'projector',
        comment: 'Bóng đèn máy chiếu hơi mờ, cần kiểm tra bảo trì.',
        reportBroken: true,
        createdAt: now.toISOString(),
      },
    ],
    notificationSettings: {
      'sinhvien01@tlu.edu.vn': {
        emailEnabled: true,
        telegramEnabled: true,
        telegramChatId: '123456789',
        leadMinutes: 60,
      },
    },
    notifications: [
      {
        id: 'nt-1',
        channel: 'telegram',
        recipient: '123456789 (sinhvien01@tlu.edu.vn)',
        subject: 'Nhắc lịch đặt phòng 201-A2',
        message: 'Bạn có lịch đặt phòng 201-A2 hôm nay lúc 14:00 - 16:00 (Seminar Nhóm nghiên cứu Web).',
        status: 'sent_mock',
        createdAt: now.toISOString(),
      },
    ],
  };
}

class JsonDatabase {
  constructor(filePath = DEFAULT_DATA_PATH) {
    this.filePath = filePath;
    this.ensureInitialized();
  }

  ensureInitialized() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      this.write(createSeedData());
    }
  }

  read() {
    this.ensureInitialized();
    const raw = fs.readFileSync(this.filePath, 'utf8');
    return JSON.parse(raw);
  }

  write(data) {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tmpPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }
}

module.exports = { JsonDatabase, createSeedData };
