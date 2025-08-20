'use client';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
// import { z } from "zod";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

// const FormBody = z.object({
//     username: z.string().min(5, { message: "Vui lòng nhập đầy đủ ít nhất 5 kí tụe làm tên nickname !" }),
//     age: z.number({ message: "Vui lòng không được để trống !" }),
//     email: z.string().email({ message: "Vui lòng nhập đúng email !" }),
//     phone: z.number({ message: "Vui lòng không để trống !" }),
//     address: z.string().min(5, { message: "Vui lòng không để trống !" }),
// })

type HasValuePayLoad = {
    username: string,
    email: string,
    phone: string,
    age: string,
    address: string,
    datefrom: string
}


export default function Login() {

    const [payload, setPayload] = useState<HasValuePayLoad>({
        username: "",
        email: "",
        phone: "",
        age: "",
        address: "",
        datefrom: ""
    })


    return (
        <div className="overflow-hidden">
            <p className="text-start p-3 border-b-1 border-[#ccc] w-full">
                <span className="font-extralight">Trang chủ {`>`}</span> <span className="text-[#fbd813] uppercase">Đăng ký thông tin học viên</span>
            </p>
            <div className="flex flex-col p-4 gap-2">
                <span className="font-semibold"> ĐĂNG KÝ THÔNG TIN TƯ VẤN KHÓA HỌC:</span>
                <span>- Chương trình học tếng Anh tại Trung tâm WINDSOR bao gồm: Anh văn giao tiếp, Luyện thi IELTS, Anh văn nâng cao, Anh văn trẻ em</span>

                <span>- Học viên được test kiến thức miễn phí gồm: kiểm tra viết (60phut) và nghe nói cùng giáo viên nước ngoài (15phut) để biết được trình độ và sắp xếp lớp hợp lý</span>

                <span>- Học viên được giải đáp thắc mắc trong và chọn khóa học phù hợp</span>

                <span>- Đưa ra kế hoạch cụ thể cho các lớp học và nội dung học tập sắp tới</span>

                <span>- Các lớp học tại ILI do giáo viên nước ngoài (Âu và Mỹ) đứng lớp, có trợ giảng cho lớp Beginner.</span>
                (*)Vui lòng điền đầy đủ những thông tin ngay bên dưới để chúng tôi có thể tư vấn những chương trình phù hợp cho bạn trong thời gian sớm nhất.
            </div>
            <div className="p-5 flex flex-col gap-5">
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Tên tài khoản</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập tên nickname của học viên vào đây ..." value={payload?.username} onChange={e => setPayload(prev => ({ ...prev, username: e.target.value }))} />
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Năm sinh</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập năm sinh của học viên vào đây ..." value={payload?.age} onChange={e => setPayload(prev => ({ ...prev, age: e.target.value }))} />
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Địa chỉ</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập địa chỉ của học viên vào đây ..." value={payload?.address} onChange={e => setPayload(prev => ({ ...prev, address: e.target.value }))} />
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Email</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập email của học viên vào đây ..." value={payload?.email} onChange={e => setPayload(prev => ({ ...prev, email: e.target.value }))} />
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Số điện thoại</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập số điện thoại của phụ huynh học viên vào đây ..." value={payload?.phone} onChange={e => setPayload(prev => ({ ...prev, phone: e.target.value }))} />
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Bạn là</Label>
                    </div>
                    <Select>
                        <SelectTrigger className="max-md:w-full w-[180px]">
                            <SelectValue placeholder="Lựa chọn của bạn" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Người đi làm</SelectItem>
                            <SelectItem value="dark">Học viên</SelectItem>
                            <SelectItem value="system">Phụ huynh</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Đăng ký để</Label>
                    </div>
                    <Select>
                        <SelectTrigger className="max-md:w-full w-[180px]">
                            <SelectValue placeholder="Lựa chọn của bạn" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Test kiến thức</SelectItem>
                            <SelectItem value="dark">Đăng ký học</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex max-md:flex-col max-md:justify-start min-md:items-center gap-5">
                    <div className="min-md:w-[200px]">
                        <Label className="w-full">Ngày đến trung tâm</Label>
                    </div>
                    <Input className="flex-1 max-md:p-3" placeholder="Nhập ngày dự kiến đến trung tâm ..." value={payload?.datefrom} onChange={e => setPayload(prev => ({ ...prev, datefrom: e.target.value }))} />
                </div>
                <Button>
                    Đăng ký
                </Button>
                <div className="p-4 my-4 text-[14px] text-blue-500 italic font-semibold">
                    Thông tin chi tiết sẽ được gửi ngay về email của bạn và cũng được gửi về email: windsorenglishcenter@gmail.vn của trung tâm WINDSOR. Mọi thắc mắc vui lòng liên hệ số điện thoại: 0973 703 897
                </div>
            </div>
        </div>
    );
}
