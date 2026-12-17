const express = require('express');
const cors = require('cors');
const centerRoutes = require('./routes/centerRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

// Cho phép các ứng dụng bên ngoài gửi yêu cầu đến API
app.use(cors());
app.use(express.json());

// Route gốc giới thiệu API
app.get('/', (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Chào mừng đến với Backend API Trung tâm Đào tạo Tin học TechFuture',
    endpoints: {
      health: 'GET /health',
      centerInfo: 'GET /api/center',
      allCourses: 'GET /api/courses',
      openCourses: 'GET /api/courses?status=true',
      searchCourses: 'GET /api/courses/search?name=React',
      courseDetail: 'GET /api/courses/:id',
    },
  });
});

// Chức năng 1: Kiểm tra trạng thái Server - GET /health
app.get('/health', (req, res) => {
  return res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Server đang hoạt động bình thường.',
    timestamp: new Date().toISOString(),
  });
});

// Đăng ký các route nghiệp vụ
app.use('/api/center', centerRoutes);
app.use('/api/courses', courseRoutes);

// Xử lý route không tồn tại (404)
app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: `Không tìm thấy đường dẫn ${req.method} ${req.originalUrl}.`,
  });
});

// Xử lý lỗi hệ thống (500)
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  return res.status(500).json({
    success: false,
    message: 'Đã xảy ra lỗi nội bộ trên máy chủ.',
  });
});

module.exports = app;
