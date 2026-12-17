const express = require('express');
const courses = require('../data/coursesData');

const router = express.Router();

/**
 * Helper chuyển chuỗi query boolean ('true' / 'false') sang Boolean.
 * Trả về undefined nếu không truyền, null nếu giá trị không hợp lệ.
 */
function parseBooleanQuery(value) {
  if (value === undefined) return undefined;
  const normalized = String(value).trim().toLowerCase();
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  return null;
}

// Chức năng 3: Hiển thị danh sách khóa học - GET /api/courses
// Hỗ trợ lọc theo trạng thái mở lớp: ?status=true | ?status=false | ?open=true
router.get('/', (req, res) => {
  const rawFilter = req.query.status !== undefined ? req.query.status : req.query.open;
  const statusFilter = parseBooleanQuery(rawFilter);

  if (statusFilter === null) {
    return res.status(400).json({
      success: false,
      message: "Tham số lọc không hợp lệ. Chỉ chấp nhận 'true' hoặc 'false' (ví dụ: /api/courses?status=true).",
    });
  }

  const result =
    statusFilter === undefined
      ? courses
      : courses.filter((course) => course.status === statusFilter);

  return res.status(200).json({
    success: true,
    total: result.length,
    data: result,
  });
});

// Chức năng 5: Tìm kiếm khóa học theo tên - GET /api/courses/search?name=React
// Lưu ý: Khai báo TRƯỚC route '/:id' để tránh Express hiểu 'search' là ':id'
router.get('/search', (req, res) => {
  const keyword = typeof req.query.name === 'string' ? req.query.name.trim() : '';

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: "Vui lòng nhập từ khóa tìm kiếm qua tham số 'name' (ví dụ: /api/courses/search?name=React).",
    });
  }

  const statusFilter = parseBooleanQuery(req.query.status);
  if (statusFilter === null) {
    return res.status(400).json({
      success: false,
      message: "Tham số 'status' không hợp lệ. Chỉ chấp nhận 'true' hoặc 'false'.",
    });
  }

  const lowerKeyword = keyword.toLowerCase();
  const matchedCourses = courses.filter((course) => {
    const matchesName = course.courseName.toLowerCase().includes(lowerKeyword);
    const matchesStatus = statusFilter === undefined ? true : course.status === statusFilter;
    return matchesName && matchesStatus;
  });

  return res.status(200).json({
    success: true,
    keyword,
    total: matchedCourses.length,
    message:
      matchedCourses.length > 0
        ? `Tìm thấy ${matchedCourses.length} khóa học phù hợp với từ khóa '${keyword}'.`
        : `Không tìm thấy khóa học nào phù hợp với từ khóa '${keyword}'.`,
    data: matchedCourses,
  });
});

// Chức năng 4: Xem chi tiết khóa học - GET /api/courses/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: `Mã khóa học '${id}' không hợp lệ. Mã khóa học phải là một số nguyên dương.`,
    });
  }

  const courseId = Number(id);
  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học có mã ${courseId}.`,
    });
  }

  return res.status(200).json({
    success: true,
    data: course,
  });
});

module.exports = router;
