'use client';
import slug from "slug";
export const pathTagofPage = (tag: string) => {
    
    if (tag === 'login') {
        return 'Đăng nhập';
    } else if (tag === 'register') {
        return 'Đăng ký';
    } else if (tag === 'englishchild') {
        return 'Tiếng anh trẻ em';
    } else if (tag === 'englisholder') {
        return 'Tiếng anh người lớn';
    } else if (tag === 'libaryhomework') {
        return 'Thư viện bài tập';
    } else if (tag === 'lichkhaigiang') {
        return 'Lịch khai giảng';
    } else if (tag === 'student') {
        return 'Học viên';
    } else if (tag === 'chuongtrinhhoatdong') {
        return 'Chương trình hoạt động';
    } else if (tag === 'chuongtrinhdaotao') {
        return 'Chương trình đào tạo';
    } else if (tag === 'hocphi') {
        return 'Học phí';
    } else if (tag === 'lophoc') {
        return 'Lớp học';
    } else if (tag === 'giaovien') {
        return 'Giáo viên';
    } else if (tag === 'hoatdong') {
        return 'Hoạt động';
    } else if (tag === 'khuyenmai') {
        return 'Khuyến mãi';
    } else if (tag === 'lienhe') {
        return 'Liên hệ';
    } else if (tag === 'su-kien') {
        return 'Sự kiện';
    } else if (tag === 'tin-tuc') {
        return 'Tin tức';
    } else if (tag === 'libary/tin-tuc') {
        return 'Tin tức';
    } else if (tag === '') {
        return '';
    } else if (tag === '') {
        return '';
    }
}

export const show = (tag: string) => {
    
    if (tag === 'hinhthanh') {
        return true;
    }
    else if (tag === 'cosodaotao') {
        return true;
    }
    return false;
}

export const pageTeacher = (tag: string) => {
    
    if (tag === 'teacher') {
        return true;
    }
    return false;
}

export const pageRemember = (tag: string) => {
    
    if (tag === 'student-parent') {
        return true;
    }
    return false;
}

export const pageLibary = (tag: string) => {
    
    if (tag === 'libary') {
        return true;
    } else if (tag === 'books') {
        return true;
    } else if (tag === 'libary/tin-tuc') {
        return true;
    } else if (tag === 'libary-infor') {
        return true;
    } else if (tag === 'service-libary') {
        return true;
    } else if (tag === 'introduct-libary') {
        return true;
    }
    return false;
}

export const pageStudent = (tag: string) => {
    if (tag === "rules-std") {
        return true;
    } else if (tag === "grade-std") {
        return true;
    } else if (tag === "account-std") {
        return true;
    } else if (tag === "exam-std") {
        return true;
    } else if (tag === "password-std") {
        return true;
    } else if (tag === "calendar-std") {
        return true;
    } else if (tag === "actives-std") {
        return true;
    } else if (tag === "event-std") {
        return true;
    } else if (tag === "payment-std") {
        return true;
    } else if (tag === "base-std") {
        return true;
    } else if (tag === "evaluate-std") {
        return true;
    } else if (tag === "grade-std/detail") {
        return true;
    }
    return false;
}

export const titletoSlug = (tag: string) => {
    return slug(tag);
}

export const genderatePercent = (point: number, maxPoint: number) => {
    return point * maxPoint / 100 * (100 / 100);
}